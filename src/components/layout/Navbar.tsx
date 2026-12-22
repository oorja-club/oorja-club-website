"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { useClubData } from "@/context/ClubDataContext";
import { OORJA_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";
import {
  OorjaApertureSvg,
  SoundWaveSvg,
  StarClusterSvg,
  StickyPillWordmarkSvg,
} from "@/components/svg/PortalSvgs";

export function Navbar() {
  const pathname = usePathname();
  const { data } = useClubData();
  const siteConfig = data.siteConfig;
  const sections = siteConfig.sections;
  const prefersReduced = useReducedMotion();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const isAdminRoute = pathname?.startsWith("/admin");
  const menuOpen = openAtPath === pathname;

  const menuRoutes = useMemo(() => {
    const routes = [{ href: "/", label: "Front Showcase", index: "[00]" }];
    let counter = 1;
    const pushIfVisible = (visible: boolean | undefined, href: string, label: string) => {
      if (visible === false) return;
      routes.push({
        href,
        label,
        index: `[${String(counter++).padStart(2, "0")}]`,
      });
    };
    pushIfVisible(sections?.announcements?.visible, "/#announcements", "Announcements");
    pushIfVisible(sections?.achievements?.visible, "/#achievements", "Achievements");
    pushIfVisible(sections?.magazine?.visible, "/#magazine", "Club Magazine");
    pushIfVisible(sections?.coreTeam?.visible, "/#core-team", "Core Team");
    pushIfVisible(sections?.members?.visible, "/#members", "Batch Members");
    pushIfVisible(sections?.connect?.visible, "/#connect", "Social & Connect");
    return routes;
  }, [sections]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  if (isAdminRoute) return null;

  const toggleAmbientHum = () => {
    if (typeof window === "undefined") return;
    if (!soundOn) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        const ctx = new AudioCtor();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.001;
        masterGain.connect(ctx.destination);

        const osc1 = ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.value = 110;
        const osc2 = ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.value = 220;
        const subGain = ctx.createGain();
        subGain.gain.value = 0.16;

        osc1.connect(masterGain);
        osc2.connect(subGain);
        subGain.connect(masterGain);
        osc1.start();
        osc2.start();

        audioCtxRef.current = ctx;
        gainNodeRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          0.025,
          audioCtxRef.current.currentTime,
          0.12
        );
      }
      setSoundOn(true);
    } else {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          0.0001,
          audioCtxRef.current.currentTime,
          0.08
        );
      }
      setSoundOn(false);
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-4 sm:px-4">
        <div className="pointer-events-auto inline-flex max-w-[calc(100vw-1.5rem)] items-center rounded-full border border-navy/18 bg-white/92 p-1 shadow-[0_14px_34px_-12px_rgba(0,24,64,0.3)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_18px_40px_-10px_rgba(0,24,64,0.36)]">
          <Link
            href="/"
            onClick={() => setOpenAtPath(null)}
            aria-label="Oorja Club home"
            className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-navy pl-1.5 pr-3 transition-colors duration-200 hover:bg-phase-b sm:pr-3.5"
          >
            <span className="flex size-6.5 items-center justify-center rounded-full bg-white p-0.5">
              <Image
                src={withBasePath("/brand/oorja-emblem.webp")}
                alt="Oorja Club circular emblem"
                width={24}
                height={24}
                priority
                className="size-5.5 rounded-full object-cover"
              />
            </span>
            <StickyPillWordmarkSvg className="h-3 w-auto" />
          </Link>

          <button
            type="button"
            onClick={toggleAmbientHum}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute ambient synth" : "Play ambient synth"}
            className="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-2.5 text-navy transition-colors hover:bg-studio sm:px-3 touch-manipulation"
          >
            <SoundWaveSvg active={soundOn} className="h-3.5 w-7 text-navy sm:w-8" />
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenAtPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={menuOpen}
            aria-controls="oorja-portal-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full pl-2 pr-3 text-xs font-semibold text-navy transition-colors hover:bg-studio sm:pl-2.5 sm:pr-3.5 touch-manipulation"
          >
            <span className="hidden font-mono text-[11px] text-slate-ink sm:inline">
              MENU
            </span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span
                className={cn(
                  "block h-0.5 w-4.5 bg-navy transition-transform duration-200",
                  menuOpen && "translate-y-[4px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-4.5 bg-phase-r transition-transform duration-200",
                  menuOpen && "-translate-y-[4px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="oorja-menu-backdrop"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-void/72 px-4 pt-6 backdrop-blur-md sm:pt-10"
            onClick={() => setOpenAtPath(null)}
          >
            <motion.div
              key="oorja-menu-dialog"
              id="oorja-portal-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Oorja Navigation"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: -14, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.97 }
              }
              transition={{ duration: 0.24, ease: OORJA_EASE }}
              className="max-h-[calc(100dvh-3rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-navy/18 bg-studio p-5 text-navy shadow-2xl overscroll-contain sm:p-6"
            >
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2.5">
                  <OorjaApertureSvg className="size-7 animate-spin-slow" variant="ryb" />
                  <span className="font-wide text-sm tracking-[0.14em] text-navy">
                    {siteConfig.clubName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenAtPath(null)}
                  aria-label="Close navigation dialog"
                  className="inline-flex h-9 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-photon transition-colors hover:bg-phase-r touch-manipulation"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Main routes"
                className="space-y-1.5 border-y border-dashed border-navy/25 py-4"
              >
                {menuRoutes.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: prefersReduced ? 0 : 0.03 * idx,
                      ease: OORJA_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenAtPath(null)}
                      className="group flex items-baseline justify-between rounded-lg px-2.5 py-1.5 transition-all duration-150 hover:translate-x-1 hover:bg-navy hover:text-photon"
                    >
                      <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-slate-ink group-hover:text-phase-y tabular-nums">
                        {item.index}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-navy/25 py-4 text-xs font-semibold">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-phase-r hover:underline"
                >
                  <span>{siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/admin/"
                  onClick={() => setOpenAtPath(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy/8 px-3 py-1 font-mono text-[11px] font-bold text-navy transition-colors hover:bg-navy hover:text-photon"
                >
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>Admin Dashboard</span>
                </Link>
              </div>

              <div className="grid grid-cols-12 items-center gap-2 pt-4 font-mono text-[11px] text-slate-ink">
                <div className="col-span-3 space-y-0.5 tabular-nums">
                  <p>[LIVE CMS]</p>
                  <p>{data.batches.length} BATCHES</p>
                </div>
                <div className="col-span-5 space-y-0.5">
                  <p className="font-bold text-navy">{siteConfig.clubName} Club</p>
                  <p>BIT Patna Showcase</p>
                </div>
                <div className="col-span-4 flex items-center justify-end gap-2">
                  <StarClusterSvg className="h-6 w-7" />
                  <OorjaApertureSvg className="size-7" variant="ryb" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
