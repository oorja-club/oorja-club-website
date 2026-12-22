import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ClubInfoCardProps {
  tabLabel: string;
  badge?: string;
  title: string;
  summary: string;
  meta?: string;
  tone?: "red" | "gold" | "navy" | "void";
  surface?: "light" | "dark" | "red-scanline";
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  extraSlot?: ReactNode;
  footerSlot?: ReactNode;
  className?: string;
}

/**
 * Architectural info card with restrained Oorja accents and clean spacing.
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
  footerSlot,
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

  const hasFooter = Boolean(meta || action || footerSlot);

  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 sm:p-6",
        isFeaturedDark
          ? "border border-[#B91C1C]/45 bg-gradient-to-br from-[#170A14] via-[#0B142E] to-[#081228] text-photon hover:border-[#E11D48]/65"
          : isDark
            ? "border border-white/12 bg-[#09152E] text-photon hover:border-white/25 hover:bg-[#0B1A38]"
            : "border border-navy/8 bg-white text-navy shadow-[0_10px_28px_-18px_rgba(0,24,64,0.18)] hover:shadow-[0_16px_34px_-18px_rgba(0,24,64,0.24)]",
        className
      )}
    >
      {isFeaturedDark ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-phase-r via-phase-y to-transparent"
        />
      ) : null}

      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex min-w-0 items-center gap-2 font-mono text-[11px] font-semibold",
              isDark ? "text-[#9FC1F5]" : "text-slate-ink"
            )}
          >
            <span className={cn("size-2 shrink-0 rounded-full", dotClass)} aria-hidden="true" />
            <span className="truncate">{tabLabel}</span>
          </span>

          {badge ? (
            <span
              className={cn(
                "shrink-0 font-mono text-[11px] font-semibold tabular-nums",
                isFeaturedDark
                  ? "text-[#FDE68A]"
                  : isDark
                    ? "text-[#C7D6EE]"
                    : "text-slate-ink"
              )}
            >
              {badge}
            </span>
          ) : null}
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

      {hasFooter ? (
        <div
          className={cn(
            "flex items-center justify-between gap-3 border-t pt-3 font-mono text-xs",
            isDark ? "border-white/10 text-[#9FB4D6]" : "border-navy/10 text-[#475569]"
          )}
        >
          {footerSlot ? (
            <div className="min-w-0">{footerSlot}</div>
          ) : meta ? (
            <span className="min-w-0 truncate">{meta}</span>
          ) : (
            <span />
          )}

          {action ? (
            action.external ? (
              <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group/link inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-bold underline-offset-4 transition-colors hover:underline",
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
                  "group/link inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-bold underline-offset-4 transition-colors hover:underline",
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
      ) : null}
    </article>
  );
}
