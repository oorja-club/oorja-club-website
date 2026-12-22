"use client";

import { ArrowUpRight, Award } from "lucide-react";
import { resolveAssetUrl, useClubData } from "@/context/ClubDataContext";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";
import { RevealHeaderBlock } from "@/components/motion/MotionPrimitives";

export function AchievementsSection() {
  const { data, apiUrl } = useClubData();
  const sectionMeta = data.siteConfig.sections?.achievements;
  const items = data.achievements;

  if (sectionMeta && sectionMeta.visible === false) return null;

  const featured = items.find((item) => item.featured) || items[0];
  const secondary = items.filter((item) => item.id !== featured?.id);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio-crosshair py-14 text-navy sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-navy/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3 py-1 font-mono text-[11px] font-bold text-phase-r">
              <Award className="size-3.5" aria-hidden="true" />
              <span>MILESTONES &amp; IMPACT</span>
            </div>
            <h2
              id="achievements-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              {sectionMeta?.heading || "Built Around Student Milestones"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              {sectionMeta?.subtitle ||
                "Starting from Oorja's formal BIT Patna inauguration with IIC and expanding across technical builds, workshops, and campus recognition."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums sm:shrink-0 sm:gap-6">
            <div className="border-l border-navy/15 pl-3.5 sm:pl-4">
              <p className="text-slate-ink">BATCHES</p>
              <p className="mt-1 whitespace-nowrap text-sm font-bold text-navy sm:text-base">
                {String(data.batches.length).padStart(2, "0")} COHORTS
              </p>
            </div>
            <div className="border-l border-navy/15 pl-3.5 sm:pl-4">
              <p className="text-slate-ink">WINGS</p>
              <p className="mt-1 whitespace-nowrap text-sm font-bold text-phase-b sm:text-base">
                06 ACTIVE
              </p>
            </div>
            <a
              href={data.siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-navy/20 bg-white px-4 py-2 font-semibold text-navy shadow-xs transition-colors hover:border-phase-r hover:text-phase-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r"
            >
              <span>Feed Updates</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {featured ? (
            <div className="sm:col-span-2 lg:col-span-7">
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
                  label: `Explore ${data.magazine.edition.title}`,
                  href: "#magazine",
                }}
                extraSlot={
                  <div className="space-y-3">
                    {featured.imageSrc ? (
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-void/60">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={resolveAssetUrl(featured.imageSrc, apiUrl) || ""}
                          alt={featured.title}
                          className="aspect-video w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-3 py-1 font-mono text-[11px] font-semibold text-[#FDE68A]">
                      <span>INAUGURAL MILESTONE</span>
                      <span className="text-white/40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-photon">IIC &amp; BIT PATNA</span>
                    </div>
                  </div>
                }
              />
            </div>
          ) : null}

          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:contents">
            {secondary.map((item, idx) => {
              const photo = resolveAssetUrl(item.imageSrc, apiUrl);
              return (
                <div
                  key={item.id}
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
                    surface="light"
                    extraSlot={
                      photo ? (
                        <div className="overflow-hidden rounded-xl border border-navy/10 bg-studio">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo}
                            alt={item.title}
                            className="aspect-video w-full object-cover"
                          />
                        </div>
                      ) : undefined
                    }
                  />
                </div>
              );
            })}
          </div>
          {secondary.length > 1 ? (
            <p className="font-mono text-[11px] text-slate-ink sm:hidden">
              Swipe milestone cards →
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
