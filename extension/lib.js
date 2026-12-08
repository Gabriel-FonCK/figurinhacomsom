// Figurinha com som: codificadores e envio.
// Áudio -> Ogg/Opus mono 48 kHz (até 10 s). Imagem -> WebP 512x512 (estático <= 100 KB, animado <= 500 KB) com o EXIF do pacote.
// Roda no mundo da página do WhatsApp Web (world: MAIN). Fora dele (test.html) os codificadores funcionam e o envio não.
;(() => {
  const SR = 48000
  const MAX_SECONDS = 10
  const SIDE = 512
  const FPS = 10
  const LIMIT_STATIC = 100_000
  const LIMIT_ANIMATED = 500_000
  const OPUS_FRAME = 960 // 20 ms a 48 kHz
  const PRE_SKIP = 312 // atraso do codificador Opus, em amostras

  const enc = new TextEncoder()
  const ascii = (s) => enc.encode(s)
  const u24 = (n) => [n & 255, (n >> 8) & 255, (n >> 16) & 255]
  const u32 = (n) => {
    const b = new Uint8Array(4)
    new DataView(b.buffer).setUint32(0, n, true)
    return b
  }
  function join(parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
    let at = 0
    for (const p of parts) {
      out.set(p, at)
      at += p.length
    }
    return out
  }
  const once = (el, ev) => new Promise((ok, fail) => {
    el.addEventListener(ev, ok, { once: true })
    el.addEventListener('error', () => fail(new Error('não consegui abrir a mídia')), { once: true })
  })

  // ================= áudio =================

  async function decodeAudio(file) {
    return new OfflineAudioContext(1, 1, SR).decodeAudioData(await file.arrayBuffer())
  }

  // Volume e fades do trecho: fx = { gain: 0..2, fadeIn: s, fadeOut: s }. t0 = quando o trecho começa no contexto.
  // Serve para a renderização final e para a prévia ao vivo (mesmo som nos dois).
  function fxChain(ctx, src, seconds, fx = {}, t0 = 0) {
    const node = ctx.createGain()
    const g = node.gain
    const v = fx.gain ?? 1
    const fi = Math.min(fx.fadeIn || 0, seconds / 2)
    const fo = Math.min(fx.fadeOut || 0, seconds / 2)
    g.setValueAtTime(fi ? 0 : v, t0)
    if (fi) g.linearRampToValueAtTime(v, t0 + fi)
    if (fo) {
      g.setValueAtTime(v, t0 + seconds - fo)
      g.linearRampToValueAtTime(0, t0 + seconds)
    }
    src.connect(node)
    return node
  }

  // Trecho [start, start+seconds) em mono 48 kHz com efeitos (o contexto de 1 canal faz o downmix).
  async function renderClip(buffer, start, seconds, fx) {
    const ctx = new OfflineAudioContext(1, Math.max(1, Math.round(seconds * SR)), SR)
    const src = ctx.createBufferSource()
    src.buffer = buffer
    fxChain(ctx, src, seconds, fx).connect(ctx.destination)
    src.start(0, start, seconds)
    const out = (await ctx.startRendering()).getChannelData(0)
    for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, out[i])) // volume alto: corta em vez de estourar
    return out
  }

  // Picos para desenhar a forma de onda: n pares [mín, máx] da mistura dos canais.
  function peaks(buffer, n) {
    const chans = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i))
    const per = Math.max(1, Math.floor(buffer.length / n))
    const out = new Float32Array(n * 2)
    for (let b = 0; b < n; b++) {
      let lo = 0
      let hi = 0
      for (let i = b * per, end = Math.min(buffer.length, i + per); i < end; i += 4) {
        let s = 0
        for (const c of chans) s += c[i]
        s /= chans.length
        if (s < lo) lo = s
        if (s > hi) hi = s
      }
      out[b * 2] = lo
      out[b * 2 + 1] = hi
    }
    return out
  }

  async function opusPackets(samples) {
    if (typeof AudioEncoder === 'undefined') throw new Error('este Chrome não tem AudioEncoder (atualize o navegador)')
    const packets = []
    let failure = null
    const encoder = new AudioEncoder({
      output: (chunk) => {
        const b = new Uint8Array(chunk.byteLength)
        chunk.copyTo(b)
        packets.push(b)
      },
      error: (e) => (failure = e),
    })
    encoder.configure({ codec: 'opus', sampleRate: SR, numberOfChannels: 1, bitrate: 48000, opus: { frameDuration: 20000 } })
    encoder.encode(new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfChannels: 1, numberOfFrames: samples.length, timestamp: 0, data: samples }))
    await encoder.flush()
    encoder.close()
    if (failure) throw failure
    return packets
  }

  // --- contêiner Ogg (RFC 3533) com Opus (RFC 7845) ---
  const CRC_TABLE = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let r = i << 24
    for (let k = 0; k < 8; k++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1
    CRC_TABLE[i] = r >>> 0
  }
  function oggCrc(b) {
    let c = 0
    for (let i = 0; i < b.length; i++) c = ((c << 8) ^ CRC_TABLE[((c >>> 24) ^ b[i]) & 255]) >>> 0
    return c
  }
  function lacing(p) {
    const s = new Array(Math.floor(p.length / 255)).fill(255)
    s.push(p.length % 255)
    return s
  }
  function oggPage(packets, granule, serial, seq, type) {
    const segs = packets.flatMap(lacing)
    const body = join(packets)
    const page = new Uint8Array(27 + segs.length + body.length)
    const dv = new DataView(page.buffer)
    page.set(ascii('OggS'))
    page[5] = type // 2 = início do fluxo, 4 = fim
    dv.setBigInt64(6, BigInt(granule), true)
    dv.setUint32(14, serial, true)
    dv.setUint32(18, seq, true)
    page[26] = segs.length
    page.set(segs, 27)
    page.set(body, 27 + segs.length)
    dv.setUint32(22, oggCrc(page), true)
    return page
  }
  function oggOpus(packets, totalSamples) {
    const serial = crypto.getRandomValues(new Uint32Array(1))[0]
    const head = new Uint8Array(19)
    const hv = new DataView(head.buffer)
    head.set(ascii('OpusHead'))
    head[8] = 1 // versão
    head[9] = 1 // canais
    hv.setUint16(10, PRE_SKIP, true)
    hv.setUint32(12, SR, true)
    const vendor = ascii('figurinha-com-som')
    const tags = join([ascii('OpusTags'), u32(vendor.length), vendor, u32(0)])
    const pages = [oggPage([head], 0, serial, 0, 2), oggPage([tags], 0, serial, 1, 0)]
    const end = PRE_SKIP + totalSamples // a última página corta o que sobrou do último quadro
    let group = []
    let segs = 0
    let decoded = 0
    for (let i = 0; i < packets.length; i++) {
      const p = packets[i]
      const n = lacing(p).length
      if (group.length && (segs + n > 255 || group.length >= 50)) {
        pages.push(oggPage(group, Math.min(decoded, end), serial, pages.length, 0))
        group = []
        segs = 0
      }
      group.push(p)
      segs += n
      decoded += OPUS_FRAME
    }
    pages.push(oggPage(group, end, serial, pages.length, 4))
    return new Blob(pages, { type: 'audio/ogg; codecs=opus' })
  }

  async function makeOgg(buffer, start, seconds, fx) {
    const samples = await renderClip(buffer, start, seconds, fx)
    return oggOpus(await opusPackets(samples), samples.length)
  }

  // ================= imagem =================

  const sizeOf = (img) => [img.displayWidth || img.videoWidth || img.width, img.displayHeight || img.videoHeight || img.height]

  // Zoom que faz a imagem cobrir o quadrado inteiro (sem sobra), considerando a rotação.
  function coverZoom(img, rot = 0) {
    let [w, h] = sizeOf(img)
    if (rot % 180) [w, h] = [h, w]
    return Math.max(w, h) / Math.min(w, h)
  }

  function shapePath(side, shape, inset) {
    const p = new Path2D()
    if (shape === 'circle') p.arc(side / 2, side / 2, side / 2 - inset, 0, Math.PI * 2)
    else if (shape === 'rounded') p.roundRect(inset, inset, side - 2 * inset, side - 2 * inset, side * 0.18)
    else p.rect(inset, inset, side - 2 * inset, side - 2 * inset)
    return p
  }

  // look = { caption: { text, top }, view: { zoom, x, y, rot, flip, shape, border } }
  // view.x / view.y: deslocamento em fração do lado. zoom 1 = imagem inteira cabendo ("contain").
  function draw(canvas, img, look = {}) {
    const side = canvas.width
    const g = canvas.getContext('2d')
    const v = { zoom: 1, x: 0, y: 0, rot: 0, flip: false, shape: 'square', border: false, ...look.view }
    const [w, h] = sizeOf(img)
    const [bw, bh] = v.rot % 180 ? [h, w] : [w, h]
    const k = Math.min(side / bw, side / bh) * v.zoom
    g.clearRect(0, 0, side, side)
    g.save()
    g.translate(side / 2 + v.x * side, side / 2 + v.y * side)
    g.rotate((v.rot * Math.PI) / 180)
    if (v.flip) g.scale(-1, 1)
    g.drawImage(img, (-w * k) / 2, (-h * k) / 2, w * k, h * k)
    g.restore()
    const line = side * 0.035
    if (v.shape !== 'square' || v.border) {
      const path = shapePath(side, v.shape, v.border ? line / 2 : 0)
      g.save()
      g.globalCompositeOperation = 'destination-in'
      g.fill(path)
      g.restore()
      if (v.border) {
        g.lineWidth = line
        g.strokeStyle = '#fff'
        g.stroke(path)
      }
    }
    const caption = look.caption
    if (caption?.text) {
      let size = side * 0.15
      const setFont = () => (g.font = `900 ${size}px Impact, 'Arial Black', sans-serif`)
      setFont()
      while (size > side * 0.05 && g.measureText(caption.text).width > side * 0.94) (size *= 0.9), setFont()
      g.textAlign = 'center'
      g.textBaseline = caption.top ? 'top' : 'bottom'
      g.lineJoin = 'round'
      g.lineWidth = size * 0.16
      g.strokeStyle = '#000'
      g.fillStyle = '#fff'
      const y = caption.top ? side * 0.04 : side * 0.96
      g.strokeText(caption.text, side / 2, y)
      g.fillText(caption.text, side / 2, y)
    }
  }

  // --- contêiner WebP (RIFF) ---
  const F_ANIM = 0x02
  const F_EXIF = 0x08
  const F_ALPHA = 0x10
  function chunk(tag, data) {
    const out = new Uint8Array(8 + data.length + (data.length & 1))
    out.set(ascii(tag))
    new DataView(out.buffer).setUint32(4, data.length, true)
    out.set(data, 8)
    return out
  }
  function readChunks(u8) {
    const tag = (at) => String.fromCharCode(...u8.subarray(at, at + 4))
    if (tag(0) !== 'RIFF' || tag(8) !== 'WEBP') throw new Error('WebP inválido')
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength)
    const out = []
    for (let at = 12; at + 8 <= u8.length; ) {
      const size = dv.getUint32(at + 4, true)
      out.push({ tag: tag(at), data: u8.subarray(at + 8, at + 8 + size) })
      at += 8 + size + (size & 1)
    }
    return out
  }
  const riff = (chunks) => {
    const body = join([ascii('WEBP'), ...chunks])
    return join([ascii('RIFF'), u32(body.length), body])
  }
  const vp8x = (flags, side) => chunk('VP8X', new Uint8Array([flags, 0, 0, 0, ...u24(side - 1), ...u24(side - 1)]))

  // Só os dados de imagem de um WebP de um quadro (o Chrome pode pôr VP8X/ICCP, que não entram num ANMF).
  async function imageChunks(canvas, q) {
    const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/webp', q))
    if (!blob || blob.type !== 'image/webp') throw new Error('este navegador não gera WebP')
    return readChunks(new Uint8Array(await blob.arrayBuffer())).filter((c) => c.tag === 'ALPH' || c.tag === 'VP8 ' || c.tag === 'VP8L')
  }

  // EXIF que o WhatsApp lê para nome do pacote e autor: TIFF little-endian com 1 entrada (tag 0x5741) apontando o JSON.
  function packExif(name, publisher) {
    const json = enc.encode(JSON.stringify({ 'sticker-pack-id': crypto.randomUUID(), 'sticker-pack-name': name || 'Figurinha com som', 'sticker-pack-publisher': publisher || '', emojis: [] }))
    const head = new Uint8Array(22)
    const dv = new DataView(head.buffer)
    head.set([0x49, 0x49, 0x2a, 0x00])
    dv.setUint32(4, 8, true) // primeiro IFD
    dv.setUint16(8, 1, true) // 1 entrada
    dv.setUint16(10, 0x5741, true)
    dv.setUint16(12, 7, true) // UNDEFINED
    dv.setUint32(14, json.length, true)
    dv.setUint32(18, 22, true) // o JSON vem logo depois
    return join([head, json])
  }

  async function staticWebp(img, look, pack) {
    const c = document.createElement('canvas')
    c.width = c.height = SIDE
    draw(c, img, look)
    const exif = chunk('EXIF', packExif(pack?.name, pack?.publisher))
    for (let q = 0.92; q > 0.05; q -= 0.12) {
      const parts = await imageChunks(c, q)
      const alpha = parts.some((p) => p.tag !== 'VP8 ')
      const out = riff([vp8x(F_EXIF | (alpha ? F_ALPHA : 0), SIDE), ...parts.map((p) => chunk(p.tag, p.data)), exif])
      if (out.length <= LIMIT_STATIC) return { webp: new Blob([out], { type: 'image/webp' }), side: SIDE, animated: false }
    }
    throw new Error('a imagem não coube em 100 KB')
  }

  async function animatedWebpOnce(frames, side, q, step, look, exif) {
    const c = document.createElement('canvas')
    c.width = c.height = side
    const ms = Math.round((1000 * step) / FPS)
    const anmf = []
    for (let i = 0; i < frames.length; i += step) {
      draw(c, frames[i], look)
      const parts = await imageChunks(c, q)
      // x, y (0), largura-1, altura-1, duração; flags 0b10 = não misturar com o quadro anterior
      const header = new Uint8Array([0, 0, 0, 0, 0, 0, ...u24(side - 1), ...u24(side - 1), ...u24(ms), 0b10])
      anmf.push(chunk('ANMF', join([header, ...parts.map((p) => chunk(p.tag, p.data))])))
    }
    const anim = chunk('ANIM', new Uint8Array([0, 0, 0, 0, 0, 0])) // fundo transparente, repetir sempre
    return riff([vp8x(F_ANIM | F_ALPHA | F_EXIF, side), anim, ...anmf, exif])
  }

  // Tenta caber em 500 KB: primeiro reduz qualidade/tamanho, depois o fps.
  async function animatedWebp(frames, look, pack) {
    const exif = chunk('EXIF', packExif(pack?.name, pack?.publisher))
    for (const step of [1, 2, 3])
      for (const [side, q] of [[512, 0.8], [512, 0.6], [448, 0.45], [384, 0.35], [320, 0.25]]) {
        const out = await animatedWebpOnce(frames, side, q, step, look, exif)
        if (out.length <= LIMIT_ANIMATED) return { webp: new Blob([out], { type: 'image/webp' }), side, animated: true }
      }
    throw new Error('a animação não coube em 500 KB; use um trecho menor')
  }

  // ================= fontes de quadros =================

  const scaled = (w, h) => {
    const k = Math.min(1, SIDE / Math.max(w, h))
    return { resizeWidth: Math.max(1, Math.round(w * k)), resizeHeight: Math.max(1, Math.round(h * k)) }
  }

  // Um quadro do vídeo no instante t (para a prévia).
  // WebM do MediaRecorder (gravação de tela, de aba) não tem duração no cabeçalho: o Chrome diz Infinity até
  // buscar o fim do arquivo. Busca lá longe uma vez e lê a duração real.
  async function realDuration(v) {
    if (Number.isFinite(v.duration)) return v.duration
    v.currentTime = 1e7
    await once(v, 'seeked')
    const d = v.duration
    v.currentTime = 0
    await once(v, 'seeked')
    return Number.isFinite(d) ? d : 0
  }

  async function videoStill(file, t = 0) {
    const v = document.createElement('video')
    v.muted = true
    v.preload = 'auto'
    const url = URL.createObjectURL(file)
    v.src = url
    try {
      await once(v, 'loadeddata')
      const duration = await realDuration(v)
      v.currentTime = Math.min(Math.max(t, 0.05), Math.max(0, duration - 0.05))
      await once(v, 'seeked')
      return { still: await createImageBitmap(v, scaled(v.videoWidth, v.videoHeight)), duration }
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  // Quadros a FPS do trecho [start, start+seconds): toca mudo e captura por requestVideoFrameCallback
  // (buscar quadro a quadro é lento em WebM sem índice).
  async function videoFrames(file, start, seconds) {
    const v = document.createElement('video')
    v.muted = true
    v.preload = 'auto'
    const url = URL.createObjectURL(file)
    v.src = url
    try {
      await once(v, 'loadeddata')
      v.currentTime = start
      await once(v, 'seeked')
      const want = Math.max(1, Math.round(seconds * FPS))
      const opts = scaled(v.videoWidth, v.videoHeight)
      const frames = []
      let next = start
      await new Promise((done) => {
        const finish = () => (v.pause(), clearTimeout(guard), done())
        const guard = setTimeout(finish, (seconds + 5) * 1000)
        v.addEventListener('ended', finish, { once: true })
        const onFrame = (_, meta) => {
          while (frames.length < want && meta.mediaTime + 0.001 >= next) {
            frames.push(createImageBitmap(v, opts))
            next += 1 / FPS
          }
          if (frames.length >= want) finish()
          else v.requestVideoFrameCallback(onFrame)
        }
        v.requestVideoFrameCallback(onFrame)
        v.playbackRate = 2
        v.play().catch(finish)
      })
      if (!frames.length) throw new Error('não consegui ler quadros do vídeo')
      return Promise.all(frames)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  // GIF / WebP / PNG animado -> quadros reamostrados a FPS (até 10 s). Estático -> null.
  async function imageFrames(file) {
    if (typeof ImageDecoder === 'undefined' || !(await ImageDecoder.isTypeSupported(file.type))) return null
    const dec = new ImageDecoder({ data: file.stream(), type: file.type })
    try {
      await dec.tracks.ready
      const track = dec.tracks.selectedTrack
      if (!track?.animated) return null
      await dec.completed
      const imgs = []
      const ends = []
      let t = 0
      for (let i = 0; i < track.frameCount && t < MAX_SECONDS; i++) {
        const { image } = await dec.decode({ frameIndex: i })
        t += (image.duration || 100_000) / 1e6
        imgs.push(await createImageBitmap(image, scaled(image.displayWidth, image.displayHeight)))
        ends.push(t)
        image.close()
      }
      if (imgs.length < 2) return null
      const out = []
      for (let at = 0; at < Math.min(t, MAX_SECONDS); at += 1 / FPS) out.push(imgs[ends.findIndex((e) => e > at)] ?? imgs.at(-1))
      return out
    } finally {
      dec.close()
    }
  }

  // ================= WhatsApp Web (módulos internos) =================
  // Os nomes mudam com atualizações do WhatsApp. Quebrou: no console do WhatsApp Web,
  // Object.keys(require('__debug').modulesMap).filter(n => /Sticker|MediaMmsV4|Filehash/.test(n))
  const MODULES = ['WAWebCryptoCalculateFilehash', 'WAWebMediaStorage', 'WAWebMediaObject', 'WAWebMediaOpaqueData', 'WAWebMediaMmsV4Upload', 'WAWebCollections', 'WAWebStickerModel', 'WAWebSendStickerAction']
  const wa = (name) => {
    if (typeof window.require !== 'function') throw new Error('WhatsApp Web ainda não carregou')
    return window.require(name)
  }
  function missingModules() {
    return MODULES.filter((n) => {
      try {
        return !wa(n)
      } catch {
        return true
      }
    })
  }
  function activeChat() {
    try {
      return wa('WAWebCollections').Chat.getModelsArray().find((c) => c.active) || null
    } catch {
      return null
    }
  }

  // Sobe pelo próprio WhatsApp (ele cifra e devolve directPath/mediaKey).
  async function waUpload(blob, mimetype, mediaType) {
    blob = new Blob([blob], { type: mimetype })
    const filehash = await wa('WAWebCryptoCalculateFilehash').calculateFilehashFromBlob(blob)
    const media = wa('WAWebMediaStorage').getOrCreateMediaObject(filehash)
    wa('WAWebMediaObject').consolidate(media, { mediaBlob: await wa('WAWebMediaOpaqueData').createFromData(blob, mimetype), type: mediaType })
    const res = await wa('WAWebMediaMmsV4Upload').uploadMedia({ mimetype, mediaObject: media, mediaType })
    if (String(res?.kind) !== 'success') throw new Error('upload falhou: ' + res?.kind)
    const e = res.mediaEntry
    return { filehash, size: blob.size, mimetype, directPath: e.directPath, mediaKey: e.mediaKey, mediaKeyTimestamp: e.mediaKeyTimestamp, encFilehash: e.encFilehash, deprecatedMms3Url: e.deprecatedMms3Url }
  }

  async function sendSoundSticker(chat, { webp, side, animated }, ogg, seconds) {
    if (!chat?.contact) throw new Error('abra uma conversa antes de enviar')
    let stickerAudio = null
    if (ogg) {
      const audio = await waUpload(ogg, 'audio/ogg; codecs=opus', 'audio')
      stickerAudio = { ...audio, duration: Math.max(1, Math.round(seconds)) }
      try {
        const utils = wa('WAWebSoundStickerUtils')
        if (utils?.isCompleteStickerAudio && !utils.isCompleteStickerAudio(stickerAudio)) throw new Error('áudio incompleto')
      } catch (e) {
        if (e.message === 'áudio incompleto') throw e // módulo ausente: segue sem a checagem
      }
    }
    const img = await waUpload(webp, 'image/webp', 'sticker')
    const { StickerModel } = wa('WAWebStickerModel')
    const data = { id: img.filehash, mimetype: 'image/webp', width: side, height: side, isAnimated: animated, filehash: img.filehash, encFilehash: img.encFilehash, directPath: img.directPath, mediaKey: img.mediaKey, mediaKeyTimestamp: img.mediaKeyTimestamp, size: img.size }
    if (stickerAudio) data.stickerAudio = stickerAudio
    const sticker = new StickerModel(data)
    await wa('WAWebSendStickerAction').sendStickerToChat(chat, sticker, {})
  }

  window.FigSom = { SR, MAX_SECONDS, SIDE, FPS, decodeAudio, makeOgg, fxChain, peaks, coverZoom, staticWebp, animatedWebp, videoStill, videoFrames, imageFrames, draw, missingModules, activeChat, sendSoundSticker }
})()
