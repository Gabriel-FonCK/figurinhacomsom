# Como funciona

Uma figurinha com som do WhatsApp é uma figurinha WebP comum com um áudio Opus junto. O WhatsApp recebe as duas mídias separadas, e a mensagem de figurinha aponta para o áudio. Todo o código está em [`extension/lib.js`](../extension/lib.js).

## 1. O som: Ogg/Opus

1. `decodeAudio` lê o arquivo (MP3, WAV, M4A, o som de um vídeo) com o `AudioContext` do navegador.
2. `renderClip` corta o trecho escolhido, até 10 segundos, num `OfflineAudioContext` de 1 canal a 48 kHz. O canal único faz a mistura para mono, e o volume e as entradas e saídas suaves entram aqui (`fxChain`). A prévia do painel usa a mesma cadeia, então o que você ouve é o que vai.
3. `opusPackets` codifica com o `AudioEncoder` do WebCodecs: Opus, 48 kbps, quadros de 20 ms.
4. O WebCodecs entrega pacotes Opus soltos, sem contêiner. `oggOpus` monta o arquivo Ogg à mão, seguindo a RFC 3533 (páginas Ogg, CRC, lacing) e a RFC 7845 (cabeçalhos `OpusHead` e `OpusTags`, granule em amostras de 48 kHz).

Resultado: um `som.ogg` de 20 a 60 KB.

## 2. A imagem: WebP 512×512

1. `draw` desenha num canvas de 512×512 com enquadramento, zoom, rotação, espelho, forma (quadrado, arredondado ou redondo), contorno branco e legenda.
2. **Figurinha estática:** `canvas.toBlob('image/webp')`, baixando a qualidade até caber em 100 KB.
3. **Figurinha animada:** o Chrome não gera WebP animado, então a extensão monta o contêiner RIFF à mão. Cada quadro vira um WebP de um quadro só. Dele saem só os dados de imagem, que entram num chunk `ANMF`, e os chunks `VP8X` e `ANIM` vão na frente. São 10 quadros por segundo. Se passar de 500 KB, `animatedWebp` reduz qualidade e tamanho e, por fim, o número de quadros.
4. Os quadros vêm de `videoFrames` (toca o vídeo mudo e captura com `requestVideoFrameCallback`) ou de `imageFrames` (GIF, WebP ou PNG animado, pelo `ImageDecoder`).

## 3. O pacote: EXIF

O nome do pacote e o autor que aparecem quando alguém toca na figurinha ficam num chunk `EXIF` do WebP. `packExif` monta um TIFF little-endian com uma entrada só, a tag `0x5741`, que aponta para um JSON:

```json
{ "sticker-pack-id": "…", "sticker-pack-name": "Criado com figurinhacomsom-fonck.vercel.app", "sticker-pack-publisher": "Gabriel FonCK", "emojis": [] }
```

## 4. O envio: módulos do próprio WhatsApp Web

A extensão roda no mesmo contexto da página (`"world": "MAIN"` no manifest) e usa os módulos internos do WhatsApp Web, pelos nomes em `MODULES`:

1. `waUpload` entrega cada arquivo ao WhatsApp: calcula o hash (`WAWebCryptoCalculateFilehash`), cria o objeto de mídia (`WAWebMediaStorage`, `WAWebMediaObject`) e sobe com `WAWebMediaMmsV4Upload`. É o WhatsApp que cifra e devolve `directPath` e `mediaKey`, como faz com qualquer mídia.
2. O áudio sobe primeiro, como `audio`. A figurinha sobe como `sticker`.
3. `sendSoundSticker` cria um `StickerModel` com os dados da figurinha e um campo `stickerAudio` com os dados do áudio e a duração. Depois chama `sendStickerToChat` na conversa aberta.

Nenhum servidor intermediário: a extensão só fala com o WhatsApp Web que já está aberto na aba.

## Quando quebra

Os nomes dos módulos mudam quando o WhatsApp atualiza. `missingModules()` lista os que sumiram, e o painel mostra o aviso. Para achar os nomes novos, use o comando no README e troque a lista `MODULES`.
