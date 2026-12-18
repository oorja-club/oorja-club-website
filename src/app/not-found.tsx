import Link from "next/link";
import { ArrowLeft, ZapOff } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="panel-surface-cyan rounded-2xl p-8 sm:p-10 space-y-5">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-amber/35 bg-amber/10 text-amber">
          <ZapOff className="size-7" aria-hidden="true" />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
          Open Circuit — Route Not Found
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          The busbar route you requested is de-energized or does not exist in Oorja&apos;s
          directory. Return to the main hub or inspect the NEP-2020 syllabus.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan px-5 text-sm font-bold text-obsidian hover:bg-cyan/90"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Return to Main Hub</span>
          </Link>
          <Link
            href="/curriculum"
            className="inline-flex min-h-11 items-center rounded-xl border border-white/15 bg-panel px-5 text-sm font-semibold text-photon hover:border-cyan/40"
          >
            <span>EEE Syllabus</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
