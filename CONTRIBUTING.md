# Contributing to Oorja Club Web Platform

Welcome! This codebase is deliberately split into **content registries**, **3D scene modules**, **scroll transitions**, and **UI sections** so BIT Mesra Patna EEE members can work in parallel with minimal merge conflicts.

## 1. Quick Setup

```bash
git clone https://github.com/oorja-club/oorja-club-website.git
cd oorja-club-website
npm install
npm run dev
```

## 2. Where to Edit (By Responsibility)

- **Club Emails, Links, Institute Config:** [src/config/club.ts](../src/config/club.ts)
- **Wings & SPARK Copy:** [src/content/wings.ts](../src/content/wings.ts)
- **Hardware Projects & Open Slots:** [src/content/projects.ts](../src/content/projects.ts)
- **Upcoming Events & Team Executive Roster:** [src/content/team.ts](../src/content/team.ts)
- **3D WebGL Scenes:** [src/scenes/portalScenes.ts](../src/scenes/portalScenes.ts)
- **Scroll Transitions:** [src/components/transitions/](../src/components/transitions/)
- **Interactive Workbench / Forms:** [src/components/interactive/](../src/components/interactive/)

## 3. Branch & Verification Checklist

Create a feature branch (`feat/<track>-<topic>`), make changes inside your assigned slice, and verify locally before opening a PR against `main`:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

See [docs/WORK_DISTRIBUTION.md](./docs/WORK_DISTRIBUTION.md) for the ready-made 4-member ownership plan.
