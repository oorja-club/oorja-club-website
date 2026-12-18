import type { WingTrack } from "@/types/domain";

/**
 * Technical wings & SPARK initiative.
 * Club leads can add/edit wings here without modifying page layout components.
 */
export const WINGS_CONTENT: WingTrack[] = [
  {
    id: "power-grids",
    code: "WING-01 · GRIDS",
    title: "Power Systems & Smart Protection",
    tagline: "Relay coordination, microgrid fault resilience & high-voltage buses",
    description:
      "Simulates IEEE bus networks, analyzes harmonic transients, and prototypes digital protection relays for resilient microgrids.",
    tags: ["3-Φ Protection", "Relay Logic", "Simscape", "Microgrids"],
    accent: "navy",
  },
  {
    id: "ev-converters",
    code: "WING-02 · EV & DRIVES",
    title: "EV Powertrains, Inverters & WPT",
    tagline: "10 kVA switching converters, motor drives & wireless charging coils",
    description:
      "Builds DC-AC SPWM inverters, traction motor controllers, and inductive wireless power transfer coils aligned with BIT Patna's EV Mission.",
    tags: ["10 kVA Inverter", "SPWM / FOC", "WPT Coils", "BMS Telemetry"],
    accent: "gold",
  },
  {
    id: "hil-embedded",
    code: "WING-03 · HIL & CONTROL",
    title: "Embedded Control, dSPACE & Robotics",
    tagline: "Real-time closed-loop silicon from Simulink to STM32/ESP32",
    description:
      "Connects MATLAB/Simulink control laws directly to real hardware via dSPACE DS1104 HIL benches, LabVIEW, and custom sensor PCBs.",
    tags: ["dSPACE DS1104", "STM32 / ESP32", "KiCad PCB", "Closed-Loop PID"],
    accent: "blue",
  },
];

export const SPARK_WING = {
  badge: "Wing 02 · SPARK",
  sublabel: "UNDER OORJA · LEARN · BUILD · INNOVATE · GROW",
  title: "SPARK — Synergy, Professionalism, Alumni & Sustainable Future",
  tagline: "Synergy · Professionalism · Alumni · Relationships · Knowledge",
  description:
    "Oorja's renewable energy and mentorship wing — uniting 10 kW Solar MPPT builds with GATE/ESE peer circles and industry-alumni bridges.",
  pillars: ["POWER", "INNOVATION", "TECH", "SUSTAINABLE"],
  tags: ["10 kW Solar Sim", "MPPT P&O", "GATE / ESE", "Alumni Bridge"],
};
