"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";
import { CLUB_CONFIG } from "@/config/club";

/**
 * Dual counter-rotating geometric stator aperture watermark driven smoothly at 60fps.
 */
export function StageApertureBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const outerRingRef = useRef<SVGSVGElement>(null);
  const innerRingRef = useRef<SVGSVGElement>(null);
  const prefersReduced = useReducedMotion();

  const onFrame = useCallback((progress: number) => {
    const outerDeg = remapRange(progress, 0, 1, -38, 52, true);
    const outerScale = remapRange(progress, 0.1, 0.9, 0.86, 1.12, true);
    if (outerRingRef.current) {
      outerRingRef.current.style.transform = `rotate(${outerDeg.toFixed(1)}deg) scale(${outerScale.toFixed(3)})`;
    }
    const innerDeg = remapRange(progress, 0, 1, 24, -68, true);
    if (innerRingRef.current) {
      innerRingRef.current.style.transform = `rotate(${innerDeg.toFixed(1)}deg)`;
    }
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 10, fallbackProgress: 0.5 });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-studio-crosshair py-24 text-navy sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.085]"
      >
        <svg
          ref={outerRingRef}
          viewBox="0 0 400 400"
          className="size-[460px] sm:size-[620px]"
          style={{ willChange: prefersReduced ? "auto" : "transform" }}
        >
          <circle cx="200" cy="200" r="176" fill="none" stroke="#001840" strokeWidth="14" strokeDasharray="34 18" />
          <circle cx="200" cy="200" r="118" fill="none" stroke="#D80000" strokeWidth="6" strokeDasharray="24 14" />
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

        <svg
          ref={innerRingRef}
          viewBox="0 0 400 400"
          className="absolute size-[280px] sm:size-[380px]"
          style={{ willChange: prefersReduced ? "auto" : "transform" }}
        >
          <circle cx="200" cy="200" r="110" fill="none" stroke="#0040B0" strokeWidth="8" strokeDasharray="46 18" />
          <circle cx="200" cy="200" r="64" fill="none" stroke="#F8C000" strokeWidth="5" />
        </svg>
      </div>

      <div className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
        <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-navy sm:text-5xl">
          Track any circuit, split every wing, ship real hardware.
        </h2>
        <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-slate-ink sm:text-lg">
          Each Oorja module runs cleanly on its own track so BIT Patna
          engineers build power hardware, 3D scenes, and simulation benches side
          by side.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/tracks"
            className="animate-gl-flicker inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-6 py-2 text-sm font-bold text-photon transition-colors hover:bg-phase-r"
          >
            <span>Open Tracks &amp; Signal Bench</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={CLUB_CONFIG.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-navy/20 bg-white px-6 py-2 text-sm font-semibold text-navy hover:border-phase-b"
          >
            <span>github.com/oorja-club</span>
          </a>
        </div>
      </div>
    </section>
  );
}
