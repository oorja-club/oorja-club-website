"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, Activity } from "lucide-react";
import {
  ELECTRICAL_REGIMES,
  computeElectricalWaveforms,
} from "@/lib/electrical-sim";
import type { ElectricalRegime } from "@/types/domain";
import { cn } from "@/lib/cn";

export function OscilloscopeWorkbench() {
  const [activeId, setActiveId] = useState<ElectricalRegime["id"]>("three-phase");
  const activeRegime = useMemo(
    () => ELECTRICAL_REGIMES.find((r) => r.id === activeId) ?? ELECTRICAL_REGIMES[0],
    [activeId]
  );

  const prefersReduced = useReducedMotion();
  const [freqHz, setFreqHz] = useState<number>(activeRegime.defaultFreqHz);
  const [loadPct, setLoadPct] = useState<number>(activeRegime.defaultLoadPct);
  const [harmonicPct, setHarmonicPct] = useState<number>(activeRegime.defaultHarmonicPct);
  const [manualRunning, setManualRunning] = useState<boolean | null>(null);
  const running = manualRunning ?? !prefersReduced;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<number>(0);

  const handleRegimeSelect = (regime: ElectricalRegime) => {
    setActiveId(regime.id);
    setFreqHz(regime.defaultFreqHz);
    setLoadPct(regime.defaultLoadPct);
    setHarmonicPct(regime.defaultHarmonicPct);
  };

  const handleReset = () => {
    setFreqHz(activeRegime.defaultFreqHz);
    setLoadPct(activeRegime.defaultLoadPct);
    setHarmonicPct(activeRegime.defaultHarmonicPct);
    phaseRef.current = 0;
  };

  const snapshot = useMemo(
    () => computeElectricalWaveforms(activeId, freqHz, loadPct, harmonicPct, 0, 180),
    [activeId, freqHz, loadPct, harmonicPct]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let rafId = 0;
    let lastTime = performance.now();

    const drawScope = (now: number) => {
      rafId = requestAnimationFrame(drawScope);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisible || document.hidden) return;
      if (running) {
        phaseRef.current += dt * 2.4;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 640;
      const cssH = canvas.clientHeight || 280;
      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep Navy-Void scope screen matching Oorja logo navy (#030A1C)
      ctx.fillStyle = "#030A1C";
      ctx.fillRect(0, 0, cssW, cssH);

      ctx.strokeStyle = "rgba(184, 199, 224, 0.12)";
      ctx.lineWidth = 1;
      const cols = 8;
      const rows = 4;
      for (let c = 1; c < cols; c++) {
        const x = (cssW / cols) * c;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, cssH);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = (cssH / rows) * r;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cssW, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(248, 192, 0, 0.25)";
      ctx.beginPath();
      ctx.moveTo(0, cssH / 2);
      ctx.lineTo(cssW, cssH / 2);
      ctx.stroke();

      const { points } = computeElectricalWaveforms(
        activeId,
        freqHz,
        loadPct,
        harmonicPct,
        phaseRef.current,
        180
      );

      const drawTrace = (
        selector: (pt: (typeof points)[number]) => number,
        strokeColor: string,
        lineWidth: number,
        alpha = 1
      ) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = "round";
        ctx.beginPath();
        points.forEach((pt, idx) => {
          const x = pt.t * cssW;
          const y = cssH / 2 - selector(pt) * (cssH * 0.36);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.restore();
      };

      // Exact Oorja Logo R-Y-B Phase Colors: Red (#D80000), Gold (#F8C000), Electric Blue (#1E6BFF)
      drawTrace((p) => p.neutralOrEnvelope, "#94A3B8", 1.2, 0.55);
      drawTrace((p) => p.phaseA, "#D80000", 2.2, 0.96);
      drawTrace((p) => p.phaseB, "#F8C000", 2.2, 0.96);
      drawTrace((p) => p.phaseC, "#1E6BFF", 2.4, 1);

      ctx.restore();
    };

    rafId = requestAnimationFrame(drawScope);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [activeId, freqHz, loadPct, harmonicPct, running]);

  return (
    <div className="relative">
      {/* PortalGL-Inspired Folder Tab above Chamfered Card */}
      <div className="inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-navy/18 bg-white px-4 py-2 font-mono text-xs font-semibold text-navy">
        <span className="size-2 rounded-full bg-phase-r" aria-hidden="true" />
        <span>Tracking · Bench 01</span>
      </div>

      <div className="chamfer-top-right border border-navy/18 bg-white p-5 sm:p-7 shadow-[0_22px_50px_-24px_rgba(0,24,64,0.22)]">
        <div className="flex flex-col gap-4 border-b border-navy/12 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-navy">
              {activeRegime.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-phase-b">
              <Activity className="size-3.5" aria-hidden="true" />
              <span>{activeRegime.labHardware}</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-ink max-w-2xl">
              {activeRegime.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Electrical workbench simulation presets"
            className="flex flex-wrap gap-2"
          >
            {ELECTRICAL_REGIMES.map((regime) => {
              const selected = regime.id === activeId;
              return (
                <button
                  key={regime.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleRegimeSelect(regime)}
                  className={cn(
                    "min-h-10 rounded-full px-4 py-2 text-xs font-bold transition-colors touch-manipulation",
                    selected
                      ? "bg-navy text-photon shadow-sm"
                      : "border border-navy/20 bg-studio text-navy hover:border-phase-r hover:text-phase-r"
                  )}
                >
                  {regime.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Oscilloscope Screen + Sliders */}
          <div className="min-w-0 lg:col-span-8 space-y-5">
            <div className="chamfer-card overflow-hidden border border-navy/25 bg-void text-photon">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-panel-dark px-4 py-2.5 text-xs">
                <div className="flex items-center gap-4 font-mono">
                  <span className="inline-flex items-center gap-1.5 text-phase-r font-semibold">
                    <span className="size-2 rounded-full bg-phase-r" aria-hidden="true" />
                    CH1 (R)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-phase-y font-semibold">
                    <span className="size-2 rounded-full bg-phase-y" aria-hidden="true" />
                    CH2 (Y)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-arc-blue font-semibold">
                    <span className="size-2 rounded-full bg-arc-blue" aria-hidden="true" />
                    CH3 (B)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setManualRunning(!running)}
                    aria-label={running ? "Freeze oscilloscope trigger" : "Run oscilloscope trigger"}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-void px-2.5 py-1 font-mono text-[11px] font-medium text-photon hover:border-phase-y"
                  >
                    {running ? (
                      <>
                        <Pause className="size-3.5 text-phase-y" aria-hidden="true" />
                        <span>RUN</span>
                      </>
                    ) : (
                      <>
                        <Play className="size-3.5 text-phase-r" aria-hidden="true" />
                        <span>HOLD</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset signal parameters to default"
                    className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-void px-2.5 py-1 font-mono text-[11px] text-mist hover:text-photon"
                  >
                    <RotateCcw className="size-3" aria-hidden="true" />
                    <span>RST</span>
                  </button>
                </div>
              </div>

              <canvas
                ref={canvasRef}
                className="block h-[240px] w-full sm:h-[280px]"
                aria-label={`Live oscilloscope waveform plot for ${activeRegime.name}`}
              />

              <div className="border-t border-white/12 bg-panel-dark px-4 py-2 font-mono text-[11px] text-mist">
                {activeRegime.equationNote}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="rounded-xl border border-navy/15 bg-studio-bright p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-navy">Frequency</span>
                  <span className="font-mono font-bold text-phase-b tabular-nums">
                    {freqHz} Hz
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={120}
                  step={1}
                  value={freqHz}
                  onChange={(e) => setFreqHz(Number(e.target.value))}
                  className="electric-slider w-full"
                />
              </label>

              <label className="rounded-xl border border-navy/15 bg-studio-bright p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-navy">Load Demand</span>
                  <span className="font-mono font-bold text-navy tabular-nums">
                    {loadPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={1}
                  value={loadPct}
                  onChange={(e) => setLoadPct(Number(e.target.value))}
                  className="electric-slider w-full"
                />
              </label>

              <label className="rounded-xl border border-navy/15 bg-studio-bright p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-navy">Harmonic Injection</span>
                  <span className="font-mono font-bold text-phase-r tabular-nums">
                    {harmonicPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  step={1}
                  value={harmonicPct}
                  onChange={(e) => setHarmonicPct(Number(e.target.value))}
                  className="electric-slider w-full"
                />
              </label>
            </div>
          </div>

          {/* Phasor Vector + Harmonic Spectrum Panel */}
          <div className="min-w-0 lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-navy/18 bg-void p-5 text-photon">
            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-mist">PHASOR VECTOR</span>
                <span className="text-phase-y tabular-nums">
                  η {snapshot.metrics.efficiencyPercent}%
                </span>
              </div>

              <div className="my-3 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="size-44"
                  role="img"
                  aria-label="Three-phase phasor angle diagram"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="86"
                    fill="none"
                    stroke="rgba(184,199,224,0.18)"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="48"
                    fill="none"
                    stroke="rgba(184,199,224,0.12)"
                  />
                  <line x1="18" y1="110" x2="202" y2="110" stroke="rgba(184,199,224,0.16)" />
                  <line x1="110" y1="18" x2="110" y2="202" stroke="rgba(184,199,224,0.16)" />

                  {[
                    {
                      angle: snapshot.metrics.phasorAnglesDeg[0],
                      mag: snapshot.metrics.phasorMagnitudes[0],
                      color: "#D80000",
                      label: "R",
                    },
                    {
                      angle: snapshot.metrics.phasorAnglesDeg[1],
                      mag: snapshot.metrics.phasorMagnitudes[1],
                      color: "#F8C000",
                      label: "Y",
                    },
                    {
                      angle: snapshot.metrics.phasorAnglesDeg[2],
                      mag: snapshot.metrics.phasorMagnitudes[2],
                      color: "#1E6BFF",
                      label: "B",
                    },
                  ].map((vec) => {
                    const rad = (vec.angle * Math.PI) / 180;
                    const len = Math.min(82, 42 + vec.mag * 38);
                    const x2 = 110 + Math.cos(rad) * len;
                    const y2 = 110 - Math.sin(rad) * len;
                    const tx = 110 + Math.cos(rad) * (len + 14);
                    const ty = 110 - Math.sin(rad) * (len + 14);
                    return (
                      <g key={vec.label}>
                        <line
                          x1="110"
                          y1="110"
                          x2={x2}
                          y2={y2}
                          stroke={vec.color}
                          strokeWidth="2.75"
                          strokeLinecap="round"
                        />
                        <circle cx={x2} cy={y2} r="4" fill={vec.color} />
                        <text
                          x={tx}
                          y={ty + 4}
                          fill={vec.color}
                          fontSize="11"
                          fontWeight="700"
                          textAnchor="middle"
                          fontFamily="monospace"
                        >
                          {vec.label}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="110" cy="110" r="4" fill="#FFFFFF" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-white/12 bg-panel-dark p-3">
                <div className="text-[11px] text-mist">
                  {activeRegime.unitLabels.primaryLabel}
                </div>
                <div className="mt-1 font-mono text-base font-bold text-photon tabular-nums">
                  {snapshot.metrics.rmsVoltage}{" "}
                  <span className="text-xs text-arc-blue">
                    {activeRegime.unitLabels.primaryUnit}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-white/12 bg-panel-dark p-3">
                <div className="text-[11px] text-mist">
                  {activeRegime.unitLabels.secondaryLabel}
                </div>
                <div className="mt-1 font-mono text-base font-bold text-photon tabular-nums">
                  {snapshot.metrics.activePowerKw}{" "}
                  <span className="text-xs text-phase-y">
                    {activeRegime.unitLabels.secondaryUnit}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Harmonic Spectrum */}
            <div className="rounded-lg border border-white/12 bg-panel-dark p-3 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-mist">HARMONIC SPECTRUM</span>
                <span className="text-phase-r tabular-nums">
                  {snapshot.metrics.thdPercent}% {activeRegime.unitLabels.efficiencyLabel}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 items-end pt-1">
                {snapshot.metrics.harmonicSpectrum.map((bin, idx) => (
                  <div key={bin.order} className="space-y-1 text-center">
                    <div className="mx-auto flex h-11 w-full max-w-8 items-end overflow-hidden rounded bg-void p-0.5">
                      <div
                        className={cn(
                          "h-full w-full origin-bottom rounded-sm transition-transform duration-200",
                          idx === 0
                            ? "bg-arc-blue"
                            : idx === 1
                              ? "bg-phase-y"
                              : "bg-phase-r"
                        )}
                        style={{
                          transform: `scaleY(${Math.max(
                            0.08,
                            Math.min(1, bin.magnitudePct / 100)
                          )})`,
                        }}
                      />
                    </div>
                    <div className="font-mono text-[10px] text-mist tabular-nums">
                      {bin.order}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
