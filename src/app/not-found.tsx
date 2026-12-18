import Link from "next/link";
import { ArrowLeft, ZapOff } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-studio-crosshair flex min-h-[75vh] items-center justify-center px-4 pt-24 pb-16">
      <div className="void-card chamfer-card max-w-lg p-8 text-center text-photon sm:p-10 space-y-5">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-phase-r/45 bg-phase-r/15 text-phase-y">
          <ZapOff className="size-7" aria-hidden="true" />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
          Open Circuit — Route Not Found
        </h1>
        <p className="text-sm leading-relaxed text-mist">
          The busbar route you requested is de-energized or does not exist in Oorja&apos;s
          directory. Return to the main hub or inspect the NEP-2020 syllabus.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-phase-r px-5 text-sm font-bold text-photon hover:bg-phase-y hover:text-navy transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Return to Main Hub</span>
          </Link>
          <Link
            href="/curriculum"
            className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-panel-dark px-5 text-sm font-semibold text-photon hover:border-phase-y"
          >
            <span>EEE Syllabus</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
