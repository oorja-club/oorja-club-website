import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { CurriculumExplorer } from "@/components/interactive/CurriculumExplorer";
import { CAMPUS_PROFILE } from "@/data/campus";

export const metadata: Metadata = {
  title: "B.Tech. EEE NEP-2020 Curriculum (168 Credits)",
  description:
    "Complete 8-semester 168-credit BIT Mesra B.Tech. Electrical & Electronics Engineering NEP-2020 syllabus mapped to Oorja lab builds.",
};

export default function CurriculumPage() {
  return (
    <div className="bg-studio-crosshair min-h-screen pt-24 pb-20 text-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-ink hover:text-phase-r transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Oorja Hub</span>
          </Link>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-3xl">
              <h1 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
                B.Tech. EEE 8-Semester Roadmap
              </h1>
              <p className="text-base text-slate-ink">
                Verified 168-credit BIT Mesra MO-2024 NEP-2020 course structure,
                paired with Oorja hands-on workshops, simulation benches, and
                project tracks at BIT Patna.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAMPUS_PROFILE.curriculumMeta.yearCredits.map((yc) => (
                <div
                  key={yc.year}
                  className="studio-card chamfer-card px-4 py-3 text-center"
                >
                  <div className="font-mono text-xs text-slate-ink">{yc.year}</div>
                  <div className="mt-0.5 font-mono text-lg font-bold text-phase-r tabular-nums">
                    {yc.credits}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <CurriculumExplorer />

        <div className="studio-card chamfer-card p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-bold text-navy">
              Assessment Policy &amp; Official Archive
            </p>
            <p className="text-xs text-slate-ink">
              {CAMPUS_PROFILE.curriculumMeta.assessmentSplit}
            </p>
          </div>
          <a
            href={CAMPUS_PROFILE.campusResources[2].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-photon hover:bg-phase-r transition-colors"
          >
            <span>BIT Mesra EEE PYQ Archive</span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
