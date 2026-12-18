import type { Metadata } from "next";
import { PortalStageClient } from "@/engine/PortalStageClient";
import { StickyCommandPill } from "@/components/layout/StickyCommandPill";
import { TracksShowcase } from "@/components/interactive/TracksShowcase";

export const metadata: Metadata = {
  title: "Hardware Tracks & 3-Phase Signal Bench",
  description:
    "Explore Oorja EEE hardware tracks, live scissored 3D lab assemblies, and the interactive 3-phase signal & power bench.",
};

export default function TracksPage() {
  return (
    <div className="relative min-h-screen bg-void pt-24 pb-20 text-photon">
      <PortalStageClient />
      <StickyCommandPill />
      <TracksShowcase />
    </div>
  );
}
