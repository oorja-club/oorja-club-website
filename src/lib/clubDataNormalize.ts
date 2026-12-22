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
    heading: "Announcements",
    subtitle: "Inductions, workshops, and campus notices.",
  },
  achievements: {
    visible: true,
    heading: "Milestones",
    subtitle: "Key launches, builds, and campus moments.",
  },
  magazine: {
    visible: true,
    heading: "SPARK, Volume 1",
    subtitle: "Student writing on energy, tech, and design.",
  },
  coreTeam: {
    visible: true,
    heading: "Core Team",
    subtitle: "Faculty mentors and OORJA ’27 student leads.",
  },
  members: {
    visible: true,
    heading: "Members",
    subtitle: "Filter by batch or wing across campus.",
  },
  connect: {
    visible: true,
    heading: "Connect",
    subtitle: "Follow updates, email the desk, or visit us on campus.",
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
      "Explore",
    footerBlurb:
      incoming?.footerBlurb?.trim() ||
      fallback.footerBlurb ||
      "Patna Off-Campus",
    connectPrimaryHeading:
      incoming?.connectPrimaryHeading?.trim() ||
      fallback.connectPrimaryHeading ||
      "Send a message",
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
