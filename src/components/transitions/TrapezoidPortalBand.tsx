"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";
import {
  CircleArrowSvg,
  TrapezoidPortalSvg,
} from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

/**
 * PortalGL `#window` 3-Panel Slanted Trapezoid Aperture Mask wrapping dual dark WebGL
 * portals with scroll-driven parallax and Nikola Tesla's central quote.
 */
export function TrapezoidPortalBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);

  const onFrame = useCallback((progress: number) => {
    const leftY = remapRange(progress, 0.08, 0.9, 16, -16, true);
    const rightY = remapRange(progress, 0.08, 0.9, -16, 16, true);
    if (leftRef.current) {
      leftRef.current.style.transform = `translate3d(0, ${leftY.toFixed(1)}px, 0)`;
    }
    if (rightRef.current) {
      rightRef.current.style.transform = `translate3d(0, ${rightY.toFixed(1)}px, 0)`;
    }
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 10, fallbackProgress: 0.5 });

  return (
    <section
      ref={sectionRef}
      className="relative bg-studio-crosshair py-16 text-navy sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[380px] overflow-hidden rounded-2xl bg-void shadow-[0_28px_60px_-24px_rgba(0,24,64,0.6)] sm:h-[436px]">
          <div className="grid h-full grid-cols-1 md:grid-cols-12">
            <div
              ref={leftRef}
              data-portal-scene="window-left"
              style={{ willChange: prefersReduced ? "auto" : "transform" }}
              className={cn(
                "relative h-56 md:col-span-4 md:h-full transition-opacity duration-200",
                hoveredPanel === 0 && "opacity-100"
              )}
            >
              <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                <svg viewBox="0 0 140 140" className="size-32" aria-hidden="true">
                  <circle cx="70" cy="70" r="46" fill="none" stroke="#F8C000" strokeWidth="4" />
                  <polygon points="70,38 96,70 70,102 44,70" fill="#001840" stroke="#1E6BFF" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <blockquote className="relative z-30 flex flex-col items-center justify-center px-8 py-8 text-center md:col-span-4 space-y-4">
              <p className="max-w-[19ch] font-display text-xl font-extrabold leading-tight text-photon sm:text-[1.6rem] lg:text-[1.72rem]">
                &ldquo;If you want to find the secrets of the universe, think in
                terms of energy, frequency and vibration.&rdquo;
              </p>
              <footer className="font-mono text-xs font-semibold text-phase-y">
                Nikola Tesla — Electrical Pioneer
              </footer>
              <Link
                href="/tracks"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-panel-dark/90 px-4 py-1.5 font-mono text-xs font-semibold text-photon hover:border-phase-y hover:text-phase-y transition-colors"
              >
                <span>How 3D Tracks Work</span>
                <CircleArrowSvg direction="right" className="size-4 text-phase-r" />
              </Link>
            </blockquote>

            <div
              ref={rightRef}
              data-portal-scene="window-right"
              style={{ willChange: prefersReduced ? "auto" : "transform" }}
              className={cn(
                "relative h-56 md:col-span-4 md:h-full transition-opacity duration-200",
                hoveredPanel === 2 && "opacity-100"
              )}
            >
              <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                <svg viewBox="0 0 140 140" className="size-32" aria-hidden="true">
                  <circle cx="70" cy="70" r="46" fill="none" stroke="#D80000" strokeWidth="4" />
                  <polygon points="70,38 96,70 70,102 44,70" fill="#001840" stroke="#F8C000" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <TrapezoidPortalSvg
              activePanel={hoveredPanel}
              onHoverPanel={setHoveredPanel}
              onLeavePanel={() => setHoveredPanel(null)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
