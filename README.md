# Oorja — Electrical Engineering Club (BIT Mesra Patna)

Official web platform for **Oorja Electrical Engineering Society** (`Power · Innovate · Drive`) and **SPARK** at **BIT Mesra — Patna Off-Campus (Department of EEE)**.

Built with a **PortalGL-inspired DOM-synced WebGL architecture**, **Oorja logo R-Y-B palette** (`#001840` Navy, `#D80000` Signal Red, `#F8C000` Electric Gold, `#0040B0` Cobalt Blue, `#EAECEF` Studio Light), and a modular repository layout ready to distribute across club members.

- **Live Site:** https://oorja-club.github.io/oorja-club-website/
- **GitHub Org:** https://github.com/oorja-club
- **Team Distribution Guide:** [docs/WORK_DISTRIBUTION.md](./docs/WORK_DISTRIBUTION.md)
- **Contributing Guide:** [CONTRIBUTING.md](./CONTRIBUTING.md)

## Features & Animations

- **Single-Context DOM-Synced WebGL (`PortalStage`):** One Three.js `WebGLRenderer` uses `setScissor` to track 6 electrical 3D portals (`hero-discs`, `void-core`, `stator-launchpad` with scroll ignition & stage separation, dual corona windows, and the `singularity` plasma toroid finale).
- **Full Scroll Transitions:** Hero scroll zoom/rise choreography (`HeroScrollChoreography`), jagged electrical tear-mask transition (`TearMaskTransition`), scroll-tilting Signal-Red wireframe frame (`TiltedLaunchpadBox`), rotating radial stator aperture (`StageApertureBand`), and curved horizon HUD (`HorizonSingularityBand`).
- **Interactive Signal Bench:** Live 60fps HTML5 Canvas 3-phase oscilloscope, R-Y-B phasor vector plot, and 4-bin harmonic spectrum analyzer.
- **Streamlined Club Scope:** Focused strictly on club wings, SPARK, live hardware builds, upcoming cycles, team distribution slots, and cohort intake (`/join`).

## Commands

```bash
npm install
npm run dev         # Local dev server
npm run typecheck   # Strict TypeScript check
npm run lint        # ESLint check
npm test            # Domain, scroll math & simulator tests
npm run build       # Static export into ./out
```
