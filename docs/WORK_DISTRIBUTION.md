# Team Work Distribution Guide — Oorja BIT Patna

This repository is engineered so **4+ club members** can build features independently without stepping on each other's files.

| Track | Suggested Owner | Owned Files / Folders | Example Tasks |
| :--- | :--- | :--- | :--- |
| **Track 1: Content, Events & Roster** | Club General Secretary / Content Lead | `src/config/club.ts`, `src/content/wings.ts`, `src/content/projects.ts`, `src/content/team.ts` | Add real executive member names, update upcoming semester workshops, log active project leads |
| **Track 2: 3D Portal Scenes** | Graphics / Three.js Lead | `src/scenes/portalScenes.ts`, `src/engine/` | Add new 3D motors, transformers, or custom GLSL arc shaders; bind via `<div data-portal-scene="your-id" />` |
| **Track 3: Signal Bench & Electrical Sim** | Power / Control Lead | `src/lib/electrical-sim.ts`, `src/components/interactive/OscilloscopeWorkbench.tsx` | Add Bode / FFT plots, DC-DC converter ripple modes, or RLC resonance presets |
| **Track 4: Induction, Transitions & UI** | Frontend / Motion Lead | `src/components/transitions/`, `src/components/interactive/JoinClubForm.tsx`, `src/app/join/page.tsx` | Wire a backend webhook / Google Sheets / Formspree endpoint to `JoinClubForm` or refine scroll transitions |

## Adding a New 3D Portal in 2 Steps

1. Register a scene entry inside `createPortalScenes` in `src/scenes/portalScenes.ts` (give it a unique key in `PortalSceneId`).
2. Drop `<div data-portal-scene="your-key" className="relative h-72 w-full" />` anywhere in a page with a `.portal-fallback` SVG underneath. `PortalStage` automatically scissor-clips and scroll-syncs it inside the single shared WebGL context.
