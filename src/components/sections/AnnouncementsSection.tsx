"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pin } from "lucide-react";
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
      className="relative z-30 overflow-x-clip bg-void py-14 text-photon sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="max-w-2xl space-y-2"
          dividerClassName="mt-5 h-px bg-white/12 sm:mt-6"
        >
          <h2
            id="announcements-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-4xl"
          >
            {sectionMeta?.heading || "Announcements"}
          </h2>
          <p className="text-sm leading-relaxed text-mist text-pretty sm:text-base">
            {sectionMeta?.subtitle ||
              "Inductions, workshops, and campus notices."}
          </p>
        </RevealHeaderBlock>

        {/* Category filter bar when multiple categories exist */}
        {visibleCategories.length > 2 ? (
          <div
            role="group"
            aria-label="Filter announcements by category"
            className="-mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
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
          <div className="mt-5 space-y-4 sm:mt-6">
            {/* Pinned Hero Notice */}
            {pinnedItem ? (
              <article className="relative overflow-hidden rounded-2xl border border-[#B91C1C]/45 bg-gradient-to-br from-[#190B14] via-[#0B1633] to-[#071128] p-5 text-photon sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-phase-r via-phase-y to-arc-blue"
                />
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
                  <div className="max-w-3xl space-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] font-semibold">
                      {pinnedItem.pinned ? (
                        <span className="inline-flex items-center gap-1 text-[#FCA5A5]">
                          <Pin className="size-3" aria-hidden="true" />
                          <span>Pinned</span>
                        </span>
                      ) : null}
                      <span className="text-[#FDE68A]">{pinnedItem.category}</span>
                      <span className="text-[#9FB4D6] tabular-nums">
                        {pinnedItem.dateLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold leading-snug text-photon text-balance sm:text-2xl">
                      {pinnedItem.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C7D6EE] text-pretty sm:text-[15px]">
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
              <div
                className={cn(
                  "grid grid-cols-1 gap-4 md:grid-cols-2",
                  restItems.length >= 3 && "lg:grid-cols-3"
                )}
              >
                {restItems.map((item) => {
                  const dotTone =
                    item.tone === "red"
                      ? "bg-phase-r"
                      : item.tone === "gold"
                        ? "bg-phase-y"
                        : "bg-arc-blue";
                  const hasAction = Boolean(item.ctaLabel && item.ctaUrl);
                  return (
                    <article
                      key={item.id}
                      className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-[#09152E] p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/25"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold">
                          <span className="inline-flex items-center gap-2 text-[#9FC1F5]">
                            <span
                              className={cn("size-2 shrink-0 rounded-full", dotTone)}
                              aria-hidden="true"
                            />
                            <span>{item.category}</span>
                          </span>
                          <span className="text-[#FDE68A] tabular-nums">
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

                      {hasAction ? (
                        <div className="flex items-center justify-end border-t border-white/10 pt-3">
                          <AnnouncementActionLink item={item} />
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-white/20 bg-panel-dark p-6 text-center">
            <p className="font-mono text-sm text-mist">
              No active announcements match this filter.
            </p>
            {selectedCategory !== "All" ? (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="mt-3 inline-flex min-h-9 cursor-pointer items-center rounded-full bg-phase-y px-4 font-mono text-xs font-bold text-void"
              >
                Show all
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
