"use client";

import { ArrowUpRight } from "lucide-react";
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
      className="relative z-30 overflow-x-clip bg-studio-crosshair py-14 text-navy sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          dividerClassName="mt-5 h-px bg-navy/12 sm:mt-6"
        >
          <div className="max-w-2xl space-y-2">
            <h2
              id="achievements-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl"
            >
              {sectionMeta?.heading || "Achievements"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base">
              {sectionMeta?.subtitle ||
                "Inaugurated with IIC at BIT Patna and growing through student builds and workshops."}
            </p>
          </div>

          <a
            href={data.siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-navy/18 bg-white px-4 font-mono text-xs font-semibold text-navy transition-colors hover:border-phase-r hover:text-phase-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r"
          >
            <span>Updates</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-12">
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
                  featured.imageSrc ? (
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-void/60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveAssetUrl(featured.imageSrc, apiUrl) || ""}
                        alt={featured.title}
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                  ) : undefined
                }
              />
            </div>
          ) : null}

          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-1 no-scrollbar sm:contents">
            {secondary.map((item, idx) => {
              const photo = resolveAssetUrl(item.imageSrc, apiUrl);
              return (
                <div
                  key={item.id}
                  className={
                    idx === 0
                      ? "w-[80vw] max-w-[310px] shrink-0 snap-start sm:col-span-2 sm:w-auto sm:max-w-none lg:col-span-5"
                      : "w-[80vw] max-w-[310px] shrink-0 snap-start sm:col-span-1 sm:w-auto sm:max-w-none lg:col-span-6"
                  }
                >
                  <ClubInfoCard
                    className="h-full"
                    tabLabel={item.tag}
                    badge={item.dateBadge}
                    title={item.title}
                    summary={item.summary}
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
        </div>
      </div>
    </section>
  );
}
