import { PortalStageClient } from "@/engine/PortalStageClient";
import { StickyCommandPill } from "@/components/layout/StickyCommandPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { VoidStatementBand } from "@/components/transitions/VoidStatementBand";
import { TearMaskTransition } from "@/components/transitions/TearMaskTransition";
import { LaunchpadSequenceBand } from "@/components/transitions/LaunchpadSequenceBand";
import { StageApertureBand } from "@/components/transitions/StageApertureBand";
import { HorizontalTrackBand } from "@/components/transitions/HorizontalTrackBand";
import { TrapezoidPortalBand } from "@/components/transitions/TrapezoidPortalBand";
import { HorizonSingularityBand } from "@/components/transitions/HorizonSingularityBand";

export default function HomePage() {
  return (
    <>
      <PortalStageClient />
      <StickyCommandPill />

      {/* 1. Studio Light Hero + Zoom/Rise Choreography + 4 Floating 3-Φ Discs */}
      <HeroSection />

      {/* 2. Dark Void Statement + Synced 3D Induction Rotor */}
      <VoidStatementBand />

      {/* 3. Scroll-Driven Jagged R-Y-B Tear Wipe (Void -> Blueprint Grid) */}
      <TearMaskTransition />

      {/* 4. Sticky 3-2-1 Chevron Stepper + Branch Trace + Tilting Launchpad Canvas 01 */}
      <LaunchpadSequenceBand />

      {/* 5. Dual Counter-Rotating Stator Aperture Watermark */}
      <StageApertureBand />

      {/* 6. Sticky Desktop Horizontal Scroll Track (SPARK, Wings, Hardware Manifest) */}
      <HorizontalTrackBand />

      {/* 7. 3-Panel Slanted Trapezoid Aperture + Tesla Quote */}
      <TrapezoidPortalBand />

      {/* 8. Curved Electric Horizon + Signal-Red HUD + Plasma Singularity Finale */}
      <HorizonSingularityBand />
    </>
  );
}
