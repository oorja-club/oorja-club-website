import Image from "next/image";
import type { ClubMemberProfile } from "@/types/domain";
import { withBasePath } from "@/lib/assets";
import { ChamferVectorFrame } from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

interface MemberProfileCardProps {
  member: ClubMemberProfile;
  surface?: "light" | "dark";
  compact?: boolean;
  mobileLayout?: "card" | "row";
}

const ACCENT_MAP = {
  red: {
    ringHex: "#C81E2B",
    pillLight: "bg-phase-r/10 text-[#9E1320] border-phase-r/25",
    pillDark: "bg-[#2A1019] text-[#FCA5A5] border-[#B91C1C]/45",
  },
  gold: {
    ringHex: "#B45309",
    pillLight: "bg-amber-500/12 text-[#854D0E] border-amber-600/25",
    pillDark: "bg-[#241B0A] text-[#FDE68A] border-[#B45309]/45",
  },
  blue: {
    ringHex: "#0040B0",
    pillLight: "bg-phase-b/10 text-[#003594] border-phase-b/25",
    pillDark: "bg-[#0F2042] text-[#93C5FD] border-[#2563EB]/45",
  },
} as const;

/**
 * Unified Member Photo + Detail Card:
 * Supports responsive compact row mode below `sm` (cuts mobile vertical scroll while keeping
 * desktop portrait grids unchanged) alongside full portrait cards.
 */
export function MemberProfileCard({
  member,
  surface = "light",
  compact = false,
  mobileLayout = "card",
}: MemberProfileCardProps) {
  const isDark = surface === "dark";
  const isRowMobile = mobileLayout === "row";
  const accent = ACCENT_MAP[member.accent];

  return (
    <article className="group min-w-0 h-full transition-transform duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.99]">
      <ChamferVectorFrame
        variant="top-right"
        strokeColor={isDark ? "#233A6B" : "#C8D4E6"}
        bgColor={isDark ? "#09152E" : "#FFFFFF"}
        className={cn(
          "h-full p-4 sm:p-5 lg:p-6",
          isDark
            ? "text-photon shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
            : "text-navy shadow-[0_16px_36px_-24px_rgba(0,24,64,0.16)]"
        )}
      >
        <div
          className={cn(
            "flex h-full flex-col justify-between",
            isRowMobile ? "gap-3 sm:gap-4" : "gap-3.5 sm:gap-4"
          )}
        >
          <div
            className={cn(
              isRowMobile
                ? "grid grid-cols-[76px_1fr] items-center gap-3.5 sm:block sm:space-y-4"
                : "space-y-3 sm:space-y-4"
            )}
          >
            {/* Chamfered Portrait Aperture Slot */}
            <div
              className={cn(
                "relative overflow-hidden chamfer-top-right border",
                isRowMobile
                  ? "size-[76px] sm:h-auto sm:w-full sm:aspect-[4/3]"
                  : compact
                    ? "aspect-[16/9] sm:aspect-[16/10]"
                    : "aspect-[16/10] sm:aspect-[4/3]",
                isDark
                  ? "border-white/12 bg-[#0E1C3D]"
                  : "border-navy/12 bg-[#EEF2F7]"
              )}
            >
              {member.photoSrc ? (
                <Image
                  src={withBasePath(member.photoSrc)}
                  alt={`${member.name} — ${member.role}`}
                  width={480}
                  height={360}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage: isDark
                        ? "radial-gradient(circle, rgba(148,163,184,0.18) 1px, transparent 1px)"
                        : "radial-gradient(circle, rgba(0,24,64,0.14) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                    aria-hidden="true"
                  />

                  <span
                    className={cn(
                      "hidden sm:block absolute top-2.5 left-2.5 size-2.5 border-t border-l",
                      isDark ? "border-white/30" : "border-navy/25"
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "hidden sm:block absolute bottom-2.5 right-2.5 size-2.5 border-b border-r",
                      isDark ? "border-white/30" : "border-navy/25"
                    )}
                    aria-hidden="true"
                  />

                  <svg
                    viewBox="0 0 120 120"
                    className={cn(
                      "relative z-10 transition-transform duration-300 group-hover:scale-105",
                      isRowMobile
                        ? "size-12 sm:size-20 lg:size-22"
                        : compact
                          ? "size-16 sm:size-20"
                          : "size-18 sm:size-22"
                    )}
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill={isDark ? "#13264F" : "#FFFFFF"}
                      stroke={isDark ? "#2D4B86" : "#CBD5E6"}
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 28 28 A 44 44 0 0 1 92 28"
                      fill="none"
                      stroke={accent.ringHex}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <text
                      x="60"
                      y="66"
                      fill={isDark ? "#FFFFFF" : "#001840"}
                      fontSize="20"
                      fontWeight="700"
                      textAnchor="middle"
                      fontFamily="monospace"
                      letterSpacing="2"
                    >
                      {member.initials}
                    </text>
                  </svg>

                  <span
                    className={cn(
                      isRowMobile ? "hidden sm:inline" : "inline",
                      "absolute bottom-2 left-3 font-mono text-[10px] font-medium tracking-wider",
                      isDark ? "text-[#9FB4D6]" : "text-[#475569]"
                    )}
                  >
                    PORTRAIT SLOT
                  </span>
                </div>
              )}

              {/* Batch Stamp */}
              <span
                className={cn(
                  isRowMobile ? "hidden sm:inline-flex" : "inline-flex",
                  "absolute top-2.5 right-7 rounded px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums",
                  isDark
                    ? "border border-white/15 bg-void/90 text-[#FDE68A]"
                    : "bg-navy text-photon shadow-xs"
                )}
              >
                {member.batch}
              </span>
            </div>

            {/* Member Details Block */}
            <div className="min-w-0 space-y-1.5 sm:space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold sm:px-2.5 sm:text-[11px]",
                    isDark ? accent.pillDark : accent.pillLight
                  )}
                >
                  {member.role}
                </span>
                {isRowMobile ? (
                  <span className="inline-flex items-center rounded bg-navy/8 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-navy tabular-nums sm:hidden">
                    {member.batch}
                  </span>
                ) : null}
              </div>

              <h3
                className={cn(
                  "font-display text-base font-extrabold leading-tight sm:text-lg lg:text-xl",
                  isDark ? "text-photon" : "text-navy"
                )}
              >
                {member.name}
              </h3>

              <p
                className={cn(
                  "text-xs leading-relaxed sm:text-sm",
                  isRowMobile && "line-clamp-2 sm:line-clamp-none",
                  isDark ? "text-[#C7D6EE]" : "text-slate-ink"
                )}
              >
                {member.detail}
              </p>
            </div>
          </div>

          <div
            className={cn(
              "flex items-center justify-between gap-2 border-t border-dashed pt-2.5 sm:pt-3 font-mono text-[11px]",
              isDark ? "border-white/16 text-[#9FB4D6]" : "border-navy/16 text-[#475569]"
            )}
          >
            <span className="truncate">{member.wing}</span>
            <span
              className={cn(
                "shrink-0 font-semibold",
                isDark ? "text-[#E2E8F0]" : "text-navy"
              )}
            >
              {member.handle}
            </span>
          </div>
        </div>
      </ChamferVectorFrame>
    </article>
  );
}
