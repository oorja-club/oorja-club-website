"use client";

import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";

/**
 * Damped 60fps Jagged Electrical Tear Mask Transition (Dark Void -> Studio Crosshair Grid).
 */
export function TearMaskTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReduced = useReducedMotion();

  const onFrame = useCallback((progress: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const scaleY = remapRange(progress, 0.08, 0.82, 1.75, 0.92, true);
    const shiftX = remapRange(progress, 0.08, 0.9, -28, 28, true);
    svg.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) scaleY(${scaleY.toFixed(3)}) scaleX(1.06)`;
  }, []);

  useScrollDrive(containerRef, onFrame, { speed: 10, fallbackProgress: 0.5 });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative -mt-1 -mb-px h-32 w-full overflow-hidden bg-void sm:h-44"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full origin-bottom"
        style={{ willChange: prefersReduced ? "auto" : "transform" }}
      >
        <path
          d="M0,112 L52,82 L94,104 L148,58 L206,96 L256,66 L312,116 L378,48 L434,94 L492,56 L556,108 L618,44 L682,92 L746,52 L812,110 L876,46 L944,98 L1008,58 L1070,104 L1132,48 L1198,96 L1264,54 L1328,100 L1388,62 L1440,88 L1440,180 L0,180 Z"
          fill="#D80000"
          fillOpacity="0.88"
        />
        <path
          d="M0,120 L52,90 L94,112 L148,66 L206,104 L256,74 L312,124 L378,56 L434,102 L492,64 L556,116 L618,52 L682,100 L746,60 L812,118 L876,54 L944,106 L1008,66 L1070,112 L1132,56 L1198,104 L1264,62 L1328,108 L1388,70 L1440,96 L1440,180 L0,180 Z"
          fill="#F8C000"
          fillOpacity="0.92"
        />
        <path
          d="M0,128 L52,98 L94,120 L148,74 L206,112 L256,82 L312,132 L378,64 L434,110 L492,72 L556,124 L618,60 L682,108 L746,68 L812,126 L876,62 L944,114 L1008,74 L1070,120 L1132,64 L1198,112 L1264,70 L1328,116 L1388,78 L1440,104 L1440,184 L0,184 Z"
          fill="#F5F6F8"
        />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#F5F6F8]" />
    </div>
  );
}
