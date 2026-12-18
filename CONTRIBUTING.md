# Updating Oorja Showcase Content

Club coordinators can update events, highlights, or showcase visuals cleanly without editing 3D engine internals:

- **Contact & Links:** [src/config/club.ts](./src/config/club.ts)
- **Event Announcements:** [src/content/events.ts](./src/content/events.ts)
- **SPARK & Spotlights:** [src/content/highlights.ts](./src/content/highlights.ts)
- **3D Visual Scenes:** [src/scenes/portalScenes.ts](./src/scenes/portalScenes.ts)
- **Custom Vector SVGs:** [src/components/svg/PortalSvgs.tsx](./src/components/svg/PortalSvgs.tsx)

## Verification

```bash
npm install
npm run typecheck && npm run lint && npm test && npm run build
```
