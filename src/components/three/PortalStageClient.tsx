"use client";

import dynamic from "next/dynamic";
import React, { Component } from "react";

const PortalWebGLStage = dynamic(
  () =>
    import("@/components/three/PortalWebGLStage").then(
      (mod) => mod.PortalWebGLStage
    ),
  { ssr: false }
);

class StageErrorBoundary extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function PortalStageClient() {
  return (
    <StageErrorBoundary>
      <PortalWebGLStage />
    </StageErrorBoundary>
  );
}
