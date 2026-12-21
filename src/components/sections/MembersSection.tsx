"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ClubWingName } from "@/types/domain";
import { CLUB_MEMBERS_PROFILES, CLUB_WINGS_LIST } from "@/content/team";
import { MemberProfileCard } from "@/components/cards/MemberProfileCard";
import { cn } from "@/lib/cn";

type WingFilter = "All Wings" | ClubWingName;

export function MembersSection() {
  const prefersReduced = useReducedMotion();
  const [activeWing, setActiveWing] = useState<WingFilter>("All Wings");

  const visibleMembers =
    activeWing === "All Wings"
      ? CLUB_MEMBERS_PROFILES
      : CLUB_MEMBERS_PROFILES.filter((member) => member.wing === activeWing);

  const countFor = (wing: WingFilter) =>
    wing === "All Wings"
      ? CLUB_MEMBERS_PROFILES.length
      : CLUB_MEMBERS_PROFILES.filter((m) => m.wing === wing).length;

  const filters: WingFilter[] = ["All Wings", ...CLUB_WINGS_LIST];

  return (
    <section
      id="members"
      aria-labelledby="members-heading"
      className="relative z-30 overflow-x-clip border-t border-white/10 bg-void py-12 text-photon sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:gap-6 sm:pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-y tabular-nums">
              04 // CLUB MEMBERS BY WING
            </p>
            <h2
              id="members-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-5xl"
            >
              Six Student Wings in Action
            </h2>
            <p className="text-sm leading-relaxed text-mist text-pretty sm:text-lg">
              Filter member slots across Oorja&apos;s six student wings. Each slot is ready
              for real portraits, batches, and project contributions.
            </p>
          </div>

          <p
            aria-live="polite"
            className="font-mono text-xs font-semibold text-mist tabular-nums"
          >
            SHOWING {visibleMembers.length} OF {CLUB_MEMBERS_PROFILES.length} SLOTS
          </p>
        </div>

        {/* Interactive 6-Wing Filter Controls: horizontal scrollable rail on mobile */}
        <div
          role="group"
          aria-label="Filter club members by wing"
          className="-mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:mt-8 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {filters.map((wing) => {
            const isSelected = activeWing === wing;
            return (
              <button
                key={wing}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveWing(wing)}
                className={cn(
                  "inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y sm:px-4 touch-manipulation",
                  isSelected
                    ? "border-phase-y bg-phase-y text-void shadow-[0_0_24px_-4px_rgba(248,192,0,0.45)]"
                    : "border-white/20 bg-white/5 text-mist hover:border-white/45 hover:bg-white/10 hover:text-photon"
                )}
              >
                <span>{wing}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                    isSelected
                      ? "bg-void/15 text-void font-bold"
                      : "bg-white/10 text-mist"
                  )}
                >
                  {countFor(wing)}
                </span>
              </button>
            );
          })}
        </div>

        {visibleMembers.length > 0 ? (
          <div className="mt-5 space-y-2 sm:mt-10">
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {visibleMembers.map((member, idx) => (
                <motion.div
                  key={member.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                  className="h-full w-[76vw] max-w-[295px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <MemberProfileCard member={member} surface="dark" compact />
                </motion.div>
              ))}
            </div>
            <p className="font-mono text-[11px] text-[#9FB4D6] sm:hidden">
              Swipe wing cards horizontally or filter above →
            </p>
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-white/20 bg-panel-dark p-8 text-center">
            <p className="font-mono text-sm text-mist">
              No member slots assigned to {activeWing} yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
