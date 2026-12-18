import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * PortalGL-inspired 3-blade rotor / stator aperture emblem (viewBox 52x52).
 * Represents three balanced 120-degree electrical phases converging on a core shaft.
 */
export function OorjaApertureSvg({
  className = "size-9",
  variant = "ryb",
}: {
  className?: string;
  variant?: "ryb" | "mono-dark" | "mono-light";
}) {
  const colors =
    variant === "ryb"
      ? ["#D80000", "#F8C000", "#0040B0"]
      : variant === "mono-dark"
        ? ["#001840", "#001840", "#001840"]
        : ["#FFFFFF", "#EAECEF", "#B8C7E0"];

  const coreFill = variant === "mono-light" ? "#FFFFFF" : "#001840";

  return (
    <svg
      viewBox="0 0 52 52"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="26"
        cy="26"
        r="24.2"
        stroke={variant === "mono-light" ? "#FFFFFF" : "#001840"}
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      {[0, 120, 240].map((angle, idx) => (
        <path
          key={angle}
          d="M22.2 4.6 C31.4 3.4 40.6 8.3 44.6 16.9 C40.2 14.3 33.4 13.7 27.6 16.9 C24.3 18.7 21.8 14.2 22.2 4.6 Z"
          fill={colors[idx]}
          transform={`rotate(${angle} 26 26)`}
        />
      ))}
      <circle cx="26" cy="26" r="5.6" fill={coreFill} />
      <circle cx="26" cy="26" r="2.2" fill="#F8C000" />
    </svg>
  );
}

/**
 * Full-width chamfered geometric vector wordmark lockup (`OORJA` + beveled `[EEE]` badge).
 * Mirrors PortalGL's 739x38.5 SVG emblem proportion for Hero, Sticky Pill, and Footer.
 */
export function OorjaWordmarkSvg({
  className = "w-full max-w-3xl h-auto",
  theme = "light",
}: {
  className?: string;
  theme?: "light" | "dark";
}) {
  const ink = theme === "light" ? "#001840" : "#EAECEF";
  const boxFill = theme === "light" ? "#001840" : "#030A1C";
  const boxStroke = theme === "light" ? "#001840" : "#EAECEF";
  const badgeText = theme === "light" ? "#F8C000" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 740 56"
      className={className}
      fill="none"
      role="img"
      aria-label="OORJA EEE"
    >
      {/* Letter O-1 (Squared Chamfered Loop) */}
      <path
        d="M8 10 L18 4 H92 L102 10 V46 L92 52 H18 L8 46 Z M26 17 V39 H84 V17 Z"
        fill={ink}
        fillRule="evenodd"
      />
      {/* Letter O-2 */}
      <path
        d="M118 10 L128 4 H202 L212 10 V46 L202 52 H128 L118 46 Z M136 17 V39 H194 V17 Z"
        fill={ink}
        fillRule="evenodd"
      />
      {/* Letter R (Angular Stator Leg in Signal Red accent notch) */}
      <path
        d="M228 4 H310 L320 10 V27 L308 33 H295 L322 52 H296 L272 34 H246 V52 H228 Z M246 16 V23 H300 V16 Z"
        fill={ink}
        fillRule="evenodd"
      />
      <polygon points="295,33 322,52 308,52 285,35" fill="#D80000" />
      {/* Letter J */}
      <path
        d="M396 4 H415 V45 L405 52 H346 L336 45 V34 H355 V39 H396 Z"
        fill={ink}
      />
      {/* Letter A (High-voltage Delta Apex) */}
      <path
        d="M454 4 H486 L526 52 H504 L495 40 H445 L436 52 H415 Z M470 17 L454 31 H486 Z"
        fill={ink}
        fillRule="evenodd"
      />

      {/* Right Chamfered [EEE] PortalGL Box */}
      <path
        d="M544 4 H714 L736 26 V52 H544 Z"
        fill={boxFill}
        stroke={boxStroke}
        strokeWidth="2.5"
      />
      {/* 3-Phase Bars + Chamfered E glyphs */}
      <rect x="556" y="13" width="6" height="30" fill="#D80000" />
      <rect x="565" y="13" width="6" height="30" fill="#F8C000" />
      <rect x="574" y="13" width="6" height="30" fill="#1E6BFF" />
      {/* E-1 */}
      <path
        d="M594 14 H628 V21 H606 V25 H624 V31 H606 V35 H628 V42 H594 Z"
        fill={badgeText}
      />
      {/* E-2 */}
      <path
        d="M638 14 H672 V21 H650 V25 H668 V31 H650 V35 H672 V42 H638 Z"
        fill={badgeText}
      />
      {/* E-3 */}
      <path
        d="M682 14 H710 L718 22 V21 H694 V25 H712 V31 H694 V35 H720 V42 H682 Z"
        fill={badgeText}
      />
    </svg>
  );
}

