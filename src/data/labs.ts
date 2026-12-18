import type { LabFacility } from "@/types/domain";

export const EEE_LABS: LabFacility[] = [
  {
    id: "dspace-hil",
    name: "Real-Time Hardware-in-the-Loop (HIL) Lab",
    tier: "Flagship Research",
    hardwareTag: "dSPACE DS1104",
    summary:
      "Real-time control simulation and rapid prototyping bench bridging MATLAB/Simulink models straight to live power-stage hardware.",
    capabilities: [
      "Closed-loop digital controller validation",
      "Cyber-physical smart-grid & drive emulation",
      "Real-time PWM & DSP telemetry capture",
    ],
    oorjaUseCase: "Used by Oorja Control & EV teams to validate motor drives and microgrid droop laws before PCB burn-in.",
  },
  {
    id: "power-electronics-10kva",
    name: "Power Electronics & Energy Conversion Lab",
    tier: "Flagship Research",
    hardwareTag: "10 kVA Inverter Rack",
    summary:
      "Industrial-grade 10 kVA inverter and converter testbed for multi-level switching, harmonic mitigation, and efficiency characterization.",
    capabilities: [
      "10 kVA three-phase inverter prototyping",
      "Gate-driver thermal & switching loss testing",
      "DC-DC boost & bidirectional converter loops",
    ],
    oorjaUseCase: "Home bench for Oorja's Power Electronics track — SPWM modulation, MOSFET/IGBT snubbers, and THD tuning.",
  },
  {
    id: "solar-10kw-simulator",
    name: "Solar Energy Research & MPPT Facility",
    tier: "Flagship Research",
    hardwareTag: "10 kW Solar Simulator",
    summary:
      "Repeatable irradiance & I-V curve solar simulator built for MPPT algorithm benchmarking under dynamic shading profiles.",
    capabilities: [
      "Controlled 10 kW solar array emulation",
      "P&O and Incremental Conductance MPPT trials",
      "Grid-tied & islanded inverter synchronization",
    ],
    oorjaUseCase: "Powers SPARK sustainability builds: high-yield MPPT trackers and campus microgrid energy modeling.",
  },
  {
    id: "smart-grid-pv",
    name: "Renewable Energy & Smart Grid Lab",
    tier: "Flagship Research",
    hardwareTag: "1 kW PV Microgrid",
    summary:
      "Dedicated 1 kW Solar PV testbed supporting both grid-connected synchronization and standalone off-grid microgrid operation.",
    capabilities: [
      "Grid-connected vs standalone transfer testing",
      "Power quality & harmonic distortion logging",
      "Battery storage & load-shedding logic",
    ],
    oorjaUseCase: "Hands-on playground for Oorja smart-grid teams studying islanding protection and relay coordination.",
  },
  {
    id: "dso-diagnostics",
    name: "High-End Diagnostics & Instrumentation Bench",
    tier: "Flagship Research",
    hardwareTag: "High-Speed DSOs",
    summary:
      "Precision Digital Storage Oscilloscopes and power-quality instrumentation for microsecond transient capture and FFT analysis.",
    capabilities: [
      "Multi-channel differential voltage/current probing",
      "Real-time harmonic spectrum & ripple profiling",
      "Fault transient recording & bench verification",
    ],
    oorjaUseCase: "Every Oorja hardware build passes bench sign-off here—measuring overshoot, dead-time, and SNR.",
  },
  {
    id: "teaching-machines-drives",
    name: "Electrical Machines, Drives & Switchgear Labs",
    tier: "Teaching & Core",
    hardwareTag: "AC/DC Machines & Relays",
    summary:
      "Eight dedicated undergraduate labs spanning Machines I & II, Power Systems, Control, Measurements, Analog/Digital, Embedded & Workshop.",
    capabilities: [
      "DC shunt/series, induction & synchronous machines",
      "Relay protection & transmission line models",
      "Microprocessors, embedded C & electrical workshop",
    ],
    oorjaUseCase: "Where Sem 2–6 freshers transition from circuit theory to wiring panels, soldering, and PLC/MCU control.",
  },
];

export const EEE_RESEARCH_THRUSTS = [
  "Renewable Energy Systems & Grid Integration",
  "Smart Grids & Cyber-Resilient Energy Management",
  "Multilevel Power Electronics & Energy Conversion",
  "EV Powertrains & Static Wireless Chargers (ANRF EV Mission)",
  "Real-Time HIL Control (dSPACE DS1104)",
  "Microgrids & Distributed Energy Storage",
  "Physics-Informed AI & ML for Fault Prognosis",
  "Power Quality, Protection & Embedded IIoT",
] as const;
