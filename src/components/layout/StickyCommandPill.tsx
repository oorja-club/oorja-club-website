"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Copy, ArrowRight } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { cn } from "@/lib/cn";

export function StickyCommandPill() {
  const [copied, setCopied] = useState(false);
  const [hideNearFooter, setHideNearFooter] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrollY = window.scrollY;
      const footer = document.querySelector("footer");
      const nearFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 32
        : false;
      setPastHero(scrollY > 240);
      setHideNearFooter(nearFooter);
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const copyContact = async () => {
    try {
      await navigator.clipboard.writeText(CLUB_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const visible = pastHero && !hideNearFooter;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0"
      )}
    >
      <div className="pointer-events-auto inline-flex items-center overflow-hidden rounded-full border border-navy/25 bg-void text-photon shadow-[0_14px_34px_-10px_rgba(0,24,64,0.55)]">
        <button
          type="button"
          onClick={copyContact}
          title={`Copy ${CLUB_CONFIG.email}`}
          aria-label={`Copy official Oorja contact email ${CLUB_CONFIG.email}`}
          className="flex h-10 items-center gap-2.5 px-4 font-mono text-xs text-photon hover:bg-navy transition-colors touch-manipulation"
        >
          <span className="size-2 rounded-full bg-phase-y animate-pulse" aria-hidden="true" />
          <span className="hidden sm:inline">{CLUB_CONFIG.email}</span>
          <span className="sm:hidden">Contact Oorja</span>
          {copied ? (
            <Check className="size-3.5 text-phase-y" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5 text-mist" aria-hidden="true" />
          )}
        </button>

        <Link
          href="/join"
          className="flex h-10 items-center gap-2 border-l border-white/15 bg-phase-r px-4 font-mono text-xs font-bold tracking-wider text-photon transition-colors hover:bg-phase-r/90 touch-manipulation"
        >
          <span>RSVP</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
