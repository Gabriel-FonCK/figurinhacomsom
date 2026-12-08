# Design System: Site Figurinha com som (`figurinhacomsom-fonck.vercel.app`)

Direção visual definida com `ui-ux-pro-max` (padrão Product Demo + Features, com foco em documentação clara e demonstração interativa real, rejeitando violeta e claymorphism por conflito com a identidade da extensão), alinhada ao sistema do painel (`DESIGN.md`) e ao brief (`docs/ANTIGRAVITY.md`).

## Identidade e ponto de vista

**Norte criativo: "Manual de bolso feito com cuidado de estúdio"**

A página tem cara de produto independente feito no detalhe, não de template de SaaS. O fundo claro quente em papel acetinado (`#FAF9F6`) favorece leitura prolongada no tutorial de 5 passos e destaca o produto para quem chega do LinkedIn ou de grupos do WhatsApp. No hero, o palco escuro da conversa (`#0B141A`) dá contraste imediato à figurinha animada do Siu com som ao clique, criando um quadro limpo para o print de LinkedIn (1200×630) e para vídeos verticais no celular.

O site herda a família de verdes e neutros da extensão (`#00A884`, `#111B21`, `#0B141A`), mas constrói voz própria de página editorial: títulos expressivos em `Bricolage Grotesque`, corpo limpo em `Inter`, um assunto por tela, bordas laterais alinhadas, zero violeta, zero texto gradiente, zero eyebrow decorativo em cima de título e zero cartão genérico empilhado.

## Paleta (tokens em `site/src/styles/tokens.css`)

### Superfícies (modo claro editorial)
- `--bg-canvas`: `#FAF9F6` (fundo principal da página)
- `--bg-surface`: `#FFFFFF` (superfícies elevadas, caixas de passo e diagramas)
- `--bg-subtle`: `#F2F1EC` (faixas alternadas, barra de abas, fundos secundários)
- `--bg-hover`: `#EAE8E1` (estado de passagem em controles neutros)
- `--border`: `#E4E2DA` (divisores 1px)
- `--border-strong`: `#CBC8BE` (bordas interativas e campos)

### Tinta e contraste (WCAG AA/AAA)
- `--ink`: `#111B21` (texto principal; contraste ~16.5:1 sobre `--bg-canvas`)
- `--ink-secondary`: `#3B4A54` (parágrafos de apoio; contraste ~8.8:1)
- `--ink-muted`: `#54656F` (legendas, metadados e rótulos; contraste ~5.8:1)

### Acento (família verde da extensão, sem usar logo do WhatsApp)
- `--accent`: `#007A5E` (preenchimento do botão principal com texto branco; contraste 5.3:1)
- `--accent-hover`: `#00634B` (hover do botão principal)
- `--accent-bright`: `#00A884` (barras de som, seleções em fundo escuro, foco e forma de onda)
- `--accent-tint`: `#E7F7F1` (fundo de confirmação "Deu certo se você vê...")
- `--accent-border`: `#9EDBC5` (borda de confirmação)
- `--accent-ink`: `#065F46` (texto sobre `--accent-tint`; contraste 7.3:1)

### Palco escuro (conversa do hero e molduras do painel)
- `--stage-bg`: `#0B141A` (fundo da conversa)
- `--stage-chrome`: `#1F2C34` (topo e rodapé da conversa)
- `--stage-bubble-in`: `#202C33` (balão recebido)
- `--stage-bubble-out`: `#005C4B` (balão enviado)
- `--stage-ink`: `#E9EDEF` (texto principal no palco; contraste 15.7:1)
- `--stage-muted`: `#9BA9B2` (horários e legendas no palco; contraste 7.2:1)
- `--stage-line`: `#2A3942` (divisores no palco)

### Semânticos (avisos, erros comuns e espaços reservados)
- `--warn-bg`: `#FEF7EC`
- `--warn-border`: `#EED09B`
- `--warn-ink`: `#7A4804` (contraste 7.1:1)
- `--callout`: `#D93025` (setas e círculos de anotação quando necessário)

## Tipografia

Todas as fontes são self-hosted (`@fontsource`, woff2, subset `latin`, `font-display: swap`). Nenhum pedido externo de fonte.

- **Display / Títulos:** `Bricolage Grotesque` (peso 700), com tracking entre `-0.03em` (`h1`) e `-0.02em` (`h2`) e `text-wrap: balance`.
- **Corpo / UI:** `Inter` (pesos 400, 500, 600), base 16px, line-height 1.55, `font-variant-numeric: tabular-nums` em contadores, tamanhos em KB e tempos.
- **Código / Caminhos:** `ui-monospace, "Cascadia Mono", "Segoe UI Mono", Consolas, monospace`, reservado apenas para caminhos reais (`chrome://extensions`, `edge://extensions`, `brave://extensions`, `manifest.json`, `figurinha-com-som.zip`, `siu.mp4`).

