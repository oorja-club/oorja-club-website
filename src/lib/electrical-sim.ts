import type { ElectricalRegime } from "@/types/domain";

export interface WaveSamplePoint {
  t: number;
  phaseA: number;
  phaseB: number;
  phaseC: number;
  neutralOrEnvelope: number;
}

export interface HarmonicBin {
  order: string;
  magnitudePct: number;
}

export interface SimulationMetrics {
  rmsVoltage: number;
  activePowerKw: number;
  thdPercent: number;
  efficiencyPercent: number;
  phasorAnglesDeg: [number, number, number];
  phasorMagnitudes: [number, number, number];
  harmonicSpectrum: HarmonicBin[];
}

export const ELECTRICAL_REGIMES: ElectricalRegime[] = [
  {
    id: "three-phase",
    name: "Three-Phase RYB Busbar",
    shortLabel: "3-Φ Grid Bus",
    subtitle: "Balanced 415 V line-to-line AC distribution with controllable harmonic distortion and load angle.",
    labHardware: "Power Systems & Protection Bench",
    unitLabels: {
      primaryLabel: "Phase RMS",
      primaryUnit: "V",
      secondaryLabel: "Active Load",
      secondaryUnit: "kW",
      efficiencyLabel: "THD",
    },
    defaultFreqHz: 50,
    defaultLoadPct: 72,
    defaultHarmonicPct: 4,
    equationNote: "v_k(t) = V_m sin(ωt - 2πk/3) + α₃ sin(3ωt) + α₅ sin(5ωt)",
  },
  {
    id: "pwm-inverter",
    name: "10 kVA Inverter SPWM Harmonic Loop",
    shortLabel: "10 kVA Inverter",
    subtitle: "Carrier-modulated inverter switching synthesis feeding reactive induction motor loads.",
    labHardware: "Power Electronics Lab · 10 kVA Rack",
    unitLabels: {
      primaryLabel: "Bus Output",
      primaryUnit: "V",
      secondaryLabel: "Inverter Draw",
      secondaryUnit: "kW",
      efficiencyLabel: "THD",
    },
    defaultFreqHz: 50,
    defaultLoadPct: 64,
    defaultHarmonicPct: 11,
    equationNote: "v_inv(t) = m_a V_dc sin(ωt) + Σ sideband_n(ω_c ± kω)",
  },
  {
    id: "solar-mppt",
    name: "10 kW Solar MPPT Perturb & Observe",
    shortLabel: "Solar MPPT",
    subtitle: "Dynamic irradiance tracking across string bus voltages with ripple suppression.",
    labHardware: "10 kW Solar Simulator · 1 kW PV Grid",
    unitLabels: {
      primaryLabel: "MPPT Bus",
      primaryUnit: "V",
      secondaryLabel: "PV Yield",
      secondaryUnit: "kW",
      efficiencyLabel: "Ripple",
    },
    defaultFreqHz: 60,
    defaultLoadPct: 86,
    defaultHarmonicPct: 3,
    equationNote: "P_pv(V) = V · [I_ph - I_0 (exp(V / n V_T) - 1)]",
  },
  {
    id: "ev-wireless",
    name: "EV Static Wireless Inductive Coupling",
    shortLabel: "EV Wireless",
    subtitle: "Resonant primary-secondary coil flux transfer modeled for high-power EV charging pads.",
    labHardware: "ANRF EV Mission · Wireless Charger",
    unitLabels: {
      primaryLabel: "Coil Link",
      primaryUnit: "V",
      secondaryLabel: "Charge Rate",
      secondaryUnit: "kW",
      efficiencyLabel: "Coupling",
    },
    defaultFreqHz: 85,
    defaultLoadPct: 78,
    defaultHarmonicPct: 5,
    equationNote: "η_wpt = (k² Q₁ Q₂) / (1 + √(1 + k² Q₁ Q₂))²",
  },
];

