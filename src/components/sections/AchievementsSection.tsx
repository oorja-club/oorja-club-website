"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ACHIEVEMENTS_LIST } from "@/content/achievements";
import { CLUB_CONFIG } from "@/config/club";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";

export function AchievementsSection() {
  const prefersReduced = useReducedMotion();
  const [featured, ...secondary] = ACHIEVEMENTS_LIST;

  const reveal = (index: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 as const },
          transition: {
            duration: 0.48,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative z-30 border-t border-white/10 bg-void py-24 text-photon sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-y tabular-nums">
              01 // ACHIEVEMENTS &amp; MILESTONES
            </p>
            <h2
              id="achievements-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-photon text-balance sm:text-5xl"
            >
              Built Around Student Milestones
            </h2>
            <p className="text-base leading-relaxed text-mist text-pretty sm:text-lg">
              Starting from Oorja&apos;s formal BIT Patna inauguration with IIC and expanding
              slot-by-slot as technical builds, workshops, and club recognition accumulate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums sm:shrink-0 sm:gap-6">
            <div className="border-l border-white/15 pl-3.5 sm:pl-4">
              <p className="text-mist/75">LAUNCHED</p>
              <p className="mt-1 whitespace-nowrap text-base font-bold text-photon">OCT 2026</p>
            </div>
            <div className="border-l border-white/15 pl-3.5 sm:pl-4">
              <p className="text-mist/75">WINGS</p>
              <p className="mt-1 whitespace-nowrap text-base font-bold text-phase-y">06 ACTIVE</p>
            </div>
            <a
              href={CLUB_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-4 py-2 font-semibold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y"
            >
              <span>Feed Updates</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured ? (
            <motion.div {...reveal(0)} className="lg:col-span-7">
              <ClubInfoCard
                className="h-full"
                tabLabel={featured.tag}
                badge={featured.dateBadge}
                title={featured.title}
                summary={featured.summary}
                meta={featured.metric}
                tone="red"
                surface="red-scanline"
                frame="octa"
                action={{
                  label: "Explore SPARK Vol. 1",
                  href: "#magazine",
                }}
                extraSlot={
                  <div className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-lg border border-white/20 bg-black/25 px-3 py-1.5 font-mono text-[11px] font-semibold text-phase-y">
                    <span>INAUGURAL MILESTONE</span>
                    <span className="text-white/40" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-photon/90">IIC &amp; BIT PATNA</span>
                  </div>
                }
              />
            </motion.div>
          ) : null}

          {secondary[0] ? (
            <motion.div {...reveal(1)} className="lg:col-span-5">
              <ClubInfoCard
                className="h-full"
                tabLabel={secondary[0].tag}
                badge={secondary[0].dateBadge}
                title={secondary[0].title}
                summary={secondary[0].summary}
                meta={secondary[0].metric}
                tone={secondary[0].tone === "red" ? "red" : "gold"}
                surface="dark"
                frame="top-right"
              />
            </motion.div>
          ) : null}

          {secondary.slice(1).map((item, idx) => (
            <motion.div
              key={item.id}
              {...reveal(idx + 2)}
              className="lg:col-span-6"
            >
              <ClubInfoCard
                className="h-full"
                tabLabel={item.tag}
                badge={item.dateBadge}
                title={item.title}
                summary={item.summary}
                meta={item.metric}
                tone={item.tone}
                surface="dark"
                frame={idx % 2 === 0 ? "double-notch" : "top-right"}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
