# Relatório do Antigravity: site Figurinha com som

## Resumo
O site estático da extensão Figurinha com som foi concluído em `site/` com Astro, TypeScript, CSS próprio com tokens em `site/DESIGN.md`, fontes self-hosted (`@fontsource/bricolage-grotesque` e `@fontsource/inter`) e `@vercel/analytics` sem cookies. O hero traz a conversa interativa com a figurinha animada do Siu (`siu-figurinha.webp`) e áudio `siu-som.ogg` (com cópia `.m4a` para Safari) tocando exclusivamente ao clique. O tutorial de instalação em 5 passos combina abas `Chrome | Edge | Brave`, botão de copiar endereço sem deslocamento de layout, checklist salvo em `localStorage`, prints reais da página `chrome://extensions` com a extensão carregada e acordeão para erros comuns. A demonstração do exemplo do Siu exibe 5 vídeos curtos em WebM gravados no painel real (`dev/panel.html`), com pôster em WebP, `preload="none"`, botão de pausa e pausa automática fora da tela ou sob `prefers-reduced-motion`.

## Como rodar
Na pasta `site/`:

```powershell
npm install
npm run dev
```

Para gerar o `.zip` da extensão (`site/public/download/figurinha-com-som.zip`) e o build estático em `site/dist/`:

```powershell
cd site
npm run build
```

Para pré-visualizar o build gerado:

```powershell
cd site
npm run preview
```

## Arquivos criados ou alterados
- `site/DESIGN.md` — documentação do sistema visual, tokens de cor/tipografia/movimento e superfícies do navegador.
- `site/package.json` — scripts `predev` e `prebuild` executando `node ../scripts/build-zip.mjs`, dependências Astro, `@fontsource` e `@vercel/analytics`.
- `site/astro.config.mjs` — saída estática (`output: 'static'`) com URL canônica `https://figurinhacomsom-fonck.vercel.app`.
- `site/tsconfig.json` — configuração TypeScript padrão do Astro.
- `site/src/utils/release.ts` — leitura em build da versão em `extension/manifest.json` e do tamanho real em KB de `site/public/download/figurinha-com-som.zip`.
- `site/src/styles/tokens.css` — tokens de superfície, tinta, acento verde, palco escuro e variáveis de movimento (`emil` + `transitions-dev`).
- `site/src/styles/global.css` — estilos globais, botões, foco visível, `scrollbar-color`, `caret-color`, coreografia de entrada do hero e classes `t-tabs`, `t-acc`, `t-check` e `t-icon-swap` com `prefers-reduced-motion`.
- `site/src/layouts/BaseLayout.astro` — `<head>` com `lang="pt-BR"`, Open Graph, Twitter Card, ícones, cabeçalho fixo responsivo e `@vercel/analytics` (`track('download')`).
- `site/src/pages/index.astro` — página principal reunindo todas as seções da seção 7 do brief.
- `site/src/pages/privacidade.astro` — página `/privacidade` espelhando `PRIVACY.md`.
- `site/src/components/Hero.astro` — título, CTAs com tamanho real do zip, fatos em uma linha e conversa interativa `Grupo da Firma` com `siu-figurinha.webp` e áudio sob clique.
- `site/src/components/Story.astro` — história em primeira pessoa em três frases com assinatura `Gabriel FonCK` (`by fonck`).
- `site/src/components/InstallTutorial.astro` — tutorial em 5 passos com abas `Chrome | Edge | Brave` acessíveis por teclado, checklist persistente em `localStorage`, aviso para WinRAR/7-Zip, prints anotados e acordeão de 3 erros comuns.
- `site/src/components/MakingOfSiu.astro` — passo a passo com 5 vídeos WebM reais do painel (`preload="none"` + pôster), vídeo original mudo (`siu-original-mudo.mp4`) e espaço reservado marcado para o print/vídeo do celular.
- `site/src/components/Features.astro` — grade com 6 recursos tirados do `CHANGELOG.md`.
- `site/src/components/HowItWorks.astro` — diagrama HTML/SVG em 3 etapas mostrando que nada passa por servidor.
- `site/src/components/Faq.astro` — acordeão com 7 perguntas frequentes.
- `site/src/components/Footer.astro` — assinatura `by fonck`, links (GitHub, Releases, Licença MIT, `/privacidade`, espaço reservado de LinkedIn), créditos de `CREDITOS.md` e aviso de não afiliação à Meta.
- `site/src/content/textos.md` — catálogo completo de textos revisados com a skill `humanizer`.
- `site/src/assets/prints/chrome-passo-4-modo-dev.webp` — captura real em português de `chrome://extensions` antes de ligar o Modo do desenvolvedor.
- `site/src/assets/prints/chrome-passo-5-carregar.webp` — captura real em português de `chrome://extensions` com o botão `Carregar sem compactação` e o cartão `Figurinha com som` 1.0.0 carregado.
- `site/src/assets/prints/painel-launcher.webp` — captura simulada limpa mostrando o botão verde redondo da extensão no canto inferior direito da conversa.
- `site/public/media/tutorial/passo-1-soltar.webm` a `passo-5-enviar.webm` e `passo-1-poster.webp` a `passo-5-poster.webp` — 5 vídeos curtos mudos gravados do painel real (`dev/panel.html`) com o vídeo `siu.mp4`.
- `site/public/og.png` — imagem Open Graph/LinkedIn (`1200×630`) alinhada ao Hero.
- `docs/media/prints-site/` — capturas finais em WebP de aceite (`hero-360.webp`, `hero-768.webp`, `hero-1440.webp`, `site-360.webp`, `site-768.webp`, `site-1440.webp`, `privacidade-1440.webp`).
- `docs/RELATORIO-ANTIGRAVITY.md` — este relatório.

