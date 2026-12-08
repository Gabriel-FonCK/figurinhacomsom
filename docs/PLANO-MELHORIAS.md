# Plano de melhorias do site (retomada às 17h21)

Estado de partida: site no ar em https://figurinhacomsom-fonck.vercel.app, repositório em https://github.com/Gabriel-FonCK/figurinhacomsom. O relatório do Antigravity (`docs/RELATORIO-ANTIGRAVITY.md`) ainda não foi revisado de forma independente.

## 1. Referência: o site do INSS Extractor
Código em `portfolio-de-projetos\Sites dos Projetos\inss-extractor-site` (`index.html` 67 KB, `styles.css` 2.450 linhas, `app.js` 1.300 linhas). O que ele faz bem e vale trazer, **adaptado** (a identidade do Figurinha com som continua própria):

| Do INSS Extractor | Como entra no Figurinha com som |
|---|---|
| Tutorial em **galeria**: 9 prints de instalação e 5 de uso, com título que muda por passo (`gal-title`) | Trocar a lista do passo a passo por uma galeria com um print por passo e legenda animada |
| Seção "Arraste a cortina" (antes e depois interativo) | "Antes e depois": a imagem parada ao lado da figurinha animada tocando |
| `scroll-statement`: frase grande que acende palavra por palavra ao rolar | Usar na história ("meu celular não estava no beta…") |
| Faixas alternadas (`band`, `band--surface`, `band--inverse`) que dão ritmo | Alternar fundo claro, superfície e uma faixa escura entre as seções |
| Tokens de movimento (`--duration-*`, `--ease-*`, `--distance-*`) | Padronizar o movimento do site nos mesmos tokens |
| Tema claro com alternância para escuro | Chave claro e escuro no topo |
| "Segurança verificável" | Seção de privacidade com o que dá para conferir no código (sem requisições de rede, permissões) |
| Tipografia editorial (Instrument Serif nos títulos) | Só como inspiração de contraste entre título e texto. Escolher a fonte do site com a skill de direção. |

Não copiar: a paleta cobalto, a seção de Pix, a seção de agentes sob medida.

## 2. Skills (o que já existe e o que não)
- **`/unslop`** (https://github.com/heydamir/unslop, CC BY 4.0, autor Damir Sokolovsky): instalada em `~/.claude/skills/unslop` em 2026-12-08, depois de eu ler o `SKILL.md` e os scripts (só usam Playwright e ffmpeg locais). Ela audita o visual, define uma direção e **para para mostrar ao usuário antes de editar**. Complementa `design-taste-frontend`, `impeccable` e `humanizer`.
- Movimento: `emil:animate`, `emil:choreograph`, `transitions-dev`, `transitions-polish`.
- Direção: `ui-ux-pro-max`. Revisão de acessibilidade e desempenho: `impeccable audit` e `emil:fix-layout-shift`.
- Páginas com rolagem: `scroll-craft` (para a faixa do "antes e depois" e do `scroll-statement`).

## 3. Ordem de trabalho
1. Revisar o relatório do Antigravity contra o site real (360, 768 e 1440 px) e rodar o Lighthouse eu mesmo.
2. `impeccable critique` do site atual, com as referências do INSS Extractor na mão.
3. Redesenhar as seções pelo quadro da seção 1, com `design-taste-frontend`, `impeccable` e movimento.
4. Passar todos os textos pela `humanizer`.
5. Verificar no navegador, publicar no GitHub e fazer o deploy **com o ok do usuário**.

## 4. Pendências do usuário
- (resolvido) Crédito do exemplo: só Cristiano Ronaldo, sem vínculo.
- Link do LinkedIn, print ou vídeo do celular recebendo a figurinha, foto do autor (opcional).
- Nome ou link do `/unslop`.
- Ativar a verificação em duas etapas na Vercel.
- Decidir se recria o repositório do GitHub em SHA-1 (para a Vercel clonar e o deploy ser automático).

## 4b. Redesenho feito em 2026-12-08 (local, ainda sem publicar)
Herói com a figurinha do Siu como objeto recortado (canto descolado), instalação em um passo por vez, recursos com print fixo e lista, frase da história acendendo palavra por palavra, faixa escura em "Nada passa por servidor nenhum", placeholders removidos (celular e LinkedIn), textos em primeira pessoa. Lighthouse local (mobile): desempenho 91, acessibilidade 100, boas práticas 100, SEO 100.

## 5. Como publicar (lembrete)
O repositório está em SHA-256 e a Vercel não consegue clonar. O deploy é pela linha de comando, a partir da pasta do projeto: `npx.cmd vercel deploy --prod --yes`, depois `npx.cmd vercel alias set <deployment> figurinhacomsom-fonck.vercel.app`. O domínio já está associado ao projeto.
