"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { CAMPUS_PROFILE } from "@/data/campus";

const MENU_ROUTES = [
  { href: "/#workbench", label: "Signal Bench", index: "[01]" },
  { href: "/labs", label: "Labs & Faculty", index: "[02]" },
  { href: "/curriculum", label: "EEE Syllabus", index: "[03]" },
  { href: "/#spark", label: "SPARK Wing", index: "[04]" },
  { href: "/join", label: "Join Cohort", index: "[05]" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const menuOpen = openAtPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {/* Floating Dual-Tone Capsule Header (PortalGL-inspired) */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto inline-flex items-center rounded-full border border-navy/20 bg-white/90 p-1 shadow-[0_14px_34px_-12px_rgba(0,24,64,0.35)] backdrop-blur-md">
          <Link
            href="/"
            onClick={() => setOpenAtPath(null)}
            className="flex h-10 items-center gap-2.5 rounded-full bg-navy pl-1.5 pr-4 text-photon transition-colors hover:bg-phase-b"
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
            <span className="font-wide text-xs tracking-[0.16em] text-photon">
              OORJA
            </span>
            <span className="hidden sm:inline rounded-sm border border-phase-y/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-phase-y">
              EEE
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpenAtPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={menuOpen}
            aria-controls="oorja-portal-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold text-navy transition-colors hover:bg-studio touch-manipulation"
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

      {/* PortalGL-Style Dashed Technical Menu Dialog */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-void/65 px-4 pt-6 backdrop-blur-md"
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
                <Image
                  src={withBasePath("/brand/oorja-emblem.webp")}
                  alt="Oorja emblem"
                  width={28}
                  height={28}
                  className="size-7 rounded-full bg-white object-cover"
                />
                <span className="font-wide text-sm tracking-[0.14em] text-navy">
                  OORJA · EEE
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
                href={CAMPUS_PROFILE.contacts.portalHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>BIT Patna</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>EEE Dept</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAMPUS_PROFILE.contacts.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-phase-r"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="font-mono text-[11px] leading-relaxed text-slate-ink">
                <p>[01] BIT Mesra · Patna</p>
                <p>[02] Dept. of EEE (Est. 2006)</p>
                <p>[03] 168 Credits · NEP-2020</p>
              </div>
              <Image
                src={withBasePath("/brand/bit-mesra-seal.webp")}
                alt="BIT Mesra Seal"
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
