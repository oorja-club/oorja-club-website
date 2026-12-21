import { PortalStageClient } from "@/engine/PortalStageClient";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <>
      <PortalStageClient />
      <HeroSection />
    </>
  );
}
