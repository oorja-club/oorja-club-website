import type { AchievementItem } from "@/types/domain";

/**
 * Achievements & Milestones — displayed first right under the Hero.
 * Replace placeholder entries with verified club awards, workshops, and project wins.
 */
export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: "inaugural-launch",
    tag: "ACH-01 // MILESTONE",
    dateBadge: "30 OCT 2026",
    title: "Oorja Club Inauguration & IIC Association",
    summary:
      "Formally inaugurated at BIT Patna Conference Hall in association with The Institution's Innovation Council alongside the launch of SPARK, Volume 1.",
    metric: "BIT Mesra Patna Flagship",
    featured: true,
    tone: "red",
  },
  {
    id: "innovation-showcase-placeholder",
    tag: "ACH-02 // PLACEHOLDER",
    dateBadge: "MILESTONE TAG",
    title: "[Achievement Title — Technical Showcase / Award]",
    summary:
      "Placeholder card ready for an engineering competition win, prototype demo day milestone, or campus technical exhibition highlight.",
    metric: "Team Recognition · Placeholder",
    tone: "gold",
  },
  {
    id: "workshop-impact-placeholder",
    tag: "ACH-03 // PLACEHOLDER",
    dateBadge: "MILESTONE TAG",
    title: "[Achievement Title — Workshop & Sprint Impact]",
    summary:
      "Placeholder card ready for participant turnout stats, hands-on workshop sessions, or multi-branch collaborative builds.",
    metric: "Student Reach · Placeholder",
    tone: "navy",
  },
  {
    id: "community-honor-placeholder",
    tag: "ACH-04 // PLACEHOLDER",
    dateBadge: "MILESTONE TAG",
    title: "[Achievement Title — Innovation Recognition]",
    summary:
      "Placeholder card ready for inter-college representation, national challenge selection, or alumni mentorship milestone.",
    metric: "Campus Honor · Placeholder",
    tone: "gold",
  },
];
