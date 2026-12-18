export interface ClubSiteConfig {
  clubName: string;
  shortTag: string;
  formalName: string;
  motto: string;
  institute: string;
  campus: string;
  department: string;
  address: string;
  email: string;
  deptEmail: string;
  githubOrgUrl: string;
  githubRepoUrl: string;
  bitPatnaUrl: string;
  eeeDeptUrl: string;
}

export interface WingTrack {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  accent: "red" | "gold" | "blue" | "navy";
}

export interface ClubProject {
  id: string;
  code: string;
  title: string;
  wing: string;
  status: "Active Build" | "Bench Prototype" | "Open Slot";
  summary: string;
  hardwareStack: string[];
  leadSlot: string;
}

export interface ClubEvent {
  id: string;
  title: string;
  wing: "Oorja Core" | "SPARK";
  status: "Open Cycle" | "Proposed Track";
  timing: string;
  summary: string;
}

export interface TeamSlot {
  id: string;
  role: string;
  domain: string;
  availability: "Open Application" | "Faculty Advisor" | "Lead Track";
  assignee: string;
}

export interface ElectricalRegime {
  id: "three-phase" | "solar-mppt" | "pwm-inverter" | "ev-wireless";
  name: string;
  shortLabel: string;
  subtitle: string;
  labHardware: string;
  unitLabels: {
    primaryLabel: string;
    primaryUnit: string;
    secondaryLabel: string;
    secondaryUnit: string;
    efficiencyLabel: string;
  };
  defaultFreqHz: number;
  defaultLoadPct: number;
  defaultHarmonicPct: number;
  equationNote: string;
}

export interface JoinApplicationInput {
  fullName: string;
  rollNumber: string;
  email: string;
  semester: string;
  primaryWing: string;
  roleInterest: string;
  projectIdea: string;
  experienceLevel: "Beginner / Sem 1-2" | "Intermediate / Sem 3-4" | "Builder / Sem 5-8";
}
