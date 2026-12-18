# System Architecture — Oorja Club Web Platform

## 1. Modular Team-Distributable Architecture

The codebase separates **data/content**, **3D scenes**, **scroll transitions**, and **UI sections** so multiple Oorja club members can work concurrently in isolated files without touching WebGL internals:

```text
src/
├── config/club.ts               # Central club email, GitHub URLs, campus & motto
├── content/                     # Member-editable content modules
│   ├── wings.ts                 # Technical wings & SPARK initiative
│   ├── projects.ts              # Hardware builds & open member slots
│   └── team.ts                  # Upcoming cycles & executive ownership tracks
├── engine/                      # Core PortalGL-inspired synchronization layer
│   ├── scrollMath.ts            # Pure scroll interpolation & clamping math
│   ├── useScrollProgress.ts     # RAF-throttled scroll progress hook
│   ├── PortalStage.tsx          # Single-context scissor-tracked Three.js WebGL stage
│   └── PortalStageClient.tsx    # Lazy client wrapper + WebGL error boundary
├── scenes/portalScenes.ts       # Central 3D scene registry (6 electrical portals)
├── components/
│   ├── transitions/             # Reusable PortalGL-grade scroll transitions
│   │   ├── HeroScrollChoreography.tsx  # Hero zoom, lift & fade on scroll
│   │   ├── TearMaskTransition.tsx      # Scroll-driven jagged void->studio tear wipe
│   │   ├── TiltedLaunchpadBox.tsx      # Scroll-tilting Signal-Red tracking frame
│   │   ├── StageApertureBand.tsx       # Rotating radial stator aperture watermark
│   │   └── HorizonSingularityBand.tsx  # Curved horizon + HUD -> Plasma Singularity
│   ├── interactive/             # Live 3-phase Oscilloscope + Join Dossier studio
│   ├── layout/                  # Floating dual-tone capsule Navbar, Sticky pill & Wave Footer
│   └── sections/HeroSection.tsx # Studio light hero & 3-phase copper-ferrite discs
├── lib/                         # Waveform math, validation, asset basePath, cn()
└── types/domain.ts              # Strict TypeScript interfaces
tests/
└── domain.test.ts               # Node test suite (registries, scrollMath, waveform, form)
```

## 2. Verification & Deployment

- `npm run typecheck` (`tsc --noEmit`)
- `npm run lint` (`eslint .`)
- `npm test` (`node --experimental-strip-types --test tests/*.test.ts`)
- `npm run build` (static export -> `./out`)
- `.github/workflows/deploy.yml` runs all four gates and deploys to GitHub Pages on `main`.
