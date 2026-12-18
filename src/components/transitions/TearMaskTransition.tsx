"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";

/**
 * Scroll-driven Jagged Tear Mask Transition (PortalGL Dark Void -> Studio Crosshair Grid).
 * Scales and shifts a crisp torn-paper / electrical-arc seam cleanly on scroll.
 */
export function TearMaskTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(ref, 0.5);

  const expandScaleY = prefersReduced ? 1 : remapRange(progress, 0.1, 0.65, 1.35, 0.72);
  const shiftX = prefersReduced ? 0 : remapRange(progress, 0.1, 0.85, -18, 18);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative -mt-1 h-24 w-full overflow-hidden bg-void sm:h-32"
    >
      {/* Jagged SVG Tear Edge transitioning #030A1C Void -> #F5F6F8 Studio Crosshair */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full origin-bottom"
        style={{
          transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0) scaleY(${expandScaleY.toFixed(3)}) scaleX(1.04)`,
          willChange: prefersReduced ? "auto" : "transform",
        }}
      >
        {/* High-voltage gold & red subtle arc trace behind tear ridge */}
        <path
          d="M0,78 L95,52 L175,86 L280,44 L365,92 L470,40 L565,78 L660,34 L750,84 L855,38 L945,88 L1045,42 L1145,80 L1245,38 L1345,76 L1440,54 L1440,140 L0,140 Z"
          fill="#D80000"
          fillOpacity="0.82"
        />
        <path
          d="M0,84 L95,58 L175,92 L280,50 L365,97 L470,46 L565,83 L660,40 L750,89 L855,44 L945,93 L1045,48 L1145,85 L1245,44 L1345,81 L1440,60 L1440,140 L0,140 Z"
          fill="#F8C000"
          fillOpacity="0.9"
        />
        <path
          d="M0,90 L95,64 L175,98 L280,56 L365,102 L470,52 L565,89 L660,46 L750,94 L855,50 L945,98 L1045,54 L1145,91 L1245,50 L1345,87 L1440,66 L1440,140 L0,140 Z"
          fill="#F5F6F8"
        />
      </svg>
    </div>
  );
}
