"use client";

import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";

/**
 * PortalGL #the-problem Dark Void showcase band with smooth damped headline rise
 * and starfield core scaling.
 */
export function VoidStatementBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const topCopyRef = useRef<HTMLDivElement>(null);
  const bottomCopyRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const onFrame = useCallback((progress: number) => {
    const topY = remapRange(progress, 0.08, 0.45, 36, 0, true);
    const topOp = remapRange(progress, 0.06, 0.34, 0.25, 1, true);
    if (topCopyRef.current) {
      topCopyRef.current.style.transform = `translate3d(0, ${topY.toFixed(1)}px, 0)`;
      topCopyRef.current.style.opacity = topOp.toFixed(3);
    }
    const botY = remapRange(progress, 0.26, 0.65, 32, 0, true);
    const botOp = remapRange(progress, 0.24, 0.52, 0.25, 1, true);
    if (bottomCopyRef.current) {
      bottomCopyRef.current.style.transform = `translate3d(0, ${botY.toFixed(1)}px, 0)`;
      bottomCopyRef.current.style.opacity = botOp.toFixed(3);
    }
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 10, fallbackProgress: 0.55 });

  return (
    <section
      ref={sectionRef}
      id="void-statement"
      className="relative bg-void pt-24 pb-16 text-photon sm:pt-32 sm:pb-20"
    >
      <div
        ref={topCopyRef}
        className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
        style={{ willChange: prefersReduced ? "auto" : "transform, opacity" }}
      >
        <h2 className="font-display text-3xl font-extrabold leading-[1.05] text-photon sm:text-5xl">
          Whiteboard equations alone never tripped a protection relay.
        </h2>
      </div>

      <div
        data-portal-scene="void-core"
        className="relative mx-auto my-8 h-64 max-w-md sm:h-80"
      >
        <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
          <svg viewBox="0 0 220 220" className="size-56" aria-hidden="true">
            <circle cx="110" cy="110" r="82" fill="none" stroke="#1E6BFF" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="110" cy="110" r="56" fill="#08142E" stroke="#F8C000" strokeWidth="5" />
            <path d="M116 74L92 114H113L102 146L132 104H111L116 74Z" fill="#D80000" />
          </svg>
        </div>
      </div>

      <div
        ref={bottomCopyRef}
        className="relative z-30 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-3"
        style={{ willChange: prefersReduced ? "auto" : "transform, opacity" }}
      >
        <p className="font-display text-2xl font-bold leading-tight text-photon sm:text-4xl">
          Real power lives in transients<span className="text-phase-y">*</span>,
          harmonics, and hardware.
        </p>
        <p className="font-mono text-xs text-mist">
          *bench-tested by Oorja inside BIT Mesra Patna&apos;s EEE labs
        </p>
      </div>
    </section>
  );
}
