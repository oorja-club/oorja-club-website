"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";

interface TiltedLaunchpadBoxProps {
  children: ReactNode;
}

/**
 * Scroll-rotating Signal-Red chamfered frame (`Canvas 01: 3-Φ HV Core`).
 * As the viewport scrolls, this DOM frame tilts diagonally while PortalStage keeps
 * the inner 3D pylon & detaching rotor locked to its exact bounding coordinates.
 */
export function TiltedLaunchpadBox({ children }: TiltedLaunchpadBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(ref, 0.45);

  const rotateDeg = prefersReduced
    ? 0
    : remapRange(progress, 0.18, 0.78, 2.2, -5.2);
  const translateY = prefersReduced
    ? 0
    : remapRange(progress, 0.25, 0.85, 16, -24);

  return (
    <div
      ref={ref}
      style={{
        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg)`,
        willChange: prefersReduced ? "auto" : "transform",
      }}
    >
      {children}
    </div>
  );
}
