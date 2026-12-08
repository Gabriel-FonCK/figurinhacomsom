# Brief do site: figurinhacomsom-fonck.vercel.app

Este documento é tudo o que o Antigravity precisa para construir o site da extensão Figurinha com som. As regras curtas estão em `AGENTS.md`, na raiz. O prompt para colar está no fim (seção 12).

---

## 0. Atualização do dono (vale mais que o resto do brief)

- **O exemplo do tutorial é o SIU (vídeo), não o CR7 em foto.** A figurinha é **animada**: um vídeo de 5,9 s com som, não imagem estática com áudio. Onde o brief diz "CR7", leia "Siu".
- Arquivos prontos em `site/src/assets/tutorial/`:
  - `siu.mp4`: o vídeo original, vertical, com som (use como fonte e para gravar o tutorial);
  - `siu-figurinha.webp`: a figurinha animada que a própria extensão gerou (quadrado, 446 px, 434 KB, preenchendo o quadro);
  - `siu-som.ogg`: o som da figurinha (29 KB). Gere também uma cópia `.m4a` ou `.mp3` se conseguir sem baixar nada, por causa do Safari antigo.
- No hero, a figurinha que chega na conversa **é animada** (use o `siu-figurinha.webp`) e toca o som ao clique.
- Para gravar o tutorial, a página de teste aceita vídeo: `http://localhost:8765/dev/panel.html?wa&nome=Grupo%20da%20Firma&img=../site/src/assets/tutorial/siu.mp4` (sem `audio=`, ele usa o som do vídeo). No painel, clique em **Preencher**.
- Crédito do vídeo (decidido pelo dono em 2026-12-08): só a imagem do Cristiano Ronaldo, como demonstração, sem vínculo com ele. Texto no rodapé e em `CREDITOS.md`. Não invente outra fonte.
- O repositório no GitHub já existe, vazio: `https://github.com/Gabriel-FonCK/figurinhacomsom` (sem hífens). Use esse endereço nos links do site, no lugar de `figurinha-com-som`.

---

## 1. O que é e para quem

**A extensão.** Figurinha com som é uma extensão do Chrome que cria e envia figurinhas com som pelo WhatsApp Web. É grátis, sem limite e sem cadastro, e tudo é gerado no navegador. O código é aberto, com licença MIT. Ela nasceu de uma dor do autor, Gabriel FonCK ("by fonck"): o celular dele não estava no beta das figurinhas com som, e as extensões que existiam cobravam por crédito.

**O site tem três trabalhos, nesta ordem:**
1. **Fazer a pessoa instalar sem errar.** A extensão não está na Chrome Web Store, então a instalação é pelo modo do desenvolvedor, que assusta quem nunca fez. O tutorial precisa ser tão claro que a pessoa mais detalhista não fique com nenhuma dúvida.
2. **Mostrar a figurinha funcionando** com o exemplo do CR7 e o "SIUUU", do zero até chegar no celular.
3. **Render um bom post no LinkedIn.** O hero é o que vai aparecer no print e no vídeo do post. Precisa parar a rolagem: visual de altíssimo nível, com cara de produto feito com cuidado, não de template.

**Público.** Brasileiros que usam o WhatsApp Web no computador. Muitos nunca abriram `chrome://extensions`. Parte vem do LinkedIn (curiosos, devs, recrutadores), parte de grupos de WhatsApp (amigos, família).

**Tom.** Conversa de amigo que fez uma coisa legal e quer te mostrar. Primeira pessoa, frases curtas, humor leve. Nada de linguagem de propaganda.

## 2. Referência de estilo

O dono citou o site do "INSS Extractor" como referência. **O link ainda não veio.** Se aparecer em `docs/media/referencia/`, use-o. Até lá, o que se entendeu da referência:
- tutorial em passos numerados, com prints reais anotados (setas, círculos, destaque);
- sensação de "não tem como errar": cada passo diz o que você deve ver quando deu certo;
- visual caprichado, com hierarquia forte e muito respiro.

Barra de qualidade: Linear, Raycast, Arc e o site do Vercel. A referência é o acabamento e o cuidado, não a cara deles. O site precisa ter identidade própria.

## 3. Como rodar no Antigravity

1. Abra a **pasta raiz** do repositório (`figurinha-com-som/`), não só `site/`. O agente precisa ler `extension/`, `docs/` e `scripts/`.
2. Escolha o modelo do orquestrador que você quer (configuração `orchestratorModel`).
3. Pode ser um agente só ou um swarm. Se for swarm, sugestão de divisão, sem dois agentes no mesmo arquivo:

