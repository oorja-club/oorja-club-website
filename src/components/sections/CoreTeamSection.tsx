"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CLUB_MENTORS, CORE_TEAM_PROFILES } from "@/content/team";
import { ChamferVectorFrame } from "@/components/svg/PortalSvgs";
import { MemberProfileCard } from "@/components/cards/MemberProfileCard";
import {
  OORJA_EASE,
  OORJA_VIEWPORT,
  RevealHeaderBlock,
} from "@/components/motion/MotionPrimitives";

export function CoreTeamSection() {
  const prefersReduced = useReducedMotion();

  const reveal = (index: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18, scale: 0.985 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: OORJA_VIEWPORT,
          transition: {
            duration: 0.45,
            delay: Math.min(index * 0.06, 0.28),
            ease: OORJA_EASE,
          },
        };

  return (
    <section
      id="core-team"
      aria-labelledby="core-team-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio py-12 text-navy sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-navy/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-r tabular-nums">
              03 // FACULTY MENTORS &amp; CORE TEAM
            </p>
            <h2
              id="core-team-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              Leadership Guiding Oorja
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              Faculty mentorship paired with OORJA &apos;27 and founding presidential
              leadership, alongside structured wing-lead slots for photos and details.
            </p>
          </div>

          <div className="font-mono text-xs text-slate-ink tabular-nums">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 font-semibold text-navy shadow-sm">
              <span className="size-2 rounded-full bg-phase-r" aria-hidden="true" />
              <span>
                {CLUB_MENTORS.length} MENTORS · {CORE_TEAM_PROFILES.length} CORE SEATS
              </span>
            </span>
          </div>
        </RevealHeaderBlock>

        {/* Faculty Mentors Strip */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {CLUB_MENTORS.map((mentor, idx) => (
            <motion.div
              key={mentor.id}
              {...reveal(idx)}
              className={idx === 2 ? "sm:col-span-2 md:col-span-1" : ""}
            >
              <ChamferVectorFrame
                variant="top-right"
                strokeColor="#C8D4E6"
                bgColor="#FFFFFF"
                className="h-full p-4 shadow-[0_14px_30px_-22px_rgba(0,24,64,0.16)] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5 sm:space-y-1">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-phase-b">
                      {mentor.role.toUpperCase()}
                    </span>
                    <h3 className="font-display text-base font-extrabold text-navy sm:text-lg">
                      {mentor.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-ink">
                      {mentor.detail}
                    </p>
                  </div>
                  <span
                    className="mt-1 size-2.5 shrink-0 rounded-full bg-phase-y ring-4 ring-phase-y/20"
                    aria-hidden="true"
                  />
                </div>
              </ChamferVectorFrame>
            </motion.div>
          ))}
        </div>

        {/* Core Team Cards: compact horizontal rows on mobile, responsive 2/3-col grid on tablet/desktop */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {CORE_TEAM_PROFILES.map((member, idx) => (
            <motion.div key={member.id} {...reveal(idx + 3)} className="h-full">
              <MemberProfileCard member={member} surface="light" mobileLayout="row" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
