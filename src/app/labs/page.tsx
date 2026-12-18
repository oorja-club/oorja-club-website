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
    <div className="bg-studio min-h-screen pt-24 pb-20 text-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-ink hover:text-phase-r transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Oorja Hub</span>
          </Link>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-3xl">
              <h1 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
                BIT Patna EEE Laboratories &amp; Faculty
              </h1>
              <p className="text-base text-slate-ink">
                Verified Department of Electrical &amp; Electronics Engineering lab
                infrastructure and faculty mentors guiding Oorja&apos;s hardware,
                power electronics, and smart-grid tracks.
              </p>
            </div>
            <a
              href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-photon hover:bg-phase-r transition-colors"
            >
              <span>Official BIT Patna EEE Portal</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Labs Grid */}
        <section aria-labelledby="labs-heading" className="space-y-6">
          <h2 id="labs-heading" className="font-display text-2xl font-extrabold text-navy">
            Research &amp; Teaching Laboratories
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {EEE_LABS.map((lab) => (
              <article
                id={lab.id}
                key={lab.id}
                className="studio-card chamfer-card scroll-mt-24 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-navy px-2.5 py-1 font-mono text-xs font-semibold text-phase-y">
                      <Cpu className="size-3.5" aria-hidden="true" />
                      <span>{lab.hardwareTag}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-phase-r">
                      {lab.tier}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-navy">
                      {lab.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                      {lab.summary}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {lab.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm text-navy">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-phase-b"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-phase-r/25 bg-studio-bright p-3.5 text-xs leading-relaxed text-navy">
                  <strong className="font-mono text-phase-r">OORJA TRACK:</strong>{" "}
                  {lab.oorjaUseCase}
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
              <h2 id="faculty-heading" className="font-display text-2xl font-extrabold text-navy">
                Department Faculty Roster ({EEE_FACULTY_ROSTER.length} Members)
              </h2>
              <p className="mt-1 text-sm text-slate-ink">
                Verified directly from BIT Mesra Patna EEE faculty listings.
              </p>
            </div>
            <a
              href={CAMPUS_PROFILE.contacts.eeeFacultyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-phase-b hover:underline underline-offset-4"
            >
              <span>Source: bitmesra.ac.in/edudepartment/facultyList/8/92</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EEE_FACULTY_ROSTER.map((faculty) => (
              <article
                key={faculty.id}
                className="void-card chamfer-card p-6 flex flex-col justify-between gap-4 text-photon"
              >
                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-photon">
                    {faculty.name}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-phase-y">
                    <span>{faculty.designation}</span>
                    {faculty.joined ? (
                      <span className="text-mist/80">Joined {faculty.joined}</span>
                    ) : null}
                  </div>
                  <p className="text-xs text-mist">{faculty.qualification}</p>
                  <p className="text-xs leading-relaxed text-photon/90">
                    {faculty.focusHighlight}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {faculty.areasOfInterest.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-white/15 bg-panel-dark px-2 py-0.5 text-[11px] text-mist"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/12 pt-3 flex flex-col gap-1.5 text-xs text-mist">
                  <a
                    href={`mailto:${faculty.email}`}
                    className="inline-flex items-center gap-2 hover:text-phase-y transition-colors"
                  >
                    <Mail className="size-3.5 text-phase-y" aria-hidden="true" />
                    <span className="truncate">{faculty.email}</span>
                  </a>
                  {faculty.phone ? (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums">
                      <Phone className="size-3.5 text-phase-r" aria-hidden="true" />
                      <span>{faculty.phone}</span>
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
