# Architecture — Oorja Event & Club Showcase

```text
src/
├── config/club.ts               # Club identity, contact email & campus URLs
├── content/
│   ├── highlights.ts            # Countdown pillars & SPARK wing copy
│   └── events.ts                # Upcoming club announcements & event showcase cards
├── engine/
│   ├── scrollMath.ts            # Clamping, easing & exponential damping math
│   ├── scrollPhysics.ts         # Unified 60fps DOM scroll driver (zero re-renders)
│   ├── PortalStage.tsx          # Single-context scissor-tracked Three.js WebGL stage
│   └── PortalStageClient.tsx    # Client boundary & WebGL fallback guard
├── scenes/portalScenes.ts       # 6 luminous 3D portals (`hero-discs` .. `singularity`)
├── components/
│   ├── svg/PortalSvgs.tsx       # Aperture, Wordmark, Spark crest, Chevrons, Frames, Trapezoid
│   ├── transitions/             # PortalGL scroll transition bands
│   ├── interactive/JoinClubForm.tsx # RSVP & instant Digital Event Pass generator
│   ├── layout/                  # Floating Navbar, Sticky RSVP pill & Wave Footer
│   └── sections/HeroSection.tsx # Opening showcase hero
└── app/
    ├── page.tsx                 # Main showcase landing page (`/`)
    └── join/page.tsx            # Digital Event Pass & RSVP (`/join/`)
```
