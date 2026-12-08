// Painel da figurinha com som: gaveta lateral no visual do próprio WhatsApp Web (shadow DOM, imune ao CSS da página).
// Abre pelo botão flutuante ou pelo ícone da extensão (background.js chama window.__figSom.open()).
// Caminho rápido: solta a mídia, solta o som, envia. Ajustes finos (enquadrar, cortar, efeitos, estilo, pacote) à mão.
;(() => {
  if (window.__figSom) return
  const F = window.FigSom
  const ON_WA = location.origin === 'https://web.whatsapp.com' || window.__figSomFakeWA === true // o segundo só na página de teste
  const MIN_LEN = 0.3

  // ---------- textos (para traduzir, troque só este objeto) ----------
  const T = {
    title: 'Figurinha com som',
    launcher: 'Criar figurinha com som',
    close: 'Fechar',
    pitch: 'Imagem + som = figurinha que toca.',
    facts: ['Grátis e sem limite', 'Sem cadastro', 'Gerado no seu navegador', 'Envia sem sair da conversa'],
    dropMedia: 'Solte uma imagem, GIF ou vídeo',
    dropMediaHint: 'ou clique para escolher. Ctrl+V cola uma imagem.',
    dropHere: 'Solte para usar',
    replaceMedia: 'Trocar mídia',
    replace: 'Trocar',
    removeMedia: 'Remover mídia',
    remove: 'Remover',
    previewLabel: 'Prévia da figurinha. Arraste para mover, use a roda do mouse ou + e − para zoom.',
    zoomIn: 'Aumentar zoom',
    zoomOut: 'Diminuir zoom',
    fit: 'Ajustar',
    fill: 'Preencher',
    rotate: 'Girar 90°',
    flip: 'Espelhar',
    center: 'Centralizar',
    videoStart: 'Início do vídeo',
    videoLen: 'Duração',
    sound: 'Som',
    dropSound: 'Solte um áudio ou clique para escolher',
    dropSoundHint: 'Opcional: MP3, OGG, WAV, M4A ou vídeo (até 10 s). Sem áudio, vai muda.',
    useVideoSound: 'Usar o som do vídeo',
    videoSound: 'Som do vídeo',
    removeSound: 'Remover som',
    waveLabel: 'Trecho do som. Arraste as bordas para cortar ou o meio para mover. Setas movem o trecho, Shift + setas mudam a duração.',
    play: 'Ouvir com a prévia (espaço)',
    stop: 'Parar (espaço)',
    of: 'de',
    volume: 'Volume',
    fadeIn: 'Entrada suave',
    fadeOut: 'Saída suave',
    style: 'Estilo',
    shape: 'Forma',
    shapes: { square: 'Quadrado', rounded: 'Arredondado', circle: 'Redondo' },
    border: 'Contorno branco',
    caption: 'Legenda',
    captionPh: 'Texto por cima da figurinha',
    capPos: { bottom: 'Embaixo', top: 'Em cima' },
    noCaption: 'sem legenda',
    pack: 'Pacote',
    packName: 'Nome do pacote',
    packPub: 'Autor',
    packHint: 'Aparece quando alguém toca na figurinha no WhatsApp.',
    packDefault: 'Figurinha com som',
    packDefaultName: 'Criado com figurinhacomsom-fonck.vercel.app',
    packDefaultPub: 'Gabriel FonCK',
    restore: 'Restaurar padrão',
    by: 'by fonck',
    site: 'figurinhacomsom-fonck.vercel.app',
    siteUrl: 'https://figurinhacomsom-fonck.vercel.app',
    sendTo: 'Enviar para',
    openChat: 'Abra uma conversa',
    outsideLabel: 'Fora do WhatsApp',
    outsideWa: 'O botão verde baixa os arquivos',
    zoom: 'Zoom',
    send: 'Enviar figurinha (Ctrl+Enter)',
    download: 'Baixar figurinha e som, sem enviar',
    needMedia: 'Escolha uma imagem, GIF ou vídeo.',
    needSound: 'Agora escolha um som.',
    ready: 'Pronto para enviar.',
    readySilent: 'Pronto para enviar sem som (ou escolha um áudio).',
    opening: 'Abrindo mídia…',
    generating: 'Gerando figurinha…',
    sending: (to) => `Enviando para ${to}…`,
    sent: (to) => `Enviada para ${to}.`,
    another: 'Nova figurinha',
    downloaded: (kb, side, anim, okb) => `Baixado: figurinha ${kb} KB (${side} px${anim ? ', animada' : ''}) e som ${okb} KB.`,
    downloadedSilent: (kb, side, anim) => `Baixado: figurinha ${kb} KB (${side} px${anim ? ', animada' : ''}, sem som).`,
    animInfo: (n) => `GIF animado com ${n} quadros.`,
    videoInfo: (s) => `Vídeo de ${s}.`,
    noVideoSound: 'Vídeo sem áudio: vai mudo, ou escolha um som.',
    badMedia: 'Não consegui abrir essa mídia. Tente PNG, JPG, GIF, WebP, MP4 ou WebM.',
    badSound: 'Não consegui ler esse áudio. Tente MP3, OGG, WAV ou M4A.',
    waChanged: (m) => `O WhatsApp mudou e o envio pode falhar (${m}). Use Baixar enquanto isso.`,
    failed: (m) => `Não deu certo: ${m}`,
    outsideSend: 'o envio só funciona dentro do WhatsApp Web',
    noChat: 'abra uma conversa antes de enviar',
  }

  // ---------- ícones (traço 2, 24x24) ----------
  const P = {
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    wave: '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>',
    zoomIn: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/>',
    zoomOut: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.6"/><path d="M20 3.5v5.1h-5.1"/>',
    flip: '<path d="M12 3v18"/><path d="M8.5 7L3.5 12l5 5z"/><path d="M15.5 7l5 5-5 5z"/>',
    center: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
    send: '<path d="M3.4 20.4l17.5-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.5.5 0 0 0-.7.6L5 12l-2.3 7.8a.5.5 0 0 0 .7.6z" fill="currentColor" stroke="none"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    volume: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    swap: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    person: '<circle cx="12" cy="9" r="4.2" fill="currentColor" stroke="none"/><path d="M3.8 21.5c.9-4.6 4.2-7.2 8.2-7.2s7.3 2.6 8.2 7.2z" fill="currentColor" stroke="none"/>',
  }
  const icon = (name, size = 20) => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`

  const host = document.createElement('div')
  host.id = 'figsom-host'
  const root = host.attachShadow({ mode: 'open' })
  root.innerHTML = `
<style>
  :host {
    all: initial;
    --bg: #111b21; --panel: #202c33; --raise: #233138; --hover: #2a3942; --line: #222d34; --line-strong: #3b4a54;
    --text: #e9edef; --muted: #8696a0; --accent: #00a884; --accent-strong: #06cf9c; --btn: #00a884; --btn-ink: #111b21;
    --danger: #f15c6d; --check-a: #182229; --check-b: #1f2c33; --shade: rgb(11 20 26 / .45);
    --font: "Segoe UI", "Helvetica Neue", Helvetica, "Lucida Grande", Arial, Ubuntu, Cantarell, "Fira Sans", sans-serif;
  }
  :host([data-theme="light"]) {
    --bg: #ffffff; --panel: #f0f2f5; --raise: #ffffff; --hover: #f5f6f6; --line: #e9edef; --line-strong: #d1d7db;
    --text: #111b21; --muted: #54656f; --accent: #00a884; --accent-strong: #008069; --btn: #008069; --btn-ink: #ffffff;
    --danger: #ea0038; --check-a: #e9edef; --check-b: #f7f8fa; --shade: rgb(11 20 26 / .18);
  }
  * { box-sizing: border-box; }
  button, input, select { font: inherit; color: inherit; }
  button { cursor: pointer; }
  .i { display: block; flex: none; }
  :focus { outline: none; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 6px; }
  ::selection { background: rgb(0 168 132 / .35); }

  /* lançador */
  .fab { position: fixed; right: 24px; bottom: 84px; z-index: 2147483000; width: 48px; height: 48px; border-radius: 50%; border: 0;
    display: grid; place-items: center; background: var(--btn); color: var(--btn-ink);
    box-shadow: 0 2px 5px rgb(11 20 26 / .26), 0 4px 14px rgb(11 20 26 / .22); transition: transform 160ms cubic-bezier(.16,1,.3,1), opacity 160ms; }
  .fab:hover { transform: scale(1.06); }
  .fab.hide { opacity: 0; pointer-events: none; transform: scale(.8); }

  /* gaveta */
  .drawer { position: fixed; top: 0; right: 0; bottom: 0; width: min(460px, 100vw); z-index: 2147483001;
    display: grid; grid-template-rows: auto 1fr auto; background: var(--bg); color: var(--text);
    font: 14.2px/1.45 var(--font); -webkit-font-smoothing: antialiased; caret-color: var(--accent);
    box-shadow: -2px 0 6px rgb(11 20 26 / .12), -8px 0 28px rgb(11 20 26 / .2);
    transform: translateX(100%); visibility: hidden;
    transition: transform 300ms cubic-bezier(.16,1,.3,1), visibility 0s linear 300ms; }
  .drawer.open { transform: none; visibility: visible; transition: transform 300ms cubic-bezier(.16,1,.3,1); }
  @media (prefers-reduced-motion: reduce) { .drawer, .drawer.open, .fab { transition: none; } }

  header { height: 59px; display: flex; align-items: center; gap: 20px; padding: 0 16px 0 12px; background: var(--panel); }
  header h1 { margin: 0; font-size: 16px; font-weight: 500; flex: 1; display: flex; align-items: baseline; gap: 8px; }
  header .by { font-size: 12.5px; font-weight: 400; color: var(--muted); }
  .sign { font-size: 12.5px; color: var(--muted); text-decoration: none; margin-top: 2px; }
  .sign:hover { color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
  .icon-btn { width: 40px; height: 40px; border-radius: 50%; border: 0; background: none; color: var(--muted); display: grid; place-items: center; }
  .icon-btn:hover { background: var(--hover); color: var(--text); }
  .icon-btn[aria-pressed="true"] { color: var(--accent); }
  .icon-btn:disabled { opacity: .4; cursor: default; background: none; }

  .body { overflow-y: auto; padding: 18px 24px 28px; display: flex; flex-direction: column; gap: 18px; scrollbar-width: thin; scrollbar-color: var(--line-strong) transparent; }
  .body > * { flex: none; }
  .body::-webkit-scrollbar { width: 6px; }
  .body::-webkit-scrollbar-thumb { background: var(--line-strong); border-radius: 3px; }

  /* palco */
  .stage { position: relative; width: min(100%, 320px, 32vh); aspect-ratio: 1; align-self: center; border-radius: 12px; overflow: hidden;
    background: repeating-conic-gradient(var(--check-a) 0 25%, var(--check-b) 0 50%) 0 0 / 18px 18px; }
  .stage.empty { width: 100%; aspect-ratio: auto; height: clamp(160px, 26vh, 220px); }
  .stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
  .stage canvas:active { cursor: grabbing; }
  .drop { width: 100%; border: 1.5px dashed var(--line-strong); border-radius: 12px; background: var(--raise); color: var(--muted);
    display: grid; justify-items: center; align-content: center; gap: 6px; padding: 18px; text-align: center; transition: border-color 120ms, background 120ms; }
  .drop:hover { border-color: var(--accent); }
  .drop strong { color: var(--text); font-weight: 500; font-size: 15px; }
  .drop small { font-size: 13px; }
  .drop .i { color: var(--muted); margin-bottom: 4px; }
  .drop:hover .i { color: var(--text); }
  .stage .drop { position: absolute; inset: 0; border-radius: 12px; }
  /* sobre a prévia: trocar/remover a mídia e o zoom atual */
  .over { display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 16px; padding: 5px 11px 5px 9px;
    background: rgb(11 20 26 / .62); color: #fff; font-size: 13px; font-weight: 500; backdrop-filter: blur(4px); }
  .over:hover { background: rgb(11 20 26 / .78); }
  .over-bar { position: absolute; z-index: 1; top: 8px; right: 8px; display: flex; gap: 6px; }
  .over.zoom { position: absolute; z-index: 1; bottom: 8px; left: 50%; transform: translateX(-50%); pointer-events: none; opacity: 0; transition: opacity 160ms; padding: 4px 10px; }
  .over.zoom.on { opacity: 1; }
  .pitch { display: grid; gap: 12px; justify-items: center; text-align: center; }
  .pitch p { margin: 0; font-size: 15px; color: var(--text); }
  .facts { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, max-content); gap: 8px 24px; color: var(--muted); font-size: 13px; text-align: left; }
  .facts li { display: flex; align-items: center; gap: 6px; }
  .facts .i { color: var(--muted); }

  .tools { display: grid; gap: 10px; }
  .row { display: flex; align-items: center; gap: 8px; }
  .row .grow { flex: 1; }
  .row.tight { gap: 4px; }
  .row.tight .sep { margin: 0 4px; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .sep { width: 1px; height: 24px; background: var(--line); margin: 0 2px; }
  .seg { display: inline-flex; border: 1px solid var(--line-strong); border-radius: 18px; padding: 2px; gap: 2px; }
  .seg button { border: 0; background: none; border-radius: 16px; padding: 5px 12px; font-size: 13px; color: var(--muted); }
  .seg button:hover { color: var(--text); }
  .seg button[aria-pressed="true"] { background: var(--accent); color: var(--btn-ink); }
  :host([data-theme="light"]) .seg button[aria-pressed="true"] { background: var(--btn); }
  .text-btn { border: 0; background: none; color: var(--text); font-weight: 500; font-size: 13.5px; padding: 6px 4px; border-radius: 6px; display: inline-flex; align-items: center; gap: 6px; }
  .text-btn .i { color: var(--muted); }
  .text-btn:hover { text-decoration: underline; text-underline-offset: 3px; }
  label.field { display: grid; gap: 2px; font-size: 13px; color: var(--muted); }
  .num { font-variant-numeric: tabular-nums; }

  input[type=range] { -webkit-appearance: none; appearance: none; height: 24px; background: transparent; margin: 0; min-width: 0; --p: 50%; }
  input[type=range]::-webkit-slider-runnable-track { height: 4px; border-radius: 2px;
    background: linear-gradient(var(--accent), var(--accent)) 0 / var(--p) 100% no-repeat, var(--line-strong); }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; margin-top: -5px; border-radius: 50%;
    background: var(--accent); border: 0; box-shadow: 0 1px 3px rgb(11 20 26 / .35); }
  input[type=range]:focus-visible { outline-offset: 0; }
  input[type=text] { width: 100%; border: 0; border-bottom: 2px solid var(--line-strong); background: transparent; padding: 6px 0; font-size: 15px; color: var(--text); border-radius: 0; }
  input[type=text]:focus { border-bottom-color: var(--accent); }
  input[type=text]::placeholder { color: var(--muted); }

  /* seções */
  section.block { display: grid; gap: 12px; }
  .block-head { display: flex; align-items: center; gap: 10px; min-height: 28px; }
  h2 { margin: 0; font-size: 15px; font-weight: 500; color: var(--text); }
  .chip { display: inline-flex; align-items: center; gap: 6px; max-width: 220px; padding: 3px 4px 3px 10px; border-radius: 14px; background: var(--hover); font-size: 13px; }
  .chip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chip button { width: 22px; height: 22px; border: 0; border-radius: 50%; background: none; color: var(--muted); display: grid; place-items: center; }
  .chip button:hover { background: var(--line-strong); color: var(--text); }
  .drop.slim { grid-auto-flow: row; padding: 16px; }

  .wave { width: 100%; height: 80px; display: block; cursor: pointer; touch-action: none; }
  .transport { display: flex; align-items: center; gap: 10px; }
  /* como o play de um áudio do WhatsApp: só o ícone, sem disco verde (o único círculo verde é o enviar) */
  .play { width: 40px; height: 40px; border-radius: 50%; border: 0; background: none; color: var(--muted); display: grid; place-items: center; flex: none; margin-left: -8px; }
  .play:hover { background: var(--hover); color: var(--text); }
  .times { display: grid; line-height: 1.3; }
  .times strong { font-weight: 500; font-size: 14.5px; }
  .times span { font-size: 12.5px; color: var(--muted); }
  .toggle { border: 1px solid var(--line-strong); background: none; border-radius: 16px; padding: 5px 11px; font-size: 13px; color: var(--muted); }
  .toggle:hover { color: var(--text); }
  .toggle[aria-pressed="true"] { border-color: var(--accent); color: var(--text); background: rgb(0 168 132 / .14); }

  details { border-top: 1px solid var(--line); }
  details:last-of-type { border-bottom: 1px solid var(--line); }
  summary { list-style: none; display: flex; align-items: center; gap: 10px; padding: 14px 0; cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  summary h2 { color: var(--text) !important; font-size: 15px; font-weight: 400; }
  summary .val { flex: 1; text-align: right; color: var(--muted); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  summary .i { color: var(--muted); transition: transform 200ms cubic-bezier(.16,1,.3,1); }
  details[open] summary .i { transform: rotate(180deg); }
  .details-body { display: grid; gap: 16px; padding: 2px 0 18px; }
  .switch { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 14.5px; }
  .switch button { width: 36px; height: 20px; border-radius: 10px; border: 0; background: var(--line-strong); position: relative; flex: none; padding: 0; }
  .switch button::after { content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: transform 160ms cubic-bezier(.16,1,.3,1); }
  .switch button[aria-checked="true"] { background: var(--accent); }
  .switch button[aria-checked="true"]::after { transform: translateX(16px); }
  .hint { margin: 0; font-size: 12.5px; color: var(--muted); }

  /* rodapé */
  footer { background: var(--panel); padding: 10px 16px 14px 20px; display: grid; position: relative; }
  .progress { position: absolute; top: 0; left: 0; right: 0; height: 3px; overflow: hidden; opacity: 0; transition: opacity 120ms; }
  .progress.on { opacity: 1; }
  .progress::after { content: ''; position: absolute; top: 0; bottom: 0; width: 35%; background: var(--accent); animation: slide 1.1s cubic-bezier(.45,0,.55,1) infinite; }
  @keyframes slide { from { left: -35%; } to { left: 100%; } }
  @media (prefers-reduced-motion: reduce) { .progress::after { animation: none; left: 0; width: 100%; opacity: .6; } }
  .status { display: flex; align-items: center; gap: 8px; min-height: 20px; margin-bottom: 8px; font-size: 13px; color: var(--muted); }
  /* sem texto, a linha some e o rodapé abraça o destinatário (continua no DOM para o leitor de tela) */
  .status.blank { min-height: 0; height: 0; margin: 0; overflow: hidden; }
  .status .i { flex: none; }
  .status.ok { color: var(--text); }
  .status.ok .i { color: var(--accent); }
  .status.err { color: var(--danger); }
  .status .text-btn { margin-left: auto; }
  .foot-row { display: flex; align-items: center; gap: 10px; }
  .to { flex: 1; display: flex; align-items: center; gap: 10px; min-width: 0; }
  /* avatar como o padrão do WhatsApp: foto da conversa ou silhueta */
  .avatar { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none; overflow: hidden; background: #6a7175; color: #cfd4d6; }
  :host([data-theme="light"]) .avatar { background: #dfe5e7; color: #fff; }
  .avatar .i { width: 28px; height: 28px; margin-top: 8px; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .to-text { display: grid; min-width: 0; line-height: 1.25; }
  .to-text small { color: var(--muted); font-size: 12.5px; }
  .to-text strong { font-weight: 400; font-size: 15.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .to.warn .avatar { background: var(--hover); color: var(--muted); }
  .to.warn .avatar .i { width: 22px; height: 22px; margin: 0; }
  .send { width: 56px; height: 56px; border-radius: 50%; border: 0; background: var(--btn); color: var(--btn-ink); display: grid; place-items: center; flex: none;
    box-shadow: 0 1px 3px rgb(11 20 26 / .3), 0 3px 10px rgb(11 20 26 / .2); transition: transform 140ms cubic-bezier(.16,1,.3,1), opacity 140ms; }
  .send:hover:not(:disabled) { transform: scale(1.05); }
  .send:active:not(:disabled) { transform: scale(.96); }
  .send:disabled { opacity: .45; cursor: default; box-shadow: none; }
  .send .i { margin-left: 3px; }
  .send.dl .i { margin-left: 0; }

  /* arrastar arquivo por cima */
  .dropmask { position: absolute; inset: 59px 0 0; z-index: 3; display: none; place-items: center; background: color-mix(in srgb, var(--bg) 88%, transparent);
    border: 2px dashed var(--accent); border-radius: 12px; margin: 10px; font-size: 16px; font-weight: 500; color: var(--text); }
  .drawer.dragging .dropmask { display: grid; }
  [hidden] { display: none !important; }
</style>

<button class="fab" id="fab" aria-label="${T.launcher}" title="${T.launcher}">
  <svg class="i" width="28" height="28" viewBox="18 18 92 92" aria-hidden="true">
    <path d="M38 22h52a16 16 0 0 1 16 16v32l-36 36H38a16 16 0 0 1-16-16V38a16 16 0 0 1 16-16z" fill="#fff"/>
    <path d="M106 70c-14 0-22 2-28 8s-8 14-8 28z" fill="#c9f3dc"/>
    <g fill="#00a884"><rect x="37" y="54" width="9" height="20" rx="4.5"/><rect x="51" y="42" width="9" height="44" rx="4.5"/><rect x="65" y="48" width="9" height="32" rx="4.5"/><rect x="79" y="57" width="9" height="14" rx="4.5"/></g>
  </svg>
</button>

<aside class="drawer" id="drawer" role="dialog" aria-label="${T.title}" aria-hidden="true">
  <header>
    <button class="icon-btn" id="close" aria-label="${T.close}" title="${T.close} (Esc)">${icon('close', 22)}</button>
    <h1>${T.title}<span class="by">${T.by}</span></h1>
    <button class="icon-btn" id="download" aria-label="${T.download}" title="${T.download}">${icon('download', 22)}</button>
  </header>

  <div class="body" id="body">
    <div class="stage empty" id="stage">
      <canvas id="preview" width="512" height="512" tabindex="0" aria-label="${T.previewLabel}" hidden></canvas>
      <button class="drop" id="dropMedia">${icon('image', 30)}<strong>${T.dropMedia}</strong><small>${T.dropMediaHint}</small></button>
      <div class="over-bar" id="mediaActions" hidden>
        <button class="over" id="replaceMedia" aria-label="${T.replaceMedia}" title="${T.replaceMedia}">${icon('swap', 15)}${T.replace}</button>
        <button class="over" id="removeMedia" aria-label="${T.removeMedia}" title="${T.removeMedia}">${icon('close', 15)}${T.remove}</button>
      </div>
      <span class="over zoom num" id="zoomBadge" aria-hidden="true">100%</span>
    </div>

    <div class="pitch" id="pitch">
      <p>${T.pitch}</p>
      <ul class="facts">${T.facts.map((f) => `<li>${icon('check', 16)}${f}</li>`).join('')}</ul>
      <a class="sign" href="${T.siteUrl}" target="_blank" rel="noopener">${T.by} · ${T.site}</a>
    </div>

    <div class="tools" id="imgTools" hidden>
      <div class="row tight">
        <div class="seg" role="group" aria-label="Enquadramento">
          <button id="fit" aria-pressed="true">${T.fit}</button><button id="fill" aria-pressed="false">${T.fill}</button>
        </div>
        <span class="sep"></span>
        <button class="icon-btn" id="rotate" aria-label="${T.rotate}" title="${T.rotate}">${icon('rotate')}</button>
        <button class="icon-btn" id="flip" aria-label="${T.flip}" title="${T.flip}" aria-pressed="false">${icon('flip')}</button>
        <button class="icon-btn" id="center" aria-label="${T.center}" title="${T.center}">${icon('center')}</button>
        <span class="grow"></span>
        <button class="icon-btn" id="zoomOut" aria-label="${T.zoomOut}" title="${T.zoomOut} (−)">${icon('zoomOut')}</button>
        <button class="icon-btn" id="zoomIn" aria-label="${T.zoomIn}" title="${T.zoomIn} (+)">${icon('zoomIn')}</button>
      </div>
      <div class="row" id="vstartRow" hidden>
        <span style="font-size:13px;color:var(--muted);white-space:nowrap">${T.videoStart}</span>
        <input class="grow" type="range" id="vstart" min="0" max="0" step="0.1" value="0" aria-label="${T.videoStart}">
        <span class="num" id="vstartTxt" style="font-size:13px;color:var(--muted)">0,0 s</span>
      </div>
      <div class="row" id="vlenRow" hidden>
        <span style="font-size:13px;color:var(--muted);white-space:nowrap">${T.videoLen}</span>
        <input class="grow" type="range" id="vlen" min="0.5" max="10" step="0.1" value="5" aria-label="${T.videoLen}">
        <span class="num" id="vlenTxt" style="font-size:13px;color:var(--muted)">5,0 s</span>
      </div>
    </div>

    <section class="block" aria-labelledby="soundH">
      <div class="block-head">
        <h2 id="soundH">${T.sound}</h2>
        <span class="chip" id="soundChip" hidden><span id="soundName"></span><button id="removeSound" aria-label="${T.removeSound}" title="${T.removeSound}">${icon('close', 14)}</button></span>
        <span class="grow" style="flex:1"></span>
        <button class="text-btn" id="replaceSound" aria-label="Trocar som" title="Trocar som" hidden>${icon('swap', 16)}${T.replace}</button>
        <button class="text-btn" id="clearSound" aria-label="${T.removeSound}" title="${T.removeSound}" hidden>${icon('close', 16)}${T.remove}</button>
      </div>
      <button class="drop slim" id="dropSound">${icon('wave', 26)}<strong>${T.dropSound}</strong><small>${T.dropSoundHint}</small></button>
      <button class="text-btn" id="useVideoSound" hidden>${icon('plus', 16)}${T.useVideoSound}</button>
      <div id="soundEditor" class="tools" hidden>
        <canvas class="wave" id="wave" tabindex="0" role="group" aria-label="${T.waveLabel}"></canvas>
        <div class="transport">
          <button class="play" id="play" aria-label="${T.play}" title="${T.play}">${icon('play', 22)}</button>
          <div class="times"><strong class="num" id="selTxt"></strong><span class="num" id="lenTxt"></span></div>
          <span class="sr" id="selLive" aria-live="polite"></span>
        </div>
        <div class="row">
          <span style="color:var(--muted)" title="${T.volume}">${icon('volume')}</span>
          <input class="grow" type="range" id="gain" min="0" max="2" step="0.05" value="1" aria-label="${T.volume}">
          <span class="num" id="gainTxt" style="width:38px;text-align:right;color:var(--muted);font-size:13px">100%</span>
          <button class="toggle" id="fadeIn" aria-pressed="false">${T.fadeIn}</button>
          <button class="toggle" id="fadeOut" aria-pressed="false">${T.fadeOut}</button>
        </div>
      </div>
    </section>

    <div>
      <details id="styleBox">
        <summary><h2>${T.style}</h2><span class="val" id="styleVal"></span>${icon('chevron')}</summary>
        <div class="details-body">
          <div class="field" style="display:grid;gap:8px;font-size:13px;color:var(--muted)">${T.shape}
            <div class="seg" role="group" aria-label="${T.shape}" id="shapeSeg" style="justify-self:start">
              ${Object.entries(T.shapes).map(([k, v]) => `<button data-shape="${k}" aria-pressed="${k === 'square'}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="switch"><span>${T.border}</span><button role="switch" id="border" aria-checked="false" aria-label="${T.border}"></button></div>
          <label class="field">${T.caption}<input type="text" id="caption" maxlength="40" placeholder="${T.captionPh}"></label>
          <div class="seg" role="group" aria-label="Posição da legenda" id="capSeg" style="justify-self:start">
            <button data-pos="bottom" aria-pressed="true">${T.capPos.bottom}</button><button data-pos="top" aria-pressed="false">${T.capPos.top}</button>
          </div>
        </div>
      </details>
      <details id="packBox">
        <summary><h2>${T.pack}</h2><span class="val" id="packVal"></span>${icon('chevron')}</summary>
        <div class="details-body">
          <label class="field">${T.packName}<input type="text" id="packName" maxlength="64" placeholder="${T.packDefault}"></label>
          <label class="field">${T.packPub}<input type="text" id="packPub" maxlength="64"></label>
          <div class="row"><p class="hint grow">${T.packHint}</p><button class="text-btn" id="packReset">${T.restore}</button></div>
        </div>
      </details>
    </div>
  </div>

  <footer>
    <div class="progress" id="progress"></div>
    <div class="status" id="status" role="status" aria-live="polite"></div>
    <div class="foot-row">
      <div class="to" id="to"><span class="avatar" id="avatar"></span><div class="to-text"><small id="toLabel">${T.sendTo}</small><strong id="toName"></strong></div></div>
      <button class="send" id="send" aria-label="${T.send}" title="${T.send}" disabled>${icon('send', 24)}</button>
    </div>
  </footer>
  <div class="dropmask">${T.dropHere}</div>
  <input type="file" id="mediaInput" accept="image/*,video/*" hidden>
  <input type="file" id="soundInput" accept="audio/*,video/*" hidden>
</aside>`
  const $ = (id) => root.getElementById(id)
  const fmt = (n) => n.toFixed(1).replace('.', ',') + ' s'
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

  // ---------- estado ----------
  let mediaFile = null
  let kind = null // 'image' | 'anim' | 'video'
  let still = null
  let animFrames = null
  let pv = null // <video> da prévia
  let videoDur = 0
  let videoStart = 0
  let videoLen = 0
  let videoHasSound = false
  let audio = null
  let audioFromVideo = false
  let soundName = ''
  const sel = { start: 0, end: 0 }
  const view = { zoom: 1, x: 0, y: 0, rot: 0, flip: false, shape: 'square', border: false }
  const cap = { text: '', top: false }
  const fx = { gain: 1, fadeIn: false, fadeOut: false }
  let playing = null
  let busy = false
  let sentOk = false

  const seconds = () => sel.end - sel.start
  const look = () => ({ caption: { ...cap }, view: { ...view } })
  const fxNow = () => ({ gain: fx.gain, fadeIn: fx.fadeIn ? 0.4 : 0, fadeOut: fx.fadeOut ? 0.6 : 0 })
  const pack = () => ({ name: $('packName').value.trim(), publisher: $('packPub').value.trim() })
  const videoSegStart = () => (audioFromVideo ? sel.start : videoStart)
  const fill = (r) => r.style.setProperty('--p', ((+r.value - +r.min) / (+r.max - +r.min || 1)) * 100 + '%')

  // ---------- status ----------
  function setStatus(text = '', type = 'info', action = null) {
    const s = $('status')
    s.className = 'status' + (type === 'ok' ? ' ok' : type === 'err' ? ' err' : '') + (!text && !action ? ' blank' : '')
    s.innerHTML = ''
    if (type === 'ok') s.insertAdjacentHTML('beforeend', icon('check', 16))
    if (type === 'err') s.insertAdjacentHTML('beforeend', icon('alert', 16))
    const span = document.createElement('span')
    span.textContent = text
    s.append(span)
    if (action) {
      const b = document.createElement('button')
      b.className = 'text-btn'
      b.textContent = action.label
      b.onclick = action.run
      s.append(b)
    }
    $('progress').classList.toggle('on', type === 'busy')
  }
  // o que falta para enviar (quando nada mais importante está na tela)
  function guide() {
    if (busy || sentOk) return
    $('send').disabled = !kind
    if (!kind) setStatus(audio ? T.needMedia : '')
    else if (!audio) setStatus(T.readySilent)
    else setStatus(T.ready)
  }

  // ---------- tema ----------
  function syncTheme() {
    const dark = ON_WA ? document.body?.classList.contains('dark') : matchMedia('(prefers-color-scheme: dark)').matches
    host.dataset.theme = dark ? 'dark' : 'light'
    colors = null
    drawWave()
  }
  let colors = null
  const css = (v) => (colors ??= getComputedStyle($('drawer')))?.getPropertyValue(v).trim()

  // ---------- pacote e estilo guardados ----------
  // padrão editável: vem preenchido (vai no EXIF mesmo sem mexer); se a pessoa apagar, fica apagado
  const PACK_DEFAULTS = { packName: T.packDefaultName, packPub: T.packDefaultPub }
  for (const id of ['packName', 'packPub']) {
    $(id).value = localStorage.getItem('figsom-' + id) ?? PACK_DEFAULTS[id]
    $(id).addEventListener('input', () => {
      localStorage.setItem('figsom-' + id, $(id).value)
      summaries()
    })
  }
  $('packReset').onclick = () => {
    for (const id of ['packName', 'packPub']) {
      $(id).value = PACK_DEFAULTS[id]
      localStorage.removeItem('figsom-' + id)
    }
    summaries()
  }
  function summaries() {
    const shape = T.shapes[view.shape] + (view.border ? ', contorno' : '')
    $('styleVal').textContent = shape + ' · ' + (cap.text ? `“${cap.text}”` : T.noCaption)
    const p = pack()
    $('packVal').textContent = [p.name || T.packDefault, p.publisher].filter(Boolean).join(' · ')
  }

  // ---------- prévia ----------
  const pvCanvas = $('preview')
  function frameAt(t) {
    if (kind === 'anim' && t != null) return animFrames[Math.floor(t * F.FPS) % animFrames.length]
    if (kind === 'video' && pv && pv.readyState >= 2) return pv
    return still
  }
  function redraw(t = null) {
    const img = frameAt(t)
    if (img) F.draw(pvCanvas, img, look())
  }
  let zoomShown = 0
  let badgeTimer = 0
  function syncView() {
    const pct = Math.round(view.zoom * 100) + '%'
    $('zoomIn').setAttribute('aria-label', `${T.zoomIn} (${pct})`)
    $('zoomOut').setAttribute('aria-label', `${T.zoomOut} (${pct})`)
    if (zoomShown && Math.abs(zoomShown - view.zoom) > 0.001) {
      // selo com o zoom atual por cima da prévia, some sozinho
      $('zoomBadge').textContent = pct
      $('zoomBadge').classList.add('on')
      clearTimeout(badgeTimer)
      badgeTimer = setTimeout(() => $('zoomBadge').classList.remove('on'), 900)
    }
    zoomShown = view.zoom
    const cover = still ? F.coverZoom(still, view.rot) : 1
    $('fit').setAttribute('aria-pressed', String(Math.abs(view.zoom - 1) < 0.01 && !view.x && !view.y))
    $('fill').setAttribute('aria-pressed', String(Math.abs(view.zoom - cover) < 0.01 && !view.x && !view.y && cover !== 1))
    $('flip').setAttribute('aria-pressed', String(view.flip))
    if (!playing) redraw()
  }
  const setZoom = (z) => ((view.zoom = clamp(z, 0.2, 6)), syncView())
  $('zoomIn').onclick = () => setZoom(view.zoom * 1.2)
  $('zoomOut').onclick = () => setZoom(view.zoom / 1.2)
  $('fit').onclick = () => (Object.assign(view, { zoom: 1, x: 0, y: 0 }), syncView())
  $('fill').onclick = () => still && (Object.assign(view, { zoom: F.coverZoom(still, view.rot), x: 0, y: 0 }), syncView())
  $('rotate').onclick = () => ((view.rot = (view.rot + 90) % 360), syncView())
  $('flip').onclick = () => ((view.flip = !view.flip), syncView())
  $('center').onclick = () => (Object.assign(view, { x: 0, y: 0 }), syncView())

  let drag = null
  pvCanvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }
    pvCanvas.setPointerCapture(e.pointerId)
  })
  pvCanvas.addEventListener('pointermove', (e) => {
    if (!drag) return
    const w = pvCanvas.clientWidth
    view.x = clamp(drag.vx + (e.clientX - drag.x) / w, -1.5, 1.5)
    view.y = clamp(drag.vy + (e.clientY - drag.y) / w, -1.5, 1.5)
    syncView()
  })
  pvCanvas.addEventListener('pointerup', () => (drag = null))
  pvCanvas.addEventListener('wheel', (e) => (e.preventDefault(), setZoom(view.zoom * Math.exp(-e.deltaY * 0.0015))), { passive: false })
  pvCanvas.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.1 : 0.02
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (moves[e.key]) {
      e.preventDefault()
      view.x = clamp(view.x + moves[e.key][0], -1.5, 1.5)
      view.y = clamp(view.y + moves[e.key][1], -1.5, 1.5)
      syncView()
    } else if (e.key === '+' || e.key === '=') setZoom(view.zoom * 1.1)
    else if (e.key === '-') setZoom(view.zoom / 1.1)
  })

  // estilo
  for (const b of $('shapeSeg').querySelectorAll('button'))
    b.onclick = () => {
      view.shape = b.dataset.shape
      for (const o of $('shapeSeg').querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b))
      // forma recortada com a imagem inteira cabendo deixa sobras vazias: preenche a forma
      if (view.shape !== 'square' && still && Math.abs(view.zoom - 1) < 0.01 && !view.x && !view.y) view.zoom = F.coverZoom(still, view.rot)
      summaries()
      syncView()
    }
  $('border').onclick = () => {
    view.border = !view.border
    $('border').setAttribute('aria-checked', String(view.border))
    summaries()
    redraw()
  }
  $('caption').addEventListener('input', () => ((cap.text = $('caption').value.trim()), summaries(), redraw()))
  for (const b of $('capSeg').querySelectorAll('button'))
    b.onclick = () => {
      cap.top = b.dataset.pos === 'top'
      for (const o of $('capSeg').querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b))
      redraw()
    }

  // ---------- vídeo ----------
  function clipSeconds() {
    if (audio) return seconds()
    const lo = Math.min(MIN_LEN, videoDur || MIN_LEN)
    const hi = Math.min(F.MAX_SECONDS, videoDur || F.MAX_SECONDS)
    return clamp(videoLen || Math.min(5, hi), lo, hi)
  }
  function seekPreview() {
    if (!pv || playing) return
    pv.currentTime = clamp(videoSegStart(), 0, Math.max(0, videoDur - 0.05))
  }
  function syncVideoControls() {
    const lenRow = $('vlenRow')
    const showLen = kind === 'video' && !audio && videoDur > MIN_LEN
    lenRow.hidden = !showLen
    if (showLen) {
      const min = Math.min(0.5, videoDur)
      const max = Math.min(F.MAX_SECONDS, videoDur)
      videoLen = clamp(videoLen || Math.min(5, max), min, max)
      $('vlen').min = String(min)
      $('vlen').max = String(max)
      $('vlen').value = String(videoLen)
      fill($('vlen'))
      $('vlenTxt').textContent = fmt(videoLen)
    }
    const row = $('vstartRow')
    const len = clipSeconds()
    row.hidden = !(kind === 'video' && !audioFromVideo && videoDur > len + 0.05)
    if (row.hidden) return
    const max = Math.max(0, videoDur - len)
    $('vstart').max = String(max)
    videoStart = clamp(videoStart, 0, max)
    $('vstart').value = String(videoStart)
    fill($('vstart'))
    $('vstartTxt').textContent = fmt(videoStart)
  }
  $('vstart').addEventListener('input', () => {
    videoStart = +$('vstart').value
    fill($('vstart'))
    $('vstartTxt').textContent = fmt(videoStart)
    seekPreview()
  })
  $('vlen').addEventListener('input', () => {
    videoLen = +$('vlen').value
    fill($('vlen'))
    $('vlenTxt').textContent = fmt(videoLen)
    syncVideoControls()
    seekPreview()
  })

  // ---------- forma de onda (barras como as de um áudio do WhatsApp) ----------
  const wave = $('wave')
  let bars = null
  const BAR = 3
  const GAP = 2
  const PAD = 10 // margem para as alças nas pontas não serem cortadas
  const WH = 80 // altura total
  const LAB = 17 // faixa de cima com os tempos das alças
  function sizeWave() {
    const w = wave.clientWidth
    if (!w) return
    const dpr = devicePixelRatio || 1
    wave.width = Math.round(w * dpr)
    wave.height = Math.round(WH * dpr)
    bars = audio ? F.peaks(audio, Math.max(20, Math.floor((w - 2 * PAD) / (BAR + GAP)))) : null
    drawWave()
  }
  new ResizeObserver(sizeWave).observe(wave)
  function drawWave(playT = null) {
    if (!audio || !bars || !wave.width) return
    const g = wave.getContext('2d')
    const dpr = devicePixelRatio || 1
    const W = wave.width / dpr
    const IW = W - 2 * PAD
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, W, WH)
    const dur = audio.duration
    const xs = PAD + (sel.start / dur) * IW
    const xe = PAD + (sel.end / dur) * IW
    // a área das barras fica abaixo da faixa dos tempos
    g.translate(0, LAB)
    const H = WH - LAB
    g.fillStyle = css('--hover')
    g.beginPath()
    g.roundRect(xs, 0, xe - xs, H, 6)
    g.fill()
    const n = bars.length / 2
    let peak = 0.0001
    for (let i = 0; i < bars.length; i++) peak = Math.max(peak, Math.abs(bars[i]))
    const on = css('--accent')
    const off = css('--line-strong')
    const playX = playT != null ? PAD + ((sel.start + playT) / dur) * IW : null
    for (let i = 0; i < n; i++) {
      const x = PAD + i * (BAR + GAP)
      const amp = Math.max(Math.abs(bars[i * 2]), Math.abs(bars[i * 2 + 1])) / peak
      const h = Math.max(3, amp * (H - 14))
      const inside = x + BAR > xs && x < xe
      g.globalAlpha = inside && playX != null && x > playX ? 0.55 : 1
      g.fillStyle = inside ? on : off
      g.beginPath()
      g.roundRect(x, (H - h) / 2, BAR, h, 1.5)
      g.fill()
    }
    g.globalAlpha = 1
    if (playX != null) {
      g.fillStyle = css('--text')
      g.fillRect(playX - 1, 3, 2, H - 6)
    }
    // alças: linha cheia + aba de pegar com dois traços, como no corte do CapCut
    const grip = css('--btn-ink')
    for (const x of [xs, xe]) {
      g.fillStyle = on
      g.fillRect(x - 1, 0, 2, H)
      g.beginPath()
      g.roundRect(x - 6, H / 2 - 15, 12, 30, 5)
      g.fill()
      g.fillStyle = grip
      g.fillRect(x - 2.5, H / 2 - 6, 1.5, 12)
      g.fillRect(x + 1, H / 2 - 6, 1.5, 12)
    }
    // tempos em cima de cada alça (presos às bordas; afastados quando o trecho é curto)
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.font = `500 11.5px ${css('--font')}`
    g.textBaseline = 'top'
    g.fillStyle = css('--muted')
    const a = fmt(sel.start)
    const b = fmt(sel.end)
    const wa = g.measureText(a).width
    const wb = g.measureText(b).width
    let ax = clamp(xs - wa / 2, 2, W - wa - 2)
    let bx = clamp(xe - wb / 2, 2, W - wb - 2)
    if (bx < ax + wa + 6) {
      const mid = (xs + xe) / 2
      ax = clamp(mid - wa - 3, 2, W - wa - wb - 8)
      bx = ax + wa + 6
    }
    g.fillText(a, ax, 1)
    g.fillText(b, bx, 1)
  }
  function syncSel() {
    if (!audio) return
    $('selTxt').textContent = fmt(seconds())
    $('lenTxt').textContent = `${T.of} ${fmt(audio.duration)}`
    $('selLive').textContent = `${fmt(sel.start)} – ${fmt(sel.end)}`
    drawWave()
    syncVideoControls()
    seekPreview()
  }
  function setSel(start, end) {
    const dur = audio.duration
    const len = clamp(end - start, Math.min(MIN_LEN, dur), Math.min(F.MAX_SECONDS, dur))
    sel.start = clamp(start, 0, dur - len)
    sel.end = sel.start + len
    syncSel()
  }
  let waveDrag = null
  const waveT = (e) => {
    const r = wave.getBoundingClientRect()
    return clamp((e.clientX - r.left - PAD) / (r.width - 2 * PAD), 0, 1) * audio.duration
  }
  const nearPx = () => 12 * (audio.duration / (wave.getBoundingClientRect().width - 2 * PAD))
  wave.addEventListener('pointerdown', (e) => {
    if (!audio) return
    stopPlay()
    const t = waveT(e)
    if (Math.abs(t - sel.start) < nearPx()) waveDrag = { mode: 'start' }
    else if (Math.abs(t - sel.end) < nearPx()) waveDrag = { mode: 'end' }
    else if (t > sel.start && t < sel.end) waveDrag = { mode: 'move', off: t - sel.start }
    else {
      setSel(t, t + seconds())
      waveDrag = { mode: 'move', off: 0 }
    }
    wave.setPointerCapture(e.pointerId)
  })
  wave.addEventListener('pointermove', (e) => {
    if (!audio) return
    const t = waveT(e)
    if (!waveDrag) {
      wave.style.cursor = Math.abs(t - sel.start) < nearPx() || Math.abs(t - sel.end) < nearPx() ? 'ew-resize' : t > sel.start && t < sel.end ? 'grab' : 'pointer'
      return
    }
    if (waveDrag.mode === 'start') {
      sel.start = clamp(t, Math.max(0, sel.end - F.MAX_SECONDS), sel.end - MIN_LEN)
      syncSel()
    } else if (waveDrag.mode === 'end') {
      sel.end = clamp(t, sel.start + MIN_LEN, Math.min(audio.duration, sel.start + F.MAX_SECONDS))
      syncSel()
    } else setSel(t - waveDrag.off, t - waveDrag.off + seconds())
  })
  wave.addEventListener('pointerup', () => (waveDrag = null))
  wave.addEventListener('keydown', (e) => {
    if (!audio || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    const d = e.key === 'ArrowRight' ? 0.1 : -0.1
    if (e.shiftKey) setSel(sel.start, sel.end + d)
    else setSel(sel.start + d, sel.end + d)
  })

  $('gain').addEventListener('input', () => {
    fx.gain = +$('gain').value
    fill($('gain'))
    $('gainTxt').textContent = Math.round(fx.gain * 100) + '%'
  })
  for (const id of ['fadeIn', 'fadeOut'])
    $(id).onclick = () => {
      fx[id] = !fx[id]
      $(id).setAttribute('aria-pressed', String(fx[id]))
    }

  // ---------- carregar arquivos ----------
  function showSound() {
    const has = !!audio
    $('dropSound').hidden = has
    $('soundEditor').hidden = !has
    $('soundChip').hidden = !has
    $('replaceSound').hidden = !has
    $('clearSound').hidden = !has
    $('useVideoSound').hidden = has || !(kind === 'video' && videoHasSound)
    $('soundName').textContent = audioFromVideo ? T.videoSound : soundName
    if (has) requestAnimationFrame(sizeWave)
  }
  function showMedia() {
    const has = !!kind
    pvCanvas.hidden = !has
    $('stage').classList.toggle('empty', !has)
    $('dropMedia').hidden = has
    $('mediaActions').hidden = !has
    $('pitch').hidden = has
    $('imgTools').hidden = !has
  }

  async function decodeSound(file, fromVideo) {
    try {
      const buf = await F.decodeAudio(file)
      audio = buf
      audioFromVideo = fromVideo
      soundName = fromVideo ? '' : file.name
      sel.start = 0
      sel.end = Math.min(5, buf.duration, F.MAX_SECONDS)
      return true
    } catch {
      return false
    }
  }

  async function loadMedia(file) {
    if (!file) return
    stopPlay()
    sentOk = false
    setStatus(T.opening, 'busy')
    try {
      let nextStill = null
      let nextFrames = null
      let nextKind
      let info = null
      if (file.type.startsWith('video/')) {
        nextKind = 'video'
        info = await F.videoStill(file, 0.5)
        nextStill = info.still
      } else {
        nextFrames = await F.imageFrames(file).catch(() => null)
        nextKind = nextFrames ? 'anim' : 'image'
        nextStill = nextFrames ? nextFrames[0] : await createImageBitmap(file)
      }
      if (pv) URL.revokeObjectURL(pv.src)
      pv = null
      mediaFile = file
      kind = nextKind
      still = nextStill
      animFrames = nextFrames
      videoHasSound = false
      if (audioFromVideo) (audio = null), (audioFromVideo = false)
      if (kind === 'video') {
        videoDur = info.duration
        videoStart = 0
        videoLen = Math.min(5, videoDur, F.MAX_SECONDS)
        pv = document.createElement('video')
        pv.muted = true
        pv.preload = 'auto'
        pv.src = URL.createObjectURL(file)
        pv.addEventListener('seeked', () => !playing && redraw())
        pv.addEventListener('loadeddata', () => seekPreview(), { once: true })
        // vídeo com som e nenhum som escolhido: usa o do próprio vídeo
        if (!audio) videoHasSound = await decodeSound(file, true)
        else videoHasSound = true // não decodifica à toa; se o vídeo for mudo, o botão "usar o som do vídeo" avisa
      }
      Object.assign(view, { zoom: 1, x: 0, y: 0, rot: 0, flip: false })
      zoomShown = 0 // mídia nova não mostra o selo de zoom
      showMedia()
      showSound()
      syncView()
      syncSel()
      syncVideoControls()
      if (kind === 'video' && !audio) setStatus(T.videoInfo(fmt(videoDur)) + ' ' + T.noVideoSound)
      else {
        setStatus('')
        guide()
        if (kind === 'anim') setStatus(T.animInfo(animFrames.length) + ' ' + (audio ? T.ready : T.readySilent))
        if (kind === 'video') setStatus(T.videoInfo(fmt(videoDur)) + ' ' + T.ready)
      }
      $('send').disabled = !kind
      pvCanvas.focus({ preventScroll: true })
    } catch {
      setStatus(T.badMedia, 'err')
    }
  }

  async function loadSound(file) {
    if (!file) return
    stopPlay()
    sentOk = false
    setStatus(T.opening, 'busy')
    if (await decodeSound(file, false)) {
      showSound()
      syncSel()
      setStatus('')
      guide()
    } else setStatus(T.badSound, 'err')
  }

  function clearSound() {
    if (kind === 'video' && audioFromVideo) {
      videoStart = clamp(sel.start, 0, Math.max(0, videoDur - MIN_LEN))
      videoLen = clamp(seconds(), Math.min(MIN_LEN, videoDur), Math.min(F.MAX_SECONDS, videoDur))
    }
    stopPlay()
    sentOk = false
    audio = null
    audioFromVideo = false
    soundName = ''
    showSound()
    syncVideoControls()
    guide()
  }
  function removeMedia() {
    stopPlay()
    sentOk = false
    if (pv) URL.revokeObjectURL(pv.src)
    pv = mediaFile = still = animFrames = null
    kind = null
    videoDur = videoStart = videoLen = 0
    videoHasSound = false
    if (audioFromVideo) {
      audio = null
      audioFromVideo = false
      soundName = ''
    }
    showMedia()
    showSound()
    syncVideoControls()
    guide()
    $('dropMedia').focus({ preventScroll: true })
  }
  $('dropMedia').onclick = () => $('mediaInput').click()
  $('replaceMedia').onclick = () => $('mediaInput').click()
  $('removeMedia').onclick = removeMedia
  $('dropSound').onclick = () => $('soundInput').click()
  $('replaceSound').onclick = () => $('soundInput').click()
  $('mediaInput').onchange = () => (loadMedia($('mediaInput').files[0]), ($('mediaInput').value = ''))
  $('soundInput').onchange = () => (loadSound($('soundInput').files[0]), ($('soundInput').value = ''))
  $('removeSound').onclick = clearSound
  $('clearSound').onclick = clearSound
  $('useVideoSound').onclick = async () => {
    if (mediaFile && (await decodeSound(mediaFile, true))) {
      showSound()
      syncSel()
      guide()
    } else {
      videoHasSound = false
      showSound()
      setStatus(T.noVideoSound, 'err')
    }
  }

  // arrastar arquivos para a gaveta: imagem/vídeo vira mídia, áudio vira som
  const drawer = $('drawer')
  let dragDepth = 0
  drawer.addEventListener('dragenter', (e) => {
    if (![...(e.dataTransfer?.types || [])].includes('Files')) return
    e.preventDefault()
    dragDepth++
    drawer.classList.add('dragging')
  })
  drawer.addEventListener('dragover', (e) => e.preventDefault())
  drawer.addEventListener('dragleave', () => --dragDepth <= 0 && ((dragDepth = 0), drawer.classList.remove('dragging')))
  drawer.addEventListener('drop', (e) => {
    e.preventDefault()
    dragDepth = 0
    drawer.classList.remove('dragging')
    routeFiles([...e.dataTransfer.files], e.target)
  })
  function routeFiles(files, target) {
    const towardsSound = target && $('dropSound').contains(target)
    for (const f of files) {
      if (f.type.startsWith('audio/') || (towardsSound && f.type.startsWith('video/'))) loadSound(f)
      else if (f.type.startsWith('image/') || f.type.startsWith('video/')) loadMedia(f)
    }
  }
  // Ctrl+V com a gaveta aberta: imagem copiada vira a mídia
  document.addEventListener('paste', (e) => {
    if (!drawer.classList.contains('open')) return
    const inText = e.composedPath().some((n) => n instanceof HTMLInputElement && n.type === 'text')
    const files = [...(e.clipboardData?.files || [])]
    if (inText || !files.length) return
    e.preventDefault()
    e.stopPropagation()
    routeFiles(files)
  }, true)

  // ---------- prévia com som ----------
  function stopPlay() {
    if (!playing) return
    cancelAnimationFrame(playing.raf)
    try {
      playing.src?.stop()
    } catch {}
    playing.ctx.close()
    pv?.pause()
    playing = null
    $('play').innerHTML = icon('play', 18)
    $('play').setAttribute('aria-label', T.play)
    $('play').title = T.play
    drawWave()
    seekPreview()
    redraw()
  }
  function togglePlay() {
    if (playing) return stopPlay()
    if (!audio) return
    const ctx = new AudioContext()
    const len = seconds()
    const t0 = ctx.currentTime + 0.05
    const src = ctx.createBufferSource()
    src.buffer = audio
    F.fxChain(ctx, src, len, fxNow(), t0).connect(ctx.destination)
    src.start(t0, sel.start, len)
    if (pv) {
      pv.currentTime = videoSegStart()
      pv.play().catch(() => {})
    }
    playing = { ctx, src, raf: 0 }
    $('play').innerHTML = icon('stop', 18)
    $('play').setAttribute('aria-label', T.stop)
    $('play').title = T.stop
    const tick = () => {
      const t = ctx.currentTime - t0
      if (t >= len) return stopPlay()
      redraw(Math.max(0, t))
      drawWave(Math.max(0, t))
      playing.raf = requestAnimationFrame(tick)
    }
    playing.raf = requestAnimationFrame(tick)
  }
  $('play').onclick = togglePlay

  // ---------- gerar, baixar, enviar ----------
  async function build() {
    if (!kind) throw new Error(T.needMedia)
    const s = clipSeconds()
    let img
    if (kind === 'video') img = await F.animatedWebp(await F.videoFrames(mediaFile, videoSegStart(), s), look(), pack())
    else if (kind === 'anim') img = await F.animatedWebp(animFrames, look(), pack())
    else img = await F.staticWebp(still, look(), pack())
    const ogg = audio ? await F.makeOgg(audio, sel.start, s, fxNow()) : null
    return { img, ogg, seconds: audio ? s : 0 }
  }
  function save(blob, name) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
  }
  async function run(fn) {
    if (busy) return
    stopPlay()
    busy = true
    $('send').disabled = $('download').disabled = true
    try {
      await fn()
    } catch (e) {
      console.error('[figurinha-com-som]', e)
      setStatus(T.failed(e?.message || String(e)), 'err')
    } finally {
      busy = false
      $('download').disabled = false
      $('send').disabled = !kind
    }
  }
  function download() {
    run(async () => {
      setStatus(T.generating, 'busy')
      const { img, ogg } = await build()
      save(img.webp, 'figurinha.webp')
      if (ogg) save(ogg, 'som.ogg')
      setStatus(
        ogg
          ? T.downloaded(Math.round(img.webp.size / 1024), img.side, img.animated, Math.round(ogg.size / 1024))
          : T.downloadedSilent(Math.round(img.webp.size / 1024), img.side, img.animated),
        'ok'
      )
    })
  }
  $('download').onclick = download

  const chatName = (c) => c?.formattedTitle || c?.name || c?.contact?.name || 'esta conversa'
  function send() {
    run(async () => {
      if (!ON_WA) throw new Error(T.outsideSend)
      const missing = F.missingModules()
      if (missing.length) throw new Error(T.waChanged(missing.join(', ')))
      const chat = F.activeChat() // a conversa da hora do envio
      if (!chat?.contact) throw new Error(T.noChat)
      const to = chatName(chat)
      setStatus(T.generating, 'busy')
      const { img, ogg, seconds: s } = await build()
      setStatus(T.sending(to), 'busy')
      await F.sendSoundSticker(chat, img, ogg, s)
      sentOk = true
      setStatus(T.sent(to), 'ok', { label: T.another, run: reset })
    })
  }
  // fora do WhatsApp o botão principal baixa os arquivos (não promete um envio impossível)
  const primary = () => (ON_WA ? send() : download())
  $('send').onclick = primary
  if (!ON_WA) {
    $('send').innerHTML = icon('download', 26)
    $('send').classList.add('dl')
    $('send').setAttribute('aria-label', T.download)
    $('send').title = T.download
  }

  // nova figurinha: limpa mídia e som, mantém estilo e pacote
  function reset() {
    stopPlay()
    if (pv) URL.revokeObjectURL(pv.src)
    pv = mediaFile = still = animFrames = audio = null
    kind = null
    videoDur = videoStart = videoLen = 0
    audioFromVideo = videoHasSound = false
    soundName = ''
    sentOk = false
    showMedia()
    showSound()
    syncVideoControls()
    setStatus('')
    guide()
    $('dropMedia').focus()
  }

  // ---------- destinatário (atualiza se a pessoa trocar de conversa com a gaveta aberta) ----------
  let shownChat // conversa cujo avatar está na tela (evita piscar a cada segundo)
  function syncRecipient() {
    const to = $('to')
    if (!ON_WA) {
      to.classList.add('warn')
      $('avatar').innerHTML = icon('download', 20)
      $('toLabel').textContent = T.outsideLabel
      $('toName').textContent = T.outsideWa
      return
    }
    const chat = F.activeChat()
    const name = chat ? chatName(chat) : ''
    to.classList.toggle('warn', !chat)
    $('toName').textContent = chat ? name : T.openChat
    if (chat === shownChat) return
    shownChat = chat
    const av = $('avatar')
    if (!chat) return void (av.innerHTML = icon('alert', 20))
    av.innerHTML = icon('person', 28)
    // foto da conversa, se o WhatsApp já tiver carregado a miniatura
    const thumb = chat.contact?.profilePicThumb || chat.contact?.profilePicThumbObj
    const src = thumb?.eurl || thumb?.img || thumb?.imgFull
    if (typeof src === 'string' && /^https:/.test(src)) {
      const img = new Image()
      img.alt = ''
      img.referrerPolicy = 'no-referrer'
      img.onload = () => shownChat === chat && av.replaceChildren(img)
      img.src = src
    }
  }
  let recipientTimer = 0

  // ---------- abrir / fechar ----------
  function open() {
    syncTheme()
    syncRecipient()
    summaries()
    drawer.classList.add('open')
    drawer.setAttribute('aria-hidden', 'false')
    $('fab').classList.add('hide')
    clearInterval(recipientTimer)
    recipientTimer = setInterval(syncRecipient, 1000)
    if (ON_WA) {
      const missing = F.missingModules()
      if (missing.length) setStatus(T.waChanged(missing.join(', ')), 'err')
      else guide()
    } else guide()
    requestAnimationFrame(() => (kind ? pvCanvas : $('dropMedia')).focus({ preventScroll: true }))
  }
  function close() {
    stopPlay()
    clearInterval(recipientTimer)
    drawer.classList.remove('open')
    drawer.setAttribute('aria-hidden', 'true')
    $('fab').classList.remove('hide')
    $('fab').focus({ preventScroll: true })
  }
  $('fab').onclick = open
  $('close').onclick = close

  // teclado: o WhatsApp captura o teclado da página inteira, então as teclas param aqui
  for (const t of ['keydown', 'keypress', 'keyup'])
    host.addEventListener(t, (e) => {
      e.stopPropagation()
      if (t !== 'keydown') return
      const el = e.composedPath()[0]
      const typing = el instanceof HTMLInputElement && el.type === 'text'
      if (e.key === 'Escape') close()
      else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !$('send').disabled) (e.preventDefault(), primary())
      else if (e.key === ' ' && !typing && !(el instanceof HTMLButtonElement) && audio) (e.preventDefault(), togglePlay())
    })

  for (const r of root.querySelectorAll('input[type=range]')) fill(r)
  const mount = () => {
    document.body.append(host)
    syncTheme()
    if (ON_WA) new MutationObserver(syncTheme).observe(document.body, { attributes: true, attributeFilter: ['class'] })
    else matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme)
  }
  document.body ? mount() : addEventListener('DOMContentLoaded', mount)
  window.__figSom = { open, close }
})()