/**
 * Compact sticky pill SVG mark (`OORJA` / aperture) mirroring PortalGL's PGL top-left SVG pill.
 */
export function StickyPillWordmarkSvg({
  className = "h-4 w-auto",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 184 28" className={className} fill="none" aria-hidden="true">
      <path d="M2 5 L7 2 H34 L39 5 V23 L34 26 H7 L2 23 Z M10 9 V19 H31 V9 Z" fill="#FFFFFF" fillRule="evenodd" />
      <path d="M45 5 L50 2 H77 L82 5 V23 L77 26 H50 L45 23 Z M53 9 V19 H74 V9 Z" fill="#FFFFFF" fillRule="evenodd" />
      <path d="M88 2 H120 L125 5 V13 L120 16 H113 L126 26 H114 L103 17 H97 V26 H88 Z M97 8 V12 H116 V8 Z" fill="#FFFFFF" fillRule="evenodd" />
      <path d="M132 2 H144 V22 L139 26 H129 V19 H135 Z" fill="#F8C000" />
      <path d="M159 2 H170 L183 26 H173 L170 20 H158 L155 26 H146 Z M164 9 L160 15 H168 Z" fill="#FFFFFF" fillRule="evenodd" />
    </svg>
  );
}

/**
 * PortalGL directional circular arrow SVG (viewBox 18x18).
 */
