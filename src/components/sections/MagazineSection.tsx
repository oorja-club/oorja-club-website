"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { MAGAZINE_EDITION, MAGAZINE_HIGHLIGHTS } from "@/content/magazine";
import { withBasePath } from "@/lib/assets";
import { remapRange } from "@/engine/scrollMath";
import { useScrollDrive } from "@/engine/scrollPhysics";
import {
  ChamferVectorFrame,
  FolderTabSvg,
  SparkOrbitalSvg,
} from "@/components/svg/PortalSvgs";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";

export function MagazineSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const coverPlateRef = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((progress: number) => {
    const node = coverPlateRef.current;
    if (!node) return;
    const translateY = remapRange(progress, 0.15, 0.85, 16, -14, true);
    const rotateDeg = remapRange(progress, 0.15, 0.85, -1.1, 0.7, true);
    node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg)`;
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 9, fallbackProgress: 0.5 });

  const mailtoHref = `mailto:${CLUB_CONFIG.email}?subject=${encodeURIComponent(
    MAGAZINE_EDITION.ctaEmailSubject
  )}`;

  const reveal = (index: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 as const },
          transition: {
            duration: 0.48,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="magazine"
      aria-labelledby="magazine-heading"
      className="relative z-30 border-t border-navy/10 bg-studio-crosshair py-24 text-navy sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky/Scroll-Driven Editorial Plate */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              ref={coverPlateRef}
              style={{
                willChange: prefersReduced ? "auto" : "transform",
              }}
            >
              <FolderTabSvg label="PUB-01 // CLUB MAGAZINE" tone="red" />
              <ChamferVectorFrame
                variant="octa"
                strokeColor="#D80000"
                bgColor="#030A1C"
                className="scanline-red bg-gradient-to-br from-[#8F0000]/95 via-[#030A1C]/92 to-[#030A1C] overflow-hidden p-5 sm:p-6 text-photon shadow-[0_28px_60px_-24px_rgba(0,24,64,0.55)]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[11px] font-bold tracking-wider tabular-nums">
                    <span className="inline-flex items-center gap-2 rounded border border-white/20 bg-void/55 px-2 py-0.5 text-phase-y">
                      <span
                        className="size-2 rounded-full bg-phase-r animate-pulse"
                        aria-hidden="true"
                      />
                      <span>INAUGURAL ISSUE</span>
                    </span>
                    <span className="text-mist">{MAGAZINE_EDITION.launchDate.toUpperCase()}</span>
                  </div>

                  {/* SPARK Artwork Plate */}
                  <div className="relative overflow-hidden chamfer-top-right border border-white/15 bg-void px-4 py-5">
                    <SparkOrbitalSvg className="pointer-events-none mx-auto mb-2 h-12 w-full opacity-80" />
                    <div className="relative z-10 flex justify-center">
                      <div className="chamfer-top-right bg-white p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.5)] ring-1 ring-white/80">
                        <Image
                          src={withBasePath(MAGAZINE_EDITION.coverImage)}
                          alt="SPARK Volume 1 Official Club Magazine Emblem"
                          width={300}
                          height={228}
                          loading="eager"
                          className="h-auto w-full max-w-[230px] object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-phase-y">
                      {MAGAZINE_EDITION.venue.toUpperCase()}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-photon text-balance sm:text-[26px]">
                      {MAGAZINE_EDITION.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-mist text-pretty">
                      {MAGAZINE_EDITION.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-dashed border-white/20 pt-4 sm:flex-row">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-phase-y px-5 text-xs font-extrabold tracking-wide text-void transition-transform hover:-translate-y-0.5 hover:bg-photon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Contribute / Request</span>
                    </a>
                    <a
                      href={CLUB_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 text-xs font-bold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
                    >
                      <span>Launch Reel</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ChamferVectorFrame>
            </div>
          </div>

          {/* Right Magazine Header + Highlight Cards */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3 border-b border-navy/12 pb-8">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-r tabular-nums">
                02 // CLUB MAGAZINE
              </p>
              <h2
                id="magazine-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-5xl"
              >
                {MAGAZINE_EDITION.title}
              </h2>
              <p className="text-base leading-relaxed text-slate-ink text-pretty sm:text-lg">
                {MAGAZINE_EDITION.subtitle} — student writing across energy systems,
                campus builds, design craft, and reflections from the launch ceremony.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {MAGAZINE_HIGHLIGHTS.map((highlight, idx) => (
                <motion.div key={highlight.id} {...reveal(idx)}>
                  <ClubInfoCard
                    tabLabel={highlight.tag}
                    badge={highlight.badge}
                    title={highlight.title}
                    summary={highlight.summary}
                    meta={highlight.meta}
                    tone={idx === 0 ? "red" : idx === 1 ? "gold" : "navy"}
                    surface="light"
                    frame={idx === 1 ? "double-notch" : "top-right"}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
