# Updating Oorja Showcase Content

This repository starts cleanly from the verified Front Landing baseline (`HeroSection` + `PortalStage`). New showcase sections are added incrementally:

- **Brand & Links:** [src/config/club.ts](./src/config/club.ts)
- **Hero & Sections:** [src/components/sections/](./src/components/sections/)
- **3D WebGL Scenes:** [src/scenes/portalScenes.ts](./src/scenes/portalScenes.ts)
- **Vector SVGs:** [src/components/svg/PortalSvgs.tsx](./src/components/svg/PortalSvgs.tsx)

## Verification

```bash
npm install
npm run typecheck && npm run lint && npm test && npm run build
```
