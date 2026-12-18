export type CourseCategory =
  | "FS"
  | "GE"
  | "PC"
  | "PE"
  | "OE"
  | "GS"
  | "HSS"
  | "MC";

export interface CourseItem {
  code: string;
  title: string;
  category: CourseCategory;
  credits: number;
  lectures: number;
  tutorials: number;
  practicals: number;
}

export interface SemesterPlan {
  semesterNumber: number;
  roman: string;
  label: string;
  year: number;
  totalCredits: number;
  focusDomain: string;
  oorjaBridge: string;
  courses: CourseItem[];
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  email: string;
  phone?: string;
  joined?: string;
  areasOfInterest: string[];
  focusHighlight: string;
}

export interface LabFacility {
  id: string;
  name: string;
  tier: "Flagship Research" | "Teaching & Core";
  hardwareTag: string;
  summary: string;
  capabilities: string[];
  oorjaUseCase: string;
}

export interface ClubDivision {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  stackTags: string[];
  labLink: string;
  accentHex: string;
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

export interface ClubCycleEvent {
  id: string;
  code: string;
  title: string;
  wing: "Oorja Core" | "SPARK" | "EEE Dept";
  status: "Open Cycle" | "Department Event" | "Proposed Track";
  scheduleLabel: string;
  summary: string;
  targetAudience: string;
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
