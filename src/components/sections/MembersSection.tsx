"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, Users } from "lucide-react";
import type { ClubMemberProfile, ClubWingName } from "@/types/domain";
import { CLUB_WINGS_LIST } from "@/content/team";
import { useClubData } from "@/context/ClubDataContext";
import { MemberProfileCard } from "@/components/cards/MemberProfileCard";
import {
  OORJA_EASE,
  RevealHeaderBlock,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

type BatchFilter = "All Batches" | string;
type WingFilter = "All Wings" | ClubWingName;

export function MembersSection() {
  const prefersReduced = useReducedMotion();
  const { data } = useClubData();
  const batches = useMemo(
    () => [...data.batches].sort((a, b) => a.order - b.order),
    [data.batches]
  );
  const allMembers = data.members;

  const [activeBatch, setActiveBatch] = useState<BatchFilter>("All Batches");
  const [activeWing, setActiveWing] = useState<WingFilter>("All Wings");
  const [query, setQuery] = useState("");

  const wingFilters: WingFilter[] = ["All Wings", ...CLUB_WINGS_LIST];

  const batchCountFor = (batchName: BatchFilter) =>
    batchName === "All Batches"
      ? allMembers.length
      : allMembers.filter((m) => m.batch === batchName).length;

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allMembers.filter((member) => {
      if (activeBatch !== "All Batches" && member.batch !== activeBatch) {
        return false;
      }
      if (activeWing !== "All Wings" && member.wing !== activeWing) {
        return false;
      }
      if (q) {
        const hay = `${member.name} ${member.role} ${member.wing} ${member.batch} ${member.detail}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allMembers, activeBatch, activeWing, query]);

  // Group filtered members batch-by-batch in configured batch order
  const groupedBatches = useMemo(() => {
    const groups: Array<{
      id: string;
      name: string;
      subtitle: string;
      status: string;
      members: ClubMemberProfile[];
    }> = [];
    const seenBatchNames = new Set<string>();

    for (const batch of batches) {
      seenBatchNames.add(batch.name);
      const list = filteredMembers.filter((m) => m.batch === batch.name);
      if (list.length > 0) {
        groups.push({
          id: batch.id,
          name: batch.name,
          subtitle: batch.subtitle,
          status: batch.status,
          members: list,
        });
      }
    }

    // Include any unlisted batch tags cleanly at the end so members are never orphaned
    const unlistedNames = Array.from(
      new Set(filteredMembers.map((m) => m.batch).filter((b) => !seenBatchNames.has(b)))
    );
    for (const name of unlistedNames) {
      const list = filteredMembers.filter((m) => m.batch === name);
      if (list.length > 0) {
        groups.push({
          id: `unlisted-${name}`,
          name,
          subtitle: "Club Cohort",
          status: "Members",
          members: list,
        });
      }
    }
    return groups;
  }, [batches, filteredMembers]);

  const resetFilters = () => {
    setActiveBatch("All Batches");
    setActiveWing("All Wings");
    setQuery("");
  };

  return (
    <section
      id="members"
      aria-labelledby="members-heading"
      className="relative z-30 overflow-x-clip border-t border-white/10 bg-void py-14 text-photon sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-white/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-y tabular-nums">
              04 // BATCH-WISE DIRECTORY
            </p>
            <h2
              id="members-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-4xl lg:text-5xl"
            >
              Members Organized by Batch
            </h2>
            <p className="text-sm leading-relaxed text-mist text-pretty sm:text-base lg:text-lg">
              Browse Oorja&apos;s cohorts batch-by-batch, filter by student wing, or search
              members across campus.
            </p>
          </div>

          <p
            aria-live="polite"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-mist tabular-nums"
          >
            <Users className="size-4 text-phase-y" aria-hidden="true" />
            <span>
              SHOWING {filteredMembers.length} OF {allMembers.length} MEMBERS
            </span>
          </p>
        </RevealHeaderBlock>

        {/* Primary Batch Tabs with shared gliding pill */}
        <div
          role="group"
          aria-label="Filter club directory by batch"
          className="-mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:mt-8 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {["All Batches", ...batches.map((b) => b.name)].map((batchName) => {
            const isSelected = activeBatch === batchName;
            return (
              <button
                key={batchName}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveBatch(batchName)}
                className={cn(
                  "relative inline-flex min-h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation",
                  isSelected
                    ? "border-phase-y text-void"
                    : "border-white/20 bg-white/5 text-mist hover:border-white/45 hover:bg-white/10 hover:text-photon"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="batch-filter-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-full bg-phase-y shadow-[0_0_24px_-4px_rgba(248,192,0,0.45)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{batchName}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums transition-colors",
                      isSelected
                        ? "bg-void/15 font-bold text-void"
                        : "bg-white/10 text-mist"
                    )}
                  >
                    {batchCountFor(batchName)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Wing Filter + Search Bar */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter club directory by wing"
            className="-mx-4 flex flex-nowrap gap-1.5 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {wingFilters.map((wing) => {
              const isWing = activeWing === wing;
              return (
                <button
                  key={wing}
                  type="button"
                  aria-pressed={isWing}
                  onClick={() => setActiveWing(wing)}
                  className={cn(
                    "inline-flex min-h-8 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors touch-manipulation",
                    isWing
                      ? "border-arc-blue bg-arc-blue/25 text-photon"
                      : "border-white/12 bg-white/4 text-[#9FB4D6] hover:border-white/30 hover:text-photon"
                  )}
                >
                  {wing}
                </button>
              );
            })}
          </div>

          <div className="relative w-full shrink-0 sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#9FB4D6]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, role, wing..."
              aria-label="Search club members"
              className="min-h-9 w-full rounded-lg border border-white/15 bg-white/5 pl-9 pr-3 text-xs text-photon placeholder:text-[#9FB4D6]/70 focus:border-phase-y focus:outline-none"
            />
          </div>
        </div>

        {/* Batch-Wise Member Groups */}
        {groupedBatches.length > 0 ? (
          <div className="mt-8 space-y-10">
            <AnimatePresence mode="popLayout">
              {groupedBatches.map((group) => (
                <motion.div
                  key={group.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: OORJA_EASE }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-lg font-extrabold text-photon sm:text-xl">
                        {group.name}
                      </h3>
                      <span className="rounded-full border border-white/15 bg-white/6 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-phase-y">
                        {group.status}
                      </span>
                      {group.subtitle ? (
                        <span className="text-xs text-[#9FB4D6]">
                          {group.subtitle}
                        </span>
                      ) : null}
                    </div>
                    <span className="font-mono text-xs text-[#9FB4D6] tabular-nums">
                      {group.members.length}{" "}
                      {group.members.length === 1 ? "member" : "members"}
                    </span>
                  </div>

                  <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
                    {group.members.map((member) => (
                      <div
                        key={member.id}
                        className="w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                      >
                        <MemberProfileCard
                          member={member}
                          surface="dark"
                          showCoreTag
                        />
                      </div>
                    ))}
                  </div>
                  {group.members.length > 1 ? (
                    <p className="font-mono text-[11px] text-[#9FB4D6] sm:hidden">
                      Swipe {group.name} cards →
                    </p>
                  ) : null}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-panel-dark p-8 text-center">
            <p className="font-mono text-sm text-mist">
              No members match the selected batch, wing, or search filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-9 cursor-pointer items-center rounded-full bg-phase-y px-4 font-mono text-xs font-bold text-void transition-colors hover:bg-photon"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
