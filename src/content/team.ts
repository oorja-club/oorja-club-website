import type { ClubEvent, TeamSlot } from "@/types/domain";

/**
 * Club cycle events & open executive distribution slots.
 * Update member names directly in TEAM_SLOTS as cohorts onboard.
 */
export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: "induction-orient",
    title: "Oorja Induction & DSO Lab Orientation",
    wing: "Oorja Core",
    status: "Open Cycle",
    timing: "New Cohort Intake",
    summary:
      "Hands-on multimeter, oscilloscope probing, and safety orientation inside BIT Patna's EEE laboratories.",
  },
  {
    id: "kicad-pcb-sprint",
    title: "48-Hour Power Stage & KiCad PCB Sprint",
    wing: "Oorja Core",
    status: "Proposed Track",
    timing: "Weekend Build",
    summary:
      "Team schematic-to-bench challenge taking a buck-boost or H-bridge driver from layout to waveform verification.",
  },
  {
    id: "spark-alumni-circle",
    title: "SPARK Alumni & GATE / ESE Technical Forum",
    wing: "SPARK",
    status: "Proposed Track",
    timing: "Monthly Circle",
    summary:
      "Peer problem-solving & career mentorship building on BIT Patna EEE milestones (GATE AIR 1 & UPSC ESE AIR 34).",
  },
  {
    id: "simscape-clinic",
    title: "MATLAB & Simscape Transient Simulation Clinic",
    wing: "Oorja Core",
    status: "Open Cycle",
    timing: "Campus Lab Series",
    summary:
      "Modeling three-phase faults, inverter harmonics, and PV curves via BIT Mesra's MATLAB TAH license.",
  },
];

export const TEAM_SLOTS: TeamSlot[] = [
  {
    id: "faculty-ic",
    role: "EEE Dept. In-Charge & Advisory",
    domain: "Dr. Shradha Kishore & BIT Patna EEE Faculty",
    availability: "Faculty Advisor",
    assignee: "Dept. of EEE · BIT Patna",
  },
  {
    id: "lead-power",
    role: "Power & Protection Wing Lead",
    domain: "Smart Grids, Relays & 3-Φ Labs",
    availability: "Open Application",
    assignee: "Cohort Seat Available",
  },
  {
    id: "lead-ev",
    role: "EV & Power Electronics Lead",
    domain: "10 kVA Inverters, Drives & WPT",
    availability: "Open Application",
    assignee: "Cohort Seat Available",
  },
  {
    id: "lead-hil",
    role: "Embedded, HIL & Web Lead",
    domain: "dSPACE DS1104, Firmware & github.com/oorja-club",
    availability: "Lead Track",
    assignee: "Distributed Repo Ownership",
  },
  {
    id: "lead-spark",
    role: "SPARK Coordinator",
    domain: "Solar MPPT, Alumni & GATE/ESE Circles",
    availability: "Open Application",
    assignee: "Cohort Seat Available",
  },
];
