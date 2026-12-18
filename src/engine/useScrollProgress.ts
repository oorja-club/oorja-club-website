"use client";

import { useEffect, useState, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { elementScrollProgress } from "@/engine/scrollMath";

/**
 * Tracks a DOM container's normalized [0..1] viewport scroll progress
 * using passive scroll listeners + requestAnimationFrame throttling.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, fallback = 0.5): number {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState<number>(fallback);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setProgress(elementScrollProgress(rect.top, rect.height, window.innerHeight));
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, prefersReduced]);

  return prefersReduced ? fallback : progress;
}
