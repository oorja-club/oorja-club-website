"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bell, Pin } from "lucide-react";
import { useClubData } from "@/context/ClubDataContext";
import { RevealHeaderBlock } from "@/components/motion/MotionPrimitives";
import type { AnnouncementCategory, ClubAnnouncement } from "@/types/domain";
import { cn } from "@/lib/cn";

const CATEGORIES: Array<"All" | AnnouncementCategory> = [
  "All",
  "Event",
  "Recruitment",
  "Workshop",
  "Magazine",
  "Notice",
];

function AnnouncementActionLink({
  item,
  prominent = false,
}: {
  item: ClubAnnouncement;
  prominent?: boolean;
}) {
  if (!item.ctaLabel || !item.ctaUrl) return null;
  const external =
    item.ctaUrl.startsWith("http://") || item.ctaUrl.startsWith("https://");

  const classes = cn(
    "inline-flex items-center gap-1.5 font-mono text-xs font-bold transition-colors",
    prominent
      ? "min-h-9 rounded-full bg-phase-y px-4 text-void hover:bg-photon"
      : "text-[#FDE68A] underline-offset-4 hover:text-photon hover:underline"
  );

  if (external) {
    return (
      <a
        href={item.ctaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{item.ctaLabel}</span>
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a href={item.ctaUrl} className={classes}>
      <span>{item.ctaLabel}</span>
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </a>
  );
}

export function AnnouncementsSection() {
  const prefersReduced = useReducedMotion();
  const { data } = useClubData();
  const sectionMeta = data.siteConfig.sections?.announcements;
  const [selectedCategory, setSelectedCategory] = useState<"All" | AnnouncementCategory>(
    "All"
  );

  const activeItems = useMemo(
    () => (data.announcements || []).filter((a) => a.active !== false),
    [data.announcements]
  );

  const visibleCategories = useMemo(() => {
    const present = new Set(activeItems.map((a) => a.category));
    return CATEGORIES.filter((c) => c === "All" || present.has(c));
  }, [activeItems]);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? activeItems
        : activeItems.filter((a) => a.category === selectedCategory),
    [activeItems, selectedCategory]
  );

  if (sectionMeta && sectionMeta.visible === false) return null;

  const pinnedItem = filtered.find((a) => a.pinned) || filtered[0];
  const restItems = filtered.filter((a) => a.id !== pinnedItem?.id);

  return (
    <section
      id="announcements"
      aria-labelledby="announcements-heading"
      className="relative z-30 overflow-x-clip border-t border-white/10 bg-void py-14 text-photon sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-white/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-phase-y/30 bg-phase-y/10 px-3 py-1 font-mono text-[11px] font-bold text-phase-y">
              <Bell className="size-3.5" aria-hidden="true" />
              <span>LIVE NOTICE BOARD</span>
            </div>
            <h2
              id="announcements-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-4xl lg:text-5xl"
            >
              {sectionMeta?.heading || "Announcements & Campus Notices"}
            </h2>
            <p className="text-sm leading-relaxed text-mist text-pretty sm:text-base lg:text-lg">
              {sectionMeta?.subtitle ||
                "Live updates, induction openings, workshop schedules, and official notices."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-semibold text-photon">
              {activeItems.length} ACTIVE{" "}
              {activeItems.length === 1 ? "NOTICE" : "NOTICES"}
            </span>
          </div>
        </RevealHeaderBlock>

        {/* Category filter bar when multiple categories exist */}
        {visibleCategories.length > 2 ? (
          <div
            role="group"
            aria-label="Filter announcements by category"
            className="-mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {visibleCategories.map((cat) => {
              const selected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "relative inline-flex min-h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-3.5 font-mono text-xs font-semibold transition-colors",
                    selected
                      ? "border-phase-y text-void"
                      : "border-white/18 bg-white/5 text-mist hover:border-white/35 hover:text-photon"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="ann-filter-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-phase-y"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        {filtered.length > 0 ? (
          <div className="mt-6 space-y-5 sm:mt-8">
            {/* Pinned Hero Notice */}
            {pinnedItem ? (
              <article className="relative overflow-hidden rounded-2xl border border-[#B91C1C]/45 bg-gradient-to-br from-[#190B14] via-[#0B1633] to-[#071128] p-5 text-photon shadow-[0_20px_48px_-24px_rgba(0,0,0,0.85)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-phase-r via-phase-y to-arc-blue"
                />
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="max-w-3xl space-y-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
                      {pinnedItem.pinned ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-phase-r/20 px-2.5 py-0.5 text-[#FCA5A5] ring-1 ring-phase-r/40">
                          <Pin className="size-3" aria-hidden="true" />
                          <span>PINNED</span>
                        </span>
                      ) : null}
                      <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[#FDE68A]">
                        {pinnedItem.category.toUpperCase()}
                      </span>
                      <span className="text-[#9FB4D6] tabular-nums">
                        {pinnedItem.dateLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold leading-snug text-photon text-balance sm:text-2xl lg:text-3xl">
                      {pinnedItem.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C7D6EE] text-pretty sm:text-base">
                      {pinnedItem.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center">
                    <AnnouncementActionLink item={pinnedItem} prominent />
                  </div>
                </div>
              </article>
            ) : null}

            {/* Secondary Notice Cards */}
            {restItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {restItems.map((item) => {
                  const dotTone =
                    item.tone === "red"
                      ? "bg-phase-r"
                      : item.tone === "gold"
                        ? "bg-phase-y"
                        : "bg-arc-blue";
                  return (
                    <article
                      key={item.id}
                      className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-[#09152E] p-5 transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-white/25"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold">
                          <span className="inline-flex items-center gap-2 text-[#9FC1F5]">
                            <span
                              className={cn("size-2 shrink-0 rounded-full", dotTone)}
                              aria-hidden="true"
                            />
                            <span>{item.category.toUpperCase()}</span>
                          </span>
                          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold text-[#FDE68A] tabular-nums">
                            {item.dateLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-extrabold leading-snug text-photon text-balance">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#C7D6EE] text-pretty">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                        <span className="font-mono text-[11px] text-[#9FB4D6]">
                          Official Oorja Desk
                        </span>
                        <AnnouncementActionLink item={item} />
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-panel-dark p-8 text-center">
            <p className="font-mono text-sm text-mist">
              No active announcements match the selected filter right now.
            </p>
            {selectedCategory !== "All" ? (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="mt-3 inline-flex min-h-9 cursor-pointer items-center rounded-full bg-phase-y px-4 font-mono text-xs font-bold text-void"
              >
                Show all announcements
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
