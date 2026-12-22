"use client";

import type { ClubMemberProfile } from "@/types/domain";
import { resolveAssetUrl, useClubData } from "@/context/ClubDataContext";
import { cn } from "@/lib/cn";

interface MemberProfileCardProps {
  member: ClubMemberProfile;
  surface?: "light" | "dark";
  showCoreTag?: boolean;
  hideBatch?: boolean;
}

const ACCENT_STYLES = {
  red: {
    avatarLight: "bg-[#FCE8EA] text-[#9E1320] ring-phase-r/20",
    avatarDark: "bg-[#2A1019] text-[#FCA5A5] ring-[#B91C1C]/40",
    roleLight: "text-[#9E1320]",
    roleDark: "text-[#FCA5A5]",
  },
  gold: {
    avatarLight: "bg-[#FEF3C7] text-[#854D0E] ring-amber-600/20",
    avatarDark: "bg-[#241B0A] text-[#FDE68A] ring-amber-500/35",
    roleLight: "text-[#854D0E]",
    roleDark: "text-[#FDE68A]",
  },
  blue: {
    avatarLight: "bg-[#E0ECFF] text-[#003594] ring-phase-b/20",
    avatarDark: "bg-[#0F2042] text-[#93C5FD] ring-blue-500/35",
    roleLight: "text-[#003594]",
    roleDark: "text-[#93C5FD]",
  },
} as const;

/**
 * Simple, useful Member Profile Card:
 * Clean avatar/monogram medallion (supports uploaded photos via Backend or `/public`),
 * clear Name, Batch stamp, Role, Wing, and short bio without dead space.
 */
export function MemberProfileCard({
  member,
  surface = "light",
  showCoreTag = false,
  hideBatch = false,
}: MemberProfileCardProps) {
  const { apiUrl } = useClubData();
  const isDark = surface === "dark";
  const accent = ACCENT_STYLES[member.accent] || ACCENT_STYLES.blue;
  const resolvedPhoto = resolveAssetUrl(member.photoSrc, apiUrl);

  const normalizedHandle = (member.handle || "").trim();
  const showHandle =
    Boolean(normalizedHandle) &&
    (normalizedHandle.startsWith("@") ||
      (!normalizedHandle.toLowerCase().includes("wing") &&
        !normalizedHandle.toLowerCase().includes("team") &&
        !normalizedHandle.toLowerCase().includes("batch ") &&
        !normalizedHandle.toLowerCase().includes("track") &&
        !normalizedHandle.toLowerCase().includes("tech & innovation")));

  const showTopMeta = !hideBatch || (showCoreTag && member.tier === "core");

  return (
    <article
      className={cn(
        "group flex h-full min-w-0 flex-col justify-between gap-3.5 rounded-2xl p-4 transition-all duration-200 ease-out hover:-translate-y-0.5 sm:p-5",
        isDark
          ? "border border-white/12 bg-[#09152E] text-photon hover:border-white/25 hover:bg-[#0B1A38]"
          : "border border-navy/8 bg-white text-navy shadow-[0_10px_26px_-18px_rgba(0,24,64,0.16)] hover:shadow-[0_16px_32px_-18px_rgba(0,24,64,0.22)]"
      )}
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          {/* Avatar Photo or Initials Badge */}
          <div
            className={cn(
              "relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl font-mono text-sm font-extrabold tracking-wider ring-1",
              resolvedPhoto
                ? isDark
                  ? "bg-[#0E1C3D] ring-white/15"
                  : "bg-studio-bright ring-navy/15"
                : isDark
                  ? accent.avatarDark
                  : accent.avatarLight
            )}
          >
            {resolvedPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolvedPhoto}
                alt={`${member.name} — ${member.role}`}
                className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span>{member.initials}</span>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-0.5">
            {showTopMeta ? (
              <div className="flex flex-wrap items-center gap-1.5 pb-0.5 font-mono text-[10px] font-bold">
                {!hideBatch ? (
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 tabular-nums",
                      isDark ? "bg-white/10 text-[#FDE68A]" : "bg-navy text-photon"
                    )}
                  >
                    {member.batch}
                  </span>
                ) : null}
                {showCoreTag && member.tier === "core" ? (
                  <span
                    className={cn(
                      "rounded-md border px-1.5 py-0.5",
                      isDark
                        ? "border-phase-y/35 bg-phase-y/12 text-phase-y"
                        : "border-phase-r/25 bg-phase-r/10 text-[#9E1320]"
                    )}
                  >
                    Core
                  </span>
                ) : null}
              </div>
            ) : null}

            <h3
              className={cn(
                "font-display text-base font-extrabold leading-snug text-pretty sm:text-[17px]",
                isDark ? "text-photon" : "text-navy"
              )}
            >
              {member.name}
            </h3>

            <p
              className={cn(
                "font-mono text-[11px] font-semibold leading-snug",
                isDark ? accent.roleDark : accent.roleLight
              )}
            >
              {member.role}
            </p>
          </div>
        </div>

        <p
          className={cn(
            "text-xs leading-relaxed text-pretty sm:text-sm",
            isDark ? "text-[#C7D6EE]" : "text-slate-ink"
          )}
        >
          {member.detail}
        </p>
      </div>

      <div
        className={cn(
          "flex items-center justify-between gap-2 border-t pt-2.5 font-mono text-[11px]",
          isDark ? "border-white/10 text-[#9FB4D6]" : "border-navy/10 text-[#475569]"
        )}
      >
        <span className="truncate">{member.wing}</span>
        {showHandle ? (
          <span className={cn("shrink-0 font-semibold", isDark ? "text-[#E2E8F0]" : "text-navy")}>
            {normalizedHandle}
          </span>
        ) : null}
      </div>
    </article>
  );
}