| Worker | É dono de | Entrega |
|---|---|---|
| `direcao` | `site/DESIGN.md` (sistema visual do site) | paleta, fontes, escala e movimento. Roda primeiro e os outros esperam. |
| `pagina` | `site/src/` (menos `assets/`) | a página, os componentes e a página `/privacidade` |
| `midia` | `site/src/assets/`, `site/public/` | prints e vídeos do painel, imagem OG, otimização das imagens |
| `textos` | `site/src/content/textos.md` | os textos da página, passados pela skill `humanizer` |
| `verificador` | nada (só lê) | roda a lista de aceite (seção 9) e devolve o que falhou |

4. No fim, o orquestrador escreve `docs/RELATORIO-ANTIGRAVITY.md` (seção 11). O Claude revisa esse relatório antes de qualquer publicação.

## 4. Skills

Já instaladas no Antigravity deste computador (`~/.gemini/config/`):

| Etapa | Skill | Para quê |
|---|---|---|
| Direção | `ui-ux-pro-max` (plugin) | paleta, fontes e estilo. Rode primeiro e grave o resultado em `site/DESIGN.md`. |
| Construção | `design-taste-frontend` | montar a página com padrão de produto comercial, sem cara de template |
| Movimento | `emil` (plugin: `animate`, `choreograph`, `fix-layout-shift`) e `transitions-dev` | animação só onde tem propósito, curvas e tempos certos |
| Revisão | `impeccable` (plugin) | crítica, auditoria e polish no fim. Aplique só as correções materiais. |
| Deploy | `vercel-plugin` | só para ler a configuração. **Não faça deploy.** |

Na pasta do projeto (`.agents/skills/`):

| Skill | Para quê |
|---|---|
| `humanizer` | revisar todos os textos do site para não terem cara de IA |

Ordem: direção → construção → movimento → revisão → verificação no navegador (celular e desktop).

## 5. Contexto para ler antes

| Arquivo | O que tirar dele |
|---|---|
| `README.md` | o que a extensão faz, como instalar e os riscos |
| `PRODUCT.md` | o produto, o público, o tom e as regras (sem números inventados) |
| `DESIGN.md` | o sistema visual do **painel**. O site não precisa copiar, mas os prints e os mockups do painel têm que bater com ele. |
| `CHANGELOG.md` | a lista completa de recursos da v1.0.0 |
| `docs/como-funciona.md` | a parte técnica (WebP, Opus/Ogg, EXIF) para a seção "como funciona" |
| `PRIVACY.md` | o texto da página `/privacidade` |
| `extension/panel.js`, objeto `T` | os textos reais do painel, para os mockups usarem as mesmas palavras |
| `extension/icons/icon.svg` | o ícone (figurinha com a ponta descolando e barras de som) |

## 6. Stack e estrutura

- **Astro** com saída estática, em `site/`. TypeScript. Sem backend.
- **CSS próprio** com variáveis (tokens). Sem framework visual pesado. Se precisar de um componente pronto, justifique no relatório.
- **Movimento:** CSS e, se precisar, a biblioteca Motion. Tudo respeita `prefers-reduced-motion`.
- **Fontes** self-hosted (woff2, `font-display: swap`, subset latino). A escolha é da etapa de direção. A sugestão inicial é Bricolage Grotesque nos títulos e Inter no texto, e pode mudar.
- **Analytics:** `@vercel/analytics`, com o evento `track('download')` no clique do botão de baixar. Não usa cookies.
- **O zip:** `site/package.json` precisa ter `"prebuild": "node ../scripts/build-zip.mjs"`. O script gera `site/public/download/figurinha-com-som.zip` a partir de `extension/`. O zip está no `.gitignore`, porque nasce em cada build.
- **Vercel** (o dono configura depois): Root Directory `site`, framework Astro, build `npm run build`. A opção "Include files outside the root directory" fica ligada, porque o build lê `../extension` e `../scripts`.

Estrutura sugerida:

```
site/
├─ package.json  astro.config.mjs  tsconfig.json  DESIGN.md
├─ public/
│  ├─ favicon.svg  apple-touch-icon.png   (já estão lá)
│  ├─ og.png                              (1200×630, você cria)
│  └─ download/figurinha-com-som.zip      (gerado no build)
└─ src/
   ├─ pages/index.astro  pages/privacidade.astro
   ├─ components/        (Hero, Passo, Checklist, Faq, ...)
   ├─ content/textos.md
   ├─ styles/tokens.css
   └─ assets/
      ├─ tutorial/       (a mídia do CR7: o dono fornece)
      └─ prints/         (prints e vídeos do painel e do Chrome)
```

## 7. A página, seção por seção