export function CircleArrowSvg({
  direction = "right",
  className = "size-4.5",
}: {
  direction?: "right" | "down" | "up-right" | "left";
  className?: string;
}) {
  const rotate =
    direction === "down"
      ? "rotate-90"
      : direction === "up-right"
        ? "-rotate-45"
        : direction === "left"
          ? "rotate-180"
          : "";

  return (
    <svg
      viewBox="0 0 18 18"
      className={cn(rotate, className)}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="9" fill="currentColor" />
      <path
        d="M9.94 5L14 9L9.94 13L8.88 11.94L11.07 9.75H4V8.25H11.07L8.88 6.06L9.94 5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * PortalGL interactive linear-gradient audio wave SVG (-20 -8 40 16).
 */
export function SoundWaveSvg({
  active,
  className = "h-4 w-9",
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="-20 -8 40 16"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {active ? (
        <g className="animate-wave-sway">
          <path d="M-18 0 Q-12 -7 -6 0 T6 0 T18 0" stroke="#D80000" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-18 0 Q-10 6 -2 0 T14 0 T18 0" stroke="#F8C000" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-18 0 Q-13 -4 -7 0 T5 0 T17 0" stroke="#1E6BFF" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ) : (
        <>
          <line x1="-16" y1="0" x2="-5" y2="0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M-4 0 L-1.5 -3.5 L1.5 3.5 L4 0" stroke="#D80000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="5" y1="0" x2="16" y2="0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
        </>
      )}
    </svg>
  );
}

/**
 * PortalGL #why-portalgl 3-2-1 chamfered Chevron SVG Badges (viewBox 52x46).
 */
export function ChevronBadgeSvg({
  step,
  active,
  className = "h-10 w-12",
}: {
  step: "3" | "2" | "1";
  active: boolean;
  className?: string;
}) {
  const accent = step === "3" ? "#001840" : step === "2" ? "#0040B0" : "#D80000";
  const maskId = `chevron-badge-mask-${step}`;

  return (
    <svg
      viewBox="0 0 52 46"
      className={cn("shrink-0 transition-transform duration-300", active && "scale-105", className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <path d="M0 0 H52 V35 L41 46 H0 Z" fill="white" />
          {step === "1" ? (
            <path d="M18 11 H27 L37 23 L27 35 H18 L28 23 Z" fill="black" />
          ) : (
            <>
              <path d="M10 12 H18 L27 23 L18 34 H10 L19 23 Z" fill="black" />
              <path d="M24 12 H32 L41 23 L32 34 H24 L33 23 Z" fill="black" />
            </>
          )}
        </mask>
      </defs>
      <path
        d="M1 1 H51 V34.6 L40.6 45 H1 Z"
        fill={active ? accent : "transparent"}
        stroke={accent}
        strokeWidth="2"
        mask={active ? `url(#${maskId})` : undefined}
      />
      {!active ? (
        step === "1" ? (
          <path d="M18 11 H27 L37 23 L27 35 H18 L28 23 Z" fill={accent} />
        ) : (
          <>
            <path d="M10 12 H18 L27 23 L18 34 H10 L19 23 Z" fill={accent} />
            <path d="M24 12 H32 L41 23 L32 34 H24 L33 23 Z" fill={accent} />
          </>
        )
      ) : null}
    </svg>
  );
}

/**
 * PortalGL 3-branch schematic circuit connector linking the 3-2-1 step cards to Canvas 01.
 * Dynamically energizes the active branch as the user scrolls.
 */
export function BranchConnectorSvg({
  activeIndex,
  className = "hidden lg:block h-[390px] w-full",
}: {
  activeIndex: 0 | 1 | 2;
  className?: string;
}) {
  const traces = [
    {
      d: "M4 62 H86 L124 100 H226",
      endX: 226,
      endY: 100,
      color: "#001840",
    },
    {
      d: "M4 195 H226",
      endX: 226,
      endY: 195,
      color: "#0040B0",
    },
    {
      d: "M4 328 H86 L124 290 H226",
      endX: 226,
      endY: 290,
      color: "#D80000",
    },
  ];

  return (
    <svg
      viewBox="0 0 240 390"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {traces.map((t, idx) => {
        const isActive = idx === activeIndex;
        return (
          <g key={t.d}>
            <path
              d={t.d}
              stroke={t.color}
              strokeOpacity={isActive ? 0.95 : 0.22}
              strokeWidth={isActive ? 2.6 : 1.5}
              strokeDasharray={isActive ? "none" : "5 5"}
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x="1"
              y={idx === 0 ? 59 : idx === 1 ? 192 : 325}
              width="6"
              height="6"
              fill={isActive ? t.color : "#EAECEF"}
              stroke={t.color}
              strokeWidth="1.5"
            />
            <polygon
              points={`${t.endX - 6},${t.endY} ${t.endX},${t.endY - 6} ${t.endX + 6},${t.endY} ${t.endX},${t.endY + 6}`}
              fill={isActive ? "#F8C000" : "#EAECEF"}
              stroke={t.color}
              strokeWidth="1.8"
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Sloped PortalGL folder-tab shoulder SVG sitting cleanly above chamfered cards.
 */
export function FolderTabSvg({
  label,
  tone = "red",
  icon,
}: {
  label: string;
  tone?: "red" | "navy" | "gold" | "void";
  icon?: ReactNode;
}) {
  const fill =
    tone === "red"
      ? "#D80000"
      : tone === "navy"
        ? "#001840"
        : tone === "gold"
          ? "#F8C000"
          : "#08142E";
  const textColor = tone === "gold" ? "text-navy" : "text-photon";

  return (
    <div className="relative inline-flex items-center max-w-full">
      <svg
        viewBox="0 0 260 34"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 34 V8 L8 0 H224 L260 34 H0 Z" fill={fill} />
      </svg>
      <div
        className={cn(
          "relative z-10 flex h-8.5 items-center gap-2 pl-4 pr-11 font-mono text-[11px] font-bold tracking-wide whitespace-nowrap",
          textColor
        )}
      >
        {icon}
        <span>{label}</span>
      </div>
    </div>
  );
}

/**
 * Non-scaling-stroke SVG chamfered vector perimeter around cards so angled corners stay needle-sharp.
 */
export function ChamferVectorFrame({
  variant = "top-right",
  strokeColor = "#D80000",
  bgColor = "transparent",
  children,
  className,
}: {
  variant?: "top-right" | "double-notch" | "octa";
  strokeColor?: string;
  bgColor?: string;
  children: ReactNode;
  className?: string;
}) {
  const path =
    variant === "top-right"
      ? "M1 1 H414 L449 36 V449 H1 Z"
      : variant === "double-notch"
        ? "M1 1 H412 L449 38 V180 L432 197 V253 L449 270 V414 L414 449 H1 V270 L16 253 V197 L1 180 Z"
        : "M22 1 H428 L449 22 V428 L428 449 H22 L1 428 V22 Z";

  return (
    <div className={cn("relative", className)}>
      <svg
        viewBox="0 0 450 450"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={path}
          fill={bgColor}
          stroke={strokeColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Inverted 24px corner radius SVG seen in PortalGL docs/example sidebar panels.
 */
export function InvertedCornerSvg({
  corner = "top-right",
  fill = "#030A1C",
  className = "size-6",
}: {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  fill?: string;
  className?: string;
}) {
  const d =
    corner === "top-right"
      ? "M0,0 A24,24 0 0,0 24,24 L24,0 Z"
      : corner === "top-left"
        ? "M24,0 A24,24 0 0,1 0,24 L0,0 Z"
        : corner === "bottom-right"
          ? "M0,24 A24,24 0 0,1 24,0 L24,24 Z"
          : "M24,24 A24,24 0 0,0 0,0 L0,24 Z";

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  );
}

/**
 * PortalGL 5-star curved emblem cluster (viewBox 32x30).
 */
export function StarClusterSvg({ className = "h-7 w-8" }: { className?: string }) {
  const pts = [
    { x: 16, y: 5, s: 0.9 },
    { x: 6, y: 12, s: 0.72 },
    { x: 26, y: 12, s: 0.72 },
    { x: 10, y: 23, s: 0.8 },
    { x: 22, y: 23, s: 0.8 },
  ];
  return (
    <svg viewBox="0 0 32 30" className={className} fill="none" aria-hidden="true">
      {pts.map((p, idx) => (
        <polygon
          key={idx}
          points="0,-5 1.4,-1.6 5,-1.5 2.1,0.8 3.1,4.4 0,2.3 -3.1,4.4 -2.1,0.8 -5,-1.5 -1.4,-1.6"
          fill={idx === 0 ? "#F8C000" : "#001840"}
          transform={`translate(${p.x} ${p.y}) scale(${p.s})`}
        />
      ))}
    </svg>
  );
}

/**
 * PortalGL-style 3-panel slanted trapezoid portal vector frame (1526x436)
 * slicing dark portal apertures across light studio crosshairs around the Tesla quote.
 */
export function TrapezoidPortalSvg({
  activePanel,
  onHoverPanel,
  onLeavePanel,
}: {
  activePanel: number | null;
  onHoverPanel?: (idx: number) => void;
  onLeavePanel?: () => void;
}) {
  const panels = [
    {
      idx: 0,
      label: "3-Φ Grid Relay",
      d: "M12 18 H402 L462 418 H64 Z",
      stroke: "#F8C000",
    },
    {
      idx: 1,
      label: "High-Voltage Arc Core",
      d: "M424 18 H1102 L1042 418 H786 L763 386 L740 418 H484 Z",
      stroke: "#D80000",
    },
    {
      idx: 2,
      label: "EV Wireless Coil",
      d: "M1124 18 H1514 L1462 418 H1064 Z",
      stroke: "#1E6BFF",
    },
  ];

  return (
    <svg
      viewBox="0 0 1526 436"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full z-30"
      fill="none"
      aria-hidden="true"
    >
      {panels.map((p) => {
        const hovered = activePanel === p.idx;
        return (
          <path
            key={p.idx}
            d={p.d}
            stroke={hovered ? p.stroke : "#FFFFFF"}
            strokeOpacity={hovered ? 1 : 0.72}
            strokeWidth={hovered ? 3.2 : 2}
            vectorEffect="non-scaling-stroke"
            className="pointer-events-auto cursor-pointer transition-all duration-200"
            onMouseEnter={() => onHoverPanel?.(p.idx)}
            onMouseLeave={() => onLeavePanel?.()}
          />
        );
      })}
    </svg>
  );
}
