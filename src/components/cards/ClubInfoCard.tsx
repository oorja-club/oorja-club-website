import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChamferVectorFrame, FolderTabSvg } from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

export interface ClubInfoCardProps {
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  meta: string;
  tone?: "red" | "gold" | "navy" | "void";
  surface?: "light" | "dark" | "red-scanline";
  frame?: "top-right" | "double-notch" | "octa";
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  extraSlot?: ReactNode;
  className?: string;
}

/**
 * Disciplined PortalGL-inspired info card pairing consistent surface contrast,
 * bevel-aligned vector frames without background bleed, and understated phase indicators.
 */
export function ClubInfoCard({
  tabLabel,
  badge,
  title,
  summary,
  meta,
  tone = "navy",
  surface = "light",
  frame = "top-right",
  action,
  extraSlot,
  className,
}: ClubInfoCardProps) {
  const isFeaturedDark = surface === "red-scanline";
  const isDark = surface === "dark" || isFeaturedDark;

  const strokeColor = isFeaturedDark
    ? "#B91C1C"
    : isDark
      ? "#233A6B"
      : "#C8D4E6";

  const bgColor = isFeaturedDark ? "#150912" : isDark ? "#09152E" : "#FFFFFF";

  const dotClass =
    tone === "red"
      ? "bg-phase-r"
      : tone === "gold"
        ? isDark
          ? "bg-phase-y"
          : "bg-[#B45309]"
        : isDark
          ? "bg-arc-blue"
          : "bg-phase-b";

  const badgeTextClass = isFeaturedDark
    ? "text-[#FDE68A]"
    : isDark
      ? "text-[#9FC1F5]"
      : tone === "red"
        ? "text-[#9E1320]"
        : tone === "gold"
          ? "text-[#854D0E]"
          : "text-[#003594]";

  const linkClass = isDark
    ? "text-[#FDE68A] hover:text-photon"
    : "text-navy hover:text-phase-r";

  return (
    <div
      className={cn(
        "group min-w-0 flex flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.99]",
        className
      )}
    >
      <div className="transition-transform duration-300 ease-out group-hover:translate-x-1">
        <FolderTabSvg
          label={tabLabel}
          tone={isFeaturedDark ? "red" : tone}
          surface={isDark ? "dark" : "light"}
        />
      </div>
      <ChamferVectorFrame
        variant={frame}
        strokeColor={strokeColor}
        bgColor={bgColor}
        className={cn(
          "flex-1 p-4 sm:p-6 lg:p-7",
          isDark
            ? "text-photon shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
            : "text-navy shadow-[0_16px_36px_-24px_rgba(0,24,64,0.16)]"
        )}
      >
        <div className="flex h-full flex-col justify-between gap-3.5 sm:gap-5">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wide",
                  isFeaturedDark &&
                    "rounded-md border border-white/15 bg-white/8 px-2.5 py-0.5",
                  badgeTextClass
                )}
              >
                <span
                  className={cn("size-1.5 shrink-0 rounded-full", dotClass)}
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </span>
            </div>

            <h3
              className={cn(
                "font-display text-lg font-extrabold leading-snug sm:text-xl lg:text-2xl",
                isDark ? "text-photon" : "text-navy"
              )}
            >
              {title}
            </h3>

            <p
              className={cn(
                "text-xs leading-relaxed sm:text-sm",
                isDark ? "text-[#C7D6EE]" : "text-slate-ink"
              )}
            >
              {summary}
            </p>

            {extraSlot}
          </div>

          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2 border-t border-dashed pt-2.5 sm:pt-3.5 font-mono text-[11px] sm:text-xs",
              isDark ? "border-white/16" : "border-navy/16"
            )}
          >
            <span className={cn(isDark ? "text-[#9FB4D6]" : "text-[#475569]")}>
              {meta}
            </span>

            {action ? (
              action.external ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group/link inline-flex items-center gap-1 font-bold hover:underline underline-offset-4 transition-colors",
                    linkClass
                  )}
                >
                  <span>{action.label}</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <a
                  href={action.href}
                  className={cn(
                    "group/link inline-flex items-center gap-1 font-bold hover:underline underline-offset-4 transition-colors",
                    linkClass
                  )}
                >
                  <span>{action.label}</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )
            ) : null}
          </div>
        </div>
      </ChamferVectorFrame>
    </div>
  );
}
