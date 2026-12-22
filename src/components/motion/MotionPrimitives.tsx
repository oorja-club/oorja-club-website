"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { clamp01, dampFactor, lerp } from "@/engine/scrollMath";

/**
 * Shared Oorja motion choreography tokens (`easeOutExpo` feel, restrained timings).
 */
export const OORJA_EASE = [0.22, 1, 0.36, 1] as const;

export const OORJA_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

/**
 * Global GPU-accelerated scroll progress indicator along the very top viewport edge.
 * Uses passive scroll + damped requestAnimationFrame to avoid React re-renders.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const node = barRef.current;
    if (!node || prefersReduced) return;

    let current = 0;
    let rafId = 0;
    let lastTs = performance.now();

    const getTarget = () => {
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return clamp01(window.scrollY / scrollable);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const target = getTarget();
      current = lerp(current, target, dampFactor(14, dt));
      node.style.transform = `scaleX(${Math.max(0.02, current).toFixed(4)})`;

      if (Math.abs(target - current) > 0.0008) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (rafId === 0) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    node.style.transform = `scaleX(${Math.max(0.02, getTarget()).toFixed(4)})`;
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-phase-r via-phase-y to-arc-blue"
        style={{
          transform: prefersReduced ? "scaleX(1)" : "scaleX(0.02)",
          willChange: prefersReduced ? "auto" : "transform",
        }}
      />
    </div>
  );
}

/**
 * Scroll-responsive card container that always defaults to visible (opacity 1)
 * so fast anchor jumps never leave content stuck hidden.
 */
export function RevealCard({
  index = 0,
  children,
  className,
}: {
  index?: number;
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={OORJA_VIEWPORT}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.04, 0.16),
        ease: OORJA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Section header wrapper starting from an already-visible state (`opacity: 1`),
 * paired with a compositor divider rule reveal.
 */
export function RevealHeaderBlock({
  children,
  containerClassName,
  className,
  dividerClassName,
}: {
  children: ReactNode;
  containerClassName?: string;
  className?: string;
  dividerClassName?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={containerClassName}>
      {prefersReduced ? (
        <div className={className}>{children}</div>
      ) : (
        <motion.div
          initial={{ y: 10 }}
          whileInView={{ y: 0 }}
          viewport={OORJA_VIEWPORT}
          transition={{ duration: 0.4, ease: OORJA_EASE }}
          className={className}
        >
          {children}
        </motion.div>
      )}
      {dividerClassName ? (
        prefersReduced ? (
          <div className={dividerClassName} aria-hidden="true" />
        ) : (
          <motion.div
            initial={{ scaleX: 0.25 }}
            whileInView={{ scaleX: 1 }}
            viewport={OORJA_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.04, ease: OORJA_EASE }}
            style={{ transformOrigin: "left center" }}
            className={dividerClassName}
            aria-hidden="true"
          />
        )
      ) : null}
    </div>
  );
}
