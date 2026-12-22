"use client";

import { Compass } from "lucide-react";
import { useClubData } from "@/context/ClubDataContext";
import { MemberProfileCard } from "@/components/cards/MemberProfileCard";
import { RevealHeaderBlock } from "@/components/motion/MotionPrimitives";

export function CoreTeamSection() {
  const { data } = useClubData();
  const sectionMeta = data.siteConfig.sections?.coreTeam;
  const mentors = data.mentors;
  const coreTeam = data.members.filter((m) => m.tier === "core");

  if (sectionMeta && sectionMeta.visible === false) return null;

  return (
    <section
      id="core-team"
      aria-labelledby="core-team-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio py-14 text-navy sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-navy/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3 py-1 font-mono text-[11px] font-bold text-phase-r">
              <Compass className="size-3.5" aria-hidden="true" />
              <span>MENTORS &amp; CORE TEAM</span>
            </div>
            <h2
              id="core-team-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              {sectionMeta?.heading || "Leadership Guiding Oorja"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              {sectionMeta?.subtitle ||
                "Faculty mentors guiding OORJA ’27 student leads and founding presidential advisory."}
            </p>
          </div>

          <div className="font-mono text-xs text-slate-ink tabular-nums">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 font-semibold text-navy shadow-xs">
              <span className="size-2 rounded-full bg-phase-r" aria-hidden="true" />
              <span>
                {mentors.length} MENTORS · {coreTeam.length} CORE LEADS
              </span>
            </span>
          </div>
        </RevealHeaderBlock>

        {/* Clean Faculty Mentors Row */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {mentors.map((mentor, idx) => (
            <div
              key={mentor.id}
              className={
                mentors.length === 3 && idx === 2 ? "sm:col-span-2 md:col-span-1" : ""
              }
            >
              <div className="flex h-full items-start justify-between gap-3 rounded-2xl border border-navy/12 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(0,24,64,0.16)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-5">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-phase-b">
                    {mentor.role.toUpperCase()}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-navy sm:text-lg">
                    {mentor.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-ink">
                    {mentor.detail}
                  </p>
                </div>
                <span
                  className="mt-1 size-2.5 shrink-0 rounded-full bg-phase-y ring-4 ring-phase-y/20"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Core Team Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {coreTeam.map((member) => (
            <div key={member.id} className="h-full">
              <MemberProfileCard member={member} surface="light" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