## Decisões
- **Paleta editorial clara (`#FAF9F6`) com palco escuro (`#0B141A`) no hero:** a extensão vive dentro do WhatsApp Web, mas o site funciona melhor como manual claro de leitura longa para quem está instalando a extensão pela primeira vez, reservando o fundo escuro de conversa para destacar a figurinha do Siu no hero e no print do LinkedIn.
- **Tipografia self-hosted enxuta (`Bricolage Grotesque 700` e `Inter 400/500/600`):** importação apenas dos pesos usados, reduzindo requisições de fonte e mantendo o LCP móvel rápido sem pedidos externos.
- **Carregamento progressivo da figurinha animada no hero:** o HTML inicial renderiza `siu-poster.webp` (22 KB) para pintura imediata e o script promove automaticamente para `siu-figurinha.webp` (411 KB) logo após o paint inicial (exceto sob `prefers-reduced-motion: reduce`, quando fica estática até o clique). Isso mantém a figurinha animada na tela sem penalizar o LCP no Lighthouse Mobile.
- **Vídeos do painel em WebM (VP9):** os 5 vídeos da seção "Fazendo a figurinha do Siu" foram codificados em WebM sem áudio (`44 KB` a `175 KB`) usando o FFmpeg disponível localmente no ambiente (`libvpx-vp9`), acompanhados de pôster em WebP, `preload="none"`, botão de pausa/reprodução e pausa automática por `IntersectionObserver`.
- **Sem biblioteca externa de componentes ou runtime JS pesado:** toda a interatividade usa HTML nativo e vanilla TypeScript enxuto, seguindo os padrões `emil` (`animate`, `choreograph`, `fix-layout-shift`) e `transitions-dev` (`16-tabs-sliding`, `21-accordion`, `25-checkbox-check`, `09-icon-swap`). Apenas o passo 1 do tutorial conta com CSS e marcação dedicada sem framework visual adicional.
- **Sem nomes de pessoas reais nos exemplos:** na conversa do hero e no print do launcher, os participantes aparecem apenas como `Grupo da Firma` e `Conversa no computador`.

## Lista de aceite

**Desempenho e qualidade**
- [x] Lighthouse 95 ou mais em Performance, Acessibilidade, Boas práticas e SEO, no celular e no desktop:
  - **Mobile:** Performance `95`, Accessibility `100`, Best Practices `100`, SEO `100` (`CLS: 0`, `LCP: 1383 ms`).
  - **Desktop:** Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`CLS: 0,009`, `LCP: 710 ms`).
- [x] Imagens em AVIF ou WebP (e SVG nos ícones vetoriais), com `width` e `height` explícitos. Todos os 6 `<video>` com `preload="none"` e `poster`. `CLS < 0,05` nos dois perfis.
- [x] Sem rolagem horizontal de 360 a 1440 px (`scrollWidth === innerWidth` em `360`, `768`, `1440` e `/privacidade`).
- [x] Foco visível, navegação por teclado completa (incluindo setas nas abas do tutorial e dos passos do Siu), contraste AA (0 violações no `axe-core` WCAG 2.0/2.1 A/AA em 360, 768, 1440 e `/privacidade`) e `lang="pt-BR"`.
- [x] `prefers-reduced-motion` desliga animações de entrada, transições não essenciais, mantém a figurinha em pôster estático em repouso e impede reprodução automática dos vídeos.

**Conteúdo**
- [x] Nenhum áudio toca sem clique (`playingAudios: 0` na carga; reprodução inicia e para apenas no clique em `#hero-sticker-btn`).
- [x] Nenhum número, depoimento, avaliação ou selo inventado.
- [x] Sem logo do WhatsApp. Aviso de não afiliação no rodapé. Créditos do exemplo vindos de `CREDITOS.md` (`Vídeo: fonte a confirmar`).
- [x] Todos os textos revisados com a skill `humanizer`. Zero travessão ou meia-risca em `site/src/` e `site/DESIGN.md`.
- [x] Os vídeos e descrições do painel usam os textos reais do objeto `T` em `extension/panel.js`.

