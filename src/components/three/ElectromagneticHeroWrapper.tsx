"use client";

import dynamic from "next/dynamic";
import React, { Component, Suspense, useState } from "react";

const ElectromagneticCore = dynamic(
  () =>
    import("@/components/three/ElectromagneticCore").then(
      (mod) => mod.ElectromagneticCore
    ),
  {
    ssr: false,
    loading: () => <StaticStatorFallback />,
  }
);

function StaticStatorFallback() {
  return (
    <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[440px] lg:h-[520px]">
      <svg
        viewBox="0 0 360 360"
        className="size-72 sm:size-88"
        role="img"
        aria-label="Three-phase stator schematic fallback"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#FFB800" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070A10" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="158" fill="url(#coreGlow)" />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="56"
          transform="rotate(-24 180 180)"
          fill="none"
          stroke="#00F0FF"
          strokeWidth="2"
          strokeOpacity="0.82"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="56"
          transform="rotate(36 180 180)"
          fill="none"
          stroke="#FFB800"
          strokeWidth="2"
          strokeOpacity="0.82"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="56"
          transform="rotate(96 180 180)"
          fill="none"
          stroke="#FF3B5C"
          strokeWidth="2"
          strokeOpacity="0.78"
        />
        <polygon
          points="180,118 232,148 232,212 180,242 128,212 128,148"
          fill="#0E1629"
          stroke="#00F0FF"
          strokeWidth="1.75"
        />
        <circle
          cx="180"
          cy="180"
          r="34"
          fill="#111726"
          stroke="#FFB800"
          strokeWidth="2"
        />
        <path
          d="M185 156L168 182H183L175 204L194 177H179L185 156Z"
          fill="#FFB800"
        />
      </svg>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-obsidian/80 px-3.5 py-2.5 backdrop-blur-md">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan tabular-nums">
          <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
          50.00 Hz
        </span>
        <span className="font-mono text-xs text-muted tabular-nums">
          415 V · 3-Φ RYB
        </span>
      </div>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function ElectromagneticHeroWrapper() {
  const [fallbackActive, setFallbackActive] = useState(false);

  if (fallbackActive) {
    return <StaticStatorFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticStatorFallback />}>
      <Suspense fallback={<StaticStatorFallback />}>
        <ElectromagneticCore onWebGLFallback={() => setFallbackActive(true)} />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
