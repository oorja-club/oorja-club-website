"use client";

import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollDrive } from "@/engine/scrollPhysics";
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
    text: "Every Signal-Red frame locks 1:1 onto live DOM layout — syncing web geometry with real hardware.",
  },
];

/**
 * Sticky PortalGL #why-portalgl sequence:
 * Locks on desktop while stepping 3 -> 2 -> 1, energizing the circuit branch trace,
 * tilting Canvas 01, and driving pylon ignition & rotor separation in 3D.
 */
export function LaunchpadSequenceBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<0 | 1 | 2>(1);
  const activeIdxRef = useRef<0 | 1 | 2>(1);

  const onFrame = useCallback((progress: number) => {
    const nextIdx: 0 | 1 | 2 =
      progress < 0.36 ? 0 : progress < 0.62 ? 1 : 2;
    if (nextIdx !== activeIdxRef.current) {
      activeIdxRef.current = nextIdx;
      setActiveIdx(nextIdx);
    }

    const frame = frameRef.current;
    if (!frame) return;
    const rotateDeg = remapRange(progress, 0.16, 0.86, 2.5, -18, true);
    const frameY = remapRange(progress, 0.16, 0.86, 16, -28, true);
    frame.style.transform = `translate3d(0, ${frameY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg)`;
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 10, fallbackProgress: 0.5 });

  const countdown =
    activeIdx === 0 ? "T-00:00:03" : activeIdx === 1 ? "T-00:00:02" : "IGNITION";

  return (
    <section
      ref={sectionRef}
      id="launchpad"
      className="relative bg-studio-crosshair lg:min-h-[168vh] text-navy"
    >
      <div className="lg:sticky lg:top-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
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
                        <span className="font-mono text-xs font-bold text-navy block">
                          {item.num} · {item.title}
                        </span>
                        <p className="text-sm leading-relaxed text-slate-ink">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-25 lg:col-span-2">
              <BranchConnectorSvg activeIndex={activeIdx} />
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div
                ref={frameRef}
                style={{ willChange: prefersReduced ? "auto" : "transform" }}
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
                  <div className="relative z-30 mt-2 flex items-center justify-between border-t border-phase-r/30 px-2 pt-2 font-mono text-[11px] text-navy tabular-nums">
                    <span>{countdown}</span>
                    <span className="font-bold text-phase-r">415 V · 50.00 Hz</span>
                  </div>
                </ChamferVectorFrame>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
