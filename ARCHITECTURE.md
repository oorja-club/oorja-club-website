# Architecture — Oorja Front Landing Baseline

```text
src/
├── config/club.ts               # Club identity, contact email, @oorjaclub.bitp & campus links
├── engine/
│   ├── scrollMath.ts            # Clamping, easing & exponential damping math
│   ├── scrollPhysics.ts         # Unified 60fps DOM scroll driver
│   ├── PortalStage.tsx          # Single-context scissor-tracked Three.js WebGL stage
│   └── PortalStageClient.tsx    # Client boundary & WebGL fallback guard
├── scenes/portalScenes.ts       # WebGL 3D scene registry (`hero-discs`)
├── components/
│   ├── svg/PortalSvgs.tsx       # Aperture, Wordmark, Sound Wave, Circle Arrow & Star Cluster SVGs
│   ├── transitions/HeroScrollChoreography.tsx # Hero exit scroll zoom & fade
│   ├── layout/                  # Floating Navbar & Standing-Wave Footer
│   └── sections/HeroSection.tsx # Front landing hero section
└── app/
    ├── page.tsx                 # Front landing page (`/`)
    └── not-found.tsx            # 404 fallback route
```
