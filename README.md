# Oorja — Electrical & Electronics Engineering Club (BIT Mesra Patna)

Official web platform for **Oorja Electrical Engineering Society** (`Power · Innovate · Drive`) and its **SPARK** wing at **Birla Institute of Technology (BIT), Mesra — Patna Off-Campus** (`Department of Electrical and Electronics Engineering`).

- **GitHub Organization:** [github.com/oorja-club](https://github.com/oorja-club)
- **Club Contact:** `oorjaclubbitp@gmail.com`
- **Department Portal:** [bitmesra.ac.in/edudepartment/8/92](https://bitmesra.ac.in/edudepartment/8/92)

## Key Capabilities

- **3D Electromagnetic Stator-Rotor Core:** Interactive WebGL (`three`) 3-phase RYB stator assembly with cursor magnetic tilt, `50.00 Hz` telemetry HUD, Play/Pause & Reset controls, offscreen `IntersectionObserver` pausing, and SVG schematic fallback.
- **Live 3-Phase Signal & Power Workbench:** Real-time 60fps HTML5 Canvas oscilloscope + circular phasor vector plot across 4 BIT Patna lab presets (`3-Φ Grid Bus`, `10 kVA Inverter`, `10 kW Solar MPPT`, `EV Static Wireless Charger`).
- **NEP-2020 8-Semester EEE Roadmap (`/curriculum`):** Complete 168-credit B.Tech. EEE (`MO-2024` pattern) course browser mapped semester-by-semester to hands-on Oorja lab tracks.
- **BIT Patna EEE Labs & Faculty Directory (`/labs`):** Verified department infrastructure (`dSPACE DS1104`, `10 kVA Inverter Rack`, `10 kW Solar Simulator`, `1 kW PV Microgrid`, `DSOs`), ₹1.50 Cr ANRF EV Mission grant highlight, and full 9-member EEE faculty roster.
- **Cohort Induction Studio (`/join`):** Client-validated dossier builder (`BTECH/XXXXX/XX` format check) with clipboard export and `mailto:oorjaclubbitp@gmail.com` dispatch.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export `output: "export"`)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **3D & Motion:** Three.js (`three`), Framer Motion (`framer-motion`)
- **Testing:** Node native test runner (`node --experimental-strip-types --test`)

## Local Development & Verification

```bash
npm install
npm run dev         # Start local Turbopack dev server
npm run typecheck   # Run strict TypeScript check (tsc --noEmit)
npm run lint        # Run ESLint (Next core-web-vitals + TypeScript)
npm test            # Run domain unit tests (curriculum sum, simulator bounds, validation)
npm run build       # Generate static production bundle in ./out
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [DESIGN.md](./DESIGN.md) for system design and token documentation.
