import { PortalStageClient } from "@/engine/PortalStageClient";
import { HeroSection } from "@/components/sections/HeroSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { MagazineSection } from "@/components/sections/MagazineSection";
import { CoreTeamSection } from "@/components/sections/CoreTeamSection";
import { MembersSection } from "@/components/sections/MembersSection";
import { ConnectSection } from "@/components/sections/ConnectSection";

export default function HomePage() {
  return (
    <>
      <PortalStageClient />
      <HeroSection />
      <AchievementsSection />
      <MagazineSection />
      <CoreTeamSection />
      <MembersSection />
      <ConnectSection />
    </>
  );
}
