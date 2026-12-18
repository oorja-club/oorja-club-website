"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Zap, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/assets";

const NAV_LINKS = [
  { href: "/#workbench", label: "Signal Bench" },
  { href: "/#spark", label: "Wings & SPARK" },
  { href: "/labs", label: "Labs & Faculty" },
  { href: "/curriculum", label: "EEE Syllabus" },
  { href: "/#cycles", label: "Cycles" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-obsidian/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-cyan/35 bg-white/95 p-0.5 shadow-[0_0_16px_rgba(0,240,255,0.18)] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={withBasePath("/brand/oorja-emblem.webp")}
              alt="Oorja Club circular emblem"
              width={36}
              height={36}
              priority
              className="size-9 rounded-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-photon">
              OORJA
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wider text-cyan">
              BIT PATNA · EEE
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== "/" &&
              !item.href.startsWith("/#") &&
              pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "bg-cyan/12 text-cyan"
                    : "text-muted hover:bg-white/5 hover:text-photon"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://bitmesra.ac.in/bitpatna"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-indigo/70 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-cyan/35 hover:text-photon"
            title="BIT Mesra — Patna Off-Campus Official Portal"
          >
            <Image
              src={withBasePath("/brand/bit-mesra-seal.webp")}
              alt="BIT Mesra Seal"
              width={20}
              height={20}
              className="size-5 rounded-full object-cover"
            />
            <span>BIT Mesra Patna</span>
            <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
          </a>

          <Link
            href="/join"
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-lg bg-cyan px-4 text-sm font-bold text-obsidian transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan/90 active:translate-y-0 touch-manipulation"
          >
            <Zap className="size-4" aria-hidden="true" />
            <span>Join Oorja</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpenAtPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-white/12 bg-panel text-photon transition-colors hover:border-cyan/40 lg:hidden touch-manipulation"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-void/98 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenAtPath(null)}
                className="flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium text-photon hover:bg-white/5"
              >
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <Link
                href="/join"
                onClick={() => setOpenAtPath(null)}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan px-4 text-sm font-bold text-obsidian"
              >
                <Zap className="size-4" aria-hidden="true" />
                <span>Join Oorja Society</span>
              </Link>
              <a
                href="https://bitmesra.ac.in/edudepartment/8/92"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/12 bg-panel px-4 text-sm font-medium text-muted"
              >
                <span>BIT Patna EEE Dept</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
