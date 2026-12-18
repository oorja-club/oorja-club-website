import type { ShowcaseEvent } from "@/types/domain";

export const CLUB_EVENTS: ShowcaseEvent[] = [
  {
    id: "spark-conclave",
    tabLabel: "ANNOUNCEMENT // 01",
    title: "SPARK Innovation Showcase & Orientation",
    dateTag: "OPEN NOW",
    subtitle: "Live stage demos, interactive showcases, and campus induction for new makers.",
    highlights: ["Opening Keynote", "Live Prototypes", "All Branches Open"],
    accent: "red",
  },
  {
    id: "design-build-sprint",
    tabLabel: "EVENT // 02",
    title: "48-Hour Creative Idea & Build Fest",
    dateTag: "UPCOMING",
    subtitle: "Weekend sprint uniting teams across BIT Patna to craft and pitch bold concepts.",
    highlights: ["Team Pitches", "Mentor Jury", "Stage Prizes"],
    accent: "gold",
  },
  {
    id: "alumni-horizon",
    tabLabel: "SERIES // 03",
    title: "Alumni Horizon & Founder Talks",
    dateTag: "MONTHLY",
    subtitle: "Candid interactive sessions with accomplished BIT Patna graduates & industry pioneers.",
    highlights: ["Guest Fireside", "Live Q&A", "Campus Mixer"],
    accent: "navy",
  },
];
