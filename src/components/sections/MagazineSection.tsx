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
              <FolderTabSvg label="PUB-01 // CLUB MAGAZINE" tone="navy" surface="dark" />
              <ChamferVectorFrame
                variant="octa"
                strokeColor="#243B6B"
                bgColor="#08132B"
                className="p-6 text-photon shadow-[0_24px_52px_-24px_rgba(0,24,64,0.42)]"
              >
                <div className="flex flex-col gap-4">
                  <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-phase-r via-phase-y to-phase-b opacity-85" />

                  <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3 font-mono text-[11px] font-bold tracking-wider tabular-nums">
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
                  <div className="rounded-lg border border-white/12 bg-[#0E1C3D] p-4">
                    <SparkOrbitalSvg className="pointer-events-none mx-auto mb-2 h-11 w-full opacity-75" />
                    <div className="relative z-10 flex justify-center">
                      <div className="w-full max-w-[260px] rounded-md bg-white p-3 shadow-sm">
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

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9FC1F5]">
                      {MAGAZINE_EDITION.venue.toUpperCase()}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-photon text-balance sm:text-[26px]">
                      {MAGAZINE_EDITION.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C7D6EE] text-pretty">
                      {MAGAZINE_EDITION.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-dashed border-white/16 pt-4 sm:flex-row">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-photon px-5 text-xs font-extrabold tracking-wide text-navy transition-colors hover:bg-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Contribute / Request</span>
                    </a>
                    <a
                      href={CLUB_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/22 bg-white/6 px-5 text-xs font-bold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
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
