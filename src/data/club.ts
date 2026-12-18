import type { ClubCycleEvent, ClubDivision } from "@/types/domain";

export const CLUB_DIVISIONS: ClubDivision[] = [
  {
    id: "power-grids",
    code: "DIV-01 · HV & SMART GRIDS",
    title: "Power Systems & Microgrid Protection",
    tagline: "Fault resilience, relay coordination, and cyber-physical grids",
    description:
      "Designs microgrid protection schemes, IEEE bus load-flow models, and FFT-assisted fault prognosis architectures aligned with BIT Patna's Smart Grid research.",
    stackTags: ["ETAP / Simscape", "Relay Logic", "IEEE 14-Bus", "Digital Twins"],
    labLink: "/labs#smart-grid-pv",
    accentHex: "#00F0FF",
  },
  {
    id: "ev-converters",
    code: "DIV-02 · EV & POWER ELECTRONICS",
    title: "EV Powertrains, Inverters & WPT",
    tagline: "High-density converters, motor drives, and inductive wireless charging",
    description:
      "Explores multilevel DC-AC topologies, traction motor FOC drives, and resonant coil magnetics echoing BIT Patna EEE's ₹1.50 Cr ANRF EV wireless charger mission.",
    stackTags: ["10 kVA Inverter", "SPWM / SVPWM", "WPT Coils", "BMS Telemetry"],
    labLink: "/labs#power-electronics-10kva",
    accentHex: "#FFB800",
  },
  {
    id: "hil-embedded",
    code: "DIV-03 · HIL & EMBEDDED CONTROL",
    title: "Real-Time Control, dSPACE & Robotics",
    tagline: "From Simulink block diagrams straight to closed-loop silicon",
    description:
      "Bridges theory and hardware with dSPACE DS1104 real-time rapid prototyping, LabVIEW virtual instrumentation, and STM32/ESP32 closed-loop motor controllers.",
    stackTags: ["dSPACE DS1104", "LabVIEW", "STM32 / ESP32", "PID & State-Space"],
    labLink: "/labs#dspace-hil",
    accentHex: "#00F0FF",
  },
  {
    id: "spark-sustainability",
    code: "DIV-04 · SPARK INITIATIVE",
    title: "SPARK — Solar, Alumni & Sustainable Future",
    tagline: "Synergy · Professionalism · Alumni · Relationships · Knowledge",
    description:
      "Oorja's mentorship, renewable energy, and industry-readiness wing: uniting 10 kW Solar Simulator MPPT builds with GATE/ESE peer circles and alumni sessions.",
    stackTags: ["10 kW Solar Sim", "MPPT P&O", "GATE / ESE Prep", "Alumni Mentors"],
    labLink: "/labs#solar-10kw-simulator",
    accentHex: "#FFB800",
  },
];

export const CLUB_CYCLE_EVENTS: ClubCycleEvent[] = [
  {
    id: "oorja-induction",
    code: "CYCLE · INDUCTION",
    title: "Oorja Technical Induction & Bench Orientation",
    wing: "Oorja Core",
    status: "Open Cycle",
    scheduleLabel: "Semester Intake (B.Tech. Sem 1–4)",
    summary:
      "Hands-on walkthrough of BIT Patna EEE labs, multimeter/DSO safety sign-off, and wing placement across Power, EV, Control, and Embedded tracks.",
    targetAudience: "1st & 2nd Year Group B / EEE Cohorts",
  },
  {
    id: "matlab-simscape",
    code: "DEPT · WORKBENCH",
    title: "MATLAB & Simscape Electrical Engineering Bootcamp",
    wing: "EEE Dept",
    status: "Department Event",
    scheduleLabel: "Campus Workshop Series",
    summary:
      "Practical simulation clinic utilizing BIT Mesra's MATLAB Total Academic Headcount (TAH) license for circuit transients, control loops, and PV arrays.",
    targetAudience: "All UG & PG Engineering Students",
  },
  {
    id: "spark-alumni-bridge",
    code: "SPARK · MENTORSHIP",
    title: "SPARK Alumni & Competitive Engineering Forum",
    wing: "SPARK",
    status: "Proposed Track",
    scheduleLabel: "Spring SP-2027 Semester Cycle",
    summary:
      "Peer problem-solving sessions covering GATE (EE), UPSC ESE, PSU technical interviews, and research paper writing with BIT Patna EEE achievers.",
    targetAudience: "Sem 3–7 EEE Builders & Aspirants",
  },
  {
    id: "circuit-pcb-sprint",
    code: "OORJA · HARDWARE",
    title: "KiCad Schematic & Power-Stage Hardware Sprint",
    wing: "Oorja Core",
    status: "Proposed Track",
    scheduleLabel: "Weekend Lab Build",
    summary:
      "48-hour team build taking a buck-boost or H-bridge converter from schematic capture and thermal sizing to DSO waveform sign-off.",
    targetAudience: "Teams of 3–4 Across EEE & ECE",
  },
];

export const COHORT_ROLES = [
  {
    role: "Student President & General Secretary",
    scope: "Club governance, EEE faculty liaison, BIT Patna administration coordination & annual showcase",
    availability: "Cohort Nomination",
  },
  {
    role: "Power Systems & Smart Grid Lead",
    scope: "Microgrid labs, relay coordination projects & IEEE student branch collaboration",
    availability: "Open Application",
  },
  {
    role: "EV Powertrain & Power Electronics Lead",
    scope: "10 kVA inverter testbeds, gate-driver PCBs & WPT coil prototyping",
    availability: "Open Application",
  },
  {
    role: "Embedded, HIL & Software Systems Lead",
    scope: "dSPACE DS1104 tutorials, STM32 firmware, club GitHub org & telemetry tooling",
    availability: "Open Application",
  },
  {
    role: "SPARK Wing Coordinator",
    scope: "Synergy, Professionalism, Alumni outreach, GATE/ESE circles & sustainability drives",
    availability: "Open Application",
  },
] as const;
