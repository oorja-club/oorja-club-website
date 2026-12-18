import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Cpu, Mail, Phone, ExternalLink } from "lucide-react";
import { CAMPUS_PROFILE } from "@/data/campus";
import { EEE_FACULTY_ROSTER } from "@/data/faculty";
import { EEE_LABS } from "@/data/labs";

export const metadata: Metadata = {
  title: "EEE Laboratories & Faculty Mentors",
  description:
    "Explore BIT Mesra Patna EEE research laboratories (dSPACE DS1104, 10 kVA inverters, 10 kW Solar Simulator) and faculty advisors.",
};

export default function LabsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-cyan transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to Oorja Hub</span>
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold text-photon sm:text-5xl">
              BIT Patna EEE Laboratories &amp; Faculty
            </h1>
            <p className="text-base text-muted">
              Verified Department of Electrical &amp; Electronics Engineering lab
              infrastructure and faculty mentors guiding Oorja&apos;s hardware,
              power electronics, and smart-grid tracks.
            </p>
          </div>
          <a
            href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-panel px-4 py-2 text-sm font-semibold text-photon hover:border-cyan/45"
          >
            <span>Official BIT Patna EEE Portal</span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Labs Grid */}
      <section aria-labelledby="labs-heading" className="space-y-6">
        <h2 id="labs-heading" className="font-display text-2xl font-bold text-photon">
          Research &amp; Teaching Laboratories
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {EEE_LABS.map((lab) => (
            <article
              id={lab.id}
              key={lab.id}
              className="panel-surface scroll-mt-24 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan/35 bg-cyan/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan">
                    <Cpu className="size-3.5" aria-hidden="true" />
                    <span>{lab.hardwareTag}</span>
                  </span>
                  <span className="font-mono text-xs text-muted">{lab.tier}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-photon">
                    {lab.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {lab.summary}
                  </p>
                </div>

                <ul className="space-y-2">
                  {lab.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-sm text-photon/90">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber/25 bg-amber/8 p-3.5 text-xs leading-relaxed text-amber/95">
                <strong className="font-mono">OORJA TRACK:</strong> {lab.oorjaUseCase}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Complete 9-Member Faculty Roster */}
      <section
        id="faculty-roster"
        aria-labelledby="faculty-heading"
        className="space-y-6 scroll-mt-24"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="faculty-heading" className="font-display text-2xl font-bold text-photon">
              Department Faculty Roster ({EEE_FACULTY_ROSTER.length} Members)
            </h2>
            <p className="mt-1 text-sm text-muted">
              Verified directly from BIT Mesra Patna EEE faculty listings.
            </p>
          </div>
          <a
            href={CAMPUS_PROFILE.contacts.eeeFacultyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:underline underline-offset-4"
          >
            <span>Source: bitmesra.ac.in/edudepartment/facultyList/8/92</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EEE_FACULTY_ROSTER.map((faculty) => (
            <article
              key={faculty.id}
              className="panel-surface rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-cyan">
                  <span>{faculty.designation}</span>
                  {faculty.joined ? (
                    <span className="text-subtle">Joined {faculty.joined}</span>
                  ) : null}
                </div>
                <h3 className="font-display text-lg font-bold text-photon">
                  {faculty.name}
                </h3>
                <p className="text-xs text-muted">{faculty.qualification}</p>
                <p className="text-xs leading-relaxed text-photon/90">
                  {faculty.focusHighlight}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {faculty.areasOfInterest.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-white/10 bg-obsidian px-2 py-0.5 text-[11px] text-muted"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 flex flex-col gap-1.5 text-xs text-muted">
                <a
                  href={`mailto:${faculty.email}`}
                  className="inline-flex items-center gap-2 hover:text-cyan transition-colors"
                >
                  <Mail className="size-3.5 text-cyan" aria-hidden="true" />
                  <span className="truncate">{faculty.email}</span>
                </a>
                {faculty.phone ? (
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <Phone className="size-3.5 text-amber" aria-hidden="true" />
                    <span>{faculty.phone}</span>
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
