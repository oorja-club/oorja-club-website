"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutGrid, Layers, Sparkles, ArrowRight, Calendar, Users } from "lucide-react";
import { CLUB_PROJECTS } from "@/content/projects";
import { CLUB_EVENTS, TEAM_SLOTS } from "@/content/team";
import { WINGS_CONTENT } from "@/content/wings";
import { CLUB_CONFIG } from "@/config/club";
import { OscilloscopeWorkbench } from "@/components/interactive/OscilloscopeWorkbench";
import {
  ChamferVectorFrame,
  FolderTabSvg,
  InvertedCornerSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";
import type { PortalSceneId } from "@/scenes/portalScenes";
import { cn } from "@/lib/cn";

type GridLayoutMode = "two" | "three" | "featured";

interface PortalCardSpec {
  sceneId: PortalSceneId;
  code: string;
  title: string;
  wing: string;
  spec: string;
}

const PORTAL_DECK: PortalCardSpec[] = [
  {
    sceneId: "stator-launchpad",
    code: "MOD-01",
    title: "3-Φ Stator & Rotor Rig",
    wing: "Power & Protection",
    spec: "415 V · 50 Hz · Relay Logic",
  },
  {
    sceneId: "void-core",
    code: "MOD-02",
    title: "Resonant Coil Core",
    wing: "EV Powertrains & WPT",
    spec: "85 kHz · Litz Coil · ANRF",
  },
  {
    sceneId: "hero-discs",
    code: "MOD-03",
    title: "SPWM Gate Switcher",
    wing: "10 kVA Inverter Rack",
    spec: "STM32 PWM · Closed-Loop",
  },
  {
    sceneId: "window-left",
    code: "MOD-04",
    title: "Solar MPPT Boost Stage",
    wing: "SPARK Sustainability",
    spec: "10 kW Sim · P&O Tracker",
  },
  {
    sceneId: "window-right",
    code: "MOD-05",
    title: "dSPACE DS1104 Loop",
    wing: "Embedded Control & HIL",
    spec: "Real-Time Simulink Target",
  },
  {
    sceneId: "singularity",
    code: "MOD-06",
    title: "Plasma Field Confinement",
    wing: "High-Voltage Research",
    spec: "Harmonic Toroid Field",
  },
];

export function TracksShowcase() {
  const [layoutMode, setLayoutMode] = useState<GridLayoutMode>("three");
  const [syncHighlight, setSyncHighlight] = useState<"per-view" | "unified">("per-view");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const gridClass =
    layoutMode === "two"
      ? "grid-cols-1 md:grid-cols-2"
      : layoutMode === "three"
        ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
        : "grid-cols-1 md:grid-cols-6";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
      {/* PortalGL Top 3-Panel Bezel Header Bar */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded-md border border-white/20 bg-panel-dark px-3.5 py-2 text-mist hover:border-phase-y hover:text-photon transition-colors"
          >
            [←] HUB HOME
          </Link>
          <span className="rounded-md border border-phase-r bg-phase-r px-3.5 py-2 font-bold text-photon">
            [01] HARDWARE TRACKS &amp; BENCH
          </span>
        </div>
        <Link
          href="/join"
          className="inline-flex items-center gap-2 rounded-full bg-phase-y px-4 py-2 font-bold text-navy hover:bg-photon transition-colors"
        >
          <span>Apply to a Track</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Main Split Shell mirroring PortalGL's Chamfered Sidebar + Interactive Canvas Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left PortalGL Chamfered Light + Dark Sidebar with Inverted Corner SVGs */}
        <aside className="relative z-30 lg:col-span-3 space-y-6 lg:sticky lg:top-24">
          <div className="relative rounded-tl-xl bg-studio p-5 text-navy shadow-xl chamfer-top-right">
            <div className="flex items-center justify-between pb-3 border-b border-navy/15">
              <span className="font-mono text-[11px] font-bold text-phase-r">
                [WINGS]
              </span>
              <span className="font-mono text-[11px] text-slate-ink">[i]</span>
            </div>
            <ul className="mt-3 space-y-2 text-xs font-semibold">
              {WINGS_CONTENT.map((wing, idx) => (
                <li
                  key={wing.id}
                  className="flex items-center gap-2 rounded px-2 py-1.5 bg-white/75"
                >
                  <span className="font-mono text-[10px] text-phase-b">
                    1.{idx + 1}
                  </span>
                  <span className="truncate">{wing.title}</span>
                </li>
              ))}
              <li className="flex items-center gap-2 rounded px-2 py-1.5 bg-phase-r text-photon">
                <Sparkles className="size-3 text-phase-y shrink-0" aria-hidden="true" />
                <span className="truncate">SPARK Sustainability</span>
              </li>
            </ul>
            <InvertedCornerSvg
              corner="bottom-right"
              fill="#030A1C"
              className="absolute bottom-0 right-0 size-5 pointer-events-none"
            />
          </div>

          <div className="relative rounded-bl-xl bg-panel-dark p-5 text-photon border border-white/15 chamfer-top-right">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="font-mono text-[11px] font-bold text-phase-y">
                [ON THIS PAGE]
              </span>
              <span className="font-mono text-[11px] text-mist">[e]</span>
            </div>
            <nav aria-label="Tracks sections" className="mt-3 space-y-2 text-xs text-mist">
              <a
                href="#follow-layout"
                className="block rounded px-2 py-1.5 hover:bg-navy hover:text-photon transition-colors"
              >
                2.1 Scissored 3D Hardware Deck
              </a>
              <a
                href="#signal-bench"
                className="block rounded px-2 py-1.5 hover:bg-navy hover:text-photon transition-colors"
              >
                2.2 Live 3-Phase Signal Bench
              </a>
              <a
                href="#ownership"
                className="block rounded px-2 py-1.5 hover:bg-navy hover:text-photon transition-colors"
              >
                2.3 Member Roles &amp; Cycles
              </a>
            </nav>
            <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[11px] text-mist">
              <span>SPARK · BIT PATNA</span>
              <StarClusterSvg className="h-5 w-6 shrink-0" />
            </div>
          </div>
        </aside>

        {/* Right Interactive Column */}
        <div className="min-w-0 lg:col-span-9 space-y-16">
          {/* 2.1 Follow-Layout & View Sync Interactive Hardware Matrix */}
          <section id="follow-layout" className="space-y-6 scroll-mt-24">
            <div className="relative z-30 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-extrabold text-photon sm:text-5xl">
                  Follow the Layout. Inspect Every Bench.
                </h1>
                <p className="max-w-2xl text-sm text-mist sm:text-base">
                  Switch grid geometry or scene synchronization live — every 3D
                  viewport below runs inside one shared WebGL canvas tracked to
                  its chamfered Signal-Red SVG frame.
                </p>
              </div>
            </div>

            {/* Interactive Controls Bar */}
            <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-panel-dark/90 p-3">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Grid layout switcher">
                <span className="inline-flex items-center gap-1.5 px-2 font-mono text-[11px] text-mist">
                  <LayoutGrid className="size-3.5 text-phase-y" aria-hidden="true" />
                  <span>LAYOUT:</span>
                </span>
                {(
                  [
                    { id: "two", label: "2 Columns" },
                    { id: "three", label: "3 Columns" },
                    { id: "featured", label: "Featured" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLayoutMode(opt.id)}
                    aria-pressed={layoutMode === opt.id}
                    className={cn(
                      "min-h-9 rounded-full px-3.5 font-mono text-xs font-semibold transition-colors touch-manipulation",
                      layoutMode === opt.id
                        ? "bg-phase-r text-photon"
                        : "bg-void text-mist hover:text-photon"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Scene sync mode">
                <span className="inline-flex items-center gap-1.5 px-2 font-mono text-[11px] text-mist">
                  <Layers className="size-3.5 text-arc-blue" aria-hidden="true" />
                  <span>SYNC:</span>
                </span>
                {(
                  [
                    { id: "per-view", label: "Per-View Isolation" },
                    { id: "unified", label: "Unified Field" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSyncHighlight(opt.id)}
                    aria-pressed={syncHighlight === opt.id}
                    className={cn(
                      "min-h-9 rounded-full px-3.5 font-mono text-xs font-semibold transition-colors touch-manipulation",
                      syncHighlight === opt.id
                        ? "bg-phase-y text-navy"
                        : "bg-void text-mist hover:text-photon"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live DOM-Tracked 3D Grid */}
            <div className={cn("grid gap-5 transition-all duration-300", gridClass)}>
              {PORTAL_DECK.map((card, idx) => {
                const isLit =
                  syncHighlight === "unified"
                    ? hoveredIdx !== null
                    : hoveredIdx === idx;
                const featuredSpan =
                  layoutMode === "featured"
                    ? idx === 0
                      ? "md:col-span-4"
                      : idx === 1
                        ? "md:col-span-2"
                        : "md:col-span-2"
                    : "";

                return (
                  <div
                    key={card.code}
                    className={cn("min-w-0", featuredSpan)}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    <FolderTabSvg
                      label={syncHighlight === "unified" ? `SYNC // ${card.code}` : card.code}
                      tone={isLit ? "red" : "void"}
                    />
                    <ChamferVectorFrame
                      variant="top-right"
                      strokeColor={isLit ? "#F8C000" : "#D80000"}
                      className="bg-panel-dark/70 p-3 transition-colors"
                    >
                      <div
                        data-portal-scene={card.sceneId}
                        className="relative h-44 w-full"
                      >
                        <div className="portal-fallback flex h-full items-center justify-center transition-opacity duration-300">
                          <svg viewBox="0 0 120 120" className="size-24" aria-hidden="true">
                            <circle cx="60" cy="60" r="42" fill="none" stroke="#F8C000" strokeWidth="3" />
                            <circle cx="60" cy="60" r="22" fill="none" stroke="#D80000" strokeWidth="2.5" />
                          </svg>
                        </div>
                      </div>
                      <div className="relative z-30 mt-2 space-y-1 border-t border-white/12 pt-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 font-mono text-[11px]">
                          <span className="text-phase-y">{card.wing}</span>
                          <span className="text-mist/85">{card.spec}</span>
                        </div>
                        <h2 className="font-display text-lg font-bold text-photon">
                          {card.title}
                        </h2>
                      </div>
                    </ChamferVectorFrame>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2.2 Live Interactive 3-Phase Signal & Power Bench */}
          <section id="signal-bench" className="relative z-30 space-y-6 scroll-mt-24">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-photon sm:text-4xl">
                Live 3-Phase Signal &amp; Power Bench
              </h2>
              <p className="text-sm text-mist sm:text-base max-w-2xl">
                Adjust fundamental frequency, load demand, and harmonic
                injection across four BIT Patna EEE lab regimes.
              </p>
            </div>
            <OscilloscopeWorkbench />
          </section>

          {/* 2.3 Active Hardware Projects, Cycles & Member Ownership */}
          <section id="ownership" className="relative z-30 space-y-8 scroll-mt-24">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-photon">
                  Active Hardware Projects
                </h2>
                <div className="space-y-3">
                  {CLUB_PROJECTS.map((prj) => (
                    <ChamferVectorFrame
                      key={prj.id}
                      variant="top-right"
                      strokeColor="#1E6BFF"
                      bgColor="#08142E"
                      className="p-5 text-photon"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] text-phase-y pb-1">
                        <span>{prj.code} · {prj.wing}</span>
                        <span>{prj.status}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-photon">
                        {prj.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-mist">
                        {prj.summary}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-phase-r font-semibold">
                        {prj.leadSlot}
                      </p>
                    </ChamferVectorFrame>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-photon">
                  Member Roles &amp; Club Cycles
                </h2>
                <div className="void-card chamfer-card divide-y divide-white/12">
                  {TEAM_SLOTS.map((slot) => (
                    <div key={slot.id} className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-photon">
                          {slot.role}
                        </h3>
                        <span className="rounded-full border border-phase-r/50 bg-phase-r/20 px-2.5 py-0.5 font-mono text-[10px] text-photon">
                          {slot.availability}
                        </span>
                      </div>
                      <p className="text-xs text-mist">{slot.domain}</p>
                      <p className="font-mono text-[11px] text-phase-y">
                        {slot.assignee}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-2">
                  {CLUB_EVENTS.map((ev) => (
                    <div
                      key={ev.id}
                      className="void-card chamfer-card p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-photon">
                          {ev.title}
                        </h3>
                        <span className="font-mono text-[10px] text-phase-y">
                          {ev.status}
                        </span>
                      </div>
                      <p className="text-xs text-mist">{ev.summary}</p>
                      <div className="flex items-center gap-4 font-mono text-[11px] text-mist/85">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="size-3 text-phase-y" aria-hidden="true" />
                          <span>{ev.timing}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="size-3 text-phase-r" aria-hidden="true" />
                          <span>{ev.wing}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={CLUB_CONFIG.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-phase-y/45 bg-phase-y/15 px-5 text-xs font-bold text-phase-y hover:bg-phase-y hover:text-navy transition-colors"
                  >
                    <span>Fork on github.com/oorja-club</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
