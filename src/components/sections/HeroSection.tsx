"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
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

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[calc(100svh-1rem)] sm:min-h-[calc(100vh-2rem)] flex-col justify-between bg-studio pt-22 pb-6 sm:pt-32 sm:pb-12">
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
                className="size-10 rounded-full bg-white p-0.5 object-cover shadow-sm ring-1 ring-navy/15 sm:size-13"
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
          </motion.div>

          <motion.div {...enter(0.08)} className="mt-5 space-y-5">
            <h1 className="sr-only">
              {siteConfig.formalName} | Energy, Innovation, Technology &amp; Creativity
            </h1>
            <div className="mx-auto flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <OorjaApertureSvg
                className="size-12 sm:size-14 shrink-0 animate-spin-slow"
                variant="ryb"
              />
              <OorjaWordmarkSvg
                className="w-full max-w-[330px] sm:max-w-[520px] h-auto"
                theme="light"
              />
            </div>

            <p className="mx-auto max-w-[44ch] text-base leading-relaxed text-slate-ink sm:text-xl">
              {siteConfig.bio}
            </p>
          </motion.div>

          <motion.div
            {...enter(0.14)}
            className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:mt-7 sm:flex-row sm:gap-3"
          >
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-photon shadow-[0_14px_30px_-10px_rgba(0,24,64,0.4)] transition-transform hover:-translate-y-0.5 hover:bg-phase-r sm:w-auto touch-manipulation"
            >
              <span>Follow {siteConfig.instagramHandle}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-6 text-sm font-semibold text-navy transition-colors hover:border-phase-b hover:text-phase-b sm:w-auto touch-manipulation"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Contact Oorja</span>
            </a>
          </motion.div>
        </div>
      </HeroScrollChoreography>

      {/* DOM-Tracked 3D Luminous Orbital Discs */}
      <div
        data-portal-scene="hero-discs"
        className="relative mx-auto my-3 h-40 w-full max-w-6xl px-4 sm:my-6 sm:h-64 lg:h-72"
      >
        <div className="portal-fallback grid h-full grid-cols-2 items-center gap-4 sm:grid-cols-4 transition-opacity duration-300">
          {[
            { ring: "#D80000", core: "#F8C000", tilt: "-12deg" },
            { ring: "#F8C000", core: "#0040B0", tilt: "8deg" },
            { ring: "#0040B0", core: "#F8C000", tilt: "-6deg" },
            { ring: "#D80000", core: "#1E6BFF", tilt: "14deg" },
          ].map((d, i) => (
            <div key={i} className="flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="size-28 sm:size-36 drop-shadow-md"
                style={{ transform: `rotate(${d.tilt})` }}
                aria-hidden="true"
              >
                <circle cx="60" cy="60" r="52" fill="#001840" stroke={d.ring} strokeWidth="6" />
                <circle cx="60" cy="60" r="32" fill="none" stroke={d.core} strokeWidth="3.5" />
                <circle cx="60" cy="60" r="14" fill="#F5F6F8" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <span className="font-mono text-xs text-slate-ink">
          {siteConfig.motto.toUpperCase()}
        </span>

        <a
          href="#achievements"
          className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-phase-r hover:text-phase-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r"
        >
          <span>Explore Achievements</span>
          <span className="animate-breathe-cue inline-flex items-center">
            <CircleArrowSvg direction="down" className="size-5 text-navy" />
          </span>
        </a>
      </div>
    </section>
  );
}
