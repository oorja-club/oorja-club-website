import Link from "next/link";
import { ArrowRight, Award, BookOpen, Cpu, Sparkles, Users, Calendar } from "lucide-react";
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
      <HeroSection />

      {/* Section 2: Interactive Electrical Workbench */}
      <section id="workbench" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-photon sm:text-4xl">
                Interactive 3-Phase Signal &amp; Power Bench
              </h2>
              <p className="text-base text-muted">
                Tune grid frequency, load demand, and harmonic distortion across the
                exact converter and solar regimes studied inside BIT Patna&apos;s EEE labs.
              </p>
            </div>
            <Link
              href="/labs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:underline underline-offset-4"
            >
              <span>Inspect hardware benches</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <OscilloscopeWorkbench />
        </Reveal>
      </section>

      {/* Section 3: Technical Divisions & SPARK Initiative */}
      <section
        id="spark"
        className="border-y border-white/10 bg-void/70 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-bold text-photon sm:text-4xl">
                Technical Divisions &amp; the SPARK Wing
              </h2>
              <p className="text-base text-muted">
                Four focused engineering tracks bridging BIT Mesra&apos;s classroom theory
                to bench prototypes, competitive exams, and sustainable energy systems.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Featured SPARK Architecture Card */}
              <article className="panel-surface min-w-0 flex flex-col justify-between rounded-2xl border-amber/30 p-7 lg:col-span-5">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-amber/35 bg-amber/10 px-3 py-1 font-mono text-xs font-semibold text-amber">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      <span>SPARK · UNDER OORJA</span>
                    </span>
                    <span className="font-mono text-xs text-muted">
                      Learn · Build · Innovate · Grow
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-photon">
                      {sparkWing.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-amber">
                      {sparkWing.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {sparkWing.description}
                    </p>
                  </div>

                  {/* Geometric Bus Topology Schematic */}
                  <div className="rounded-xl border border-white/10 bg-obsidian/80 p-4">
                    <svg
                      viewBox="0 0 360 110"
                      className="w-full h-auto"
                      role="img"
                      aria-label="SPARK four-pillar power bus topology: Power, Innovation, Technology, Sustainability"
                    >
                      <line
                        x1="28"
                        y1="30"
                        x2="332"
                        y2="30"
                        stroke="#FFB800"
                        strokeWidth="2"
                      />
                      <line
                        x1="28"
                        y1="38"
                        x2="332"
                        y2="38"
                        stroke="#00F0FF"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                      />
                      {[
                        { x: 45, label: "POWER", color: "#FF3B5C" },
                        { x: 135, label: "INNOVATION", color: "#FFB800" },
                        { x: 225, label: "TECH", color: "#00F0FF" },
                        { x: 315, label: "SUSTAINABLE", color: "#34D399" },
                      ].map((node) => (
                        <g key={node.label}>
                          <line
                            x1={node.x}
                            y1="30"
                            x2={node.x}
                            y2="66"
                            stroke={node.color}
                            strokeWidth="2"
                          />
                          <circle cx={node.x} cy="30" r="4" fill={node.color} />
                          <circle cx={node.x} cy="66" r="6" fill="#0A0D14" stroke={node.color} strokeWidth="2" />
                          <text
                            x={node.x}
                            y="92"
                            fill="#F8FAFC"
                            fontSize="9.5"
                            fontWeight="600"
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

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {sparkWing.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={sparkWing.labLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:underline underline-offset-4"
                  >
                    <span>Solar Facility</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Stacked Core Technical Wings */}
              <div className="min-w-0 lg:col-span-7 flex flex-col gap-4">
                {coreWings.map((div) => (
                  <article
                    key={div.id}
                    className="panel-surface group rounded-2xl p-6 transition-colors hover:border-cyan/35"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2 max-w-xl">
                        <h3 className="font-display text-xl font-bold text-photon">
                          {div.title}
                        </h3>
                        <p className="text-sm font-medium" style={{ color: div.accentHex }}>
                          {div.tagline}
                        </p>
                        <p className="text-sm leading-relaxed text-muted">
                          {div.description}
                        </p>
                      </div>
                      <Link
                        href={div.labLink}
                        aria-label={`Inspect lab infrastructure for ${div.title}`}
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-obsidian text-photon transition-colors group-hover:border-cyan/45 group-hover:text-cyan"
                      >
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {div.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: BIT Patna EEE Research & Flagship Labs */}
      <section id="labs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-photon sm:text-4xl">
                BIT Patna EEE Laboratories &amp; Research Arsenal
              </h2>
              <p className="text-base text-muted">
                Every student track operates alongside real campus hardware — from
                real-time dSPACE simulation to 10 kVA power conversion racks.
              </p>
            </div>
            <Link
              href="/labs"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-cyan/35 bg-cyan/10 px-4 py-2 text-sm font-semibold text-cyan transition-colors hover:bg-cyan/15"
            >
              <span>All 6 Lab Systems &amp; 9 Faculty</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Sponsored Grant + Alumni Proof Callout Bar */}
          <div className="mb-8 grid gap-4 lg:grid-cols-12">
            <div className="panel-surface-cyan min-w-0 rounded-2xl p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-cyan">
                  ONGOING SPONSORED GRANT · {CAMPUS_PROFILE.researchGrantHighlight.agency}
                </span>
                <span className="font-mono text-lg font-bold text-amber tabular-nums">
                  {CAMPUS_PROFILE.researchGrantHighlight.amount}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-photon">
                {CAMPUS_PROFILE.researchGrantHighlight.title}
              </h3>
              <p className="mt-2 text-sm text-muted">
                Principal Investigators:{" "}
                <span className="text-photon font-medium">
                  {CAMPUS_PROFILE.researchGrantHighlight.investigators}
                </span>{" "}
                · {CAMPUS_PROFILE.researchGrantHighlight.department}.
              </p>
            </div>

            <div className="panel-surface min-w-0 rounded-2xl p-6 lg:col-span-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber">
                <Award className="size-4" aria-hidden="true" />
                <span>VERIFIED BIT PATNA EEE ALUMNI BENCHMARKS</span>
              </div>
              <div className="mt-4 space-y-3">
                {CAMPUS_PROFILE.alumniBenchmarks.map((alum) => (
                  <div
                    key={alum.name}
                    className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2.5 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-bold text-photon">{alum.name}</p>
                      <p className="text-xs text-muted">{alum.cohort}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-cyan text-right">
                      {alum.achievement}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Asymmetric 2 + 3 Flagship Lab Showcase */}
          <div className="grid gap-5 md:grid-cols-6">
            {flagshipLabs.map((lab, idx) => (
              <article
                key={lab.id}
                className={
                  idx < 2
                    ? "panel-surface rounded-2xl p-6 md:col-span-3"
                    : "panel-surface rounded-2xl p-6 md:col-span-2"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-cyan/30 bg-cyan/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan">
                    {lab.hardwareTag}
                  </span>
                  <Cpu className="size-4 text-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-photon">
                  {lab.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {lab.summary}
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-amber/90">
                  {lab.oorjaUseCase}
                </p>
              </article>
            ))}
          </div>

          {/* Thrust Tags */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-xs text-muted">RESEARCH THRUSTS:</span>
            {EEE_RESEARCH_THRUSTS.map((thrust) => (
              <span
                key={thrust}
                className="rounded-full border border-white/10 bg-panel/70 px-3 py-1 text-xs text-muted"
              >
                {thrust}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 5: NEP-2020 8-Semester EEE Curriculum Bridge */}
      <section
        id="curriculum-preview"
        className="border-y border-white/10 bg-void/70 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-bold text-photon sm:text-4xl">
                  168-Credit NEP-2020 EEE Curriculum Bridge
                </h2>
                <p className="text-base text-muted">
                  Inspect every semester from BIT Mesra&apos;s official MO-2024 B.Tech. EEE
                  course structure alongside the hands-on Oorja labs mapped to each stage.
                </p>
              </div>
              <Link
                href="/curriculum"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-panel px-4 py-2 text-sm font-semibold text-photon hover:border-cyan/45 hover:text-cyan"
              >
                <BookOpen className="size-4 text-cyan" aria-hidden="true" />
                <span>Full Searchable Syllabus</span>
              </Link>
            </div>
            <CurriculumExplorer compact />
          </Reveal>
        </div>
      </section>

      {/* Section 6: Faculty Advisors & Open Cohort Leadership */}
      <section id="faculty" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-3xl font-bold text-photon">
                  EEE Department Faculty Mentors
                </h2>
                <p className="text-sm text-muted max-w-xl">
                  Oorja projects align directly with active faculty research in power
                  electronics, microgrid protection, EV chargers, and smart-grid AI.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {EEE_FACULTY_ROSTER.slice(0, 6).map((faculty) => (
                  <article
                    key={faculty.id}
                    className="panel-surface rounded-xl p-5 space-y-2"
                  >
                    <h3 className="font-display text-lg font-bold text-photon">
                      {faculty.name}
                    </h3>
                    <p className="font-mono text-[11px] text-cyan">
                      {faculty.designation}
                    </p>
                    <p className="text-xs text-muted">{faculty.qualification}</p>
                    <p className="text-xs leading-relaxed text-photon/85 pt-1">
                      {faculty.focusHighlight}
                    </p>
                  </article>
                ))}
              </div>

              <Link
                href="/labs#faculty-roster"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:underline underline-offset-4"
              >
                <span>View all {EEE_FACULTY_ROSTER.length} faculty members &amp; contacts</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="min-w-0 lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-3xl font-bold text-photon">
                  Student Leadership &amp; Cohort Seats
                </h2>
                <p className="text-sm text-muted">
                  Transparent cohort tracks for the active academic cycle — step up
                  to lead hardware builds, simulation sprints, or SPARK outreach.
                </p>
              </div>

              <div className="panel-surface rounded-2xl divide-y divide-white/10">
                {COHORT_ROLES.map((item) => (
                  <div key={item.role} className="p-5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-photon">
                        {item.role}
                      </h3>
                      <span className="shrink-0 rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 font-mono text-[11px] text-amber">
                        {item.availability}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">{item.scope}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 7: Semester Cycles & Join CTA */}
      <section
        id="cycles"
        className="border-t border-white/10 bg-void/80 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl font-bold text-photon sm:text-4xl">
                  Upcoming Club Cycles &amp; Workshops
                </h2>
                <p className="text-base text-muted">
                  Structured orientations, MATLAB Simscape clinics, PCB build weekends,
                  and SPARK alumni forums across Monsoon &amp; Spring semesters.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {CLUB_CYCLE_EVENTS.map((ev) => (
                <article
                  key={ev.id}
                  className="panel-surface rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-photon">
                        {ev.title}
                      </h3>
                      <span className="shrink-0 rounded-md border border-white/15 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-amber">
                        {ev.status}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-cyan">{ev.wing}</p>
                    <p className="text-sm leading-relaxed text-muted">{ev.summary}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-cyan" aria-hidden="true" />
                      <span>{ev.scheduleLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="size-3.5 text-amber" aria-hidden="true" />
                      <span>{ev.targetAudience}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Closing High-Voltage CTA */}
            <div className="panel-surface-cyan mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-2xl font-bold text-photon sm:text-3xl">
                  Ready to wire real hardware at BIT Patna?
                </h2>
                <p className="text-sm sm:text-base text-muted">
                  Powering ideas, building tomorrow — submit your cohort induction
                  dossier or propose a lab build with Oorja and SPARK mentors.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/join"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-cyan px-6 text-sm font-bold text-obsidian transition-transform hover:-translate-y-0.5 hover:bg-cyan/90 touch-manipulation"
                >
                  <span>Start Induction Dossier</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={CAMPUS_PROFILE.contacts.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-panel px-5 text-sm font-semibold text-photon hover:border-cyan/45"
                >
                  <span>Oorja GitHub Org</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
