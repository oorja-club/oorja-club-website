"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";
import { CLUB_CONFIG } from "@/config/club";

/**
 * PortalGL-inspired Stage Separation / Rotating Radial Aperture Watermark Band.
 * Rotates a massive geometric stator aperture cleanly behind stacked statements.
 */
export function StageApertureBand() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(ref, 0.5);

  const spinDeg = prefersReduced ? 0 : remapRange(progress, 0, 1, -28, 42);
  const scale = prefersReduced ? 1 : remapRange(progress, 0.15, 0.85, 0.92, 1.06);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-studio-crosshair py-24 text-navy sm:py-32"
    >
      {/* Rotating Geometric Stator Aperture Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.075]"
      >
        <svg
          viewBox="0 0 400 400"
          className="size-[460px] sm:size-[620px]"
          style={{
            transform: `rotate(${spinDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
            willChange: prefersReduced ? "auto" : "transform",
          }}
        >
          <circle cx="200" cy="200" r="176" fill="none" stroke="#001840" strokeWidth="14" strokeDasharray="34 18" />
          <circle cx="200" cy="200" r="118" fill="none" stroke="#D80000" strokeWidth="6" strokeDasharray="24 14" />
          <circle cx="200" cy="200" r="64" fill="none" stroke="#0040B0" strokeWidth="8" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="200"
              y1="24"
              x2="200"
              y2="82"
              stroke="#001840"
              strokeWidth="4"
              transform={`rotate(${i * 30} 200 200)`}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
        <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-navy sm:text-5xl">
          Track any circuit, modularize every bench, ship real hardware.
        </h2>
        <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-slate-ink sm:text-lg">
          Every module in Oorja&apos;s codebase and lab bench is structured so
          members across BIT Patna can fork a wing, build a prototype, and merge
          live.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={CLUB_CONFIG.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-gl-flicker inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-6 py-2 text-sm font-bold text-photon transition-colors hover:bg-phase-r"
          >
            <span>Explore github.com/oorja-club</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <Link
            href="/join"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-2 text-sm font-semibold text-navy hover:border-phase-b"
          >
            <span>Claim a Module Track</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
