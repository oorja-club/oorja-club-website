"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import {
  clamp01,
  dampFactor,
  elementScrollProgress,
  lerp,
} from "@/engine/scrollMath";

/**
 * Drives damped 60fps DOM animations directly on refs without triggering React re-renders.
 * Keeps DOM scroll transitions synchronized with PortalStage's Three.js WebGL scissor damping.
 */
export function useScrollDrive(
  targetRef: RefObject<HTMLElement | null>,
  onFrame: (progress: number, velocity: number, rect: DOMRect) => void,
  options: { speed?: number; fallbackProgress?: number } = {}
) {
  const prefersReduced = useReducedMotion();
  const { speed = 10, fallbackProgress = 0.5 } = options;

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    if (prefersReduced) {
      onFrame(clamp01(fallbackProgress), 0, el.getBoundingClientRect());
      return;
    }

    const rect0 = el.getBoundingClientRect();
    let smoothProgress = elementScrollProgress(
      rect0.top,
      rect0.height,
      window.innerHeight
    );
    let lastTs = performance.now();
    let rafId = 0;

    onFrame(smoothProgress, 0, rect0);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const node = targetRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const raw = elementScrollProgress(rect.top, rect.height, window.innerHeight);
      const prev = smoothProgress;
      smoothProgress = lerp(smoothProgress, raw, dampFactor(speed, dt));
      const velocity = (smoothProgress - prev) / Math.max(0.001, dt);

      onFrame(smoothProgress, velocity, rect);

      if (Math.abs(raw - smoothProgress) > 0.0004) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        if (Math.abs(raw - smoothProgress) > 0) {
          smoothProgress = raw;
          onFrame(smoothProgress, 0, rect);
        }
      }
    };

    const kick = () => {
      if (rafId === 0) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [targetRef, onFrame, prefersReduced, speed, fallbackProgress]);
}
