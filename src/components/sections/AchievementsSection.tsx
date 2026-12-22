"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useClubData } from "@/context/ClubDataContext";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";
import {
  OORJA_EASE,
  OORJA_VIEWPORT,
  RevealHeaderBlock,
} from "@/components/motion/MotionPrimitives";

export function AchievementsSection() {
  const prefersReduced = useReducedMotion();
  const { data } = useClubData();
  const items = data.achievements;
  const featured = items.find((item) => item.featured) || items[0];
  const secondary = items.filter((item) => item.id !== featured?.id);

  const reveal = (index: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18, scale: 0.985 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: OORJA_VIEWPORT,
          transition: {
            duration: 0.45,
            delay: Math.min(index * 0.06, 0.24),
            ease: OORJA_EASE,
          },
        };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative z-30 overflow-x-clip border-t border-white/10 bg-void py-14 text-photon sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-white/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-phase-y tabular-nums">
              01 // ACHIEVEMENTS &amp; MILESTONES
            </p>
            <h2
              id="achievements-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-4xl lg:text-5xl"
            >
              Built Around Student Milestones
            </h2>
            <p className="text-sm leading-relaxed text-mist text-pretty sm:text-base lg:text-lg">
              Starting from Oorja&apos;s formal BIT Patna inauguration with IIC and expanding
              slot-by-slot as technical builds, workshops, and club recognition accumulate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums sm:shrink-0 sm:gap-6">
            <div className="border-l border-white/15 pl-3.5 sm:pl-4">
              <p className="text-mist/75">BATCHES</p>
              <p className="mt-1 whitespace-nowrap text-sm font-bold text-photon sm:text-base">
                {String(data.batches.length).padStart(2, "0")} COHORTS
              </p>
            </div>
            <div className="border-l border-white/15 pl-3.5 sm:pl-4">
              <p className="text-mist/75">WINGS</p>
              <p className="mt-1 whitespace-nowrap text-sm font-bold text-phase-y sm:text-base">
                06 ACTIVE
              </p>
            </div>
            <a
              href={data.siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-4 py-2 font-semibold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y"
            >
              <span>Feed Updates</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {featured ? (
            <motion.div {...reveal(0)} className="sm:col-span-2 lg:col-span-7">
              <ClubInfoCard
                className="h-full"
                tabLabel={featured.tag}
                badge={featured.dateBadge}
                title={featured.title}
                summary={featured.summary}
                meta={featured.metric}
                tone="red"
                surface="red-scanline"
                action={{
                  label: "Explore SPARK Vol. 1",
                  href: "#magazine",
                }}
                extraSlot={
                  <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-3 py-1 font-mono text-[11px] font-semibold text-[#FDE68A]">
                    <span>INAUGURAL MILESTONE</span>
                    <span className="text-white/40" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-photon">IIC &amp; BIT PATNA</span>
                  </div>
                }
              />
            </motion.div>
          ) : null}

          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:contents">
            {secondary.map((item, idx) => (
              <motion.div
                key={item.id}
                {...reveal(idx + 1)}
                className={
                  idx === 0
                    ? "w-[82vw] max-w-[310px] shrink-0 snap-start sm:col-span-2 sm:w-auto sm:max-w-none lg:col-span-5"
                    : "w-[82vw] max-w-[310px] shrink-0 snap-start sm:col-span-1 sm:w-auto sm:max-w-none lg:col-span-6"
                }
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
                />
              </motion.div>
            ))}
          </div>
          {secondary.length > 1 ? (
            <p className="font-mono text-[11px] text-[#9FB4D6] sm:hidden">
              Swipe milestone cards →
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
