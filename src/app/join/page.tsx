import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JoinClubForm } from "@/components/interactive/JoinClubForm";

export const metadata: Metadata = {
  title: "Join Oorja Cohort & Pitch a Build",
  description:
    "Apply to join Oorja Electrical Engineering Society or SPARK at BIT Mesra Off-Campus Patna.",
};

export default function JoinPage() {
  return (
    <div className="bg-studio-crosshair min-h-screen pt-24 pb-20 text-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/15 pb-4 font-mono text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-navy/20 bg-white px-3.5 py-2 font-semibold text-navy hover:border-phase-r hover:text-phase-r transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Hub</span>
          </Link>
          <Link
            href="/tracks"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-3.5 py-2 font-bold text-photon hover:bg-phase-r transition-colors"
          >
            <span>Inspect Tracks &amp; Bench</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-3 max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
            Join Oorja &amp; SPARK at BIT Patna
          </h1>
          <p className="text-base text-slate-ink">
            Open to B.Tech. EEE students and cross-branch ECE, CSE, AIML, and
            Mechanical collaborators at BIT Patna ready to build live hardware
            and maintain modules on GitHub.
          </p>
        </div>

        <JoinClubForm />
      </div>
    </div>
  );
}
