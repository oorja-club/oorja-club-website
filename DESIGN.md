# Design System — Oorja BIT Mesra Patna

## 1. Visual World & Brand Grounding

Oorja translates high-voltage electrical switchgear, oscilloscope phosphor telemetry, and BIT Mesra Patna EEE hardware into a restrained dark engineering workspace. Rather than generic neon gradients, color encodes electrical phase and function:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-obsidian` | `#070A10` | Deepest canvas & oscilloscope bed |
| `--color-void` | `#0A0D14` | Primary backdrop (60% ground) |
| `--color-panel` | `#111726` | Switchgear containers & surface separation (30%) |
| `--color-indigo` | `#161B2E` | Elevated framing borders & nested panels |
| `--color-cyan` | `#00F0FF` | Primary electric arc CTA, Phase B trace, focus ring |
| `--color-amber` | `#FFB800` | High-voltage gold/copper windings, Phase Y trace, SPARK accent |
| `--color-phase-r` | `#FF3B5C` | Phase R waveform & inline validation errors |
| `--color-photon` | `#F8FAFC` | Primary headings & readable body foreground |
| `--color-muted` | `#94A3B8` | Secondary descriptions & ledger captions |

## 2. Typography

- **Display (`--font-display`):** `Archivo` (`500`, `600`, `700`, `800`) with `-0.025em` tracking and `text-wrap: balance`.
- **Body (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`) with `text-wrap: pretty`.
- **Telemetry & Course Codes (`--font-mono`):** `JetBrains Mono` (`400`, `500`, `600`), paired with `tabular-nums` strictly on measurements (`50.00 Hz`, `415 V`), credit counts, and course codes.

## 3. Motion & Accessibility Contract

- **Hero Entrance:** Single staggered mount choreography via Framer Motion (`[0.22, 1, 0.36, 1]`).
- **Continuous Canvases (WebGL Core & Oscilloscope):** Automatically pause when offscreen (`IntersectionObserver`), when tab is hidden (`document.hidden`), or under `prefers-reduced-motion: reduce`, with explicit Play/Pause and Reset controls.
- **Keyboard & Touch:** Skip link on Tab, high-contrast `:focus-visible` cyan outlines, `min-h-11` (44px+) touch targets, `touch-action: manipulation`, zero horizontal overflow down to 390px.

## 4. Brand Assets

- `public/brand/oorja-emblem.webp` — Circular crest (`OORJA — POWER · INNOVATE · DRIVE`) cropped cleanly from the official club asset.
- `public/brand/bit-mesra-seal.webp` — Circular institute seal (`Birla Institute of Technology, Ranchi`) cropped cleanly with transparent alpha edges.
