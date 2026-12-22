import { DEFAULT_CLUB_DATA } from "./defaultData.ts";
import type {
  ClubBatch,
  ClubMemberProfile,
  ClubMentorProfile,
  ClubWingName,
} from "../types/domain.ts";

export const CLUB_WINGS_LIST: ClubWingName[] = [
  "Executive Team",
  "Technical & Innovation",
  "Creativity",
  "Cultural & Recreational",
  "Networking & Mentorship",
  "Finance Team",
];

export const CLUB_BATCHES_LIST: ClubBatch[] = DEFAULT_CLUB_DATA.batches;

export const CLUB_MENTORS: ClubMentorProfile[] = DEFAULT_CLUB_DATA.mentors;

export const CORE_TEAM_PROFILES: ClubMemberProfile[] =
  DEFAULT_CLUB_DATA.members.filter((m) => m.tier === "core");

export const CLUB_MEMBERS_PROFILES: ClubMemberProfile[] =
  DEFAULT_CLUB_DATA.members.filter((m) => m.tier === "member");

export const ALL_MEMBERS_PROFILES: ClubMemberProfile[] =
  DEFAULT_CLUB_DATA.members;
