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
import {
  OORJA_EASE,
  OORJA_VIEWPORT,
  RevealHeaderBlock,
} from "@/components/motion/MotionPrimitives";

export function MagazineSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const coverPlateRef = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((progress: number) => {
    const node = coverPlateRef.current;
    if (!node) return;
    const translateY = remapRange(progress, 0.15, 0.85, 14, -12, true);
    const rotateDeg = remapRange(progress, 0.15, 0.85, -0.8, 0.5, true);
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
          initial: { opacity: 0, y: 18, scale: 0.985 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: OORJA_VIEWPORT,
          transition: {
            duration: 0.48,
            delay: index * 0.08,
            ease: OORJA_EASE,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="magazine"
      aria-labelledby="magazine-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio-crosshair py-12 text-navy sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8">
          {/* Header renders first on mobile, top-right on desktop */}
          <RevealHeaderBlock
            containerClassName="order-1 lg:col-span-7 lg:col-start-6 lg:row-start-1"
            className="space-y-2 sm:space-y-3"
            dividerClassName="mt-5 h-px bg-navy/12 sm:mt-7"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-r tabular-nums">
              02 // CLUB MAGAZINE
            </p>
            <h2
              id="magazine-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              {MAGAZINE_EDITION.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              {MAGAZINE_EDITION.subtitle} — student writing across energy systems,
              campus builds, design craft, and reflections from the launch ceremony.
            </p>
          </RevealHeaderBlock>

          {/* Sticky / Scroll-Driven Editorial Cover Plate */}
          <div className="order-2 sm:mx-auto sm:max-w-lg lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:sticky lg:top-24">
            <div
              ref={coverPlateRef}
              style={{
                willChange: prefersReduced ? "auto" : "transform",
              }}
            >
              <FolderTabSvg label="PUB-01 // CLUB MAGAZINE" tone="navy" surface="dark" />
              <ChamferVectorFrame
                variant="octa"
                strokeColor="#243B6B"
                bgColor="#08132B"
                className="p-4 text-photon shadow-[0_24px_52px_-24px_rgba(0,24,64,0.42)] sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-phase-r via-phase-y to-phase-b opacity-85" />

                  <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-2.5 font-mono text-[11px] font-bold tracking-wider tabular-nums sm:pb-3">
                    <span className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/8 px-2.5 py-0.5 text-[#FDE68A]">
                      <span
                        className="size-1.5 rounded-full bg-phase-r"
                        aria-hidden="true"
                      />
                      <span>INAUGURAL ISSUE</span>
                    </span>
                    <span className="text-[#9FB4D6]">{MAGAZINE_EDITION.launchDate.toUpperCase()}</span>
                  </div>

                  {/* SPARK Artwork Plate */}
                  <div className="rounded-lg border border-white/12 bg-[#0E1C3D] p-3 sm:p-4">
                    <SparkOrbitalSvg className="pointer-events-none mx-auto mb-1.5 hidden h-11 w-full opacity-75 sm:block" />
                    <div className="relative z-10 flex justify-center">
                      <div className="w-full max-w-[175px] rounded-md bg-white p-2 shadow-sm sm:max-w-[260px] sm:p-3">
                        <Image
                          src={withBasePath(MAGAZINE_EDITION.coverImage)}
                          alt="SPARK Volume 1 Official Club Magazine Emblem"
                          width={300}
                          height={228}
                          loading="eager"
                          className="mx-auto h-auto w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9FC1F5]">
                      {MAGAZINE_EDITION.venue.toUpperCase()}
                    </p>
                    <h3 className="font-display text-xl font-extrabold text-photon text-balance sm:text-[26px]">
                      {MAGAZINE_EDITION.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#C7D6EE] text-pretty sm:text-sm">
                      {MAGAZINE_EDITION.description}
                    </p>
                  </div>

                  <div className="flex flex-row flex-wrap gap-2 border-t border-dashed border-white/16 pt-3 sm:gap-2.5 sm:pt-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-photon px-4 text-xs font-extrabold tracking-wide text-navy transition-colors hover:bg-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y sm:min-h-11 sm:px-5 touch-manipulation"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Contribute / Request</span>
                    </a>
                    <a
                      href={CLUB_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/22 bg-white/6 px-4 text-xs font-bold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y sm:min-h-11 sm:px-5 touch-manipulation"
                    >
                      <span>Launch Reel</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ChamferVectorFrame>
            </div>
          </div>

          {/* Highlight Cards: horizontal swipe strip on mobile, 2-col tablet, single stack desktop */}
          <div className="order-3 space-y-2 lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-1">
              {MAGAZINE_HIGHLIGHTS.map((highlight, idx) => (
                <motion.div
                  key={highlight.id}
                  {...reveal(idx)}
                  className={
                    idx === 2
                      ? "w-[82vw] max-w-[310px] shrink-0 snap-start sm:col-span-2 sm:w-auto sm:max-w-none lg:col-span-1"
                      : "w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  }
                >
                  <ClubInfoCard
                    className="h-full"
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
            <p className="font-mono text-[11px] text-[#475569] sm:hidden">
              Swipe horizontally for inside-the-issue articles →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
