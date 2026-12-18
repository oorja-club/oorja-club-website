"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";

interface HeroScrollChoreographyProps {
  children: ReactNode;
}

/**
 * PortalGL-grade damped Hero choreography (`zoom`, `rise`, `fade`) driven directly
 * on DOM refs without React re-renders.
 */
export function HeroScrollChoreography({ children }: HeroScrollChoreographyProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const onFrame = useCallback((progress: number) => {
    const node = contentRef.current;
    if (!node) return;
    const scale = remapRange(progress, 0.54, 0.94, 1, 0.84, true);
    const translateY = remapRange(progress, 0.54, 0.94, 0, -68, true);
    const opacity = remapRange(progress, 0.62, 0.94, 1, 0.06, true);
    node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    node.style.opacity = opacity.toFixed(3);
  }, []);

  useScrollDrive(outerRef, onFrame, { speed: 10, fallbackProgress: 0.5 });

  return (
    <div ref={outerRef}>
      <div
        ref={contentRef}
        style={{
          willChange: prefersReduced ? "auto" : "transform, opacity",
        }}
      >
        {children}
      </div>
    </div>
  );
}
