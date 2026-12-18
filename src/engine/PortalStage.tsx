"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { elementScrollProgress, lerp } from "@/engine/scrollMath";
import {
  createPortalScenes,
  type DisposableTracker,
  type PortalSceneId,
} from "@/scenes/portalScenes";

/**
 * Single-Context Scissor-Tracked Three.js Renderer.
 * Mirrors PortalGL's core architecture: one WebGL context renders every
 * `[data-portal-scene]` element strictly inside its DOM bounding rectangle.
 */
export function PortalStage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setScissorTest(true);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = "";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    document.documentElement.dataset.portalWebgl = "ready";

    const disposables: Array<{ dispose: () => void }> = [];
    const tracker: DisposableTracker = {
      track: (resource) => {
        disposables.push(resource);
        return resource;
      },
    };
    const scenes = createPortalScenes(tracker);

    // Smooth per-portal damped scroll values prevent abrupt step snaps
    const smoothedProgress = new Map<PortalSceneId, number>();

    let pointerX = 0;
    let pointerY = 0;
    let smoothPx = 0;
    let smoothPy = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let simTime = 0;
    let lastTs = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!prefersReduced) {
        simTime += dt;
      }

      const damp = prefersReduced ? 1 : Math.min(1, 1 - Math.exp(-8 * dt));
      smoothPx = lerp(smoothPx, pointerX, damp);
      smoothPy = lerp(smoothPy, pointerY, damp);

      const canvasH = window.innerHeight;
      const canvasW = window.innerWidth;

      renderer.setScissorTest(false);
      renderer.clear();
      renderer.setScissorTest(true);

      const portals = document.querySelectorAll<HTMLElement>("[data-portal-scene]");
      portals.forEach((el) => {
        const sceneId = el.dataset.portalScene as PortalSceneId | undefined;
        if (!sceneId) return;
        const entry = scenes.get(sceneId);
        if (!entry) return;

        const rect = el.getBoundingClientRect();
        if (
          rect.width <= 0 ||
          rect.height <= 0 ||
          rect.bottom <= 0 ||
          rect.top >= canvasH ||
          rect.right <= 0 ||
          rect.left >= canvasW
        ) {
          return;
        }

        const clampedLeft = Math.max(0, Math.floor(rect.left));
        const clampedRight = Math.min(canvasW, Math.ceil(rect.right));
        const clampedTop = Math.max(0, Math.floor(rect.top));
        const clampedBottom = Math.min(canvasH, Math.ceil(rect.bottom));

        const scissorW = clampedRight - clampedLeft;
        const scissorH = clampedBottom - clampedTop;
        if (scissorW <= 2 || scissorH <= 2) return;

        const rawProgress = elementScrollProgress(rect.top, rect.height, canvasH);
        const prevProgress = smoothedProgress.get(sceneId) ?? rawProgress;
        const smoothProgress = lerp(prevProgress, rawProgress, damp);
        smoothedProgress.set(sceneId, smoothProgress);

        entry.camera.aspect = rect.width / rect.height;
        entry.camera.updateProjectionMatrix();
        entry.update(simTime, smoothProgress, smoothPx, smoothPy);

        const viewportY = canvasH - rect.bottom;
        const scissorY = canvasH - clampedBottom;
        renderer.setViewport(rect.left, viewportY, rect.width, rect.height);
        renderer.setScissor(clampedLeft, scissorY, scissorW, scissorH);
        renderer.render(entry.scene, entry.camera);
      });

      if (!prefersReduced && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    if (!prefersReduced) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.portalWebgl;
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [prefersReduced]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
