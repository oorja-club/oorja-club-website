"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";
import {
  BranchConnectorSvg,
  ChamferVectorFrame,
  ChevronBadgeSvg,
  FolderTabSvg,
} from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

const PILLARS = [
  {
    num: "3" as const,
    title: "The Grid",
    text: "Three-phase fault transients, relay coordination, and microgrid stability tested outside textbooks.",
  },
  {
    num: "2" as const,
    title: "The Drive",
    text: "10 kVA switching inverters, FOC motor controllers, and 85 kHz EV wireless charging coils.",
  },
  {
    num: "1" as const,
    title: "The Bench",
    text: "Every Signal-Red frame on this page locks 1:1 onto live DOM layout — just like our hardware telemetry.",
  },
];

/**
 * PortalGL #why-portalgl recreation in Oorja's R-Y-B visual language:
 * 3-2-1 Chevron SVG Stepper + Dynamic Branch Circuit Trace + Tilting Red Vector Canvas 01.
 */
export function LaunchpadSequenceBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(sectionRef, 0.45);

  const activeIdx: 0 | 1 | 2 =
    progress < 0.36 ? 0 : progress < 0.62 ? 1 : 2;
  const rotateDeg = prefersReduced ? 0 : remapRange(progress, 0.2, 0.85, 2.5, -14.5);
  const frameY = prefersReduced ? 0 : remapRange(progress, 0.2, 0.85, 18, -32);
  const countdown = activeIdx === 0 ? "T-00:00:03" : activeIdx === 1 ? "T-00:00:02" : "IGNITION";

  return (
    <section
      ref={sectionRef}
      id="launchpad"
      className="relative bg-studio-crosshair py-20 text-navy sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left 3-2-1 Chevron Pillars */}
          <div className="relative z-30 min-w-0 lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-navy sm:text-5xl">
              Every red frame tracks live power hardware.
            </h2>

            <div className="space-y-4">
              {PILLARS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={item.num}
                    className={cn(
                      "rounded-2xl border bg-white/95 p-4 transition-all duration-300 flex items-start gap-4",
                      isActive
                        ? "border-phase-r/55 shadow-[0_18px_36px_-18px_rgba(216,0,0,0.28)] translate-x-1"
                        : "border-navy/12 opacity-75"
                    )}
                  >
                    <ChevronBadgeSvg step={item.num} active={isActive} />
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-navy">
                          {item.num} · {item.title}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-ink">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center SVG Circuit Branch Trace */}
          <div className="relative z-25 lg:col-span-2">
            <BranchConnectorSvg activeIndex={activeIdx} />
          </div>

          {/* Right Scroll-Tilting Signal-Red Vector Frame (Canvas 01: 3-Φ HV Core) */}
          <div className="min-w-0 lg:col-span-5">
            <div
              style={{
                transform: `translate3d(0, ${frameY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg)`,
                willChange: prefersReduced ? "auto" : "transform",
              }}
            >
              <FolderTabSvg
                label="Canvas 01: 3-Φ HV Core"
                tone="red"
                icon={<span className="inline-block size-2 rounded-full bg-phase-y animate-pulse" />}
              />
              <ChamferVectorFrame
                variant="top-right"
                strokeColor="#D80000"
                className="bg-studio-crosshair/80 p-3"
              >
                <div
                  data-portal-scene="stator-launchpad"
                  className="relative h-[330px] w-full sm:h-[400px]"
                >
                  <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                    <svg viewBox="0 0 260 280" className="h-64 w-auto" aria-hidden="true">
                      <polygon
                        points="130,24 152,248 108,248"
                        fill="none"
                        stroke="#001840"
                        strokeWidth="3"
                      />
                      <ellipse cx="130" cy="84" rx="58" ry="18" fill="none" stroke="#D80000" strokeWidth="3.5" />
                      <ellipse cx="130" cy="142" rx="76" ry="22" fill="none" stroke="#F8C000" strokeWidth="3.5" />
                      <ellipse cx="130" cy="200" rx="92" ry="24" fill="none" stroke="#0040B0" strokeWidth="3.5" />
                    </svg>
                  </div>
                </div>
                <div className="relative z-30 mt-2 flex items-center justify-between border-t border-phase-r/30 pt-2 font-mono text-[11px] text-navy tabular-nums">
                  <span>{countdown}</span>
                  <span className="font-bold text-phase-r">415 V · 50.00 Hz</span>
                </div>
              </ChamferVectorFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
