"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Activity, Zap } from "lucide-react";
import { ElectromagneticHeroWrapper } from "@/components/three/ElectromagneticHeroWrapper";
import { CAMPUS_PROFILE } from "@/data/campus";
import { withBasePath } from "@/lib/assets";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const enterProps = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-obsidian">
      {/* Subtle physical radial lighting from stator core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.13)_0%,rgba(255,184,0,0.05)_42%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Column */}
          <div className="min-w-0 lg:col-span-6 space-y-7">
            <motion.div
              {...enterProps(0)}
              className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-panel/85 px-3.5 py-1.5 backdrop-blur-md"
            >
              <Image
                src={withBasePath("/brand/bit-mesra-seal.webp")}
                alt="BIT Mesra Seal"
                width={24}
                height={24}
                priority
                className="size-6 rounded-full object-cover"
              />
              <span className="text-xs font-medium text-photon">
                {CAMPUS_PROFILE.shortInstitute}
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span className="font-mono text-xs text-cyan">Dept. of EEE</span>
            </motion.div>

            <motion.div {...enterProps(0.08)} className="space-y-4">
              <h1 className="font-display text-[2.05rem] font-extrabold leading-[1.06] tracking-tight text-photon sm:text-5xl lg:text-[3.75rem]">
                High-Voltage Engineering at BIT Mesra Patna.
              </h1>
              <p className="max-w-[56ch] text-base leading-relaxed text-muted sm:text-lg">
                <strong className="font-semibold text-photon">
                  {CAMPUS_PROFILE.formalSocietyName}
                </strong>{" "}
                connects BIT Patna&apos;s 168-credit NEP-2020 EEE curriculum with real
                hardware — 10 kVA power inverters, dSPACE HIL loops, 10 kW solar
                MPPT arrays, and static wireless EV chargers.
              </p>
            </motion.div>

            <motion.div
              {...enterProps(0.16)}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/join"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan px-6 text-sm font-bold text-obsidian shadow-[0_12px_28px_-10px_rgba(0,240,255,0.5)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan/90 active:translate-y-0 touch-manipulation"
              >
                <Zap className="size-4" aria-hidden="true" />
                <span>Join Oorja Cohort</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href="#workbench"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-panel/80 px-6 text-sm font-semibold text-photon transition-colors hover:border-cyan/45 hover:bg-elevated touch-manipulation"
              >
                <Activity className="size-4 text-amber" aria-hidden="true" />
                <span>Launch Signal Bench</span>
              </a>
            </motion.div>

            {/* Verified BIT Patna Telemetry Strip */}
            <motion.dl
              {...enterProps(0.24)}
              className="grid grid-cols-2 gap-4 border-t border-white/12 pt-6 sm:grid-cols-4"
            >
              <div>
                <dt className="text-xs text-muted">Patna Campus</dt>
                <dd className="mt-1 font-mono text-base font-bold text-photon tabular-nums">
                  Est. 2006
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">EEE Curriculum</dt>
                <dd className="mt-1 font-mono text-base font-bold text-cyan tabular-nums">
                  168 Credits
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">ANRF EV Grant</dt>
                <dd className="mt-1 font-mono text-base font-bold text-amber tabular-nums">
                  ₹1.50 Cr
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Alumni Peaks</dt>
                <dd className="mt-1 font-mono text-base font-bold text-photon tabular-nums">
                  GATE AIR 1
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* 3D Electromagnetic Core Panel */}
          <motion.div
            {...enterProps(0.14)}
            className="min-w-0 lg:col-span-6"
          >
            <div className="panel-surface-cyan relative overflow-hidden rounded-2xl p-2">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate font-mono text-xs font-semibold text-photon">
                    OORJA · STATOR FLUX CORE
                  </span>
                </div>
                <span className="hidden sm:inline shrink-0 font-mono text-[11px] text-amber">
                  POWER · INNOVATE · DRIVE
                </span>
              </div>
              <ElectromagneticHeroWrapper />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
