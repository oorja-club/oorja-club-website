import type { MagazineHighlight } from "@/types/domain";

export const MAGAZINE_EDITION = {
  title: "SPARK, Volume 1",
  subtitle: "Official Club Magazine · Launch Edition",
  launchDate: "30 October 2026",
  venue: "Conference Hall · BIT Patna",
  description:
    "Curating student perspectives on energy, technology, creativity, and campus innovation — unveiled during Oorja's inaugural ceremony.",
  coverImage: "/brand/spark-showcase.webp",
  ctaEmailSubject: "[SPARK Magazine] Request Copy / Contribute to Next Issue",
};

/**
 * Inside-the-issue highlight cards — swap placeholders with actual featured article titles & authors.
 */
export const MAGAZINE_HIGHLIGHTS: MagazineHighlight[] = [
  {
    id: "mag-editorial",
    tag: "ISSUE-01 // FEATURE",
    badge: "INAUGURAL VOL. 1",
    title: "From Idea to Identity: Launching Oorja at BIT Patna",
    summary:
      "Editorial keynote documenting Oorja's founding vision across energy, technology, creativity, and student leadership.",
    meta: "Editorial Desk · Launch Feature",
  },
  {
    id: "mag-tech-placeholder",
    tag: "ISSUE-02 // PLACEHOLDER",
    badge: "ARTICLE SLOT",
    title: "[Featured Technical / Energy Article Title Placeholder]",
    summary:
      "Placeholder slot for a student-authored deep dive, project breakdown, or clean-energy perspective featured in SPARK.",
    meta: "Author Name · Technical Column",
  },
  {
    id: "mag-creative-placeholder",
    tag: "ISSUE-03 // PLACEHOLDER",
    badge: "CREATIVE SLOT",
    title: "[Student Creativity & Campus Showcase Slot Placeholder]",
    summary:
      "Placeholder slot for artwork, photography, event recap spreads, or alumni interviews from the Creativity Wing.",
    meta: "Creativity Wing · Issue Spread",
  },
];
