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
 * Newly designed PortalGL-inspired info card combining sloped folder tabs,
 * non-scaling vector bevel frames, and surface-aware contrast across light & dark bands.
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
  const isScanline = surface === "red-scanline";
  const isDark = surface === "dark";

  const strokeColor = isScanline
    ? "#D80000"
    : tone === "red"
      ? "#D80000"
      : tone === "gold"
        ? "#0040B0"
        : isDark
          ? "#1E6BFF"
          : "#001840";

  const bgColor = isScanline ? "transparent" : isDark ? "#08142E" : "#FFFFFF";

  return (
    <div
      className={cn(
        "group min-w-0 flex flex-col transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      <FolderTabSvg label={tabLabel} tone={tone} />
      <ChamferVectorFrame
        variant={frame}
        strokeColor={strokeColor}
        bgColor={bgColor}
        className={cn(
          "flex-1 p-6",
          isScanline && "scanline-red bg-gradient-to-br from-[#8F0000]/95 via-[#B50000]/90 to-[#030A1C]/90 text-photon",
          isDark && "text-photon",
          !isScanline && !isDark && "text-navy shadow-[0_20px_44px_-28px_rgba(0,24,64,0.28)]"
        )}
      >
        <div className="flex h-full flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wide",
                  isScanline
                    ? "rounded border border-white/20 bg-void/55 px-2 py-0.5 text-phase-y"
                    : isDark
                      ? "text-phase-y"
                      : "text-phase-r"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    isScanline ? "bg-phase-y animate-pulse" : "bg-current"
                  )}
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </span>
            </div>

            <h3
              className={cn(
                "font-display text-xl font-extrabold leading-snug sm:text-2xl",
                isScanline || isDark ? "text-photon" : "text-navy"
              )}
            >
              {title}
            </h3>

            <p
              className={cn(
                "text-sm leading-relaxed",
                isScanline
                  ? "text-photon/95"
                  : isDark
                    ? "text-mist"
                    : "text-slate-ink"
              )}
            >
              {summary}
            </p>

            {extraSlot}
          </div>

          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2 border-t border-dashed pt-3.5 font-mono text-xs",
              isScanline || isDark ? "border-white/20" : "border-navy/20"
            )}
          >
            <span
              className={cn(
                isScanline || isDark ? "text-mist" : "text-slate-ink"
              )}
            >
              {meta}
            </span>

            {action ? (
              action.external ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1 font-bold hover:underline underline-offset-4",
                    isScanline
                      ? "text-photon"
                      : isDark
                        ? "text-phase-y"
                        : "text-phase-r"
                  )}
                >
                  <span>{action.label}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={action.href}
                  className={cn(
                    "inline-flex items-center gap-1 font-bold hover:underline underline-offset-4",
                    isScanline
                      ? "text-photon"
                      : isDark
                        ? "text-phase-y"
                        : "text-phase-r"
                  )}
                >
                  <span>{action.label}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              )
            ) : null}
          </div>
        </div>
      </ChamferVectorFrame>
    </div>
  );
}
