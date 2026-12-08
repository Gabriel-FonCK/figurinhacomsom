---
version: 1
slug: "panel-js"
primary_target: "panel.js"
related_targets: []
---

# Surface: painel do editor (panel.js)

Scope: the sticker editor panel injected into WhatsApp Web, plus its launcher button. Mode: Operate.
Audience and job: galera dos grupos (image + sound + send, seconds) and criadores (framing, cut, effects, pack) from the same panel.
Proof/content: the user's own media, the waveform of their sound, the real recipient name.
Constraints: plain JS in shadow DOM, no network fonts, WhatsApp light and dark themes, strings extractable for i18n.

## Direction contract
THESIS: The panel is a native WhatsApp side drawer, not a foreign modal: the chat stays visible on the left, the fast path (drop media, drop sound, send) is one screen, and advanced controls fold away. Refuses the purple-gradient credit-app modal the category ships.
OWN-WORLD: WhatsApp Web's own tokens, both themes: panel header grey, chat-green accent (#00a884) only on selection, primary action and progress; system UI face; 1px dividers; circular green send button; authored line icons at one stroke weight.
STORY: The user understands it is free, unlimited and local from the empty state, drops two files, trims the sound on the waveform, sees who receives it, and sends.
FIRST VIEWPORT: Right drawer, full height, about 460px wide. Header with close and title. Large square stage when loaded (live preview, up to 320px or 32vh, with "Trocar" and a transient zoom badge over it) and a one-row image toolbar under it. Adaptation, cited: when empty the stage is a low full-width drop band (160 to 220px tall), not a square, so the sound drop zone and the value facts stay on screen without scrolling at 700px tall. Sound block with waveform and play. Collapsed Estilo and Pacote sections. Sticky footer: recipient on the left, green circular send button on the right.
FORM: canon (standing exit, chosen by the user), craft bar WhatsApp Web, CapCut, Canva; seed:212335ab11d4c7d0. Signature move: the waveform cut in WhatsApp green with draggable edges and a live playhead synced to the animated preview.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
