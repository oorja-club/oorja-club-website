# Architecture — Oorja Club Showcase

```text
src/
├── types/domain.ts                        # Shared interfaces for achievements, SPARK & member profiles
├── config/club.ts                         # Club identity, contact email, @oorjaclub.bitp & campus links
├── content/
│   ├── achievements.ts                    # Section 01 milestones (inauguration + editable slots)
│   ├── magazine.ts                        # Section 02 SPARK Volume 1 edition & highlight slots
│   └── team.ts                            # Sections 03–04 Faculty mentors, 6 club wings & roster cards
├── engine/
│   ├── scrollMath.ts                      # Clamping, easing & exponential damping math
│   ├── scrollPhysics.ts                   # Unified 60fps DOM scroll driver
│   ├── PortalStage.tsx                    # Single-context scissor-tracked Three.js WebGL stage
│   └── PortalStageClient.tsx              # Client boundary & WebGL fallback guard
├── scenes/portalScenes.ts                 # WebGL 3D scene registry (`hero-discs`)
├── components/
│   ├── motion/MotionPrimitives.tsx        # Scroll progress bar, reveal choreography & easing tokens
│   ├── svg/PortalSvgs.tsx                 # Aperture, Wordmark, FolderTab, ChamferFrame & Orbital SVGs
│   ├── cards/
│   │   ├── ClubInfoCard.tsx               # PortalGL folder-tabbed beveled showcase card
│   │   └── MemberProfileCard.tsx          # Chamfered portrait slot + role/batch/wing card
│   ├── transitions/HeroScrollChoreography.tsx # Hero exit scroll zoom & fade
│   ├── layout/                            # Floating Navbar & Standing-Wave Footer
│   └── sections/
│       ├── HeroSection.tsx                # Front landing hero section
│       ├── AchievementsSection.tsx        # 01 Achievements & milestones section
│       ├── MagazineSection.tsx            # 02 SPARK Vol. 1 magazine showcase
│       ├── CoreTeamSection.tsx            # 03 Mentors & Core leadership cards
│       ├── MembersSection.tsx             # 04 Six-wing interactive filterable roster
│       └── ConnectSection.tsx             # 05 Instagram, copyable email & campus portal
└── app/
    ├── page.tsx                           # Complete ordered showcase home page (`/`)
    └── not-found.tsx                      # 404 fallback route
```
