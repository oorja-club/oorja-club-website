"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";
import {
  OORJA_EASE,
  OORJA_VIEWPORT,
  RevealHeaderBlock,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export function ConnectSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CLUB_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const reveal = (index: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18, scale: 0.985 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: OORJA_VIEWPORT,
          transition: {
            duration: 0.45,
            delay: index * 0.08,
            ease: OORJA_EASE,
          },
        };

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio-crosshair py-12 text-navy sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-navy/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-r tabular-nums">
              05 // SOCIAL MEDIA &amp; CONNECT
            </p>
            <h2
              id="connect-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              Stay Connected with Oorja
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              Follow event announcements, reach our student team for collaborations or
              SPARK contributions, or visit us on BIT Mesra Patna Campus.
            </p>
          </div>

          <span className="font-mono text-xs font-semibold text-navy">
            {CLUB_CONFIG.motto.toUpperCase()}
          </span>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3">
          <motion.div {...reveal(0)} className="h-full">
            <ClubInfoCard
              className="h-full"
              tabLabel="SOC-01 // INSTAGRAM"
              badge="PRIMARY FEED"
              title={CLUB_CONFIG.instagramHandle}
              summary="Event announcements, OORJA '27 updates, showcase reels, and live highlight drops directly from campus."
              meta="Official Club Profile"
              tone="red"
              surface="light"
              frame="top-right"
              action={{
                label: "Open Instagram",
                href: CLUB_CONFIG.instagramUrl,
                external: true,
              }}
            />
          </motion.div>

          <motion.div {...reveal(1)} className="h-full">
            <ClubInfoCard
              className="h-full"
              tabLabel="CON-02 // CLUB DESK"
              badge="DIRECT EMAIL"
              title={CLUB_CONFIG.email}
              summary="Reach out for student induction, speaker sessions, inter-club collaborations, or SPARK magazine submissions."
              meta="Verified Club Inbox"
              tone="gold"
              surface="light"
              frame="double-notch"
              action={{
                label: "Compose Email",
                href: `mailto:${CLUB_CONFIG.email}`,
              }}
              extraSlot={
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={cn(
                      "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r touch-manipulation",
                      copied
                        ? "border-navy bg-navy text-photon"
                        : "border-navy/20 bg-studio-bright text-navy hover:border-navy hover:bg-navy hover:text-photon"
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: OORJA_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="size-3.5 text-phase-y" aria-hidden="true" />
                          <span>Email copied</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: OORJA_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Copy email address</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              }
            />
          </motion.div>

          <motion.div {...reveal(2)} className="h-full md:col-span-2 lg:col-span-1">
            <ClubInfoCard
              className="h-full"
              tabLabel="LOC-03 // CAMPUS"
              badge="BIT PATNA CHAPTER"
              title="BIT Mesra · Patna Campus"
              summary={CLUB_CONFIG.address}
              meta="Department & Student Body"
              tone="navy"
              surface="light"
              frame="top-right"
              action={{
                label: "Campus Portal",
                href: CLUB_CONFIG.bitPatnaUrl,
                external: true,
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
