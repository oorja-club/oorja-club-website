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

export interface ClubBatch {
  id: string;
  name: string;
  subtitle: string;
  status: string;
  order: number;
}

export interface AchievementItem {
  id: string;
  tag: string;
  dateBadge: string;
  title: string;
  summary: string;
  metric: string;
  featured?: boolean;
  tone: "red" | "gold" | "navy";
}

export interface MagazineEditionInfo {
  title: string;
  subtitle: string;
  launchDate: string;
  venue: string;
  description: string;
  coverImage: string;
  ctaEmailSubject: string;
}

export interface MagazineHighlight {
  id: string;
  tag: string;
  badge: string;
  title: string;
  summary: string;
  meta: string;
}

export type ClubWingName =
  | "Executive Team"
  | "Technical & Innovation"
  | "Creativity"
  | "Cultural & Recreational"
  | "Networking & Mentorship"
  | "Finance Team";

export interface ClubMemberProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  wing: ClubWingName;
  batch: string;
  detail: string;
  handle: string;
  photoSrc?: string;
  accent: "red" | "gold" | "blue";
  tier: "core" | "member";
}

export interface ClubMentorProfile {
  id: string;
  name: string;
  role: string;
  detail: string;
}

export interface ClubInquiry {
  id: string;
  name: string;
  contact: string;
  batch: string;
  topic: string;
  message: string;
  status: "new" | "reviewed";
  createdAt: string;
}

export interface ClubDataBundle {
  siteConfig: ClubSiteConfig;
  batches: ClubBatch[];
  achievements: AchievementItem[];
  magazine: {
    edition: MagazineEditionInfo;
    highlights: MagazineHighlight[];
  };
  mentors: ClubMentorProfile[];
  members: ClubMemberProfile[];
}
