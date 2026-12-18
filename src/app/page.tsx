import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortalStageClient } from "@/engine/PortalStageClient";
import { StickyCommandPill } from "@/components/layout/StickyCommandPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { TearMaskTransition } from "@/components/transitions/TearMaskTransition";
import { LaunchpadSequenceBand } from "@/components/transitions/LaunchpadSequenceBand";
import { StageApertureBand } from "@/components/transitions/StageApertureBand";
import { HorizontalTrackBand } from "@/components/transitions/HorizontalTrackBand";
import { TrapezoidPortalBand } from "@/components/transitions/TrapezoidPortalBand";
import { HorizonSingularityBand } from "@/components/transitions/HorizonSingularityBand";
import { Reveal } from "@/components/animations/Reveal";
import { ChamferVectorFrame, FolderTabSvg } from "@/components/svg/PortalSvgs";
import { CLUB_CONFIG } from "@/config/club";
import { TEAM_SLOTS } from "@/content/team";

export default function HomePage() {
  return (
    <>
      <PortalStageClient />
      <StickyCommandPill />

      {/* Band 1: Light Studio Hero + Scroll-Zoom Choreography + 4 Floating 3-Φ Discs */}
      <HeroSection />

      {/* Band 2: Dark Void Statement + Synced 3D Induction Rotor */}
      <section
        id="void-statement"
        className="relative bg-void pt-24 pb-16 text-photon sm:pt-28 sm:pb-20"
      >
        <div className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold leading-[1.05] text-photon sm:text-5xl">
            Whiteboard equations alone never tripped a protection relay.
          </h2>
        </div>

        <div
          data-portal-scene="void-core"
          className="relative mx-auto my-8 h-64 max-w-md sm:h-80"
        >
          <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
            <svg viewBox="0 0 220 220" className="size-56" aria-hidden="true">
              <circle cx="110" cy="110" r="82" fill="none" stroke="#1E6BFF" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="110" cy="110" r="56" fill="#08142E" stroke="#F8C000" strokeWidth="5" />
              <path d="M116 74L92 114H113L102 146L132 104H111L116 74Z" fill="#D80000" />
            </svg>
          </div>
        </div>

        <div className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-3">
          <p className="font-display text-2xl font-bold leading-tight text-photon sm:text-4xl">
            Real power lives in transients<span className="text-phase-y">*</span>,
            harmonics, and hardware.
          </p>
          <p className="font-mono text-xs text-mist">
            *bench-tested by Oorja inside BIT Mesra Patna&apos;s EEE labs
          </p>
        </div>
      </section>

      {/* Transition 1: Scroll-Driven Jagged Electrical Tear Wipe (Void -> Light Blueprint) */}
      <TearMaskTransition />

      {/* Band 3: Studio Crosshair + 3-2-1 Chevron Stepper + Branch Trace + Tilting Red Canvas 01 */}
      <LaunchpadSequenceBand />

      {/* Transition 2: Stage Separation + Rotating Stator Aperture Watermark */}
      <StageApertureBand />

      {/* Band 4: PortalGL Sticky Horizontal Scroll Track (SPARK, Wings, Lab PO, GitHub Star) */}
      <HorizontalTrackBand />

      {/* Band 5: PortalGL 3-Panel Slanted Trapezoid Aperture + Tesla Quote */}
      <TrapezoidPortalBand />

      {/* Band 6: Compact Club Ownership & Open Cohort Bridge */}
      <section id="projects" className="relative bg-void pt-20 pb-8 text-photon sm:pt-24">
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              <div className="min-w-0 lg:col-span-5 space-y-5">
                <FolderTabSvg label="MODULAR COHORT // BIT PATNA" tone="red" />
                <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                  Fork a module. Lead a hardware bench.
                </h2>
                <p className="text-sm leading-relaxed text-mist sm:text-base">
                  No bloated documentation walls — Oorja splits wings, 3D scenes,
                  and power bench simulations into isolated codebase tracks so
                  BIT Patna contributors ship without merge conflicts.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/tracks"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-phase-y px-5 text-sm font-bold text-navy hover:bg-photon transition-colors"
                  >
                    <span>Open Signal Bench &amp; Tracks</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={CLUB_CONFIG.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-panel-dark px-5 text-sm font-semibold text-photon hover:border-phase-y transition-colors"
                  >
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <ChamferVectorFrame
                  variant="double-notch"
                  strokeColor="#1E6BFF"
                  bgColor="#08142E"
                  className="p-5 sm:p-6 text-photon"
                >
                  <div className="divide-y divide-white/12">
                    {TEAM_SLOTS.map((slot) => (
                      <div
                        key={slot.id}
                        className="py-3.5 first:pt-1 last:pb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-0.5">
                          <h3 className="font-display text-base font-bold text-photon">
                            {slot.role}
                          </h3>
                          <p className="text-xs text-mist">{slot.domain}</p>
                        </div>
                        <span className="inline-flex shrink-0 self-start sm:self-center rounded-full border border-phase-r/55 bg-phase-r/20 px-3 py-1 font-mono text-[11px] text-photon">
                          {slot.availability}
                        </span>
                      </div>
                    ))}
                  </div>
                </ChamferVectorFrame>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transition 3 & Finale: Curved Horizon + Red HUD + Zooming Electromagnetic Singularity */}
      <HorizonSingularityBand />
    </>
  );
}