### Escala
- `h1` (Hero): `clamp(2.15rem, 4.3vw, 3.5rem)`, peso 700, line-height 1.06, tracking `-0.03em`
- `h2` (Seções): `clamp(1.65rem, 3vw, 2.4rem)`, peso 700, line-height 1.12, tracking `-0.025em`
- `h3` (Passos / subseções): `clamp(1.15rem, 1.5vw, 1.32rem)`, peso 700, line-height 1.25
- Corpo grande (subtítulo): `clamp(1.04rem, 1.35vw, 1.2rem)`, peso 400, line-height 1.55
- Corpo padrão: `1rem` (16px), line-height 1.6, medida máxima `65ch`
- Pequeno / rótulos: `0.875rem` (14px), line-height 1.45

## Layout, mídia e acessibilidade

- Container `.wrap`: `max-width: 1160px`, padding lateral `clamp(20px, 4vw, 40px)`. Bordas esquerda e direita alinhadas em todas as seções.
- Uma seção por tela com respiro generoso (`padding-block: clamp(64px, 8vw, 108px)`), `scroll-padding-top: 88px` para que o cabeçalho fixo nunca cubra títulos ou elementos em foco (WCAG Focus Not Obscured).
- Hero ocupa a primeira tela sozinho em desktop e mobile, com texto à esquerda e a conversa interativa do Siu à direita (embaixo no mobile).
- Imagens locais otimizadas em WebP ou SVG com `width` e `height` explícitos (CLS < 0,05).
- Vídeos do tutorial do painel com `preload="none"`, `poster` em WebP, legenda em texto, botão visível de pausar/reproduzir e pausa automática fora da tela ou sob `prefers-reduced-motion`.
- Sem rolagem horizontal entre 360 px e 1440 px.
- Alvos clicáveis com altura mínima de 44 px fora de texto corrido.

## Movimento (`emil` + `transitions-dev`)

Princípio: animar só onde existe propósito (feedback, consistência espacial, estado ou entrada única do hero). Nunca `transition: all`, nunca `scale(0)`, nunca `ease-in` em UI.

### Tokens de movimento
- `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)`
- `--ease-smooth-out`: `cubic-bezier(0.22, 1, 0.36, 1)`
- `--duration-press`: `140ms`
- `--duration-quick`: `150ms`
- `--duration-fast`: `250ms`
- `--duration-enter`: `520ms`

### Coreografia e transições escolhidas
1. **Entrada única do Hero (`data-enter`)**: título (0ms, lead), subtítulo (70ms), palco da conversa (90ms), botões (120ms) e linha de fatos (160ms). Intervalos não uniformes decrescentes (`choreograph`). Sob `prefers-reduced-motion`, sem movimento nem atraso.
2. **Barras de som na figurinha do hero**: animam `transform: scaleY()` apenas enquanto o áudio `siu-som` está tocando após o clique do usuário.
3. **Abas Chrome | Edge | Brave (`t-tabs`)**: pílula deslizante de `transitions-dev/16-tabs-sliding.md`, posicionada sem transição no primeiro paint e no resize.
4. **Checklist dos 5 passos (`t-check`)**: preenchimento da caixa e desenho do visto via `stroke-dashoffset` (`transitions-dev/25-checkbox-check.md`), sincronizado com barra de progresso em `scaleX`.
5. **Copiar endereço (`t-icon-swap`)**: troca de ícone copiar/visto com blur sutil (`transitions-dev/09-icon-swap.md`) e largura mínima reservada para evitar layout shift.
6. **Acordeões de FAQ e Erros comuns (`t-acc`)**: abertura suave via `grid-template-rows: 0fr -> 1fr` e rotação vertical `scaleY(-1)` do chevron (`transitions-dev/21-accordion.md`).
7. **Hover e press**: efeitos de elevação ou escala apenas dentro de `@media (hover: hover) and (pointer: fine)`; botões pressionam com `scale(0.98)` em 140ms.

## Superfícies do navegador
- `::selection`: fundo `#C9F0E2`, texto `#0B141A`.
- `:focus-visible`: contorno `2px solid var(--accent-bright)`, `outline-offset: 3px`.
- `caret-color`: `var(--accent)`.
- `scrollbar-color`: `var(--border-strong) var(--bg-canvas)` (`scrollbar-width: thin`).
- Links no texto: `text-underline-offset: 0.22em`, `text-decoration-thickness: 1.5px`.
- Numerais tabulares (`font-variant-numeric: tabular-nums`) em contadores, horários, durações e tamanhos em KB.
