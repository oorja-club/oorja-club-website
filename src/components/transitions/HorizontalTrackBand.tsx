"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, Cpu } from "lucide-react";
import { useScrollProgress } from "@/engine/useScrollProgress";
import { remapRange } from "@/engine/scrollMath";
import { CLUB_CONFIG } from "@/config/club";
import { SPARK_WING, WINGS_CONTENT } from "@/content/wings";
import { CLUB_PROJECTS } from "@/content/projects";
import {
  ChamferVectorFrame,
  CircleArrowSvg,
  FolderTabSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";

/**
 * PortalGL `#track` horizontal sticky scroll band:
 * On desktop (`lg+`), vertical scroll drives horizontal translation across
 * SVG-framed cards, the SPARK scanline telemetry deck, and BIT Patna PO ledger.
 */
export function HorizontalTrackBand() {
  const outerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const progress = useScrollProgress(outerRef, 0.45);

  const shiftX = prefersReduced
    ? 0
    : remapRange(progress, 0.08, 0.9, 0, -56);

  return (
    <section
      ref={outerRef}
      id="spark"
      className="relative bg-studio lg:min-h-[215vh] scroll-mt-24 text-navy"
    >
      <div className="lg:sticky lg:top-20 lg:overflow-hidden py-16 sm:py-20">
        <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-navy sm:text-5xl">
              Track anything. Power every wing.
            </h2>
            <p className="text-base text-slate-ink">
              Four focused hardware streams plus SPARK — clean enough for every
              member team to fork, own, and ship.
            </p>
          </div>
          <Link
            href="/tracks"
            className="inline-flex items-center gap-2 text-sm font-bold text-phase-r hover:underline underline-offset-4"
          >
            <span>Open Full Tracks &amp; Signal Bench</span>
            <CircleArrowSvg direction="right" className="size-4.5 text-phase-r" />
          </Link>
        </div>

        {/* Horizontal track container (scroll-translated on desktop, clean grid/rail on mobile) */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div
            className="grid gap-6 md:grid-cols-2 lg:flex lg:w-[215%] lg:gap-7"
            style={{
              transform: `translate3d(${shiftX.toFixed(2)}%, 0, 0)`,
              willChange: prefersReduced ? "auto" : "transform",
            }}
          >
            {/* Card 1: SPARK Red Scanline Telemetry Card with Folder Tab */}
            <div className="min-w-0 lg:w-[410px] shrink-0">
              <FolderTabSvg
                label={SPARK_WING.badge}
                tone="red"
                icon={<Sparkles className="size-3.5 text-phase-y" aria-hidden="true" />}
              />
              <ChamferVectorFrame
                variant="top-right"
                strokeColor="#D80000"
                className="scanline-red p-6 text-photon"
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] text-phase-y">
                      {SPARK_WING.sublabel}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-photon">
                      {SPARK_WING.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-photon/95">
                      {SPARK_WING.description}
                    </p>
                    <div className="rounded-lg border border-white/25 bg-navy/90 p-3">
                      <svg
                        viewBox="0 0 360 88"
                        className="w-full h-auto"
                        role="img"
                        aria-label="SPARK four-pillar busbar"
                      >
                        <line x1="24" y1="24" x2="336" y2="24" stroke="#F8C000" strokeWidth="2.5" />
                        {SPARK_WING.pillars.map((pill, i) => {
                          const x = 48 + i * 88;
                          const color = ["#D80000", "#F8C000", "#1E6BFF", "#FFFFFF"][i];
                          return (
                            <g key={pill}>
                              <line x1={x} y1="24" x2={x} y2="52" stroke={color} strokeWidth="2" />
                              <circle cx={x} cy="24" r="4" fill={color} />
                              <circle cx={x} cy="52" r="5.5" fill="#001840" stroke={color} strokeWidth="2" />
                              <text
                                x={x}
                                y="76"
                                fill="#FFFFFF"
                                fontSize="9.5"
                                fontWeight="700"
                                textAnchor="middle"
                                fontFamily="monospace"
                              >
                                {pill}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 border-t border-white/20 pt-3">
                    {SPARK_WING.tags.map((t) => (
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

            {/* Cards 2..4: Core Oorja Technical Wings rendered in Double-Notch & Top-Right Vector SVGs */}
            {WINGS_CONTENT.map((wing, idx) => (
              <div key={wing.id} className="min-w-0 lg:w-[375px] shrink-0">
                <FolderTabSvg
                  label={wing.code}
                  tone={idx === 1 ? "gold" : "navy"}
                />
                <ChamferVectorFrame
                  variant={idx % 2 === 0 ? "double-notch" : "octa"}
                  strokeColor={idx === 1 ? "#0040B0" : "#001840"}
                  bgColor="#FFFFFF"
                  className="p-6 text-navy"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <h3 className="font-display text-2xl font-extrabold text-navy">
                        {wing.title}
                      </h3>
                      <p className="text-sm font-semibold text-phase-b">
                        {wing.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-ink">
                        {wing.description}
                      </p>
                    </div>
                    <div className="space-y-3 border-t border-dashed border-navy/20 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {wing.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-navy/15 bg-studio px-2 py-0.5 font-mono text-[11px] font-medium text-navy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/join"
                        className="inline-flex items-center gap-2 text-xs font-bold text-phase-r hover:underline"
                      >
                        <span>Claim Seat in Wing</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </ChamferVectorFrame>
              </div>
            ))}

            {/* Card 5: PortalGL PO Receipt Archetype -> Oorja BIT Patna Lab Requisition Card */}
            <div className="min-w-0 lg:w-[410px] shrink-0">
              <FolderTabSvg label="LEDGER // BITP-LAB" tone="void" />
              <ChamferVectorFrame
                variant="top-right"
                strokeColor="#001840"
                bgColor="#030A1C"
                className="p-6 text-photon"
              >
                <div className="flex h-full flex-col justify-between gap-4 font-mono text-xs">
                  <div className="space-y-2 border-b border-dashed border-white/25 pb-3">
                    <div className="flex items-center justify-between text-phase-y">
                      <span>OORJA HARDWARE MANIFEST</span>
                      <span>ACTIVE</span>
                    </div>
                    <p className="text-[11px] text-mist">
                      {CLUB_CONFIG.institute}
                    </p>
                  </div>

                  <div className="space-y-2 tabular-nums">
                    {CLUB_PROJECTS.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between border-b border-white/10 pb-1.5"
                      >
                        <span className="inline-flex items-center gap-1.5 truncate pr-2">
                          <Cpu className="size-3 text-phase-r shrink-0" aria-hidden="true" />
                          <span className="truncate">{p.title}</span>
                        </span>
                        <span className="text-phase-y shrink-0">{p.code}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-mist">
                      Modular Repo Tracks
                    </span>
                    <Link
                      href="/tracks"
                      className="inline-flex items-center gap-1.5 rounded-full bg-phase-r px-3 py-1 font-bold text-photon hover:bg-phase-y hover:text-navy transition-colors"
                    >
                      <span>Inspect All</span>
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ChamferVectorFrame>
            </div>

            {/* Card 6: PortalGL "A star would be nice, though" GitHub Ownership Card */}
            <div className="min-w-0 lg:w-[340px] shrink-0">
              <FolderTabSvg label="OPEN SOURCE // GIT" tone="red" />
              <ChamferVectorFrame
                variant="octa"
                strokeColor="#D80000"
                bgColor="#FFFFFF"
                className="p-6 text-navy"
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <StarClusterSvg className="h-8 w-9" />
                    <h3 className="font-display text-2xl font-extrabold text-navy">
                      A GitHub PR would be nice, though.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-ink">
                      Every wing, 3D scene, and bench preset lives in its own module so members across BIT Patna contribute cleanly.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={CLUB_CONFIG.githubRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-r transition-colors"
                    >
                      <span>github.com/oorja-club</span>
                    </a>
                    <Link
                      href="/join"
                      className="inline-flex min-h-10 items-center rounded-full border border-navy/25 px-4 text-xs font-bold text-navy hover:border-phase-r"
                    >
                      <span>Apply Now</span>
                    </Link>
                  </div>
                </div>
              </ChamferVectorFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
