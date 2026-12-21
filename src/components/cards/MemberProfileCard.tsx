import Image from "next/image";
import type { ClubMemberProfile } from "@/types/domain";
import { withBasePath } from "@/lib/assets";
import { ChamferVectorFrame } from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

interface MemberProfileCardProps {
  member: ClubMemberProfile;
  surface?: "light" | "dark";
  compact?: boolean;
}

const ACCENT_MAP = {
  red: {
    stroke: "#D80000",
    ring: "#D80000",
    pillBg: "bg-phase-r/12 text-phase-r border-phase-r/30",
    pillDarkBg: "bg-phase-r/20 text-photon border-phase-r/50",
  },
  gold: {
    stroke: "#F8C000",
    ring: "#F8C000",
    pillBg: "bg-phase-y/20 text-navy border-phase-y/60",
    pillDarkBg: "bg-phase-y/15 text-phase-y border-phase-y/40",
  },
  blue: {
    stroke: "#0040B0",
    ring: "#1E6BFF",
    pillBg: "bg-phase-b/12 text-phase-b border-phase-b/30",
    pillDarkBg: "bg-arc-blue/20 text-photon border-arc-blue/50",
  },
} as const;

/**
 * Newly designed Member Photo + Detail Card:
 * Renders a chamfered HUD portrait slot (supports real photoSrc or styled monogram placeholder),
 * batch stamp, role badge, member summary, and social/wing metadata footer.
 */
export function MemberProfileCard({
  member,
  surface = "light",
  compact = false,
}: MemberProfileCardProps) {
  const isDark = surface === "dark";
  const accent = ACCENT_MAP[member.accent];

  return (
    <article className="group min-w-0 h-full transition-transform duration-300 hover:-translate-y-1.5">
      <ChamferVectorFrame
        variant="top-right"
        strokeColor={isDark ? accent.ring : accent.stroke}
        bgColor={isDark ? "#08142E" : "#FFFFFF"}
        className={cn(
          "h-full p-4 sm:p-5",
          isDark
            ? "text-photon shadow-[0_20px_48px_-24px_rgba(0,0,0,0.85)]"
            : "text-navy shadow-[0_20px_44px_-28px_rgba(0,24,64,0.28)]"
        )}
      >
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Chamfered Portrait Aperture Slot */}
            <div
              className={cn(
                "relative overflow-hidden chamfer-top-right border",
                compact ? "aspect-[16/10]" : "aspect-[4/3]",
                isDark
                  ? "border-white/15 bg-void"
                  : "border-navy/15 bg-studio-bright"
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
                <div className="relative flex h-full w-full items-center justify-center bg-void">
                  {/* Subtle studio blueprint grid behind portrait silhouette */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(248,192,0,0.35) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                    aria-hidden="true"
                  />
                  {/* Corner reticles inside photo viewport */}
                  <span className="absolute top-2.5 left-2.5 size-2.5 border-t border-l border-white/40" aria-hidden="true" />
                  <span className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-white/40" aria-hidden="true" />

                  <svg
                    viewBox="0 0 120 120"
                    className={cn(
                      "relative z-10 transition-transform duration-300 group-hover:scale-105",
                      compact ? "size-20" : "size-22 sm:size-24"
                    )}
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      stroke={accent.ring}
                      strokeWidth="2"
                      strokeDasharray="10 6"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="36"
                      fill="#001840"
                      stroke="#FFFFFF"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                    />
                    <text
                      x="60"
                      y="66"
                      fill="#FFFFFF"
                      fontSize="22"
                      fontWeight="700"
                      textAnchor="middle"
                      fontFamily="monospace"
                      letterSpacing="2"
                    >
                      {member.initials}
                    </text>
                  </svg>

                  <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-wider text-mist/75">
                    PHOTO SLOT
                  </span>
                </div>
              )}

              {/* Batch Stamp */}
              <span className="absolute top-2.5 right-7 rounded bg-void/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-phase-y border border-white/15 tabular-nums">
                {member.batch}
              </span>
            </div>

            {/* Member Details Block */}
            <div className="space-y-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold",
                  isDark ? accent.pillDarkBg : accent.pillBg
                )}
              >
                {member.role}
              </span>

              <h3
                className={cn(
                  "font-display text-lg font-extrabold leading-tight sm:text-xl",
                  isDark ? "text-photon" : "text-navy"
                )}
              >
                {member.name}
              </h3>

              <p
                className={cn(
                  "text-xs sm:text-sm leading-relaxed",
                  isDark ? "text-mist" : "text-slate-ink"
                )}
              >
                {member.detail}
              </p>
            </div>
          </div>

          <div
            className={cn(
              "flex items-center justify-between gap-2 border-t border-dashed pt-3 font-mono text-[11px]",
              isDark ? "border-white/18 text-mist" : "border-navy/18 text-slate-ink"
            )}
          >
            <span className="truncate">{member.wing}</span>
            <span
              className={cn(
                "shrink-0 font-semibold",
                isDark ? "text-phase-y" : "text-navy"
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
