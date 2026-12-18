"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { withBasePath } from "@/lib/assets";
import { HeroScrollChoreography } from "@/components/transitions/HeroScrollChoreography";
import {
  CircleArrowSvg,
  OorjaApertureSvg,
  OorjaWordmarkSvg,
} from "@/components/svg/PortalSvgs";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative bg-studio pt-28 pb-14 sm:pt-32 sm:pb-16">
      <HeroScrollChoreography>
        <div className="relative z-30 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            {...enter(0)}
            className="mx-auto inline-flex items-center gap-3 rounded-full border border-navy/15 bg-white/85 px-4 py-1.5 shadow-sm"
          >
            <Image
              src={withBasePath("/brand/oorja-emblem.webp")}
              alt="Oorja Club emblem"
              width={28}
              height={28}
              priority
              className="size-7 rounded-full object-cover"
            />
            <span className="font-mono text-xs font-semibold text-navy">
              BIT MESRA · PATNA · EEE CLUB
            </span>
            <Image
              src={withBasePath("/brand/bit-mesra-seal.webp")}
              alt="BIT Mesra Seal"
              width={24}
              height={24}
              priority
              className="size-6 rounded-full object-cover"
            />
          </motion.div>

          <motion.div {...enter(0.08)} className="mt-7 space-y-5">
            <h1 className="sr-only">
              Oorja — Electrical &amp; Electronics Engineering Club, BIT Mesra Patna
            </h1>
            <div className="mx-auto flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <OorjaApertureSvg
                className="size-12 sm:size-14 shrink-0"
                variant="ryb"
              />
              <OorjaWordmarkSvg
                className="w-full max-w-[340px] sm:max-w-[540px] h-auto"
                theme="light"
              />
            </div>

            <p className="mx-auto max-w-[50ch] text-base leading-relaxed text-slate-ink sm:text-lg">
              The Electrical &amp; Electronics Engineering society at BIT Mesra
              Patna — turning high-voltage theory, power electronics, and
              embedded control into live hardware.{" "}
              <em className="font-semibold text-phase-r not-italic sm:italic">
                Wired to build.
              </em>
            </p>
          </motion.div>

          <motion.div
            {...enter(0.15)}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="/join"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-photon shadow-[0_14px_30px_-10px_rgba(0,24,64,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-phase-r sm:w-auto touch-manipulation"
            >
              <Zap className="size-4 text-phase-y" aria-hidden="true" />
              <span>Join Oorja Cohort</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tracks"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-6 text-sm font-semibold text-navy transition-colors hover:border-phase-b hover:text-phase-b sm:w-auto touch-manipulation"
            >
              <span>Explore Tracks &amp; Signal Bench</span>
            </Link>
          </motion.div>
        </div>
      </HeroScrollChoreography>

      {/* DOM-Tracked 3D Induction Discs Row */}
      <div
        data-portal-scene="hero-discs"
        className="relative mx-auto mt-6 h-52 max-w-6xl px-4 sm:h-64 lg:h-72"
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

      {/* Bottom Club Telemetry Strip + PortalGL Animated Scroll Cue */}
      <div className="relative z-30 mx-auto mt-4 flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-slate-ink tabular-nums">
          <span>{CLUB_CONFIG.motto.toUpperCase()}</span>
          <span className="text-phase-r">·</span>
          <span>10 kVA POWER RACK</span>
          <span className="text-phase-y">·</span>
          <span>dSPACE HIL</span>
          <span className="text-phase-b">·</span>
          <span>SPARK WING</span>
        </div>

        <a
          href="#void-statement"
          className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-phase-r hover:text-phase-r"
        >
          <span>Continue scrolling</span>
          <span className="animate-breathe-cue inline-flex items-center">
            <CircleArrowSvg direction="down" className="size-5 text-navy" />
          </span>
        </a>
      </div>
    </section>
  );
}
