# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js 16 (App Router, static export ready for GitHub Pages / Vercel), React 19, TypeScript, Tailwind CSS v4, Three.js (WebGL), Framer Motion, Lucide React

## Users

- **Primary:** B.Tech. Electrical & Electronics Engineering (EEE) students at BIT Mesra — Patna Off-Campus (incoming freshers through final-year builders) exploring projects, lab access, workshops, and club membership.
- **Secondary:** Cross-branch BIT Patna students (ECE, CSE, AIML, Mech, Civil), EEE faculty advisors, alumni, and external workshop/competition partners evaluating the society.

## Product Purpose

Establish the official digital headquarters for **Oorja** (Oorja Electrical Engineering Society, BIT Mesra Off-Campus Patna) and its **SPARK** wing — connecting high-voltage electrical engineering theory (NEP-2020 168-credit B.Tech. EEE curriculum) with hands-on laboratory prototyping, EV powertrain/wireless charging, smart grids, solar PV, and embedded control.

## Positioning

Unlike generic campus club portals, Oorja's web platform runs a real mathematical 3-phase & power-electronics simulator, maps every semester of BIT Mesra's NEP-2020 EEE syllabus directly to campus lab hardware (dSPACE DS1104, 10 kVA inverters, 10 kW solar simulator), and grounds every claim in verified BIT Patna department data.

## Operating Context

- Campus: Birla Institute of Technology (BIT), Mesra — Patna Off-Campus (`campus_id = 8`), PO BV College, Near JPNI Airport, Patna – 800014, Bihar.
- Academic Calendar: Monsoon (`MO`) & Spring (`SP`) semesters aligned to BIT Mesra NEP-2020 curriculum (`MO-2024` pattern, 168 credits).
- Source-controlled at `https://github.com/oorja-club/oorja-club-website` with static export (`out/`) compatible with GitHub Pages and Vercel.

## Capabilities and Constraints

- Interactive 3D electromagnetic rotor/flux core (WebGL via Three.js) with graceful reduced-motion and non-WebGL schematic fallbacks.
- Live HTML5 Canvas 3-phase oscilloscope, phasor diagram, Solar MPPT P-V tracker, and EV inductive resonance visualizer.
- Full 8-semester 168-credit BIT Mesra EEE curriculum browser mapped to Oorja hardware tracks (`/curriculum`).
- Verified BIT Patna EEE laboratories, ₹1.50 Cr ANRF EV grant, faculty directory, and alumni milestones (`/labs`).
- Client-validated club membership & project pitch intake (`BTECH/XXXXX/XX` format aware) exporting a formatted application dossier + `mailto:oorjaclubbitp@gmail.com` dispatch (`/join`).
- **Explicit Undecided / Open Data:** Current student office-bearer names and finalized semester event dates are not yet supplied in a roster file and are modeled as open cohort positions / proposed cycle tracks without fabricated names or fake metrics.

## Brand Commitments

- **Official Name:** Oorja — Electrical & Electronics Engineering Club, BIT Mesra Patna Off-Campus (`Oorja Electrical Engineering Society`).
- **Mottos:** `Power · Innovate · Drive` (club crest) and `Powering Ideas | Building Tomorrow` (society banner).
- **SPARK Sub-Wing:** `Synergy · Professionalism · Alumni · Relationships · Knowledge` (`Learn · Build · Innovate · Grow`).
- **Visual Direction (User-Requested Electric + Brand Assets):** High-voltage dark obsidian (`#0A0D14`), switchgear slate (`#111726` / `#161B2E`), electric cyan (`#00F0FF`) primary arc, high-voltage gold/amber (`#FFB800`) secondary busbar accent, and photon white (`#F8FAFC`), preserving clean circular Oorja and BIT Mesra emblems.

## Evidence on Hand

- `/Users/mohan/college/GEMINI.md` & `reference/bitmesra-portal-map.md`: BIT Patna campus profile, portals, office contacts.
- `/Users/mohan/college/reference/bitmesra-eee-curriculum.md`: Complete 8-semester 168-credit B.Tech. EEE NEP-2020 syllabus.
- `https://bitmesra.ac.in/edudepartment/8/92` & `facultyList/8/92`: Verified EEE faculty roster (9 members), labs (dSPACE DS1104, 10 kVA inverter, 1 kW PV, 10 kW solar simulator), research areas, ₹1.50 Cr ANRF EV grant, GATE AIR 1 & UPSC ESE AIR 34 alumni achievements.
- `/Users/mohan/Projects/oorja/creatw/brand/`: Official Oorja circular crest, BIT Mesra seal, and Oorja aesthetic guidelines.

## Product Principles

1. **Engineering Truth Over Decoration:** Every diagram, waveform, lab spec, and course code matches real electrical physics and verified BIT Mesra data.
2. **Zero Fabricated Social Proof:** Never invent student counts, member rosters, quotes, or dates; label open seats and cycle proposals clearly.
3. **Resilient Performance:** Interactive 3D and canvas scopes pause offscreen, honor `prefers-reduced-motion`, and degrade cleanly on constrained hardware.
4. **Accessible Switchgear Contrast:** High-contrast typography, semantic landmarks, keyboard navigation, and visible focus states across all viewports.
