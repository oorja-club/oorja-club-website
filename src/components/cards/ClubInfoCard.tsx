import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ClubInfoCardProps {
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  meta: string;
  tone?: "red" | "gold" | "navy" | "void";
  surface?: "light" | "dark" | "red-scanline";
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  extraSlot?: ReactNode;
  className?: string;
}

/**
 * Clean, readable architectural info card with disciplined Oorja accents
 * and smooth hover lift — built for clarity across light and dark sections.
 */
export function ClubInfoCard({
  tabLabel,
  badge,
  title,
  summary,
  meta,
  tone = "navy",
  surface = "light",
  action,
  extraSlot,
  className,
}: ClubInfoCardProps) {
  const isFeaturedDark = surface === "red-scanline";
  const isDark = surface === "dark" || isFeaturedDark;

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

  return (
    <article
      className={cn(
        "group relative min-w-0 flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-5 transition-all duration-300 ease-out hover:-translate-y-1 sm:p-6",
        isFeaturedDark
          ? "border-[#B91C1C]/45 bg-gradient-to-br from-[#170A14] via-[#0B142E] to-[#081228] text-photon shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] hover:border-[#E11D48]/65"
          : isDark
            ? "border-white/12 bg-[#09152E] text-photon shadow-[0_16px_36px_-24px_rgba(0,0,0,0.75)] hover:border-white/25 hover:bg-[#0B1A38]"
            : "border-navy/12 bg-white text-navy shadow-[0_12px_30px_-20px_rgba(0,24,64,0.16)] hover:border-navy/25 hover:shadow-[0_18px_36px_-20px_rgba(0,24,64,0.22)]",
        className
      )}
    >
      {isFeaturedDark ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-phase-r via-phase-y to-transparent"
        />
      ) : null}

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider uppercase",
              isDark ? "text-[#9FC1F5]" : "text-slate-ink"
            )}
          >
            <span className={cn("size-2 shrink-0 rounded-full", dotClass)} aria-hidden="true" />
            <span>{tabLabel}</span>
          </span>

          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wide tabular-nums",
              isFeaturedDark
                ? "border-[#D80000]/45 bg-[#2A0E17] text-[#FDE68A]"
                : isDark
                  ? "border-white/12 bg-white/6 text-[#C7D6EE]"
                  : "border-navy/12 bg-studio-bright text-navy"
            )}
          >
            {badge}
          </span>
        </div>

        <h3
          className={cn(
            "font-display text-lg font-extrabold leading-snug text-balance sm:text-xl",
            isDark ? "text-photon" : "text-navy"
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            "text-sm leading-relaxed text-pretty",
            isDark ? "text-[#C7D6EE]" : "text-slate-ink"
          )}
        >
          {summary}
        </p>

        {extraSlot}
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 font-mono text-[11px] sm:text-xs",
          isDark ? "border-white/10 text-[#9FB4D6]" : "border-navy/10 text-[#475569]"
        )}
      >
        <span>{meta}</span>

        {action ? (
          action.external ? (
            <a
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group/link inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline transition-colors",
                isDark ? "text-[#FDE68A] hover:text-photon" : "text-navy hover:text-phase-r"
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
                "group/link inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline transition-colors",
                isDark ? "text-[#FDE68A] hover:text-photon" : "text-navy hover:text-phase-r"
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
    </article>
  );
}
