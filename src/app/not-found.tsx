import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OorjaApertureSvg } from "@/components/svg/PortalSvgs";

export default function NotFound() {
  return (
    <div className="bg-studio-crosshair flex min-h-[75vh] items-center justify-center px-4 pt-24 pb-16">
      <div className="void-card chamfer-card max-w-md p-8 text-center text-photon sm:p-10 space-y-5">
        <div className="mx-auto flex justify-center">
          <OorjaApertureSvg className="size-14 animate-spin-slow" variant="ryb" />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-photon">
          Off Stage — Page Not Found
        </h1>
        <p className="text-sm leading-relaxed text-mist">
          This spotlight isn&apos;t live right now. Head back to the main Oorja
          showcase or grab your upcoming event pass.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-phase-r px-5 text-sm font-bold text-photon hover:bg-phase-y hover:text-navy transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Showcase</span>
          </Link>
          <Link
            href="/join"
            className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-panel-dark px-5 text-sm font-semibold text-photon hover:border-phase-y"
          >
            <span>Get Event Pass</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