Uma página só, com âncoras. Um assunto por tela.

### 7.1 Hero
- **Título** curto, sobre a dor e a solução. Exemplo do tom (a etapa de textos pode melhorar): "Figurinha com som no WhatsApp. Pelo computador, de graça."
- **Subtítulo** de uma linha: o que é e que é grátis, sem limite e sem cadastro.
- **Botões:** "Baixar grátis" (zip, com o tamanho real em KB ao lado, lido no build) e "Ver o código no GitHub" (`https://github.com/Gabriel-FonCK/figurinhacomsom`).
- **Fatos** em uma linha: grátis e sem limite · sem cadastro · código aberto · feito no seu navegador.
- **À direita (embaixo no celular), a peça-chave:** uma conversa desenhada no estilo de app de mensagem, **sem logo do WhatsApp**. A figurinha do CR7 chega com um selo "toque para ouvir". Ao clicar, ela toca o "SIUUU" e as barras de som do ícone animam junto. **O som só toca com clique, nunca sozinho.**
- A figurinha e o som do hero são os mesmos que a extensão gerou (botão Baixar do painel: `figurinha.webp` e `som.ogg`). Leve também uma cópia `.m4a` ou `.mp3` do som, porque o Safari antigo não toca Ogg.
- Este é o quadro que vai para o LinkedIn: tem que ficar bonito num print de 1200×630 e num vídeo de celular na vertical.

### 7.2 A história
Três frases, na primeira pessoa: o celular fora do beta, o grupo mandando figurinha com som, as extensões cobrando por crédito, "então fiz a minha". Uma foto do autor é opcional. Se não houver foto em `site/src/assets/`, siga sem ela.

### 7.3 Instalar em 5 passos (o coração do site)
Cada passo tem:
- um **número grande**;
- um **print real anotado** (setas, círculo ou destaque no lugar exato do clique);
- **uma linha** do que fazer;
- uma caixa **"Deu certo se você vê…"**.

Os passos:
1. **Baixe o zip.** Mostrar o botão e onde o arquivo cai (barra de downloads do Chrome).
2. **Extraia.** Botão direito → "Extrair tudo…" no Windows, duplo clique no Mac. Deu certo se aparece a pasta `figurinha-com-som`. Dica: guarde a pasta num lugar fixo, porque se ela sumir a extensão para.
3. **Abra `chrome://extensions`.** Botão "Copiar endereço", porque o navegador não abre esse endereço por link. Mostrar onde colar.
4. **Ligue o Modo do desenvolvedor.** Chave no canto superior direito.
5. **Clique em "Carregar sem compactação" e escolha a pasta** `figurinha-com-som`, a de dentro, a que tem o `manifest.json`. Deu certo se o cartão "Figurinha com som" aparece com o ícone verde.

Depois dos 5 passos, um "Pronto!": abra o WhatsApp Web, e o botão verde redondo aparece no canto inferior direito.

Extras desta seção:
- **Lista de verificação** que a pessoa vai marcando, guardada no `localStorage`, com a barra "3 de 5 feitos".
- **Abas Chrome | Edge | Brave**, porque o endereço e os nomes dos botões mudam um pouco (`edge://extensions`, `brave://extensions`).
- **Erros comuns:** escolheu a pasta errada ("manifest ausente"), apagou a pasta da extensão, o aviso do Chrome sobre extensões em modo desenvolvedor.

### 7.4 Fazendo a figurinha do CR7, passo a passo
Vídeos curtos em loop (MP4 ou WebM, sem som, legendados, com `preload="none"` e pôster), gravados do painel real:
1. soltar a foto do CR7 na gaveta;
2. soltar o áudio do "SIUUU";
3. cortar no "SIUUU" arrastando as alças da forma de onda;
4. Estilo: redondo, com contorno branco;
5. enviar, e a figurinha chega na conversa.

Ao lado, o resultado: a figurinha chegando no celular. Se o dono mandar o print ou vídeo do celular, use. Se não, deixe o espaço pronto e anote a pendência.

### 7.5 O que dá para fazer
Grade de recursos, cada um com um ícone e uma linha, tirados do `CHANGELOG.md`:
- vídeo e GIF viram figurinha animada;
- corte na forma de onda;
- volume e entrada e saída suaves;
- forma, contorno e legenda;
- pacote com nome e autor;
- baixar sem enviar.

### 7.6 Como funciona e privacidade
Diagrama simples, desenhado em SVG ou HTML, não em imagem: **seus arquivos → o seu navegador monta a figurinha (WebP) e o som (Ogg) → o seu WhatsApp Web envia**. A frase-chave: nada passa por servidor nenhum. Link para o código e para `docs/como-funciona.md` no GitHub.

