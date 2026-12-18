import type { ClubProject } from "@/types/domain";

/**
 * Hardware builds & open project slots.
 * Assign a project row to a member team by updating `leadSlot` and `status`.
 */
export const CLUB_PROJECTS: ClubProject[] = [
  {
    id: "resonant-ev-pad",
    code: "PRJ-01",
    title: "Inductive Wireless EV Charger Bench",
    wing: "EV Powertrains & WPT",
    status: "Active Build",
    summary:
      "High-frequency resonant coil coupling prototype echoing BIT Patna EEE's ₹1.50 Cr ANRF EV Mission research.",
    hardwareStack: ["85 kHz Inverter", "Litz Planar Coil", "DSO Capture"],
    leadSlot: "Open Member Lead · Track 01",
  },
  {
    id: "spwm-three-phase",
    code: "PRJ-02",
    title: "Closed-Loop 3-Phase SPWM Motor Inverter",
    wing: "Power Systems & Smart Protection",
    status: "Bench Prototype",
    summary:
      "Dead-time-compensated MOSFET/IGBT switching bridge with real-time THD monitoring on the 10 kVA rack.",
    hardwareStack: ["STM32 Timer PWM", "Gate Drivers", "Hall Current Sense"],
    leadSlot: "Open Member Lead · Track 02",
  },
  {
    id: "mppt-microgrid",
    code: "PRJ-03",
    title: "Dynamic Solar MPPT & Microgrid Relay Node",
    wing: "SPARK Sustainability",
    status: "Active Build",
    summary:
      "Perturb-and-Observe boost converter validated on BIT Patna's 10 kW Solar Simulator and 1 kW PV microgrid.",
    hardwareStack: ["10 kW Solar Sim", "DC-DC Boost", "ESP32 Telemetry"],
    leadSlot: "Open Member Lead · Track 03",
  },
  {
    id: "dspace-hil-rig",
    code: "PRJ-04",
    title: "Real-Time dSPACE DS1104 Control Sandbox",
    wing: "Embedded Control & Robotics",
    status: "Open Slot",
    summary:
      "Rapid-prototyped state-space controller bridging MATLAB/Simulink models straight to actuator loads.",
    hardwareStack: ["dSPACE DS1104", "MATLAB Simscape", "Encoder Feedback"],
    leadSlot: "Recruiting Hardware Builders",
  },
];
