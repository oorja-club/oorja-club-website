"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";

/**
 * PortalGL-Inspired Orbital Horizon Transition + Signal-Red HUD Perimeter
 * flowing smoothly into the Electromagnetic Singularity Finale.
 */
export function HorizonSingularityBand() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(ref, 0.5);

  const horizonLift = prefersReduced ? 0 : remapRange(progress, 0.05, 0.6, 36, -12);

  return (
    <section
      ref={ref}
      id="singularity"
      className="relative overflow-hidden bg-void pt-12 pb-16 text-photon sm:pt-16 sm:pb-24"
    >
      {/* Curved Luminous High-Voltage Horizon Arc Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto max-w-6xl px-4"
        style={{
          transform: `translate3d(0, ${horizonLift.toFixed(1)}px, 0)`,
          willChange: prefersReduced ? "auto" : "transform",
        }}
      >
        <svg viewBox="0 0 1200 130" className="w-full h-auto">
          <defs>
            <linearGradient id="oorjaHorizonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D80000" stopOpacity="0.1" />
              <stop offset="30%" stopColor="#D80000" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#F8C000" stopOpacity="1" />
              <stop offset="70%" stopColor="#1E6BFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M40,120 Q600,-18 1160,120"
            fill="none"
            stroke="url(#oorjaHorizonGrad)"
            strokeWidth="3"
          />
          <path
            d="M120,120 Q600,8 1080,120"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Signal-Red HUD Notched Telemetry Perimeter framing the 3D Electromagnetic Singularity */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative border border-phase-r/65 p-3 sm:p-5">
          {/* Corner HUD ticks */}
          <span className="absolute -top-1 -left-1 size-3 border-t-2 border-l-2 border-phase-r" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 size-3 border-t-2 border-r-2 border-phase-r" aria-hidden="true" />
          <span className="absolute -bottom-1 -left-1 size-3 border-b-2 border-l-2 border-phase-r" aria-hidden="true" />
          <span className="absolute -bottom-1 -right-1 size-3 border-b-2 border-r-2 border-phase-r" aria-hidden="true" />

          <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 pb-2 font-mono text-[11px] text-phase-r">
            <span>SINGULARITY · PLASMA TOROID CORE</span>
            <span className="text-phase-y">BIT PATNA · OORJA EEE</span>
          </div>

          <div
            data-portal-scene="singularity"
            className="relative h-64 w-full sm:h-80 lg:h-96"
          >
            <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
              <svg viewBox="0 0 260 200" className="h-52 w-auto" aria-hidden="true">
                <ellipse cx="130" cy="100" rx="100" ry="34" fill="none" stroke="#D80000" strokeWidth="3" transform="rotate(-12 130 100)" />
                <ellipse cx="130" cy="100" rx="82" ry="44" fill="none" stroke="#F8C000" strokeWidth="3" transform="rotate(18 130 100)" />
                <ellipse cx="130" cy="100" rx="68" ry="26" fill="none" stroke="#1E6BFF" strokeWidth="2.5" transform="rotate(64 130 100)" />
                <circle cx="130" cy="100" r="24" fill="#030A1C" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 pt-2 font-mono text-[11px] text-mist">
            <span>CORONA CONFINEMENT: ACTIVE</span>
            <span>HIGH-VOLTAGE LAB HORIZON</span>
          </div>
        </div>
      </div>
    </section>
  );
}
