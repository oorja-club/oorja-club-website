export interface ClubSiteConfig {
  clubName: string;
  shortTag: string;
  formalName: string;
  motto: string;
  tagline: string;
  bio: string;
  institute: string;
  address: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  bitPatnaUrl: string;
  clubRepoUrl: string;
}

export interface ShowcaseEvent {
  id: string;
  tabLabel: string;
  title: string;
  dateTag: string;
  subtitle: string;
  highlights: string[];
  accent: "red" | "gold" | "navy" | "void";
}

export interface ShowcasePillar {
  num: "3" | "2" | "1";
  label: string;
  line: string;
}

export interface RsvpInput {
  fullName: string;
  rollNumber: string;
  email: string;
  batchYear: string;
  eventChoice: string;
  note: string;
}
