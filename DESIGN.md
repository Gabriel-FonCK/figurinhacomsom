---
name: Figurinha com som
description: A sticker-with-sound editor that lives inside WhatsApp Web as one of its own side drawers.
colors:
  accent: "#00a884"
  accent-deep: "#008069"
  danger: "#ea0038"
  danger-dark: "#f15c6d"
  canvas: "#ffffff"
  panel: "#f0f2f5"
  raise: "#ffffff"
  hover: "#f5f6f6"
  line: "#e9edef"
  line-strong: "#d1d7db"
  ink: "#111b21"
  muted: "#54656f"
  check-a: "#e9edef"
  check-b: "#f7f8fa"
  avatar-bg: "#dfe5e7"
  canvas-dark: "#111b21"
  panel-dark: "#202c33"
  raise-dark: "#233138"
  hover-dark: "#2a3942"
  line-dark: "#222d34"
  line-strong-dark: "#3b4a54"
  ink-dark: "#e9edef"
  muted-dark: "#8696a0"
  check-a-dark: "#182229"
  check-b-dark: "#1f2c33"
  avatar-bg-dark: "#6a7175"
  avatar-ink-dark: "#cfd4d6"
  scrim: "rgb(11 20 26 / .62)"
  on-accent: "#ffffff"
typography:
  title:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.45
  headline:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.45
  body-lg:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "14.2px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.3
  wave-time:
    fontFamily: "\"Segoe UI\", \"Helvetica Neue\", Helvetica, \"Lucida Grande\", Arial, Ubuntu, Cantarell, \"Fira Sans\", sans-serif"
    fontSize: "11.5px"
    fontWeight: 500
    fontFeature: "\"tnum\""
rounded:
  hairline: "2px"
  xs: "6px"
  switch: "10px"
  md: "12px"
  chip: "14px"
  pill: "16px"
  pill-outer: "18px"
  full: "50%"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "10px"
  md: "12px"
  lg: "16px"
  xl: "18px"
  xxl: "24px"
components:
  button-send:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: "56px"
  button-send-dark:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.canvas-dark}"
    rounded: "{rounded.full}"
    size: "56px"
  launcher:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: "48px"
  icon-button:
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
  segmented:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill-outer}"
    padding: "2px"
  segmented-selected:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  toggle-chip:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 11px"
  file-chip:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "3px 4px 3px 10px"
  drop-zone:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    padding: "18px"
  text-field:
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    padding: "6px 0"
  switch:
    backgroundColor: "{colors.line-strong}"
    rounded: "{rounded.switch}"
    width: "36px"
    height: "20px"
  switch-on:
    backgroundColor: "{colors.accent}"
  stage-overlay:
    backgroundColor: "{colors.scrim}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 11px 5px 9px"
  drawer-header:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    height: "59px"
    padding: "0 16px 0 12px"
  drawer-footer:
    backgroundColor: "{colors.panel}"
    padding: "10px 16px 14px 20px"
---

# Design System: Figurinha com som

## Overview

**Creative North Star: "One More Drawer in WhatsApp"**

The panel is built to be mistaken for part of WhatsApp Web. It slides in from the right as a full-height drawer (460px wide, the chat staying visible on the left), wears WhatsApp's own grey header and footer, its own text and divider colors in both themes, and its system UI type. Nothing on it announces a separate product: no gradient, no brand color of its own, no card stack. The craft bar is WhatsApp Web for chrome, CapCut for the cut, and Canva for drag-drop-adjust.

Density is WhatsApp's: 14.2px body, 40px circular icon buttons, 1px dividers, generous 24px side gutters. The fast path (drop media, drop sound, send) reads top to bottom on one screen; advanced controls fold into disclosure rows with their current value summarized on the right. Depth is almost absent inside the drawer; separation comes from the grey panel tone of header and footer against the white (or near-black) body.

The one place the panel is more than WhatsApp is the waveform cut: green bars inside the selection, grey bars outside, grip-tab handles with time labels above them, and a playhead synced to the animated preview. That is the signature, and green earns most of its screen area there.

