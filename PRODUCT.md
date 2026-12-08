# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences served equally, from the same panel:
- **Galera dos grupos:** people who want to send a meme with sound to a WhatsApp chat or group in a few seconds, with no editing knowledge. Success is "file in, sticker sent" with almost no decisions.
- **Criadores de figurinhas:** people who make many stickers and want fine control (framing, cut, effects, pack name/author) and speed when repeating the flow.

The fast path is the default; advanced editing is available without getting in the way of the fast path.

## Product Purpose
A Chrome extension that turns an image, GIF or video plus a sound into a WhatsApp sticker with sound (WebP + Ogg/Opus) and sends it to the open chat in WhatsApp Web. Success: the user sends a working sound sticker on the first try and comes back to make more.

## Positioning
Free and unlimited (no credits, no login, no account), private (everything is generated in the browser; files only leave the computer through the user's own WhatsApp), and faster to use than credit-based competitors such as SoundSticker. The interface should communicate this value the way a good sales rep would: clear, confident, concrete, never pushy.

## Operating Context
- Runs as a panel injected into web.whatsapp.com (shadow DOM, over WhatsApp's own UI, light and dark themes). Opened by a floating button or the extension icon.
- Sends to the chat that is active at send time; the panel shows the recipient before sending.
- Inputs: local files (image, GIF, video, audio). Output: one sticker sent, or WebP + Ogg downloaded.
- Limits imposed by WhatsApp: sound up to 10 s, static sticker ≤ 100 KB, animated ≤ 500 KB, 512 px.

## Capabilities and Constraints
- Image framing: drag, zoom, fit/fill, rotate, mirror, shape (square, rounded, circle), white outline, caption top/bottom.
- Sound: waveform cut with draggable selection, volume 0–200%, fade in/out, live preview synced with animated media.
- Video and animated GIF/WebP become animated stickers; video sound is used when no sound file is chosen.
- Pack name and author stored locally.
- Relies on WhatsApp Web internal modules; when WhatsApp changes them the panel must say so clearly.
- Plain JavaScript, no build step, no external dependencies or network fonts (runs inside WhatsApp's CSP).
- Undecided: history of recent stickers, right-click capture, tab recording, menu entry in WhatsApp's attach menu.

## Brand Commitments
- Name: "Figurinha com som". Interface in Brazilian Portuguese now; all strings must be easy to extract for translation later.
- Visual standing preference (chosen 2026-12-08): the category standard played straight. The panel looks like a native part of WhatsApp Web (its own tokens, light and dark). Craft bar: WhatsApp Web, CapCut (fast media cutting), Canva (drag, drop, adjust without design skills).

## Evidence on Hand
- Test files: `../fez dnv.jpg`, `../ele-fezz-de-novo-incansavel.mp3`.
- No user counts, ratings, testimonials or store presence exist yet. Do not invent download numbers, reviews or "top" claims.

## Product Principles
1. First sticker in seconds: the shortest path (pick image, pick sound, send) is always visible and never blocked by options.
2. Power on demand: every advanced control is one step away, not in the way.
3. Say the value plainly: free, unlimited, private, fast, stated as concrete facts where they matter, not as slogans.
4. Never surprise on send: the recipient and what will be sent are always clear before the click.
5. Fail loud and helpful: when WhatsApp or a file breaks something, say what happened and what to do.

## Accessibility & Inclusion
Keyboard operable panel, visible focus, sufficient contrast in both WhatsApp themes, reduced-motion respected.
