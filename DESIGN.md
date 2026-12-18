# Design System — Oorja Showcase (BIT Mesra Patna)

## 1. Color Composition (Sampled from `public/brand/oorja-emblem.png`)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-studio` | `#EAECEF` | Primary light studio backdrop |
| `--color-studio-bright` | `#F5F6F8` | Crosshair grid light showcase surface |
| `--color-navy` | `#001840` | Primary editorial ink & crisp dark emblem fill |
| `--color-void` | `#030A1C` | Deep midnight-navy portal backdrop & footer |
| `--color-panel-dark` | `#08142E` | Elevated void panel fill |
| `--color-phase-r` | `#D80000` | Signal Red: chamfered vector frames, scanline highlights, footer glow |
| `--color-phase-y` | `#F8C000` | Electric Gold: lightning crest, orbital coils, highlights |
| `--color-phase-b` | `#0040B0` | Cobalt Blue: secondary accent & circuit traces |
| `--color-slate-ink` | `#2D3B55` | Body ink on studio surfaces (>= 8:1 contrast) |
| `--color-mist` | `#B8C7E0` | Body ink on dark void surfaces (>= 8:1 contrast) |

## 2. Typography

- **Geometric Display (`--font-wide`):** `Michroma`
- **Headline Display (`--font-display`):** `Archivo` (`600`, `700`, `800`)
- **Body (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`)
- **Indices & Pass Telemetry (`--font-mono`):** `JetBrains Mono` with `tabular-nums`

## 3. Motion & Visual Craft

- **Single-Context DOM-Synced WebGL (`PortalStage`):** Shared Three.js scissor canvas locked 1:1 to DOM viewports via `dampFactor(10, dt)`.
- **Zero-Re-Render Scroll Physics (`useScrollDrive`):** Smooth exponential easing driving hero zoom/rise, jagged electrical tear transition, sticky launch spire countdown (`3 -> 2 -> 1`), dual counter-rotating aperture rings, sticky horizontal event rail, slanted trapezoid quote aperture, and plasma horizon finale.
