"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bell, Mail } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { useClubData } from "@/context/ClubDataContext";
import { HeroScrollChoreography } from "@/components/transitions/HeroScrollChoreography";
import {
  CircleArrowSvg,
  OorjaApertureSvg,
  OorjaWordmarkSvg,
} from "@/components/svg/PortalSvgs";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { data } = useClubData();
  const siteConfig = data.siteConfig;

  const pinnedAnnouncement =
    (data.announcements || []).find((a) => a.active !== false && a.pinned) ||
    (data.announcements || []).find((a) => a.active !== false);

  const exploreTarget =
    siteConfig.sections?.announcements?.visible === false
      ? "#achievements"
      : "#announcements";

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { y: 10 },
          animate: { y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[calc(100svh-0.5rem)] flex-col justify-between bg-studio pt-24 pb-7 sm:min-h-[calc(100vh-1.5rem)] sm:pt-30 sm:pb-10">
      <HeroScrollChoreography>
        <div className="relative z-30 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            {...enter(0)}
            className="flex flex-col items-center justify-center gap-3"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <Image
                src={withBasePath("/brand/oorja-crest.webp")}
                alt="Official Oorja Club Crest"
                width={52}
                height={52}
                priority
                className="size-10 rounded-full bg-white p-0.5 object-cover shadow-sm ring-1 ring-navy/15 sm:size-12"
              />
              <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-ink sm:text-xs sm:tracking-[0.2em]">
                {siteConfig.institute.toUpperCase()}
              </span>
              <Image
                src={withBasePath("/brand/bit-mesra-seal.webp")}
                alt="BIT Mesra Seal"
                width={40}
                height={40}
                priority
                className="size-8 rounded-full object-cover shadow-sm ring-1 ring-navy/15 sm:size-10"
              />
            </div>

            {pinnedAnnouncement ? (
              <a
                href="#announcements"
                className="group inline-flex max-w-full items-center gap-2 rounded-full border border-navy/14 bg-white px-3.5 py-1.5 text-left shadow-xs transition-colors hover:border-phase-r"
              >
                <span className="relative flex size-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-phase-r opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-phase-r" />
                </span>
                <Bell className="size-3.5 shrink-0 text-phase-r" aria-hidden="true" />
                <span className="truncate font-sans text-xs font-semibold text-navy">
                  {pinnedAnnouncement.title}
                </span>
                <ArrowRight
                  className="size-3.5 shrink-0 text-slate-ink transition-transform group-hover:translate-x-0.5 group-hover:text-phase-r"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </motion.div>

          <motion.div {...enter(0.06)} className="mt-5 space-y-4 sm:space-y-5">
            <h1 className="sr-only">
              {siteConfig.formalName} | {siteConfig.tagline}
            </h1>
            <div className="mx-auto flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-6">
              <OorjaApertureSvg
                className="size-11 sm:size-14 shrink-0 animate-spin-slow"
                variant="ryb"
              />
              <OorjaWordmarkSvg
                className="w-full max-w-[300px] sm:max-w-[500px] h-auto"
                theme="light"
              />
            </div>

            <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-slate-ink sm:text-xl">
              {siteConfig.bio}
            </p>
          </motion.div>

          <motion.div
            {...enter(0.12)}
            className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:mt-7 sm:flex-row sm:gap-3"
          >
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-photon shadow-[0_14px_30px_-10px_rgba(0,24,64,0.4)] transition-transform hover:-translate-y-0.5 hover:bg-phase-r sm:w-auto touch-manipulation"
            >
              <span>
                {siteConfig.heroPrimaryCtaLabel || `Follow ${siteConfig.instagramHandle}`}
              </span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#connect"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-6 text-sm font-semibold text-navy transition-colors hover:border-phase-b hover:text-phase-b sm:w-auto touch-manipulation"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>{siteConfig.heroSecondaryCtaLabel || "Contact Oorja"}</span>
            </a>
          </motion.div>
        </div>
      </HeroScrollChoreography>

      {/* DOM-Tracked 3D Luminous Orbital Discs — bounded height on all viewports so it never overlaps footer controls */}
      <div
        data-portal-scene="hero-discs"
        className="relative mx-auto my-6 min-h-[15rem] w-full max-w-6xl px-4 sm:my-7 sm:h-56 sm:min-h-0 lg:h-64"
      >
        <div className="portal-fallback grid h-full grid-cols-2 place-items-center gap-y-5 gap-x-4 py-2 sm:grid-cols-4 sm:gap-4 sm:py-0 transition-opacity duration-300">
          {[
            { ring: "#D80000", core: "#F8C000", accent: "#0040B0", tilt: "-12deg" },
            { ring: "#F8C000", core: "#0040B0", accent: "#D80000", tilt: "8deg" },
            { ring: "#0040B0", core: "#F8C000", accent: "#1E6BFF", tilt: "-6deg" },
            { ring: "#D80000", core: "#1E6BFF", accent: "#F8C000", tilt: "14deg" },
          ].map((d, i) => (
            <div key={i} className="flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="size-24 sm:size-28 lg:size-34 drop-shadow-[0_12px_20px_rgba(0,24,64,0.18)]"
                style={{ transform: `rotate(${d.tilt})` }}
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="#001840"
                  stroke={d.ring}
                  strokeWidth="5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="38"
                  fill="none"
                  stroke={d.core}
                  strokeWidth="2.5"
                  strokeDasharray="18 8"
                />
                <circle cx="60" cy="60" r="24" fill="#08142E" stroke={d.accent} strokeWidth="2" />
                <circle cx="60" cy="60" r="9" fill="#F5F6F8" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3.5 px-4 pt-2 sm:flex-row sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-wide text-slate-ink">
          {siteConfig.motto.toUpperCase()}
        </span>

        <a
          href={exploreTarget}
          className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-phase-r hover:text-phase-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r"
        >
          <span>
            {siteConfig.heroExploreLabel || "Explore Updates & Achievements"}
          </span>
          <span className="animate-breathe-cue inline-flex items-center">
            <CircleArrowSvg direction="down" className="size-5 text-navy" />
          </span>
        </a>
      </div>
    </section>
  );
}
