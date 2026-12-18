# System Architecture — Oorja Club Web Platform

## 1. Architectural Goals

1. **Zero-Drift Domain Truth:** All campus, laboratory, faculty, and 168-credit NEP-2020 curriculum facts live in a typed `src/data/` registry separated cleanly from UI presentation.
2. **Static-First Portability (`output: "export"`):** Pre-renders all routes (`/`, `/curriculum`, `/labs`, `/join`, `/404`) at build time into pure static assets (`out/`), deployable directly to GitHub Pages under `https://github.com/oorja-club` or Vercel without backend runtime dependencies.
3. **Resilient Client Interactivity:** Isolates WebGL (`ElectromagneticCore`) and HTML5 Canvas (`OscilloscopeWorkbench`) behind `next/dynamic(..., { ssr: false })`, React error boundaries, `IntersectionObserver` offscreen pause hooks, and `prefers-reduced-motion` guards.

## 2. Directory Topology

```text
src/
├── app/                         # Next.js 16 App Router pages & metadata
│   ├── layout.tsx               # Fonts (Archivo, Manrope, JetBrains Mono), shell & skip-link
│   ├── globals.css              # Tailwind v4 @theme tokens, scrollbars, focus states
│   ├── page.tsx                 # Landing composition (Server Component)
│   ├── curriculum/page.tsx      # 8-semester 168-credit NEP-2020 syllabus explorer
│   ├── labs/page.tsx            # Campus labs & 9-member EEE faculty directory
│   ├── join/page.tsx            # Cohort intake & dossier dispatch studio
│   ├── not-found.tsx            # Open-circuit 404 route
│   └── icon.svg                 # Vector brand favicon
├── components/
│   ├── animations/Reveal.tsx    # Reduced-motion-safe Framer Motion viewport reveal
│   ├── interactive/             # Client simulation & interactive state leaves
│   │   ├── OscilloscopeWorkbench.tsx
│   │   ├── CurriculumExplorer.tsx
│   │   └── JoinClubForm.tsx
│   ├── layout/                  # Sticky switchgear Navbar & grounded Footer
│   ├── sections/HeroSection.tsx # Asymmetric hero lockup & mount choreography
│   └── three/                   # Lazy WebGL stator-rotor flux assembly + SVG fallback
├── data/                        # Authoritative campus, curriculum, faculty, labs & wings
├── lib/                         # Pure math simulation, validation, dossier builder & cn()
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
