# System Architecture — Oorja Club Web Platform

## 1. Modular Team-Distributable Architecture

The codebase separates **data/content**, **SVG geometry**, **3D scenes**, **scroll transitions**, and **routes** so multiple Oorja club members can work concurrently in isolated files without touching WebGL internals:

```text
src/
├── config/club.ts               # Central club email, GitHub URLs, campus & motto
├── content/                     # Member-editable content modules
│   ├── wings.ts                 # Technical wings & SPARK initiative
│   ├── projects.ts              # Hardware builds & open member slots
│   └── team.ts                  # Upcoming cycles & executive ownership tracks
├── engine/                      # Core PortalGL-inspired synchronization layer
│   ├── scrollMath.ts            # Pure scroll interpolation, smoothstep & dampFactor math
│   ├── scrollPhysics.ts         # Unified 60fps damped DOM scroll driver (zero re-renders)
│   ├── PortalStage.tsx          # Single-context scissor-tracked Three.js WebGL stage
│   └── PortalStageClient.tsx    # Lazy client wrapper + WebGL error boundary
├── scenes/portalScenes.ts       # Central 3D scene registry (6 electrical portals)
├── components/
│   ├── svg/PortalSvgs.tsx       # Aperture, Wordmark, Branch Trace, Chevrons, Folder Tabs, Trapezoid Portal
│   ├── transitions/             # PortalGL-matched scroll transitions
│   │   ├── HeroScrollChoreography.tsx  # Hero zoom, lift & fade on scroll
│   │   ├── VoidStatementBand.tsx       # Dark Void 3D core & statement choreography
│   │   ├── TearMaskTransition.tsx      # Damped jagged void->studio tear wipe
│   │   ├── LaunchpadSequenceBand.tsx   # Sticky 3-2-1 Chevron Stepper + Branch Trace + Canvas 01
│   │   ├── StageApertureBand.tsx       # Dual counter-rotating stator aperture watermark
│   │   ├── HorizontalTrackBand.tsx     # Exact-width sticky horizontal scroll deck
│   │   ├── TrapezoidPortalBand.tsx     # 3-panel slanted trapezoid portal mask
│   │   └── HorizonSingularityBand.tsx  # Curved horizon + HUD -> Plasma Singularity
│   ├── interactive/             # TracksShowcase (/tracks), OscilloscopeWorkbench & JoinClubForm
│   ├── layout/                  # Navbar (50 Hz Audio Wave SVG), Sticky pill & Wave Footer
│   └── sections/HeroSection.tsx # Studio light hero, SVG wordmark & 3-Φ induction discs
├── lib/                         # Waveform math, validation, asset basePath, cn()
└── types/domain.ts              # Strict TypeScript interfaces
tests/
└── domain.test.ts               # Node test suite (registries, scrollMath, waveform, form)
```

## 2. Verification & Deployment

- `npm run typecheck` (`next typegen && tsc --noEmit`)
- `npm run lint` (`eslint .`)
- `npm test` (`node --experimental-strip-types --test tests/*.test.ts`)
- `npm run build` (static export -> `./out`)
- `.github/workflows/deploy.yml` runs all four gates and deploys to GitHub Pages on `main`.
