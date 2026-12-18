import Link from "next/link";
import { ArrowRight, Award, BookOpen, Calendar, Cpu, Sparkles, Users } from "lucide-react";
import { PortalStageClient } from "@/components/three/PortalStageClient";
import { StickyCommandPill } from "@/components/layout/StickyCommandPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { OscilloscopeWorkbench } from "@/components/interactive/OscilloscopeWorkbench";
import { CurriculumExplorer } from "@/components/interactive/CurriculumExplorer";
import { Reveal } from "@/components/animations/Reveal";
import { CAMPUS_PROFILE } from "@/data/campus";
import { CLUB_CYCLE_EVENTS, CLUB_DIVISIONS, COHORT_ROLES } from "@/data/club";
import { EEE_FACULTY_ROSTER } from "@/data/faculty";
import { EEE_LABS, EEE_RESEARCH_THRUSTS } from "@/data/labs";

export default function HomePage() {
  const sparkWing = CLUB_DIVISIONS.find((d) => d.id === "spark-sustainability")!;
  const coreWings = CLUB_DIVISIONS.filter((d) => d.id !== "spark-sustainability");
  const flagshipLabs = EEE_LABS.filter((l) => l.tier === "Flagship Research");

  return (
    <>
      <PortalStageClient />
      <StickyCommandPill />

      {/* Band 1: Light Studio Hero + Floating 3-Phase Induction Discs */}
      <HeroSection />

      {/* Band 2: Dark Void Statement + Synced 3D Induction Core */}
      <section
        id="void-statement"
        className="relative bg-void py-24 text-photon sm:py-28"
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
            *bench-tested inside BIT Mesra Patna&apos;s Department of EEE
          </p>
        </div>
      </section>

      {/* Band 3: Studio Crosshair Grid + Signal-Red Chamfered 3D Launchpad */}
      <section className="relative bg-studio-crosshair py-20 text-navy sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Manifesto & Tilted Index Badges */}
            <div className="relative z-30 min-w-0 lg:col-span-5 space-y-8">
              <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-navy sm:text-5xl">
                Every red frame on this page locks onto live lab engineering.
              </h2>

              <div className="space-y-4">
                {[
                  {
                    num: "3",
                    badge: "The Curriculum",
                    text: "168 credits across 8 NEP-2020 semesters — Circuit Theory to Switchgear & Protection.",
                    tilt: "-rotate-1",
                    accent: "bg-navy text-photon",
                  },
                  {
                    num: "2",
                    badge: "The Research",
                    text: "₹1.50 Crore ANRF EV Mission grant for grid-friendly wireless & conductive chargers.",
                    tilt: "rotate-1",
                    accent: "bg-phase-b text-photon",
                  },
                  {
                    num: "1",
                    badge: "The Proof",
                    text: "BIT Patna EEE alumni benchmarks: GATE AIR 1 (2022) & UPSC ESE AIR 34.",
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

            {/* Right Signal-Red Chamfered Tracking Frame (Canvas 01: 3-Φ Stator) */}
            <div className="min-w-0 lg:col-span-7">
              <div className="relative z-30 inline-flex items-center gap-2 rounded-t-xl border-2 border-b-0 border-phase-r bg-phase-r px-4 py-1.5 font-mono text-xs font-bold text-photon">
                <span>Canvas 01: 3-Φ Stator</span>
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
                    <span>SYNC: DOM-TO-WEBGL SCISSOR LOCK</span>
                    <span className="text-phase-r font-bold">415 V · 50.00 Hz</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Interactive Signal Bench & SPARK Scanline Card */}
      <section id="workbench" className="relative bg-studio py-20 text-navy">
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                  Interactive 3-Phase Signal &amp; Power Bench
                </h2>
                <p className="text-base text-slate-ink">
                  Adjust frequency, load demand, and harmonic injection across the
                  exact converter and solar presets run inside BIT Patna&apos;s EEE labs.
                </p>
              </div>
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 text-sm font-bold text-phase-r hover:underline underline-offset-4"
              >
                <span>Inspect lab benches</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <OscilloscopeWorkbench />
          </Reveal>

          {/* SPARK Scanline Card + 3 Technical Wings */}
          <div id="spark" className="scroll-mt-24 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                Technical Divisions &amp; the SPARK Wing
              </h2>
              <p className="text-base text-slate-ink">
                Four specialized tracks uniting Oorja&apos;s high-voltage hardware builds
                with SPARK&apos;s alumni mentorship and sustainability mission.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Solid Signal-Red Scanline Card (PortalGL Tracking Tab motif) */}
              <div className="min-w-0 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-t-xl bg-phase-r px-4 py-1.5 font-mono text-xs font-bold text-photon">
                  <Sparkles className="size-3.5 text-phase-y" aria-hidden="true" />
                  <span>Wing 02 · SPARK</span>
                </div>
                <article className="scanline-red chamfer-top-right p-7 text-photon shadow-[0_24px_50px_-20px_rgba(216,0,0,0.45)] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-phase-y">
                      <span>UNDER OORJA CLUB</span>
                      <span>LEARN · BUILD · INNOVATE · GROW</span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-photon sm:text-3xl">
                      {sparkWing.title}
                    </h3>
                    <p className="text-sm font-semibold text-phase-y">
                      {sparkWing.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-photon/95">
                      {sparkWing.description}
                    </p>

                    <div className="rounded-xl border border-white/25 bg-navy/90 p-4">
                      <svg
                        viewBox="0 0 360 96"
                        className="w-full h-auto"
                        role="img"
                        aria-label="SPARK four-pillar power busbar: Power, Innovation, Tech, Sustainable"
                      >
                        <line x1="26" y1="28" x2="334" y2="28" stroke="#F8C000" strokeWidth="2.5" />
                        {[
                          { x: 48, label: "POWER", color: "#D80000" },
                          { x: 136, label: "INNOVATION", color: "#F8C000" },
                          { x: 224, label: "TECH", color: "#1E6BFF" },
                          { x: 312, label: "SUSTAINABLE", color: "#FFFFFF" },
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

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/25 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {sparkWing.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-navy/85 px-2.5 py-1 font-mono text-[11px] text-photon"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={sparkWing.labLink}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-phase-y hover:underline underline-offset-4"
                    >
                      <span>Solar Lab</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>

              {/* Stacked Core Divisions */}
              <div className="min-w-0 lg:col-span-7 flex flex-col justify-between gap-4">
                {coreWings.map((div, idx) => {
                  const badgeBg =
                    idx === 0
                      ? "bg-navy text-photon"
                      : idx === 1
                        ? "bg-phase-y text-navy"
                        : "bg-phase-b text-photon";
                  return (
                    <article
                      key={div.id}
                      className="studio-card chamfer-card p-6 transition-colors hover:border-phase-r/45"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2 max-w-xl">
                          <h3 className="font-display text-xl font-extrabold text-navy">
                            {div.title}
                          </h3>
                          <p className="text-sm font-semibold text-phase-b">
                            {div.tagline}
                          </p>
                          <p className="text-sm leading-relaxed text-slate-ink">
                            {div.description}
                          </p>
                        </div>
                        <Link
                          href={div.labLink}
                          aria-label={`Inspect lab infrastructure for ${div.title}`}
                          className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${badgeBg}`}
                        >
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {div.stackTags.map((tag) => (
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

      {/* Band 5: Chamfered Portal Windows & Quote Band (PortalGL-Inspired) */}
      <section className="relative bg-studio-crosshair py-20 text-navy sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Beveled Dark Portal Window (no z-20 wrapper so z-20 WebGL renders above bg-void!) */}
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

            {/* High-Contrast Quote Center */}
            <blockquote className="relative z-30 lg:col-span-4 text-center space-y-4 px-2">
              <p className="font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                &ldquo;If you want to find the secrets of the universe, think in
                terms of energy, frequency and vibration.&rdquo;
              </p>
              <footer className="font-mono text-xs font-semibold text-phase-r">
                Nikola Tesla — Electrical Pioneer
              </footer>
            </blockquote>

            {/* Right Beveled Dark Portal Window */}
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

      {/* Band 6: Dark Void Labs, 168-Credit Curriculum Bridge, Faculty & Cycles */}
      <section
        id="labs"
        className="relative bg-void py-20 text-photon sm:py-24"
      >
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Labs + Grant + Alumni */}
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                  BIT Patna EEE Laboratories &amp; Research
                </h2>
                <p className="text-base text-mist">
                  Student builds connect directly to real campus testbeds — from
                  dSPACE real-time simulation to 10 kVA power conversion racks.
                </p>
              </div>
              <Link
                href="/labs"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-phase-y/45 bg-phase-y/15 px-5 py-2 text-sm font-bold text-phase-y transition-colors hover:bg-phase-y hover:text-navy"
              >
                <span>All 6 Labs &amp; 9 Faculty</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mb-8 grid gap-5 lg:grid-cols-12">
              <div className="void-card chamfer-card min-w-0 p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-phase-y">
                    SPONSORED GRANT · {CAMPUS_PROFILE.researchGrantHighlight.agency}
                  </span>
                  <span className="font-mono text-lg font-bold text-phase-r tabular-nums">
                    {CAMPUS_PROFILE.researchGrantHighlight.amount}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-photon">
                  {CAMPUS_PROFILE.researchGrantHighlight.title}
                </h3>
                <p className="mt-2 text-sm text-mist">
                  Investigators:{" "}
                  <strong className="font-semibold text-photon">
                    {CAMPUS_PROFILE.researchGrantHighlight.investigators}
                  </strong>{" "}
                  · {CAMPUS_PROFILE.researchGrantHighlight.department}
                </p>
              </div>

              <div className="void-card chamfer-card min-w-0 p-6 lg:col-span-5 flex flex-col justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-phase-y">
                  <Award className="size-4" aria-hidden="true" />
                  <span>BIT PATNA EEE ALUMNI BENCHMARKS</span>
                </div>
                <div className="mt-4 space-y-3">
                  {CAMPUS_PROFILE.alumniBenchmarks.map((alum) => (
                    <div
                      key={alum.name}
                      className="flex items-baseline justify-between gap-3 border-b border-white/12 pb-2.5 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-bold text-photon">{alum.name}</p>
                        <p className="text-xs text-mist">{alum.cohort}</p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-phase-y text-right">
                        {alum.achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-6">
              {flagshipLabs.map((lab, idx) => (
                <article
                  key={lab.id}
                  className={
                    idx < 2
                      ? "void-card chamfer-card min-w-0 p-6 md:col-span-3"
                      : "void-card chamfer-card min-w-0 p-6 md:col-span-2"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-phase-b/45 bg-phase-b/20 px-2.5 py-1 font-mono text-xs font-semibold text-photon">
                      {lab.hardwareTag}
                    </span>
                    <Cpu className="size-4 text-phase-y" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-photon">
                    {lab.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {lab.summary}
                  </p>
                  <p className="mt-4 border-t border-white/12 pt-3 text-xs leading-relaxed text-phase-y/95">
                    {lab.oorjaUseCase}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-xs text-phase-y">THRUST AREAS:</span>
              {EEE_RESEARCH_THRUSTS.map((thrust) => (
                <span
                  key={thrust}
                  className="rounded-full border border-white/15 bg-panel-dark px-3 py-1 text-xs text-mist"
                >
                  {thrust}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Curriculum Preview */}
          <div id="curriculum-preview" className="scroll-mt-24">
            <Reveal>
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                    168-Credit NEP-2020 EEE Curriculum Bridge
                  </h2>
                  <p className="text-base text-mist">
                    Browse all 8 semesters from BIT Mesra&apos;s MO-2024 syllabus mapped
                    to Oorja hardware tracks.
                  </p>
                </div>
                <Link
                  href="/curriculum"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-panel-dark px-5 py-2 text-sm font-semibold text-photon hover:border-phase-y hover:text-phase-y"
                >
                  <BookOpen className="size-4 text-phase-y" aria-hidden="true" />
                  <span>Full Searchable Syllabus</span>
                </Link>
              </div>
              <CurriculumExplorer compact />
            </Reveal>
          </div>

          {/* Faculty Mentors + Cohort Seats */}
          <div id="faculty" className="scroll-mt-24">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-3xl font-extrabold text-photon">
                      EEE Faculty Mentors
                    </h2>
                    <p className="text-sm text-mist max-w-xl">
                      Verified BIT Patna EEE faculty supervising research across power
                      electronics, microgrids, EV charging, and smart-grid AI.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {EEE_FACULTY_ROSTER.slice(0, 6).map((faculty) => (
                      <article
                        key={faculty.id}
                        className="void-card rounded-xl p-5 space-y-2"
                      >
                        <h3 className="font-display text-lg font-bold text-photon">
                          {faculty.name}
                        </h3>
                        <p className="font-mono text-[11px] text-phase-y">
                          {faculty.designation}
                        </p>
                        <p className="text-xs text-mist">{faculty.qualification}</p>
                        <p className="text-xs leading-relaxed text-photon/90 pt-1">
                          {faculty.focusHighlight}
                        </p>
                      </article>
                    ))}
                  </div>

                  <Link
                    href="/labs#faculty-roster"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-phase-y hover:underline underline-offset-4"
                  >
                    <span>View all {EEE_FACULTY_ROSTER.length} faculty members &amp; contacts</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="min-w-0 lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <h2 className="font-display text-3xl font-extrabold text-photon">
                      Student Cohort Seats
                    </h2>
                    <p className="text-sm text-mist">
                      Open technical leads and coordinator pathways for incoming BIT
                      Patna batches.
                    </p>
                  </div>

                  <div className="void-card chamfer-card divide-y divide-white/12">
                    {COHORT_ROLES.map((item) => (
                      <div key={item.role} className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-photon">
                            {item.role}
                          </h3>
                          <span className="shrink-0 rounded-full border border-phase-r/50 bg-phase-r/20 px-2.5 py-0.5 font-mono text-[11px] text-photon">
                            {item.availability}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-mist">{item.scope}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Upcoming Cycles & Final Join Panel */}
          <div id="cycles" className="scroll-mt-24">
            <Reveal>
              <div className="mb-8 space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                  Semester Cycles &amp; Hardware Sprints
                </h2>
                <p className="text-base text-mist">
                  Orientation clinics, MATLAB Simscape workshops, KiCad PCB
                  weekends, and SPARK alumni sessions.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {CLUB_CYCLE_EVENTS.map((ev) => (
                  <article
                    key={ev.id}
                    className="void-card chamfer-card p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-photon">
                          {ev.title}
                        </h3>
                        <span className="shrink-0 rounded-md border border-phase-y/40 bg-phase-y/15 px-2.5 py-1 font-mono text-[11px] text-phase-y">
                          {ev.status}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-arc-blue">{ev.wing}</p>
                      <p className="text-sm leading-relaxed text-mist">{ev.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3.5 text-xs text-mist">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5 text-phase-y" aria-hidden="true" />
                        <span>{ev.scheduleLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-3.5 text-phase-r" aria-hidden="true" />
                        <span>{ev.targetAudience}</span>
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="chamfer-card mt-12 flex flex-col items-start justify-between gap-6 border-2 border-phase-r bg-panel-dark p-7 sm:p-10 lg:flex-row lg:items-center">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-2xl font-extrabold text-photon sm:text-3xl">
                    Ready to wire real hardware at BIT Patna?
                  </h2>
                  <p className="text-sm sm:text-base text-mist">
                    Powering ideas, building tomorrow — compile your induction
                    dossier or pitch a lab build with Oorja and SPARK mentors.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/join"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-phase-r px-6 text-sm font-bold text-photon transition-transform hover:-translate-y-0.5 hover:bg-phase-y hover:text-navy touch-manipulation"
                  >
                    <span>Start Induction Dossier</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={CAMPUS_PROFILE.contacts.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-void px-5 text-sm font-semibold text-photon hover:border-phase-y"
                  >
                    <span>Oorja GitHub Org</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
