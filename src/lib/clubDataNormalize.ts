import type {
  ClubAnnouncement,
  ClubDataBundle,
  ClubSiteConfig,
  MagazineEditionInfo,
  SectionMetaConfig,
  SiteSectionsConfig,
} from "../types/domain.ts";

export const DEFAULT_SECTION_SETTINGS: SiteSectionsConfig = {
  announcements: {
    visible: true,
    heading: "Announcements & Campus Notices",
    subtitle:
      "Live updates, induction openings, workshop schedules, and official notices published by the Oorja team.",
  },
  achievements: {
    visible: true,
    heading: "Built Around Student Milestones",
    subtitle:
      "From Oorja's formal BIT Patna inauguration with IIC to technical showcases, interdisciplinary workshops, and campus recognition.",
  },
  magazine: {
    visible: true,
    heading: "SPARK, Volume 1",
    subtitle:
      "Official Club Magazine — student writing across energy systems, campus builds, design craft, and inaugural highlights.",
  },
  coreTeam: {
    visible: true,
    heading: "Leadership Guiding Oorja",
    subtitle:
      "Faculty guidance alongside OORJA ’27 student leads and founding presidential mentorship.",
  },
  members: {
    visible: true,
    heading: "Members Organized by Batch",
    subtitle:
      "Explore Oorja's cohorts batch-by-batch, filter across all six wings, or search contributors across campus.",
  },
  connect: {
    visible: true,
    heading: "Stay Connected with Oorja",
    subtitle:
      "Follow event drops, send a note to the club inbox, contribute to SPARK, or visit us at BIT Mesra Patna.",
  },
};

function normalizeSection(
  incoming: Partial<SectionMetaConfig> | undefined,
  fallback: SectionMetaConfig
): SectionMetaConfig {
  return {
    visible: incoming?.visible ?? fallback.visible,
    heading: incoming?.heading?.trim() || fallback.heading,
    subtitle: incoming?.subtitle?.trim() || fallback.subtitle,
  };
}

export function normalizeSiteConfig(
  incoming: Partial<ClubSiteConfig> | undefined,
  fallback: ClubSiteConfig
): ClubSiteConfig {
  const sectionsSrc = incoming?.sections;
  return {
    ...fallback,
    ...incoming,
    heroPrimaryCtaLabel:
      incoming?.heroPrimaryCtaLabel?.trim() ||
      fallback.heroPrimaryCtaLabel ||
      `Follow ${incoming?.instagramHandle || fallback.instagramHandle}`,
    heroSecondaryCtaLabel:
      incoming?.heroSecondaryCtaLabel?.trim() ||
      fallback.heroSecondaryCtaLabel ||
      "Contact Oorja",
    heroExploreLabel:
      incoming?.heroExploreLabel?.trim() ||
      fallback.heroExploreLabel ||
      "Explore Announcements & Showcase",
    footerBlurb:
      incoming?.footerBlurb?.trim() ||
      fallback.footerBlurb ||
      "BIT Mesra — Patna Off-Campus",
    connectPrimaryHeading:
      incoming?.connectPrimaryHeading?.trim() ||
      fallback.connectPrimaryHeading ||
      "Send a Note to Oorja Team",
    connectFormEnabled:
      incoming?.connectFormEnabled ?? fallback.connectFormEnabled ?? true,
    sections: {
      announcements: normalizeSection(
        sectionsSrc?.announcements,
        fallback.sections?.announcements || DEFAULT_SECTION_SETTINGS.announcements
      ),
      achievements: normalizeSection(
        sectionsSrc?.achievements,
        fallback.sections?.achievements || DEFAULT_SECTION_SETTINGS.achievements
      ),
      magazine: normalizeSection(
        sectionsSrc?.magazine,
        fallback.sections?.magazine || DEFAULT_SECTION_SETTINGS.magazine
      ),
      coreTeam: normalizeSection(
        sectionsSrc?.coreTeam,
        fallback.sections?.coreTeam || DEFAULT_SECTION_SETTINGS.coreTeam
      ),
      members: normalizeSection(
        sectionsSrc?.members,
        fallback.sections?.members || DEFAULT_SECTION_SETTINGS.members
      ),
      connect: normalizeSection(
        sectionsSrc?.connect,
        fallback.sections?.connect || DEFAULT_SECTION_SETTINGS.connect
      ),
    },
  };
}

export function normalizeEdition(
  incoming: Partial<MagazineEditionInfo> | undefined,
  fallback: MagazineEditionInfo
): MagazineEditionInfo {
  return {
    ...fallback,
    ...incoming,
    pdfUrl: incoming?.pdfUrl?.trim() || undefined,
    pdfName: incoming?.pdfName?.trim() || undefined,
    pdfSizeBytes:
      typeof incoming?.pdfSizeBytes === "number" && incoming.pdfSizeBytes > 0
        ? incoming.pdfSizeBytes
        : undefined,
    pageCountLabel: incoming?.pageCountLabel?.trim() || undefined,
  };
}

export function normalizeClubBundle(
  raw: Partial<ClubDataBundle>,
  fallback: ClubDataBundle
): ClubDataBundle {
  const announcements: ClubAnnouncement[] = Array.isArray(raw.announcements)
    ? raw.announcements
    : fallback.announcements || [];

  return {
    siteConfig: normalizeSiteConfig(raw.siteConfig, fallback.siteConfig),
    announcements,
    batches: Array.isArray(raw.batches) ? raw.batches : fallback.batches,
    achievements: Array.isArray(raw.achievements)
      ? raw.achievements
      : fallback.achievements,
    magazine: {
      edition: normalizeEdition(raw.magazine?.edition, fallback.magazine.edition),
      highlights: Array.isArray(raw.magazine?.highlights)
        ? raw.magazine.highlights
        : fallback.magazine.highlights,
    },
    mentors: Array.isArray(raw.mentors) ? raw.mentors : fallback.mentors,
    members: Array.isArray(raw.members) ? raw.members : fallback.members,
  };
}
