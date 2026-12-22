# Architecture — Oorja Club Platform & Admin CMS

```text
render.yaml                                # Render Web Service Blueprint (`oorja-club-api`)
vercel.json                                # Vercel Next.js build & security header config

backend/
├── auth.mjs                               # Scrypt password hashing + HMAC-SHA256 session tokens
├── store.mjs                              # node:sqlite relational store (incl. `inquiries`) + JSON sync
└── server.mjs                             # Zero-dep REST API (`0.0.0.0`, Vercel CORS, `/api/*`, `/uploads/*`)

public/
├── data/club-data.json                    # Single source of truth synced by backend / GitHub CMS
├── uploads/                               # Uploaded member portraits & magazine artwork
└── brand/                                 # Official Oorja crests, BIT Mesra seal & SPARK cover

src/
├── types/domain.ts                        # Shared domain contracts (`ClubDataBundle`, `ClubBatch`, etc.)
├── context/ClubDataContext.tsx            # Zero-flash static seed + live API / preview draft hydration
├── lib/
│   ├── assets.ts                          # BasePath-aware asset URL resolution
│   ├── cn.ts                              # Class merging helper
│   └── githubPublish.ts                   # Direct GitHub Contents API CMS publisher for static Admin
├── content/                               # Default typed exports backed by `public/data/club-data.json`
├── engine/                                # Three.js WebGL stage & smooth 60fps damped scroll math
├── scenes/portalScenes.ts                 # Hero 3D luminous orbital discs scene
├── components/
│   ├── admin/AdminClient.tsx              # Full Admin CMS panel (`/admin`)
│   ├── cards/                             # Simplified `ClubInfoCard` & `MemberProfileCard`
│   ├── motion/MotionPrimitives.tsx        # Scroll progress bar & staggered section reveals
│   ├── layout/                            # Floating Navbar + Standing-Wave Footer
│   └── sections/                          # Hero, Achievements, Magazine, Core Team, Batch Members, Connect
└── app/
    ├── page.tsx                           # Showcase home page (`/`)
    ├── admin/page.tsx                     # Admin Panel (`/admin/`)
    └── not-found.tsx                      # 404 fallback route
```
