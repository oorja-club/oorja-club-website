"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { BookOpen, Cpu, Search, Layers } from "lucide-react";
import { EEE_CURRICULUM } from "@/data/curriculum";
import type { CourseCategory } from "@/types/domain";
import { cn } from "@/lib/cn";

const CATEGORY_META: Record<
  CourseCategory,
  { label: string; badgeClass: string }
> = {
  PC: {
    label: "Programme Core",
    badgeClass: "border-phase-b/35 bg-phase-b/12 text-arc-blue",
  },
  PE: {
    label: "Programme Elective",
    badgeClass: "border-phase-y/40 bg-phase-y/15 text-phase-y",
  },
  GE: {
    label: "General Engg",
    badgeClass: "border-phase-r/35 bg-phase-r/12 text-phase-r",
  },
  FS: {
    label: "Foundation Sci",
    badgeClass: "border-white/25 bg-white/10 text-photon",
  },
  OE: {
    label: "Open Elective / MOOC",
    badgeClass: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
  GS: {
    label: "General Science",
    badgeClass: "border-white/20 bg-white/5 text-mist",
  },
  HSS: {
    label: "Humanities",
    badgeClass: "border-white/20 bg-white/5 text-mist",
  },
  MC: {
    label: "Mandatory Course",
    badgeClass: "border-phase-y/30 bg-phase-y/10 text-phase-y",
  },
};

interface CurriculumExplorerProps {
  compact?: boolean;
}

function subscribeUrlSem(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getSnapshotSem(): number {
  const semParam = Number(new URLSearchParams(window.location.search).get("sem"));
  return semParam >= 1 && semParam <= 8 ? semParam : 2;
}

export function CurriculumExplorer({ compact = false }: CurriculumExplorerProps) {
  const urlSem = useSyncExternalStore(subscribeUrlSem, getSnapshotSem, () => 2);
  const [overrideSem, setOverrideSem] = useState<number | null>(null);
  const selectedSem = overrideSem ?? urlSem;
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<CourseCategory | "ALL">("ALL");

  const handleSemesterChange = (sem: number) => {
    setOverrideSem(sem);
    if (!compact && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("sem", String(sem));
      window.history.replaceState({}, "", url.toString());
    }
  };

  const activePlan = useMemo(
    () =>
      EEE_CURRICULUM.find((s) => s.semesterNumber === selectedSem) ??
      EEE_CURRICULUM[0],
    [selectedSem]
  );

  const visibleCourses = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return activePlan.courses.filter((course) => {
      const matchesCat =
        categoryFilter === "ALL" || course.category === categoryFilter;
      const matchesQuery =
        !q ||
        course.code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activePlan, categoryFilter, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Semester Switcher */}
      <div
        role="tablist"
        aria-label="B.Tech EEE Semesters I to VIII"
        className="grid grid-cols-4 gap-2 sm:grid-cols-8"
      >
        {EEE_CURRICULUM.map((sem) => {
          const isSelected = sem.semesterNumber === selectedSem;
          return (
            <button
              key={sem.semesterNumber}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSemesterChange(sem.semesterNumber)}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center rounded-xl border px-2 py-2 transition-colors touch-manipulation",
                isSelected
                  ? "border-phase-y bg-phase-y text-navy font-bold shadow-[0_0_20px_rgba(248,192,0,0.22)]"
                  : "border-white/15 bg-panel-dark text-mist hover:border-phase-y/50 hover:text-photon"
              )}
            >
              <span className="font-mono text-xs font-bold">SEM {sem.roman}</span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums",
                  isSelected ? "text-navy/85" : "text-mist/70"
                )}
              >
                {sem.totalCredits} cr
              </span>
            </button>
          );
        })}
      </div>

      {/* Semester Details + Oorja Hardware Bridge */}
      <div className="void-card chamfer-card p-5 sm:p-7 text-photon">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-display text-2xl font-bold text-photon">
              {activePlan.label}
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded-md border border-phase-y/40 bg-phase-y/15 px-2.5 py-1 text-phase-y">
                YEAR {activePlan.year} · {activePlan.totalCredits} CREDITS
              </span>
              <span className="text-mist">NEP-2020 · MO-2024 Pattern</span>
            </div>
            <p className="text-sm text-mist">{activePlan.focusDomain}</p>
          </div>

          <div className="rounded-xl border border-phase-r/40 bg-phase-r/10 p-4 lg:max-w-md">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-phase-y">
              <Cpu className="size-4" aria-hidden="true" />
              <span>OORJA LAB BRIDGE · SEM {activePlan.roman}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-photon/95">
              {activePlan.oorjaBridge}
            </p>
          </div>
        </div>

        {!compact ? (
          <div className="mt-6 flex flex-col gap-3 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative flex-1 max-w-sm">
              <span className="sr-only">Filter subjects by code or title</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-mist"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by code or subject (e.g. EE24305)…"
                className="h-11 w-full rounded-lg border border-white/20 bg-void pl-10 pr-4 text-sm text-photon placeholder:text-mist/60 focus:border-phase-y focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "PC", "PE", "GE", "FS", "OE", "MC"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={cn(
                    "min-h-9 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                    categoryFilter === cat
                      ? "bg-phase-r text-photon font-bold"
                      : "border border-white/15 bg-void text-mist hover:text-photon"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Responsive Course Cards (Mobile) + Table (Tablet/Desktop) */}
        <div className="mt-5">
          {visibleCourses.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/12 bg-void/70 py-10 text-center">
              <Layers className="size-6 text-mist" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-photon">
                No courses match this filter in Semester {activePlan.roman}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setCategoryFilter("ALL");
                }}
                className="mt-3 text-xs font-semibold text-phase-y underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-2.5 md:hidden">
                {visibleCourses.map((course) => {
                  const meta = CATEGORY_META[course.category];
                  return (
                    <div
                      key={course.code}
                      className="rounded-xl border border-white/12 bg-void/80 p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-phase-y">
                          {course.code}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px]",
                            meta.badgeClass
                          )}
                        >
                          {course.category}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-photon">
                        {course.title}
                      </p>
                      <div className="flex items-center justify-between font-mono text-xs text-mist tabular-nums">
                        <span>
                          L-T-P: {course.lectures}-{course.tutorials}-{course.practicals}
                        </span>
                        <span className="font-semibold text-photon">
                          {course.credits} cr
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/12 font-mono text-xs text-mist">
                      <th className="py-3 pr-4 font-medium">Code</th>
                      <th className="py-3 pr-4 font-medium">Course Title</th>
                      <th className="py-3 pr-4 font-medium">Category</th>
                      <th className="py-3 pr-4 font-medium text-right">L-T-P</th>
                      <th className="py-3 font-medium text-right">Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {visibleCourses.map((course) => {
                      const meta = CATEGORY_META[course.category];
                      return (
                        <tr
                          key={course.code}
                          className="transition-colors hover:bg-white/[0.03]"
                        >
                          <td className="py-3 pr-4 font-mono text-xs font-semibold text-phase-y whitespace-nowrap">
                            {course.code}
                          </td>
                          <td className="py-3 pr-4 font-medium text-photon">
                            {course.title}
                          </td>
                          <td className="py-3 pr-4 whitespace-nowrap">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px]",
                                meta.badgeClass
                              )}
                            >
                              {course.category}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-right font-mono text-xs text-mist tabular-nums">
                            {course.lectures}-{course.tutorials}-{course.practicals}
                          </td>
                          <td className="py-3 text-right font-mono font-semibold text-photon tabular-nums">
                            {course.credits}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-4 text-xs text-mist">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="size-3.5 text-phase-y" aria-hidden="true" />
            <span>
              Official BIT Mesra NEP-2020 EEE Curriculum · 168 Total B.Tech. Credits
            </span>
          </span>
          <span className="font-mono tabular-nums">
            Showing {visibleCourses.length} of {activePlan.courses.length} subjects
          </span>
        </div>
      </div>
    </div>
  );
}
