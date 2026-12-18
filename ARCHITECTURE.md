# System Architecture — Oorja Club Web Platform

## 1. Architectural Goals

1. **Zero-Drift Domain Truth:** All campus, laboratory, faculty, and 168-credit NEP-2020 curriculum facts live in a typed `src/data/` registry separated cleanly from UI presentation.
2. **Static-First Portability (`output: "export"`):** Pre-renders all routes (`/`, `/curriculum`, `/labs`, `/join`, `/404`) at build time into pure static assets (`out/`), deployable directly to GitHub Pages under `https://github.com/oorja-club` or Vercel without backend runtime dependencies.
3. **Single-Context DOM-Synced WebGL (`PortalWebGLStage`):** Inspired by PortalGL's DOM-to-WebGL portal architecture, one shared `WebGLRenderer` uses `setScissor` + `getBoundingClientRect()` to render live 3D electrical assemblies strictly inside `[data-portal-scene]` containers on scroll, backed by inline SVG schematics when WebGL is unavailable or reduced motion is preferred.

## 2. Directory Topology

```text
src/
├── app/                         # Next.js 16 App Router pages & metadata
│   ├── layout.tsx               # Fonts (Michroma, Archivo, Manrope, JetBrains Mono) & shell
│   ├── globals.css              # Oorja logo tokens, chamfer clip-paths & crosshair grid
│   ├── page.tsx                 # Alternating light/void PortalGL-inspired landing page
│   ├── curriculum/page.tsx      # 8-semester 168-credit NEP-2020 syllabus explorer
│   ├── labs/page.tsx            # Campus labs & 9-member EEE faculty directory
│   ├── join/page.tsx            # Cohort intake & dossier dispatch studio
│   ├── not-found.tsx            # Open-circuit 404 route
│   └── icon.svg                 # Oorja logo-palette vector favicon
├── components/
│   ├── animations/Reveal.tsx    # Reduced-motion-safe Framer Motion viewport reveal
│   ├── interactive/             # Client simulation & interactive state leaves
│   │   ├── OscilloscopeWorkbench.tsx
│   │   ├── CurriculumExplorer.tsx
│   │   └── JoinClubForm.tsx
│   ├── layout/                  # Floating dual-tone Navbar, StickyCommandPill & Wave Footer
│   ├── sections/HeroSection.tsx # Light studio hero & 3-phase floating disc portal
│   └── three/                   # Single-context DOM-synced WebGL portal stage
│       ├── PortalWebGLStage.tsx
│       └── PortalStageClient.tsx
├── data/                        # Authoritative campus, curriculum, faculty, labs & wings
├── lib/                         # Math simulation, validation, basePath asset helper & cn()
└── types/domain.ts              # Strict TypeScript contracts across layers
tests/
└── domain.test.ts               # Node test suite (168-credit sum, waveform bounds, validation)
```

## 3. Verification & CI/CD Pipeline

- **Static Type Checking:** `npm run typecheck` (`tsc --noEmit`)
- **Linting & React 19 Rules:** `npm run lint` (`eslint .` with `core-web-vitals` + `typescript`)
- **Domain Unit Tests:** `npm test` (`node --experimental-strip-types --test tests/*.test.ts`)
- **Static Export Build:** `npm run build` -> outputs `out/`
- **GitHub Actions (`.github/workflows/deploy.yml`):** Automatically runs typecheck, lint, unit tests, static build, and deploys `out/` to GitHub Pages on pushes to `main`.