### 7.7 Perguntas frequentes
Acordeão, com respostas curtas e verdadeiras:
- **O Chrome mostra um aviso sobre extensões em modo desenvolvedor. É normal?** É. O porquê, e que dá para fechar o aviso.
- **Quem recebe ouve o som?** Responda só o que foi testado. Por enquanto: a figurinha com som chegou e tocou no teste do autor. Para celulares sem a função, não afirme nada. Deixe marcado como pendência para o dono confirmar.
- **O WhatsApp atualizou e parou de enviar. E agora?** O painel avisa, o botão Baixar continua funcionando, e sai uma versão nova. Explique como atualizar: baixar o zip novo, substituir a pasta e clicar em ↻ em `chrome://extensions`.
- **Tem limite?** Não.
- **Funciona no celular?** Não. É para o WhatsApp Web no computador. A figurinha enviada toca no celular de quem recebe.
- **É seguro? Vocês veem minhas conversas?** Não tem servidor. O código é aberto. Link para `/privacidade`.
- **Por que não está na Chrome Web Store?** Resposta honesta e curta.

### 7.8 Rodapé e créditos
- **Créditos da mídia do exemplo:** foto do CR7 (fonte e autor) e áudio do "SIUUU" (fonte). Os dados vêm de `site/src/assets/tutorial/CREDITOS.md`. Não invente fonte.
- **Avisos:** "Meme usado como exemplo, sem vínculo com Cristiano Ronaldo." e "Projeto independente. WhatsApp é marca da Meta Platforms, Inc.; este projeto não é afiliado."
- **by fonck:** links para o GitHub (`https://github.com/Gabriel-FonCK`) e o LinkedIn (o link ainda não veio, ver pendências).
- Links para `/privacidade`, a licença MIT e as Releases.

## 8. Materiais

### Já estão no repositório
| Material | Onde |
|---|---|
| Ícone mestre | `extension/icons/icon.svg` |
| Favicon e ícone do iPhone | `site/public/favicon.svg`, `site/public/apple-touch-icon.png` |
| Prints do painel vazio (só referência; recapture para publicar) | `docs/media/painel/` |
| Zip da extensão | gerado por `node scripts/build-zip.mjs` |

### Você gera (o agente)
- **Prints e vídeos do painel com o CR7**, pela página de teste:
  1. Na raiz do repositório: `python -m http.server 8765`.
  2. Abra `http://localhost:8765/dev/panel.html?wa&nome=Grupo%20da%20Firma&img=../site/src/assets/tutorial/cr7.jpg&audio=../site/src/assets/tutorial/siuuu.mp3`.
  3. Parâmetros: `?light` para o tema claro, `?wa` para o envio falso, `?nome=` para o destinatário falso e `?closed` para começar fechado.
  4. Use um destinatário genérico, nunca um nome de pessoa real.
- **Prints do `chrome://extensions`**, anotados. Se o navegador do agente não deixar abrir essa página, registre como pendência no relatório.
- **`site/public/og.png`** (1200×630): o hero condensado, com o título, o ícone e a figurinha. É a imagem que aparece no LinkedIn e no WhatsApp quando alguém cola o link.

### O dono fornece (até chegar, use um espaço reservado claramente marcado e anote no relatório)
| Material | Onde vai |
|---|---|
| Foto do CR7 para o meme | `site/src/assets/tutorial/cr7.jpg` |
| Áudio do "SIUUU" | `site/src/assets/tutorial/siuuu.mp3` |
| Fonte e autor de cada um | `site/src/assets/tutorial/CREDITOS.md` |
| Print ou vídeo do celular recebendo a figurinha | `site/src/assets/tutorial/celular.mp4` (ou `.png`) |
| Link do site "INSS Extractor" | `docs/media/referencia/` |
| Link do LinkedIn | `site/src/assets/tutorial/CREDITOS.md` |
| Foto do autor (opcional) | `site/src/assets/autor.jpg` |

## 9. Lista de aceite

O `verificador` confere cada item e marca no relatório.

**Desempenho e qualidade**
- [ ] Lighthouse 95 ou mais em Performance, Acessibilidade, Boas práticas e SEO, no celular e no desktop.
- [ ] Imagens em AVIF ou WebP, com `width` e `height`. Vídeos com `preload="none"` e pôster. Nenhuma mudança de layout ao carregar (CLS < 0,05).
- [ ] Sem rolagem horizontal de 360 a 1440 px. Testado em 360, 768 e 1440.
- [ ] Foco visível, navegação por teclado completa, contraste AA, `lang="pt-BR"`.
- [ ] `prefers-reduced-motion` desliga as animações que não são essenciais.

