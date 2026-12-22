"use client";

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
      className="relative z-30 overflow-x-clip bg-studio py-14 text-navy sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="max-w-2xl space-y-2"
          dividerClassName="mt-5 h-px bg-navy/12 sm:mt-6"
        >
          <h2
            id="core-team-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl"
          >
            {sectionMeta?.heading || "Core Team"}
          </h2>
          <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base">
            {sectionMeta?.subtitle ||
              "Faculty mentors and OORJA ’27 student leads."}
          </p>
        </RevealHeaderBlock>

        {/* Faculty Mentors Row */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {mentors.map((mentor, idx) => (
            <div
              key={mentor.id}
              className={
                mentors.length === 3 && idx === 2 ? "sm:col-span-2 md:col-span-1" : ""
              }
            >
              <div className="h-full space-y-1 rounded-2xl border border-navy/8 bg-white p-4 shadow-[0_8px_22px_-16px_rgba(0,24,64,0.16)] sm:p-5">
                <p className="font-mono text-[11px] font-semibold text-phase-b">
                  {mentor.role}
                </p>
                <h3 className="font-display text-base font-extrabold text-navy sm:text-lg">
                  {mentor.name}
                </h3>
                <p className="text-xs leading-relaxed text-slate-ink">
                  {mentor.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Team Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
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
