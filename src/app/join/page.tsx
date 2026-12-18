import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JoinClubForm } from "@/components/interactive/JoinClubForm";

export const metadata: Metadata = {
  title: "RSVP & Join Oorja",
  description:
    "RSVP for upcoming Oorja & SPARK campus events or join the club at BIT Mesra Patna.",
};

export default function JoinPage() {
  return (
    <div className="bg-studio-crosshair min-h-screen pt-24 pb-20 text-navy">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-slate-ink hover:text-phase-r transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>BACK TO SHOWCASE</span>
          </Link>

          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
              Join Oorja &amp; RSVP for Events
            </h1>
            <p className="text-base text-slate-ink">
              Open to all students at BIT Mesra Patna. Generate your digital pass below.
            </p>
          </div>
        </div>

        <JoinClubForm />
      </div>
    </div>
  );
}
