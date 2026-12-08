<p align="center">
  <img src="extension/icons/icon-128.png" width="96" height="96" alt="">
</p>

<h1 align="center">Figurinha com som</h1>

<p align="center">
  Extensão do Chrome que cria e envia figurinhas com som pelo WhatsApp Web.<br>
  Grátis, sem limite, sem cadastro. Tudo é gerado no seu navegador.
</p>

<p align="center">
  <a href="https://figurinhacomsom-fonck.vercel.app"><b>Baixar e ver o tutorial</b></a> ·
  <a href="https://github.com/Gabriel-FonCK/figurinhacomsom/releases/latest">Última versão</a> ·
  <a href="PRIVACY.md">Privacidade</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-25d366" alt="Licença MIT"></a>
  <a href="https://github.com/Gabriel-FonCK/figurinhacomsom/releases/latest"><img src="https://img.shields.io/github/v/release/Gabriel-FonCK/figurinhacomsom?label=vers%C3%A3o&color=00a884" alt="Versão"></a>
</p>

<!-- GIF da figurinha tocando: docs/media/demo.gif (entra depois da gravação do tutorial) -->

## Por que existe

Meu celular não estava no beta das figurinhas com som. O pessoal mandando no grupo e eu só ouvindo. As extensões que encontrei cobravam por crédito, então fiz a minha e deixei o código aberto.

## Instalar

O Chrome só instala direto extensões da Chrome Web Store. Fora dela, a instalação é pelo modo do desenvolvedor, e leva um minuto:

1. Baixe o `figurinha-com-som.zip` no [site](https://figurinhacomsom-fonck.vercel.app) ou na [última Release](https://github.com/Gabriel-FonCK/figurinhacomsom/releases/latest).
2. Extraia o zip (botão direito, "Extrair tudo"). Vai aparecer a pasta `figurinha-com-som`, com o `manifest.json` logo dentro dela.
3. Abra `chrome://extensions` e ligue **Modo do desenvolvedor**, no canto superior direito.
4. Clique em **Carregar sem compactação** e escolha a pasta `figurinha-com-som`.
5. Abra ou recarregue o [WhatsApp Web](https://web.whatsapp.com). O botão verde redondo aparece no canto inferior direito.

Funciona também no Edge (`edge://extensions`) e no Brave (`brave://extensions`). Não guarde a pasta na de Downloads se costuma limpá-la: se ela sumir, a extensão para.

## Usar

1. Abra a conversa e clique no botão verde redondo (ou no ícone da extensão).
2. Solte uma imagem, GIF ou vídeo na gaveta. O áudio é opcional (até 10 s): vídeo sem outro áudio usa o próprio som, e dá para clicar em **Remover** no vídeo ou no som a qualquer momento para enviar uma figurinha muda. Também dá para colar uma imagem com Ctrl+V.
3. Confira o destinatário no rodapé e envie (botão verde ou Ctrl+Enter).

Ajustes opcionais:
- **Imagem:** arrastar para enquadrar, zoom, ajustar ou preencher, girar, espelhar.
- **Som:** cortar na forma de onda, volume de 0 a 200%, entrada e saída suaves. Espaço toca a prévia.
- **Estilo:** quadrado, arredondado ou redondo, contorno branco e legenda.
- **Pacote:** nome e autor que aparecem quando alguém toca na figurinha. Vem com "Criado com figurinhacomsom-fonck.vercel.app" e "Gabriel FonCK", e você pode trocar ou apagar.
- **Baixar:** gera `figurinha.webp` e `som.ogg` sem enviar nada.

## Como funciona

A figurinha com som é uma figurinha WebP comum que leva junto um áudio Opus. A extensão:

1. converte o áudio para Ogg/Opus mono a 48 kHz, até 10 segundos (WebCodecs);
2. monta a figurinha WebP 512×512, estática até 100 KB ou animada até 500 KB, com o nome do pacote no EXIF;
3. entrega os dois ao próprio WhatsApp Web, que cifra, sobe e envia como faria com qualquer figurinha.

Os detalhes estão em [docs/como-funciona.md](docs/como-funciona.md).

## Privacidade

A extensão não tem servidor, não coleta dados e não manda nada para lugar nenhum além do próprio WhatsApp, quando você clica em enviar. Ela só roda em `web.whatsapp.com`. Leia o [PRIVACY.md](PRIVACY.md).

## Riscos

O envio usa módulos internos do WhatsApp Web, que não são uma API oficial. Use para mandar figurinhas uma a uma, como você mandaria à mão. Nunca use para envio em massa. Quando o WhatsApp atualiza, o envio pode quebrar até sair uma versão nova da extensão. O painel avisa quando isso acontece, e o botão **Baixar** continua funcionando.

## Estrutura do repositório

| Pasta | O que tem |
|---|---|
| `extension/` | a extensão (manifest, painel, codificadores, ícones). É o que vai no zip. |
| `dev/` | páginas de teste: `panel.html` mostra o painel fora do WhatsApp, `test.html` testa os codificadores |
| `site/` | o site figurinhacomsom-fonck.vercel.app |
| `scripts/build-zip.mjs` | gera o zip da extensão, sem dependências |
| `docs/` | documentação técnica e o brief do site |
| `.github/workflows/release.yml` | a cada tag `v*`, gera o zip e cria a Release |

Para gerar o zip: `node scripts/build-zip.mjs` (sai em `site/public/download/figurinha-com-som.zip`).

Para ver o painel sem o WhatsApp: na pasta acima do repositório, rode `python -m http.server 8765` e abra `http://localhost:8765/figurinha-com-som/dev/panel.html?wa&demo`. Os parâmetros estão no topo de `dev/panel.html`.

### Quando o WhatsApp atualizar e o envio quebrar

No console do WhatsApp Web:

```js
Object.keys(require('__debug').modulesMap).filter(n => /Sticker|MediaMmsV4|Filehash|MediaObject|MediaStorage/.test(n))
```

Depois troque os nomes em `MODULES`, dentro de `extension/lib.js`. Pull requests são bem-vindos.

## Aviso

Projeto independente, sem vínculo com o WhatsApp ou a Meta. WhatsApp é marca da Meta Platforms, Inc.

## Licença

[MIT](LICENSE) · by fonck ([Gabriel FonCK](https://github.com/Gabriel-FonCK))
