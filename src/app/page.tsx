import Link from "next/link";
import { ArrowRight, Calendar, Cpu, Sparkles, Users } from "lucide-react";
import { PortalStageClient } from "@/engine/PortalStageClient";
import { StickyCommandPill } from "@/components/layout/StickyCommandPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { TearMaskTransition } from "@/components/transitions/TearMaskTransition";
import { TiltedLaunchpadBox } from "@/components/transitions/TiltedLaunchpadBox";
import { StageApertureBand } from "@/components/transitions/StageApertureBand";
import { HorizonSingularityBand } from "@/components/transitions/HorizonSingularityBand";
import { OscilloscopeWorkbench } from "@/components/interactive/OscilloscopeWorkbench";
import { Reveal } from "@/components/animations/Reveal";
import { CLUB_CONFIG } from "@/config/club";
import { SPARK_WING, WINGS_CONTENT } from "@/content/wings";
import { CLUB_PROJECTS } from "@/content/projects";
import { CLUB_EVENTS, TEAM_SLOTS } from "@/content/team";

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

      {/* Band 3: Studio Crosshair Grid + Scroll-Tilting Signal-Red Launchpad */}
      <section
        id="launchpad"
        className="relative bg-studio-crosshair py-20 text-navy sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 3-2-1 Club Pillars */}
            <div className="relative z-30 min-w-0 lg:col-span-5 space-y-8">
              <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-navy sm:text-5xl">
                Every red frame on this page locks onto live hardware.
              </h2>

              <div className="space-y-4">
                {[
                  {
                    num: "3",
                    badge: "Power & Grids",
                    text: "Three-phase fault transients, relay coordination & microgrid control.",
                    tilt: "-rotate-1",
                    accent: "bg-navy text-photon",
                  },
                  {
                    num: "2",
                    badge: "EV & Drives",
                    text: "10 kVA SPWM inverters, motor drives & wireless EV charging coils.",
                    tilt: "rotate-1",
                    accent: "bg-phase-b text-photon",
                  },
                  {
                    num: "1",
                    badge: "Live Bench",
                    text: "dSPACE DS1104 real-time HIL, 10 kW Solar MPPT & DSO validation.",
                    tilt: "-rotate-1",
                    accent: "bg-phase-r text-photon",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="studio-card chamfer-card p-4 sm:p-5 flex items-start gap-4"
                  >
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold ${item.tilt} ${item.accent}`}
                    >
                      <span>{item.num}</span>
                      <span>{item.badge}</span>
                    </span>
                    <p className="text-sm leading-relaxed text-slate-ink">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Scroll-Tilting Signal-Red Tracking Frame (Canvas 01: 3-Φ HV Core) */}
            <div className="min-w-0 lg:col-span-7">
              <TiltedLaunchpadBox>
                <div className="relative z-30 inline-flex items-center gap-2 rounded-t-xl border-2 border-b-0 border-phase-r bg-phase-r px-4 py-1.5 font-mono text-xs font-bold text-photon">
                  <span>Canvas 01: 3-Φ HV Core</span>
                </div>
                <div className="chamfer-top-right bg-phase-r p-[2px]">
                  <div className="chamfer-top-right bg-studio-crosshair p-3">
                    <div
                      data-portal-scene="stator-launchpad"
                      className="relative h-[340px] w-full sm:h-[420px]"
                    >
                      <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                        <svg viewBox="0 0 260 280" className="h-64 w-auto" aria-hidden="true">
                          <polygon
                            points="130,24 152,248 108,248"
                            fill="none"
                            stroke="#001840"
                            strokeWidth="3"
                          />
                          <ellipse cx="130" cy="84" rx="58" ry="18" fill="none" stroke="#D80000" strokeWidth="3.5" />
                          <ellipse cx="130" cy="142" rx="76" ry="22" fill="none" stroke="#F8C000" strokeWidth="3.5" />
                          <ellipse cx="130" cy="200" rx="92" ry="24" fill="none" stroke="#0040B0" strokeWidth="3.5" />
                        </svg>
                      </div>
                    </div>
                    <div className="relative z-30 mt-2 flex items-center justify-between border-t border-phase-r/30 pt-2 font-mono text-[11px] text-navy">
                      <span>IGNITION &amp; STAGE SEPARATION</span>
                      <span className="text-phase-r font-bold">415 V · 50.00 Hz</span>
                    </div>
                  </div>
                </div>
              </TiltedLaunchpadBox>
            </div>
          </div>
        </div>
      </section>

      {/* Transition 2: Stage Separation + Rotating Stator Aperture Watermark */}
      <StageApertureBand />

      {/* Band 4: Folder-Tabbed Interactive Signal Bench & SPARK Red Scanline Card */}
      <section id="workbench" className="relative bg-studio py-20 text-navy">
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                  Interactive 3-Phase Signal &amp; Power Bench
                </h2>
                <p className="text-base text-slate-ink">
                  Tune frequency, load demand, and harmonic injection across real
                  power-electronics and solar regimes.
                </p>
              </div>
              <Link
                href="/join"
                className="inline-flex items-center gap-2 text-sm font-bold text-phase-r hover:underline underline-offset-4"
              >
                <span>Join a hardware track</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <OscilloscopeWorkbench />
          </Reveal>

          {/* SPARK Scanline Card + 3 Technical Wings */}
          <div id="spark" className="scroll-mt-24 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                Club Wings &amp; the SPARK Initiative
              </h2>
              <p className="text-base text-slate-ink">
                Modular technical divisions designed so members own specialized
                hardware, simulation, and mentoring streams.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-t-xl bg-phase-r px-4 py-1.5 font-mono text-xs font-bold text-photon">
                  <Sparkles className="size-3.5 text-phase-y" aria-hidden="true" />
                  <span>{SPARK_WING.badge}</span>
                </div>
                <article className="scanline-red chamfer-top-right p-7 text-photon shadow-[0_24px_50px_-20px_rgba(216,0,0,0.45)] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <p className="font-mono text-xs text-phase-y">
                      {SPARK_WING.sublabel}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-photon sm:text-3xl">
                      {SPARK_WING.title}
                    </h3>
                    <p className="text-sm font-semibold text-phase-y">
                      {SPARK_WING.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-photon/95">
                      {SPARK_WING.description}
                    </p>

                    <div className="rounded-xl border border-white/25 bg-navy/90 p-4">
                      <svg
                        viewBox="0 0 360 96"
                        className="w-full h-auto"
                        role="img"
                        aria-label="SPARK four-pillar busbar: Power, Innovation, Tech, Sustainable"
                      >
                        <line x1="26" y1="28" x2="334" y2="28" stroke="#F8C000" strokeWidth="2.5" />
                        {[
                          { x: 48, label: SPARK_WING.pillars[0], color: "#D80000" },
                          { x: 136, label: SPARK_WING.pillars[1], color: "#F8C000" },
                          { x: 224, label: SPARK_WING.pillars[2], color: "#1E6BFF" },
                          { x: 312, label: SPARK_WING.pillars[3], color: "#FFFFFF" },
                        ].map((node) => (
                          <g key={node.label}>
                            <line x1={node.x} y1="28" x2={node.x} y2="58" stroke={node.color} strokeWidth="2" />
                            <circle cx={node.x} cy="28" r="4" fill={node.color} />
                            <circle cx={node.x} cy="58" r="6" fill="#001840" stroke={node.color} strokeWidth="2" />
                            <text
                              x={node.x}
                              y="82"
                              fill="#FFFFFF"
                              fontSize="9.5"
                              fontWeight="700"
                              textAnchor="middle"
                              fontFamily="monospace"
                            >
                              {node.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/25 pt-4">
                    {SPARK_WING.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-navy/85 px-2.5 py-1 font-mono text-[11px] text-photon"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>

              <div className="min-w-0 lg:col-span-7 flex flex-col justify-between gap-4">
                {WINGS_CONTENT.map((wing) => {
                  const badgeBg =
                    wing.accent === "navy"
                      ? "bg-navy text-photon"
                      : wing.accent === "gold"
                        ? "bg-phase-y text-navy"
                        : "bg-phase-b text-photon";
                  return (
                    <article
                      key={wing.id}
                      className="studio-card chamfer-card p-6 transition-colors hover:border-phase-r/45"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2 max-w-xl">
                          <h3 className="font-display text-xl font-extrabold text-navy">
                            {wing.title}
                          </h3>
                          <p className="text-sm font-semibold text-phase-b">
                            {wing.tagline}
                          </p>
                          <p className="text-sm leading-relaxed text-slate-ink">
                            {wing.description}
                          </p>
                        </div>
                        <Link
                          href="/join"
                          aria-label={`Apply to ${wing.title}`}
                          className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${badgeBg}`}
                        >
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {wing.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-navy/15 bg-studio px-2.5 py-1 font-mono text-[11px] font-medium text-navy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 5: Dual Beveled Dark Portal Windows & Quote */}
      <section className="relative bg-studio-crosshair py-20 text-navy sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="chamfer-portal bg-white p-[4px] shadow-[0_22px_45px_-20px_rgba(0,24,64,0.45)]">
                <div className="chamfer-portal bg-void p-1">
                  <div
                    data-portal-scene="window-left"
                    className="relative h-52 w-full sm:h-60"
                  >
                    <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                      <svg viewBox="0 0 140 140" className="size-32" aria-hidden="true">
                        <circle cx="70" cy="70" r="46" fill="none" stroke="#F8C000" strokeWidth="4" />
                        <polygon points="70,38 96,70 70,102 44,70" fill="#001840" stroke="#1E6BFF" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <blockquote className="relative z-30 lg:col-span-4 text-center space-y-4 px-2">
              <p className="font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                &ldquo;If you want to find the secrets of the universe, think in
                terms of energy, frequency and vibration.&rdquo;
              </p>
              <footer className="font-mono text-xs font-semibold text-phase-r">
                Nikola Tesla — Electrical Pioneer
              </footer>
            </blockquote>

            <div className="lg:col-span-4">
              <div className="chamfer-portal bg-white p-[4px] shadow-[0_22px_45px_-20px_rgba(0,24,64,0.45)]">
                <div className="chamfer-portal bg-void p-1">
                  <div
                    data-portal-scene="window-right"
                    className="relative h-52 w-full sm:h-60"
                  >
                    <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                      <svg viewBox="0 0 140 140" className="size-32" aria-hidden="true">
                        <circle cx="70" cy="70" r="46" fill="none" stroke="#D80000" strokeWidth="4" />
                        <polygon points="70,38 96,70 70,102 44,70" fill="#001840" stroke="#F8C000" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Projects, Distributed Member Slots & Cycles */}
      <section
        id="projects"
        className="relative bg-void py-20 text-photon sm:py-24"
      >
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                  Active Club Hardware &amp; Open Tracks
                </h2>
                <p className="text-base text-mist">
                  Clean, distributable engineering modules ready for BIT Patna
                  members to claim, build, and maintain via GitHub.
                </p>
              </div>
              <a
                href={CLUB_CONFIG.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-phase-y/45 bg-phase-y/15 px-5 py-2 text-sm font-bold text-phase-y hover:bg-phase-y hover:text-navy transition-colors"
              >
                <span>Fork &amp; Claim on GitHub</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {CLUB_PROJECTS.map((prj) => (
                <article
                  key={prj.id}
                  className="void-card chamfer-card min-w-0 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-phase-b/50 bg-phase-b/20 px-2.5 py-1 font-mono text-xs font-semibold text-photon">
                        <Cpu className="size-3.5 text-phase-y" aria-hidden="true" />
                        <span>{prj.code}</span>
                      </span>
                      <span className="font-mono text-xs text-phase-y">
                        {prj.status}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-photon">
                      {prj.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-mist">{prj.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {prj.hardwareStack.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/15 bg-panel-dark px-2.5 py-1 font-mono text-[11px] text-mist"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-white/12 pt-3 flex items-center justify-between font-mono text-xs">
                    <span className="text-mist">{prj.wing}</span>
                    <span className="text-phase-r font-semibold">{prj.leadSlot}</span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <div id="team" className="scroll-mt-24">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-3xl font-extrabold text-photon">
                      Upcoming Club Cycles
                    </h2>
                    <p className="text-sm text-mist">
                      Orientations, KiCad sprints, and SPARK alumni technical forums.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {CLUB_EVENTS.map((ev) => (
                      <article
                        key={ev.id}
                        className="void-card chamfer-card p-5 space-y-2"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-photon">
                            {ev.title}
                          </h3>
                          <span className="rounded-md border border-phase-y/40 bg-phase-y/15 px-2.5 py-0.5 font-mono text-[11px] text-phase-y">
                            {ev.status}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-mist">
                          {ev.summary}
                        </p>
                        <div className="flex items-center gap-4 pt-1 font-mono text-xs text-mist/90">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5 text-phase-y" aria-hidden="true" />
                            <span>{ev.timing}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="size-3.5 text-phase-r" aria-hidden="true" />
                            <span>{ev.wing}</span>
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-3xl font-extrabold text-photon">
                      Modular Ownership &amp; Member Roles
                    </h2>
                    <p className="text-sm text-mist">
                      Distribute frontend sections, 3D scenes, or hardware benches
                      cleanly across club leads.
                    </p>
                  </div>

                  <div className="void-card chamfer-card divide-y divide-white/12">
                    {TEAM_SLOTS.map((slot) => (
                      <div key={slot.id} className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-photon">
                            {slot.role}
                          </h3>
                          <span className="shrink-0 rounded-full border border-phase-r/50 bg-phase-r/20 px-2.5 py-0.5 font-mono text-[11px] text-photon">
                            {slot.availability}
                          </span>
                        </div>
                        <p className="text-xs text-mist">{slot.domain}</p>
                        <p className="font-mono text-[11px] text-phase-y">
                          {slot.assignee}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Transition 3 & Finale: Curved Horizon + Red HUD + Zooming Electromagnetic Singularity */}
      <HorizonSingularityBand />
    </>
  );
}
