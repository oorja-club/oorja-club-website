# Design System — Oorja BIT Mesra Patna (PortalGL-Inspired Electrical System)

## 1. Color Composition (Sampled Directly from `public/brand/oorja-emblem.png`)

Every surface and accent derives directly from the official Oorja circular logo (`OORJA — POWER · INNOVATE · DRIVE`), paired with high-contrast studio light and deep electrical-void alternating bands inspired by PortalGL:

| Token | Hex | Source in Logo & Role |
| :--- | :--- | :--- |
| `--color-studio` | `#EAECEF` | Studio cool light canvas (logo negative-space backdrop, hero & technical grid bands) |
| `--color-studio-bright` | `#F5F6F8` | Elevated light architectural surface & registration grid bands |
| `--color-navy` | `#001840` | Dominant ink from `OORJA` letterforms, transmission tower & PCB traces; light-surface headlines & dark containers |
| `--color-void` | `#030A1C` | Deep electromagnetic midnight-navy space backdrop for 3D portals & footer |
| `--color-panel-dark` | `#08142E` | Dark card surface inside void sections |
| `--color-phase-r` | `#D80000` | Signal Red (top logo arc & `R` upper stroke): chamfered tracking frames, scanline highlight cards, footer busbar glow |
| `--color-phase-y` | `#F8C000` | Electric Gold (lightning bolt, bulb filament, middle logo arc): high-voltage conductors, badges, copper coils |
| `--color-phase-b` | `#0040B0` | Cobalt Blue (bottom logo arc & `R` leg): Phase-B telemetry, interactive controls, deep focus contrast |
| `--color-slate-ink` | `#2D3B55` | Accessible secondary body copy on light studio surfaces (>= 8:1 contrast) |
| `--color-mist` | `#B8C7E0` | Secondary body copy on deep void surfaces (>= 8:1 contrast) |

## 2. Typography

- **Wide Geometric Mark (`--font-wide`):** `Michroma` — Eurostile-lineage squared wide display font for the `OORJA` emblem wordmark and technical labels.
- **Editorial Display (`--font-display`):** `Archivo` (`600`, `700`, `800`) with tight `-0.03em` tracking for PortalGL-style stacked high-impact statements.
- **Body (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`) for clean readable technical prose.
- **Telemetry & Ledger (`--font-mono`):** `JetBrains Mono` (`400`, `500`, `600`) with `tabular-nums` for `[01]` indices, `Canvas 01`, `50.00 Hz`, and IEEE project codes.

## 3. Architectural Geometry & Motion

- **Chamfered Portal Frames:** 45-degree beveled corners (`clip-path: polygon(...)`) and folder-tab badges (`Canvas 01: 3-Φ Stator`, `Bench 01`, `Wing 02: SPARK`) referencing aerospace/electrical schematic enclosures.
- **Single-Context DOM-Synced WebGL (`PortalWebGLStage`):** One shared Three.js `WebGLRenderer` uses `setScissor` + `getBoundingClientRect()` to project live 3D electrical hardware (floating 3-phase copper-ferrite discs, high-voltage induction core, rotating 3-Φ stator tower, and dual corona portal windows) strictly inside their DOM frames on scroll.
- **Alternating Light & Dark Narrative Pacing:** Studio Light Hero -> Dark Void Statement -> Crosshair Light Launchpad & Horizontal Track Cards -> 3-Panel Trapezoid Quote Portal -> Curved Horizon & Plasma Singularity HUD -> Standing-Wave Dithered Busbar Footer.
