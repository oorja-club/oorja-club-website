"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { remapRange } from "@/engine/scrollMath";
import { CLUB_CONFIG } from "@/config/club";
import { CLUB_EVENTS } from "@/content/events";
import { SPARK_HIGHLIGHT } from "@/content/highlights";
import { withBasePath } from "@/lib/assets";
import {
  ChamferVectorFrame,
  CircleArrowSvg,
  FolderTabSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";

/**
 * Sticky horizontal showcase deck featuring Oorja's upcoming events, announcements, and SPARK.
 */
export function HorizontalTrackBand() {
  const outerRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const onFrame = useCallback((progress: number) => {
    const rail = railRef.current;
    const viewport = viewportRef.current;
    if (!rail || !viewport) return;

    if (window.innerWidth < 1024) {
      rail.style.transform = "none";
      return;
    }

    const maxTravel = Math.max(0, rail.scrollWidth - viewport.clientWidth);
    const shiftPx = remapRange(progress, 0.12, 0.88, 0, -maxTravel, true);
    rail.style.transform = `translate3d(${shiftPx.toFixed(1)}px, 0, 0)`;
  }, []);

  useScrollDrive(outerRef, onFrame, { speed: 10, fallbackProgress: 0.45 });

  return (
    <section
      ref={outerRef}
      id="spark"
      className="relative bg-studio lg:min-h-[205vh] scroll-mt-24 text-navy"
    >
      <div className="lg:sticky lg:top-20 py-16 sm:py-20">
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
              Latest from @oorjaclub.bitp.
            </h2>
            <p className="text-base text-slate-ink">
              Inauguration moments, SPARK Volume 1, core team reveals, and campus milestones.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 text-sm font-bold text-phase-r hover:underline underline-offset-4"
          >
            <span>RSVP for Next Event</span>
            <CircleArrowSvg direction="right" className="size-4.5 text-phase-r" />
          </Link>
        </div>

        <div ref={viewportRef} className="overflow-hidden">
          <div
            ref={railRef}
            className="grid gap-6 px-4 sm:px-6 md:grid-cols-2 lg:flex lg:w-max lg:gap-7 lg:px-10"
            style={{ willChange: prefersReduced ? "auto" : "transform" }}
          >
            {/* Card 1: SPARK Signature Scanline Card */}
            <div className="min-w-0 lg:w-[395px] shrink-0 transition-transform duration-300 hover:-translate-y-1.5">
              <FolderTabSvg
                label={SPARK_HIGHLIGHT.badge}
                tone="red"
                icon={<Sparkles className="size-3.5 text-phase-y" aria-hidden="true" />}
              />
              <ChamferVectorFrame
                variant="top-right"
                strokeColor="#D80000"
                className="scanline-red p-6 text-photon h-[355px]"
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold text-photon">
                      {SPARK_HIGHLIGHT.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-photon/95">
                      {SPARK_HIGHLIGHT.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-center rounded-lg border border-white/25 bg-white py-3 px-4">
                    <Image
                      src={withBasePath("/brand/spark-showcase.webp")}
                      alt="Official SPARK Emblem"
                      width={300}
                      height={228}
                      loading="eager"
                      className="h-24 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 border-t border-white/20 pt-3">
                    {SPARK_HIGHLIGHT.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-navy/85 px-2.5 py-1 font-mono text-[11px] text-photon"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </ChamferVectorFrame>
            </div>

            {/* Cards 2..4: Event & Announcement Cards */}
            {CLUB_EVENTS.map((ev, idx) => {
              const isDark = idx === 2;
              return (
                <div
                  key={ev.id}
                  className="min-w-0 lg:w-[385px] shrink-0 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <FolderTabSvg
                    label={ev.tabLabel}
                    tone={idx === 0 ? "navy" : idx === 1 ? "gold" : "void"}
                  />
                  <ChamferVectorFrame
                    variant={idx === 0 ? "double-notch" : idx === 1 ? "octa" : "top-right"}
                    strokeColor={idx === 1 ? "#0040B0" : idx === 2 ? "#D80000" : "#001840"}
                    bgColor={isDark ? "#030A1C" : "#FFFFFF"}
                    className={
                      isDark ? "p-6 text-photon h-[355px]" : "p-6 text-navy h-[355px]"
                    }
                  >
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span
                            className={
                              isDark
                                ? "font-mono text-[11px] font-bold text-phase-y"
                                : "font-mono text-[11px] font-bold text-phase-r"
                            }
                          >
                            {ev.dateTag}
                          </span>
                          {isDark ? <StarClusterSvg className="h-5 w-6" /> : null}
                        </div>
                        <h3
                          className={
                            isDark
                              ? "font-display text-2xl font-extrabold text-photon"
                              : "font-display text-2xl font-extrabold text-navy"
                          }
                        >
                          {ev.title}
                        </h3>
                        <p
                          className={
                            isDark
                              ? "text-sm leading-relaxed text-mist"
                              : "text-sm leading-relaxed text-slate-ink"
                          }
                        >
                          {ev.subtitle}
                        </p>
                      </div>

                      <div
                        className={
                          isDark
                            ? "space-y-3 border-t border-dashed border-white/20 pt-3"
                            : "space-y-3 border-t border-dashed border-navy/20 pt-3"
                        }
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {ev.highlights.map((tag) => (
                            <span
                              key={tag}
                              className={
                                isDark
                                  ? "rounded border border-white/15 bg-panel-dark px-2.5 py-0.5 font-mono text-[11px] text-mist"
                                  : "rounded border border-navy/15 bg-studio px-2.5 py-0.5 font-mono text-[11px] font-medium text-navy"
                              }
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <a
                          href={CLUB_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            isDark
                              ? "inline-flex items-center gap-2 text-xs font-bold text-phase-y hover:underline"
                              : "inline-flex items-center gap-2 text-xs font-bold text-phase-r hover:underline"
                          }
                        >
                          <span>See on Instagram</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </ChamferVectorFrame>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
