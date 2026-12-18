"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";

interface HeroScrollChoreographyProps {
  children: ReactNode;
}

/**
 * Mirrors PortalGL's `journey-intro-zoom`, `journey-intro-rise`, and `journey-intro-fade`
 * as the user scrolls cleanly past the Hero into the Dark Void band.
 */
export function HeroScrollChoreography({ children }: HeroScrollChoreographyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(ref, 0.5);

  // `progress` starts around ~0.5 when Hero fills viewport from top; reaches ~0.95 as Hero exits
  const scale = prefersReduced ? 1 : remapRange(progress, 0.58, 0.94, 1, 0.91);
  const translateY = prefersReduced ? 0 : remapRange(progress, 0.58, 0.94, 0, -44);
  const opacity = prefersReduced ? 1 : remapRange(progress, 0.64, 0.95, 1, 0.12);

  return (
    <div
      ref={ref}
      style={{
        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
        opacity: Number(opacity.toFixed(3)),
        willChange: prefersReduced ? "auto" : "transform, opacity",
      }}
    >
      {children}
    </div>
  );
}