**Conteúdo**
- [ ] Nenhum áudio toca sem clique.
- [ ] Nenhum número, depoimento, avaliação ou selo inventado.
- [ ] Sem logo do WhatsApp. Aviso de não afiliação no rodapé. Créditos do CR7 e do áudio, vindos do `CREDITOS.md`.
- [ ] Todos os textos passaram pela skill `humanizer`. Sem travessão (—).
- [ ] Os mockups do painel usam os textos reais do `T` em `extension/panel.js`.

**Funciona**
- [ ] `npm run build` em `site/` gera o zip e o site sem erro.
- [ ] O botão Baixar entrega `/download/figurinha-com-som.zip`, com o tamanho certo ao lado, e dispara `track('download')`. Tem também um link alternativo para a Release do GitHub.
- [ ] O zip baixado pelo site, extraído e carregado num perfil limpo do Chrome, funciona seguindo só o tutorial.
- [ ] A lista de verificação lembra o progresso ao recarregar.
- [ ] O botão "Copiar endereço" copia `chrome://extensions` e dá retorno visual.
- [ ] `/privacidade` existe e repete o `PRIVACY.md`.

**Compartilhamento**
- [ ] OG e Twitter cards com `og.png` (1200×630), título e descrição em PT-BR e URL canônica `https://figurinhacomsom-fonck.vercel.app`.
- [ ] `favicon.svg` e `apple-touch-icon.png` ligados no `<head>`.

## 10. Limites (não faça)
- Não altere nada em `extension/`. Achou um problema na extensão: anote no relatório.
- Não rode `git push`, `gh repo create`, `vercel` nem `vercel --prod`.
- Não baixe imagens, áudios ou fontes de sites aleatórios. As fontes podem vir do pacote npm oficial (ex.: `@fontsource/...`).
- Não use o print com a foto do teste antigo (`fez dnv.jpg`) no site: não tem crédito.
- Não prometa o que não foi testado (por exemplo, "toca em qualquer celular").

## 11. O relatório final: `docs/RELATORIO-ANTIGRAVITY.md`

Ao terminar, escreva este arquivo, neste modelo. O Claude vai revisar e sugerir melhorias antes de o repositório ir para o GitHub.

```markdown
# Relatório do Antigravity: site Figurinha com som

## Resumo
O que foi construído, em 3 a 5 frases.

## Como rodar
Comandos para instalar, rodar em desenvolvimento e gerar o build.

## Arquivos criados ou alterados
Lista com uma linha por arquivo.

## Decisões
Cada decisão de design ou técnica que não estava no brief, com o porquê
(fontes, paleta, bibliotecas, estrutura, cortes de escopo).

## Lista de aceite
A seção 9 do brief, com cada item marcado [x] ou [ ] e, quando falhou, o motivo.
Inclua as notas do Lighthouse (celular e desktop).

## Prints
Caminhos dos prints do site em 360, 768 e 1440 px, do hero e da imagem OG.

## Pendências
O que ficou faltando, quem precisa resolver (dono ou agente) e onde está o espaço reservado.

## Problemas encontrados na extensão
Se houver.

## Dúvidas para o dono
Perguntas que travaram ou mudariam o resultado.
```

## 12. Prompt inicial (cole no Antigravity)

```
Você vai construir o site da extensão "Figurinha com som" em site/, neste repositório.

Leia primeiro, nesta ordem: AGENTS.md, docs/ANTIGRAVITY.md (o brief completo), README.md, PRODUCT.md, DESIGN.md e CHANGELOG.md.

Siga o brief à risca:
- stack da seção 6;
- página da seção 7;
- skills da seção 4, nesta ordem: ui-ux-pro-max para a direção (grave em site/DESIGN.md), design-taste-frontend para construir, emil e transitions-dev para o movimento, impeccable para revisar e humanizer para todos os textos.

O que mais importa:
1. O tutorial de instalação em 5 passos precisa ser à prova de erro, para a pessoa mais detalhista.
2. O hero precisa ter visual de altíssimo nível, porque é ele que vai para o post do LinkedIn.

Não mexa em extension/. Não faça push, não crie repositório e não faça deploy. Não baixe mídia da internet: o que faltar (foto e áudio do CR7, créditos, print do celular, LinkedIn) vira espaço reservado marcado e pendência.

Antes de dar por pronto, rode a lista de aceite da seção 9 no navegador, em 360, 768 e 1440 px.

No fim, escreva docs/RELATORIO-ANTIGRAVITY.md no modelo da seção 11.
```
