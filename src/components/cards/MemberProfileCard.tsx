"use client";

import type { ClubMemberProfile } from "@/types/domain";
import { resolveAssetUrl, useClubData } from "@/context/ClubDataContext";
import { cn } from "@/lib/cn";

interface MemberProfileCardProps {
  member: ClubMemberProfile;
  surface?: "light" | "dark";
  showCoreTag?: boolean;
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
}: MemberProfileCardProps) {
  const { apiUrl } = useClubData();
  const isDark = surface === "dark";
  const accent = ACCENT_STYLES[member.accent] || ACCENT_STYLES.blue;
  const resolvedPhoto = resolveAssetUrl(member.photoSrc, apiUrl);

  return (
    <article
      className={cn(
        "group min-w-0 flex h-full flex-col justify-between gap-4 rounded-2xl border p-4 transition-all duration-300 ease-out hover:-translate-y-1 sm:p-5",
        isDark
          ? "border-white/12 bg-[#09152E] text-photon shadow-[0_14px_32px_-20px_rgba(0,0,0,0.75)] hover:border-white/25 hover:bg-[#0B1A38]"
          : "border-navy/12 bg-white text-navy shadow-[0_12px_30px_-20px_rgba(0,24,64,0.16)] hover:border-navy/25 hover:shadow-[0_18px_36px_-20px_rgba(0,24,64,0.22)]"
      )}
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3.5">
          {/* Avatar Photo or Clean Initials Badge */}
          <div
            className={cn(
              "relative size-14 shrink-0 overflow-hidden rounded-xl ring-1 flex items-center justify-center font-mono text-base font-extrabold tracking-wider",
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
              // Supports both repo assets and dynamic backend `/uploads/*` photos cleanly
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

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums",
                  isDark
                    ? "bg-white/10 text-[#FDE68A]"
                    : "bg-navy text-photon"
                )}
              >
                {member.batch}
              </span>
              {showCoreTag && member.tier === "core" ? (
                <span
                  className={cn(
                    "rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold",
                    isDark
                      ? "border-phase-y/40 bg-phase-y/15 text-phase-y"
                      : "border-phase-r/30 bg-phase-r/10 text-[#9E1320]"
                  )}
                >
                  CORE
                </span>
              ) : null}
            </div>

            <h3
              className={cn(
                "truncate font-display text-base font-extrabold leading-tight sm:text-lg",
                isDark ? "text-photon" : "text-navy"
              )}
              title={member.name}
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
        <span className={cn("shrink-0 font-semibold", isDark ? "text-[#E2E8F0]" : "text-navy")}>
          {member.handle}
        </span>
      </div>
    </article>
  );
}
