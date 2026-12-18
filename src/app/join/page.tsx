import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JoinClubForm } from "@/components/interactive/JoinClubForm";

export const metadata: Metadata = {
  title: "Join Oorja Cohort & Pitch a Build",
  description:
    "Apply to join Oorja Electrical Engineering Society or SPARK at BIT Mesra Off-Campus Patna.",
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-cyan transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to Oorja Hub</span>
        </Link>

        <div className="space-y-3 max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold text-photon sm:text-5xl">
            Join Oorja &amp; SPARK at BIT Patna
          </h1>
          <p className="text-base text-muted">
            Open to B.Tech. EEE students (Semesters I–VIII) as well as cross-branch
            ECE, CSE, AIML, and Mechanical collaborators looking to build real hardware.
          </p>
        </div>
      </div>

      <JoinClubForm />
    </div>
  );
}