export function computeElectricalWaveforms(
  regimeId: ElectricalRegime["id"],
  freqHz: number,
  loadPct: number,
  harmonicPct: number,
  phaseOffsetRad = 0,
  sampleCount = 180
): { points: WaveSamplePoint[]; metrics: SimulationMetrics } {
  const clampedFreq = Math.max(10, Math.min(120, freqHz));
  const clampedLoad = Math.max(5, Math.min(100, loadPct));
  const clampedHarmonic = Math.max(0, Math.min(35, harmonicPct));

  const hNorm = clampedHarmonic / 100;
  const loadFactor = clampedLoad / 100;
  const cycles = 2.0;

  const points: WaveSamplePoint[] = [];

  for (let i = 0; i < sampleCount; i++) {
    const progress = i / (sampleCount - 1);
    const theta = progress * Math.PI * 2 * cycles + phaseOffsetRad * (clampedFreq / 50);

    if (regimeId === "solar-mppt") {
      // DC bus + switching ripple + irradiance tracking envelope
      const dcBase = 0.58 + 0.25 * loadFactor;
      const ripple = 0.14 * hNorm * Math.sin(theta * 6) + 0.06 * Math.sin(theta * 2);
      const phaseA = clampUnit(dcBase + ripple);
      const phaseB = clampUnit(dcBase * 0.88 - ripple * 0.7);
      const phaseC = clampUnit(0.45 * loadFactor + 0.32 * Math.sin(theta));
      const neutralOrEnvelope = clampUnit(phaseA * (0.85 + 0.15 * Math.cos(theta)));
      points.push({ t: progress, phaseA, phaseB, phaseC, neutralOrEnvelope });
    } else if (regimeId === "ev-wireless") {
      // High-frequency resonant envelope + phase-shifted secondary current
      const couplingEnvelope = 0.65 + 0.3 * Math.sin(theta * 0.5);
      const phaseA = clampUnit(
        (0.75 + 0.22 * loadFactor) *
          (Math.sin(theta * 3) + hNorm * 0.35 * Math.sin(theta * 9))
      );
      const phaseB = clampUnit(
        (0.68 + 0.22 * loadFactor) *
          Math.sin(theta * 3 - Math.PI / 2.2) *
          couplingEnvelope
      );
      const phaseC = clampUnit(0.45 * Math.sin(theta * 3 - Math.PI));
      const neutralOrEnvelope = clampUnit(couplingEnvelope * loadFactor);
      points.push({ t: progress, phaseA, phaseB, phaseC, neutralOrEnvelope });
    } else if (regimeId === "pwm-inverter") {
      // Quantized SPWM + fundamental filtered wave
      const amp = 0.55 + 0.4 * loadFactor;
      const carrierQuant = (v: number) =>
        Math.round(v * (6 + (1 - hNorm) * 8)) / (6 + (1 - hNorm) * 8);
      const rawA = Math.sin(theta) + hNorm * 0.42 * Math.sin(5 * theta);
      const rawB = Math.sin(theta - (2 * Math.PI) / 3) + hNorm * 0.42 * Math.sin(5 * theta);
      const rawC = Math.sin(theta + (2 * Math.PI) / 3) + hNorm * 0.42 * Math.sin(5 * theta);
      const phaseA = clampUnit(amp * (0.75 * rawA + 0.25 * carrierQuant(rawA)));
      const phaseB = clampUnit(amp * (0.75 * rawB + 0.25 * carrierQuant(rawB)));
      const phaseC = clampUnit(amp * (0.75 * rawC + 0.25 * carrierQuant(rawC)));
      const neutralOrEnvelope = clampUnit((phaseA + phaseB + phaseC) * 0.65);
      points.push({ t: progress, phaseA, phaseB, phaseC, neutralOrEnvelope });
    } else {
      // Pure 3-phase RYB with 3rd and 5th harmonic injection
      const amp = 0.58 + 0.38 * loadFactor;
      const harmonic = (angle: number) =>
        hNorm * 0.65 * Math.sin(3 * angle) + hNorm * 0.38 * Math.sin(5 * angle);
      const phaseA = clampUnit(amp * (Math.sin(theta) + harmonic(theta)));
      const phaseB = clampUnit(
        amp * (Math.sin(theta - (2 * Math.PI) / 3) + harmonic(theta - (2 * Math.PI) / 3))
      );
      const phaseC = clampUnit(
        amp * (Math.sin(theta + (2 * Math.PI) / 3) + harmonic(theta + (2 * Math.PI) / 3))
      );
      const neutralOrEnvelope = clampUnit((phaseA + phaseB + phaseC) * 0.8);
      points.push({ t: progress, phaseA, phaseB, phaseC, neutralOrEnvelope });
    }
  }

  // Deterministic physical summary telemetry
  const baseVoltage =
    regimeId === "solar-mppt"
      ? 360 + loadFactor * 60
      : regimeId === "ev-wireless"
        ? 380 + loadFactor * 95
        : 230 + (loadFactor - 0.5) * 14;

  const activePowerKw =
    regimeId === "solar-mppt"
      ? Number((9.8 * loadFactor * (1 - hNorm * 0.2)).toFixed(2))
      : regimeId === "ev-wireless"
        ? Number((11.2 * loadFactor * (1 - hNorm * 0.18)).toFixed(2))
        : Number((10.0 * loadFactor * (1 - hNorm * 0.12)).toFixed(2));

  const thdPercent =
    regimeId === "ev-wireless"
      ? Number(Math.max(82, 96.4 - clampedHarmonic * 0.45 - Math.abs(clampedFreq - 85) * 0.15).toFixed(1))
      : Number((1.2 + clampedHarmonic * 0.85).toFixed(1));

  const efficiencyPercent = Number(
    Math.max(76, 97.4 - clampedHarmonic * 0.28 - (1 - loadFactor) * 3.1).toFixed(1)
  );

  const imbalanceDeg = (hNorm * 18) * (loadFactor > 0.8 ? 1 : -1);

  const harmonicSpectrum: HarmonicBin[] =
    regimeId === "solar-mppt"
      ? [
          { order: "DC", magnitudePct: 100 },
          { order: "f₁", magnitudePct: Number((6 + hNorm * 22).toFixed(1)) },
          { order: "2f", magnitudePct: Number((3 + hNorm * 16).toFixed(1)) },
          { order: "6f", magnitudePct: Number((2 + hNorm * 28).toFixed(1)) },
        ]
      : [
          { order: "f₁", magnitudePct: 100 },
          { order: "3f", magnitudePct: Number((1.5 + hNorm * 65).toFixed(1)) },
          { order: "5f", magnitudePct: Number((1 + hNorm * 38).toFixed(1)) },
          {
            order: "7f",
            magnitudePct: Number(
              ((regimeId === "pwm-inverter" ? 4.2 : 0.8) + hNorm * 22).toFixed(1)
            ),
          },
        ];

  return {
    points,
    metrics: {
      rmsVoltage: Number(baseVoltage.toFixed(1)),
      activePowerKw,
      thdPercent,
      efficiencyPercent,
      phasorAnglesDeg: [0, 120 + imbalanceDeg * 0.6, 240 - imbalanceDeg * 0.4],
      phasorMagnitudes: [
        Number((0.72 + loadFactor * 0.26).toFixed(2)),
        Number((0.72 + loadFactor * 0.26 - hNorm * 0.08).toFixed(2)),
        Number((0.72 + loadFactor * 0.26 + hNorm * 0.05).toFixed(2)),
      ],
      harmonicSpectrum,
    },
  };
}

function clampUnit(value: number): number {
  return Math.max(-1.15, Math.min(1.15, value));
}
