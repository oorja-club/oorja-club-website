<div align="center">

<img src="./public/brand/oorja-emblem.png" alt="Oorja Club Crest" width="110" />

# OORJA — BIT Patna

**Power · Innovate · Drive** · *Empowering Ideas. Electrifying Futures.*

*A student-led club at **BIT Mesra — Patna Campus** focused on energy, innovation, technology and creativity.*

**[Explore the Live Showcase →](https://oorja-club.github.io/oorja-club-website/)** · **[Follow @oorjaclub.bitp on Instagram →](https://www.instagram.com/oorjaclub.bitp/)**

</div>

---

## Showcase Architecture

1. **Front Showcase:** Official circular crests, 3D luminous orbiting stage (`PortalStage`), interactive WebAudio ambient toggle, and club positioning.
2. **Achievements (`#achievements`):** Clean milestone showcase spotlighting Oorja's October 2026 BIT Patna inauguration with IIC and structured milestone slots.
3. **Club Magazine (`#magazine`):** Interactive scroll-driven **SPARK, Volume 1** showcase (`public/brand/spark-showcase.webp`) and feature article cards.
4. **Core Team (`#core-team`):** Faculty Mentors strip (`Dr. Shradha Kishore`, `Dr. Adhishree`, `Mr. R. K. Mishra`) alongside OORJA ’27 leadership cards.
5. **Batch-Wise Member Directory (`#members`):** Organized cohort-by-cohort (`Batch 2K23`, `Batch 2K24`, `Batch 2K25`, `Batch 2K26`) with gliding Batch filter tabs, Wing filters, and live search.
6. **Social Media & Connect (`#connect`):** Direct links to `@oorjaclub.bitp`, one-click copyable `oorjaclubbitp@gmail.com`, and BIT Mesra Patna Campus details.
7. **Admin Panel (`/admin/`) & Backend (`backend/`):** Node + SQLite (`node:sqlite`) REST API + Admin workspace for updating batches, batch-wise members, portraits, core mentors, achievements, magazine, and club contact info — plus direct GitHub Pages publishing and JSON export.

## Local Development & Backend

```bash
npm install

# Terminal 1: Start Node + SQLite Backend API (http://localhost:4000)
npm run backend

# Terminal 2: Start Next.js Frontend (http://localhost:3000)
npm run dev
```

Visit `http://localhost:3000/admin` to set an initial admin passcode (or configure `OORJA_ADMIN_PASSWORD` in `.env` from `.env.example`) and manage all club data live.

## Connect

- **Instagram:** [@oorjaclub.bitp](https://www.instagram.com/oorjaclub.bitp/)
- **Email:** [oorjaclubbitp@gmail.com](mailto:oorjaclubbitp@gmail.com)
- **Campus:** BIT Mesra — Patna Off-Campus, PO BV College, Near JPNI Airport, Patna – 800014