**Funciona**
- [x] `npm run build` em `site/` gera `site/public/download/figurinha-com-som.zip` (37 KB) e `site/dist/` sem erros.
- [x] O botão Baixar entrega `/download/figurinha-com-som.zip`, mostra o tamanho real (`37 KB`) ao lado, dispara `track('download')` e oferece link alternativo para as Releases do GitHub.
- [x] O zip baixado do servidor de `dist/`, extraído em pasta limpa e carregado num perfil limpo do Chromium (`--load-extension`), instalou e habilitou `Figurinha com som` v1.0.0 sem erros.
- [x] A lista de verificação lembra o progresso ao recarregar (`localStorage`: testado `3 de 5 feitos` antes e depois do reload e `Limpar`).
- [x] O botão "Copiar endereço" copia `chrome://extensions`, `edge://extensions` e `brave://extensions` conforme a aba selecionada e dá retorno visual (`Copiado!`) com variação de `0 px` de largura e altura.
- [x] `/privacidade` existe e repete o conteúdo de `PRIVACY.md`.

**Compartilhamento**
- [x] OG e Twitter cards com `og.png` (`1200×630`), título e descrição em PT-BR e URL canônica `https://figurinhacomsom-fonck.vercel.app`.
- [x] `favicon.svg` e `apple-touch-icon.png` ligados no `<head>`.

## Prints
- `docs/media/prints-site/hero-360.webp`
- `docs/media/prints-site/hero-768.webp`
- `docs/media/prints-site/hero-1440.webp`
- `docs/media/prints-site/site-360.webp`
- `docs/media/prints-site/site-768.webp`
- `docs/media/prints-site/site-1440.webp`
- `docs/media/prints-site/privacidade-1440.webp`
- `site/public/og.png` (`1200×630`)

## Pendências
- **Fonte e autor do vídeo do Siu (`site/src/assets/tutorial/CREDITOS.md`):** pendente de preenchimento pelo dono. Enquanto isso, o rodapé exibe `"Vídeo: fonte a confirmar. Meme usado como exemplo, sem vínculo com Cristiano Ronaldo."`
- **Print ou vídeo do celular recebendo a figurinha (`site/src/assets/tutorial/celular.mp4` ou `celular.png`):** pendente do dono. Espaço reservado claramente marcado em `site/src/components/MakingOfSiu.astro` (`data-pending-slot="celular"`).
- **URL do LinkedIn do autor (`site/src/assets/tutorial/CREDITOS.md`):** pendente do dono. Espaço reservado marcado em `site/src/components/Footer.astro` (`LinkedIn (em breve)`).
- **Confirmação do som em celulares fora da função oficial:** na FAQ (`site/src/components/Faq.astro`), o comportamento em aparelhos sem o recurso ativo continua marcado como pendente de confirmação pelo dono.
- **Link de referência "INSS Extractor" (`docs/media/referencia/`):** não fornecido; a estrutura de passos numerados com caixa de verificação seguiu diretamente a especificação do brief.
- **Foto opcional do autor (`site/src/assets/autor.jpg`):** não fornecida; a seção da história segue com o ícone da extensão, como previsto na seção 7.2.

## Problemas encontrados na extensão
- A pedido posterior do autor, foram adicionados em `extension/panel.js` e `extension/lib.js` os botões **Remover** sobre a prévia da mídia e no cabeçalho de Som, além de controle de duração para vídeo mudo e suporte a enviar/baixar figurinha sem som (`stickerAudio` omitido quando não há áudio).
- Observação de experiência na instalação: o script `scripts/build-zip.mjs` grava os arquivos da extensão diretamente na raiz do `.zip` (sem pasta pai interna). No "Extrair tudo…" do Windows e no macOS isso funciona direto porque cria a pasta `figurinha-com-som/`, porém usuários que usam WinRAR ou 7-Zip com "Extrair aqui" soltam os arquivos misturados na pasta Downloads. O Passo 2 do tutorial passou a alertar explicitamente para usar `Extrair para figurinha-com-som\` nesses programas.

## Dúvidas para o dono
1. Qual é a fonte/autor oficial do vídeo `siu.mp4` para substituir `"Vídeo: fonte a confirmar"` no rodapé e em `CREDITOS.md`?
2. Qual é o link do seu perfil no LinkedIn para ativar o link no rodapé?
3. Você já tem o print ou vídeo do celular (`celular.mp4` ou `celular.png`) recebendo a figurinha do Siu, e confirmou o comportamento em algum aparelho que ainda não recebeu as figurinhas com som no WhatsApp?
