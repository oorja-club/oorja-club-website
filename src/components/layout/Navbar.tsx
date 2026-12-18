"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { CLUB_CONFIG } from "@/config/club";
import {
  OorjaApertureSvg,
  SoundWaveSvg,
  StarClusterSvg,
  StickyPillWordmarkSvg,
} from "@/components/svg/PortalSvgs";

const MENU_ROUTES = [
  { href: "/tracks", label: "Tracks & Signal Bench", index: "[01]" },
  { href: "/#launchpad", label: "3D Stator Launchpad", index: "[02]" },
  { href: "/#spark", label: "Wings & SPARK", index: "[03]" },
  { href: "/join", label: "Join Oorja Cohort", index: "[04]" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const menuOpen = openAtPath === pathname;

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

        // Soft 50 Hz mains fundamental + 150 Hz third harmonic studio hum
        const osc1 = ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.value = 50;
        const osc2 = ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.value = 150;
        const subGain = ctx.createGain();
        subGain.gain.value = 0.18;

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
          0.028,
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
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto inline-flex items-center rounded-full border border-navy/20 bg-white/92 p-1 shadow-[0_14px_34px_-12px_rgba(0,24,64,0.35)] backdrop-blur-md">
          <Link
            href="/"
            onClick={() => setOpenAtPath(null)}
            aria-label="Oorja Club home"
            className="flex h-10 items-center gap-2 rounded-full bg-navy pl-1.5 pr-3.5 text-photon transition-colors hover:bg-phase-b"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-white p-0.5">
              <Image
                src={withBasePath("/brand/oorja-emblem.webp")}
                alt="Oorja Club circular emblem"
                width={26}
                height={26}
                priority
                className="size-6 rounded-full object-cover"
              />
            </span>
            <StickyPillWordmarkSvg className="h-3.5 w-auto" />
            <span className="hidden sm:inline rounded-sm border border-phase-y/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-phase-y">
              {CLUB_CONFIG.shortTag}
            </span>
          </Link>

          <Link
            href="/tracks"
            className="hidden md:inline-flex h-10 items-center rounded-full px-3.5 font-mono text-[11px] font-semibold text-navy hover:bg-studio transition-colors"
          >
            TRACKS
          </Link>

          <button
            type="button"
            onClick={toggleAmbientHum}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute 50 Hz studio hum" : "Play 50 Hz studio hum"}
            title={soundOn ? "Mute 50 Hz mains synth" : "Play 50 Hz mains synth"}
            className="flex h-10 items-center gap-1.5 rounded-full px-3 text-navy transition-colors hover:bg-studio touch-manipulation"
          >
            <SoundWaveSvg active={soundOn} className="h-3.5 w-8 text-navy" />
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenAtPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={menuOpen}
            aria-controls="oorja-portal-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 items-center gap-2 rounded-full pl-3 pr-4 text-xs font-semibold text-navy transition-colors hover:bg-studio touch-manipulation"
          >
            <span className="hidden sm:inline font-mono text-[11px] text-slate-ink">
              MENU
            </span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span className="block h-0.5 w-5 bg-navy" />
              <span className="block h-0.5 w-5 bg-phase-r" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-void/70 px-4 pt-6 backdrop-blur-md"
          onClick={() => setOpenAtPath(null)}
        >
          <div
            id="oorja-portal-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Oorja Navigation"
            onClick={(e) => e.stopPropagation()}
            className="chamfer-card w-full max-w-md border border-navy/18 bg-studio p-6 text-navy shadow-2xl overscroll-contain"
          >
            <div className="flex items-center justify-between pb-4">
              <div className="flex items-center gap-2.5">
                <OorjaApertureSvg className="size-7" variant="ryb" />
                <span className="font-wide text-sm tracking-[0.14em] text-navy">
                  {CLUB_CONFIG.clubName} · {CLUB_CONFIG.shortTag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenAtPath(null)}
                aria-label="Close navigation dialog"
                className="inline-flex h-9 w-11 items-center justify-center rounded-full bg-navy text-photon transition-colors hover:bg-phase-r touch-manipulation"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Main routes"
              className="border-y border-dashed border-navy/25 py-5 space-y-2.5"
            >
              {MENU_ROUTES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenAtPath(null)}
                  className="group flex items-baseline justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-navy hover:text-photon"
                >
                  <span className="font-display text-2xl font-bold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-slate-ink group-hover:text-phase-y">
                    {item.index}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-between border-b border-dashed border-navy/25 py-4 text-xs font-semibold">
              <a
                href={CLUB_CONFIG.bitPatnaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>BIT Patna</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={CLUB_CONFIG.eeeDeptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>EEE Dept</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={CLUB_CONFIG.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 grid grid-cols-12 items-center gap-2 font-mono text-[11px] text-slate-ink">
              <div className="col-span-3 space-y-0.5 tabular-nums">
                <p>[01]</p>
                <p>[02]</p>
                <p>[03]</p>
              </div>
              <div className="col-span-5 space-y-0.5">
                <p className="font-bold text-navy">{CLUB_CONFIG.clubName} EEE</p>
                <p>BIT Patna</p>
                <p>SPARK Wing</p>
              </div>
              <div className="col-span-4 flex items-center justify-end gap-2">
                <StarClusterSvg className="h-6 w-7" />
                <OorjaApertureSvg className="size-8" variant="ryb" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