**Key Characteristics:**
- WhatsApp Web's own light and dark tokens, switched by the page's own `dark` class.
- One green family (#00a884 / #008069), used for selection, state and the single send action.
- System UI type stack, weights 400 and 500 only.
- Authored 24px line icons at one 2px stroke, round caps and joins.
- Circular send button bottom right, recipient avatar and name bottom left.
- Flat inside the drawer; shadow only where something floats over WhatsApp itself.

## Colors

WhatsApp's grey-blue neutrals in two themes, with a single chat-green accent that never decorates.

### Primary
- **Chat Green** (accent): the selected half of the waveform, the cut handles, slider fill and thumb, switch on-state, toggle-chip on-border, progress bar, focus ring, text caret, input focus underline, drop-zone hover border, success icon. Identical in both themes.
- **Deep Chat Green** (accent-deep): the light-theme fill for filled green surfaces (send button, launcher, selected segment) so white glyphs on it keep contrast. In dark theme those same surfaces use Chat Green with dark ink (`canvas-dark`) instead.

### Neutral
- **Canvas** (canvas / canvas-dark): the drawer body.
- **Panel Grey** (panel / panel-dark): header and sticky footer, the same tone as WhatsApp's own pane headers.
- **Raised** (raise / raise-dark): drop-zone fill.
- **Hover Wash** (hover / hover-dark): icon-button hover disc, file-chip fill, the waveform selection band behind the bars.
- **Divider** (line / line-dark): 1px disclosure-row rules and the toolbar separator.
- **Strong Line** (line-strong / line-strong-dark): segmented and toggle-chip outlines, dashed drop-zone border, slider track, unselected waveform bars, switch off-track, scrollbar thumb.
- **Ink** (ink / ink-dark): primary text and the playhead line.
- **Muted Ink** (muted / muted-dark): icons at rest, hints, secondary labels, summary values, waveform time labels.
- **Checker** (check-a / check-b and dark pair): the 18px transparency checkerboard behind the sticker preview.
- **Avatar Grey** (avatar-bg, avatar-bg-dark, avatar-ink-dark): WhatsApp's default silhouette avatar when the chat has no photo.
- **Scrim** (scrim): translucent dark pill behind white text over the preview ("Trocar", zoom badge), with a 4px backdrop blur.

### Semantic
- **Danger** (danger / danger-dark): error status text and its alert icon only.

### Named Rules
**The Green Means State Rule.** Green marks what is selected, on, focused, in progress, or the one action that sends. Headings, icons at rest, links, dividers and backgrounds stay neutral. If a green element does not answer "what is selected or what happens next", it is wrong.

**The One Green Circle Rule.** Only one filled green circle is on screen at a time: the launcher (48px) while the drawer is closed, the send button (56px) while it is open. The play button is deliberately a bare icon, like a WhatsApp voice-note play, never a green disc.

**The Borrowed Theme Rule.** Every neutral has a light and a dark value taken from WhatsApp Web; new surfaces must define both, and the theme follows the host page rather than the OS when running on WhatsApp.

## Typography

**Display Font:** none. The panel has no display tier.
**Body Font:** Segoe UI (with Helvetica Neue, Helvetica, Lucida Grande, Arial, Ubuntu, Cantarell, Fira Sans, sans-serif), WhatsApp Web's own stack. No network fonts.

**Character:** The operating system's UI face at WhatsApp's sizes; it should read as WhatsApp's own chrome, not as a typeface choice.

### Hierarchy
- **Title** (500, 16px): the drawer title in the header, followed by the "by fonck" signature in Caption muted.
- **Headline** (500, 15px): section heading ("Som") and drop-zone primary line. Disclosure-row headings use the same size at 400.
- **Body Large** (400, 15px to 15.5px): pitch line, text-field input, recipient name.
- **Body** (400, 14.2px, line-height 1.45): drawer base; switch labels at 14.5px; selection length at 500 14.5px.
- **Label** (400, 13px): segmented options, toggle chips, file chip, field labels, status line, summary values, value facts.
- **Caption** (400, 12.5px): hints, "Enviar para", total-length line, signature link.
- **Wave Time** (500, 11.5px, tabular): handle time labels drawn on the waveform canvas.

### Named Rules
**The Two Weights Rule.** Only 400 and 500. Emphasis comes from Ink versus Muted Ink, never from bold or size jumps.

**The Tabular Numbers Rule.** Every changing number (times, volume %, zoom %, video start) uses tabular figures so values do not jitter while dragging.

## Layout

A fixed right drawer, `min(460px, 100vw)` wide and full height, in a three-row grid: 59px header, scrolling body, sticky footer. The body has 18px top, 24px side and 28px bottom padding and stacks its blocks with an 18px gap; inner groups use 12px (section), 16px (disclosure body) and 10px (toolbar rows) gaps. Toolbars are single flex rows with 8px gaps (4px in the dense image toolbar) and a flexible spacer pushing zoom controls to the right.

The stage is a centered square up to `min(100%, 320px, 32vh)` once media is loaded; empty, it becomes a full-width drop band `clamp(160px, 26vh, 220px)` tall so the sound drop zone and value facts stay above the fold at 700px tall. Style and Pack fold into disclosure rows separated by 1px dividers. The footer holds an optional status line, then the recipient (avatar, label, name) flexing left and the send button right.

## Elevation & Depth

Inside the drawer the system is flat and tonal: Panel Grey header and footer against Canvas, 1px dividers between disclosure rows, Hover Wash discs on hover. Shadows exist only on things that float over WhatsApp itself or must read as pressable above the footer.

### Shadow Vocabulary
- **Drawer edge** (`-2px 0 6px rgb(11 20 26 / .12), -8px 0 28px rgb(11 20 26 / .2)`): the drawer against the WhatsApp chat.
- **Launcher float** (`0 2px 5px rgb(11 20 26 / .26), 0 4px 14px rgb(11 20 26 / .22)`): the floating launcher over the page.
- **Send lift** (`0 1px 3px rgb(11 20 26 / .3), 0 3px 10px rgb(11 20 26 / .2)`): the send button; removed when disabled.
- **Thumb** (`0 1px 3px rgb(11 20 26 / .35)`): slider thumb.

### Named Rules
**The Float-Only Shadow Rule.** A shadow means the element floats above another app layer or is the primary action. Cards, sections, chips and drop zones never get one.

## Shapes

Circles for actions (icon buttons 40px, send 56px, launcher 48px, avatar 40px, chip close 22px, slider thumb 14px). Full pills for choice controls (segmented 18px outer / 16px inner, toggle chips and overlay pills 16px, file chip 14px, switch 10px). Soft 12px corners for content regions (stage, drop zones, drag mask). 6px for small interactive outlines (focus ring, text buttons, waveform selection band), 5px for waveform grip tabs, 1.5px for waveform bars. Text fields have no box at all: a 2px bottom rule only, square corners. Dashed borders (1.5px drop zones, 2px drag mask) mean "you can drop a file here" and nothing else.

## Components

### Send Button
The only filled green circle in the open drawer. 56px, Deep Chat Green with white glyph in light, Chat Green with dark glyph in dark, Send-lift shadow. Hover scales to 1.05, active to 0.96 (140ms, `cubic-bezier(.16,1,.3,1)`); disabled drops to 45% opacity and loses its shadow. The paper-plane glyph is nudged 3px right for optical centering; in download mode (outside WhatsApp) it shows the download glyph centered.

### Icon Buttons
40px circles, transparent, Muted Ink glyph. Hover: Hover Wash disc and Ink glyph. Pressed toggles (mirror) turn the glyph Chat Green. Disabled at 40% opacity.

### Segmented Control
Pill outline in Strong Line with 2px inset; options are 13px Muted Ink, hover to Ink. The selected option fills (Deep Chat Green with white in light, Chat Green with dark ink in dark). Used for fit/fill, shape, and caption position.

### Toggle Chips
Pill with 1px Strong Line border and Muted Ink text. On: Chat Green border, Ink text, a 14% green wash (`rgb(0 168 132 / .14)`). Used for fade in / fade out.

### File Chip
Hover Wash pill, 13px Ink filename truncated at 220px, with a 22px circular close button.

### Drop Zones
Raised fill, 1.5px dashed Strong Line border, 12px radius, centered stack: line icon (26-30px), Headline primary line, Label hint. Hover: border turns Chat Green and the icon turns Ink. A full-drawer drag mask (Canvas at 88%, 2px dashed green border, 16px/500 text) appears while a file is dragged over.

### Inputs / Fields
- **Style:** borderless, transparent, 2px Strong Line bottom rule, 15px Ink text, Muted Ink placeholder; label above in 13px Muted Ink.
- **Focus:** bottom rule turns Chat Green; no ring on the input itself.

### Sliders
4px rounded track in Strong Line with the filled portion in Chat Green (driven by a `--p` percentage), 14px green thumb. 24px hit height.

### Switch
36x20px track, Strong Line off, Chat Green on; 14px white knob sliding 16px (160ms).

### Disclosure Rows
Full-width rows with 1px Divider above (and below the last), 14px vertical padding: 15px/400 heading left, current value right-aligned in 13px Muted Ink with ellipsis, chevron that rotates 180deg when open (200ms).

### Stage Overlays
Scrim pills over the preview with white 13px/500 text and 4px blur: "Trocar" pinned top right, a zoom badge bottom center that fades in on zoom change and out after 900ms.

### Recipient Footer
Panel Grey footer. Left: 40px avatar (chat photo or WhatsApp's default silhouette), "Enviar para" in Caption Muted above the name in 15.5px Ink. Right: the send button. A 3px indeterminate Chat Green progress bar runs along the footer's top edge while busy; status text sits above the recipient row and collapses to zero height when empty.

### Launcher
48px circle, same fill and ink as the send button, fixed 24px from the right and 84px from the bottom, Launcher-float shadow, scale 1.06 on hover. Its glyph is the product mark: a white sticker with a peeled pale-green corner and four Chat Green sound bars. It hides (fade and scale to 0.8) while the drawer is open.

### Waveform Cut (signature)
An 80px canvas: a 17px top band for handle time labels, then the bars. Bars are 3px wide with 2px gaps and 1.5px radius, height scaled to the loudest peak (minimum 3px). Bars inside the selection are Chat Green on a Hover Wash band (6px radius); outside, Strong Line. Each edge is a 2px full-height green line with a 12x30px green grip tab (5px radius) carrying two short ink-colored grip strokes, CapCut style. Time labels (Wave Time, Muted Ink) sit above each handle and push apart when the selection is short. During playback a 2px Ink playhead crosses the selection and bars past it drop to 55% opacity, in sync with the animated preview. Below it, a bare play icon, the selection length in 14.5px/500 and "de N s" in Caption.

### Motion
One easing, `cubic-bezier(.16,1,.3,1)`, for everything that moves: drawer slide 300ms, chevron 200ms, launcher and switch 160ms, send 140ms; color-only hovers at 120ms. The progress bar loops at 1.1s on an ease-in-out. Under `prefers-reduced-motion`, drawer and launcher transitions are removed and the progress bar becomes a static 60%-opacity full bar.

## Do's and Don'ts

### Do:
- **Do** take every neutral from WhatsApp Web's own palette and give it both a light and a dark value.
- **Do** keep the send button the only filled green circle in the open drawer (56px, bottom right).
- **Do** fill green surfaces with Deep Chat Green (#008069) and white ink in light theme, Chat Green (#00a884) with dark ink in dark theme.
- **Do** draw icons as 24px line SVGs at a 2px stroke with round caps and joins, Muted Ink at rest.
- **Do** fold advanced controls into disclosure rows that show their current value on the right.
- **Do** use tabular figures for any number that changes while the user drags.
- **Do** keep every user-facing string in the single strings object so it can be translated.

### Don't:
- **Don't** use green for headings, icons at rest, links, decoration or backgrounds.
- **Don't** put a green disc behind the play button; it is a bare icon, like WhatsApp's voice-note play.
- **Don't** add shadows to anything inside the drawer except the send button and slider thumb.
- **Don't** load network fonts or use any weight other than 400 and 500.
- **Don't** use the WhatsApp logo as the product mark; the mark is the peeled sticker with sound bars.
- **Don't** box text fields; they are a bottom rule only.
