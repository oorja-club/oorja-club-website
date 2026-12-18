"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";

interface ElectromagneticCoreProps {
  onWebGLFallback?: () => void;
}

export function ElectromagneticCore({ onWebGLFallback }: ElectromagneticCoreProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [manualPaused, setManualPaused] = useState<boolean | null>(null);
  const isPaused = manualPaused ?? Boolean(prefersReduced);
  const pausedRef = useRef(isPaused);
  const resetFlagRef = useRef(false);

  const [frequencyDisplay, setFrequencyDisplay] = useState("50.00");

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLFallback?.();
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Lighting tailored to copper-amber windings + cyan arc emissions
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambientLight);

    const cyanKey = new THREE.PointLight(0x00f0ff, 26, 20);
    cyanKey.position.set(4.2, 3.2, 4.5);
    scene.add(cyanKey);

    const amberRim = new THREE.PointLight(0xffb800, 22, 18);
    amberRim.position.set(-4.5, -2.5, 3.2);
    scene.add(amberRim);

    // 1. Inner laminated silicon-steel rotor armature
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0e1629,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0x052838,
      emissiveIntensity: 0.7,
    });
    const rotorCore = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(rotorCore);

    // Precision cyan wireframe cage over rotor
    const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.24, 1));
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.72,
    });
    const rotorCage = new THREE.LineSegments(cageGeo, cageMat);
    rootGroup.add(rotorCage);

    // Inner copper-gold stator coil ring
    const coilGeo = new THREE.TorusKnotGeometry(0.76, 0.085, 110, 14, 2, 3);
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0xffb800,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0x7c4a00,
      emissiveIntensity: 0.55,
    });
    const copperWinding = new THREE.Mesh(coilGeo, coilMat);
    rootGroup.add(copperWinding);

    // 2. Three 120-degree RYB Phase Stator Rings (Red, Amber/Gold, Cyan/Blue)
    const phaseSpecs = [
      { color: 0xff3b5c, tiltX: Math.PI / 3.2, tiltY: 0.2, radius: 2.08 },
      { color: 0xffb800, tiltX: -Math.PI / 3.2, tiltY: Math.PI / 3, radius: 2.22 },
      { color: 0x00f0ff, tiltX: Math.PI / 6, tiltY: -Math.PI / 3, radius: 2.36 },
    ];

    const phaseRings: THREE.Mesh[] = [];
    const chargeBeacons: { mesh: THREE.Mesh; ringIndex: number; speed: number; offset: number }[] =
      [];

    const disposables: Array<{ dispose: () => void }> = [
      coreGeo,
      coreMat,
      cageGeo,
      cageMat,
      coilGeo,
      coilMat,
    ];

    phaseSpecs.forEach((spec, idx) => {
      const ringGeo = new THREE.TorusGeometry(spec.radius, 0.022, 14, 108);
      const ringMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.65,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.set(spec.tiltX, spec.tiltY, 0);
      rootGroup.add(ringMesh);
      phaseRings.push(ringMesh);
      disposables.push(ringGeo, ringMat);

      // Two high-energy charge packets orbiting each phase ring
      for (let k = 0; k < 2; k++) {
        const dotGeo = new THREE.SphereGeometry(0.068, 12, 12);
        const dotMat = new THREE.MeshBasicMaterial({ color: spec.color });
        const dotMesh = new THREE.Mesh(dotGeo, dotMat);
        ringMesh.add(dotMesh);
        chargeBeacons.push({
          mesh: dotMesh,
          ringIndex: idx,
          speed: 1.55 + idx * 0.22,
          offset: k * Math.PI + idx * 0.9,
        });
        disposables.push(dotGeo, dotMat);
      }
    });

    // 3. Outer subtle magnetic flux particle cloud
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.55 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
    });
    const fluxCloud = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(fluxCloud);
    disposables.push(particleGeo, particleMat);

    // Cursor magnetic tilt target
    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      targetRotY = nx * 0.35;
      targetRotX = -ny * 0.24;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize & offscreen visibility observer
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    let rafId = 0;
    let simTime = 0;
    let lastTimestamp = performance.now();
    let frameCounter = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (resetFlagRef.current) {
        simTime = 0;
        rootGroup.rotation.set(0, 0, 0);
        targetRotX = 0;
        targetRotY = 0;
        resetFlagRef.current = false;
      }

      if (!isVisible || document.hidden) return;

      if (!pausedRef.current) {
        simTime += dt;
        rotorCore.rotation.y = simTime * 0.48;
        rotorCore.rotation.x = simTime * 0.22;
        rotorCage.rotation.copy(rotorCore.rotation);

        copperWinding.rotation.y = -simTime * 0.72;
        copperWinding.rotation.z = simTime * 0.35;

        fluxCloud.rotation.y = simTime * 0.09;

        phaseRings.forEach((ring, idx) => {
          ring.rotation.z = simTime * (0.28 + idx * 0.08) * (idx % 2 === 0 ? 1 : -1);
        });

        chargeBeacons.forEach((beacon) => {
          const r = phaseSpecs[beacon.ringIndex].radius;
          const angle = simTime * beacon.speed + beacon.offset;
          beacon.mesh.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
        });

        frameCounter++;
        if (frameCounter % 24 === 0) {
          const drift = (50 + Math.sin(simTime * 1.4) * 0.03).toFixed(2);
          setFrequencyDisplay(drift);
        }
      }

      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.06;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.06;

      renderer.render(scene, camera);
    };

    // Initial render guarantees visibility even if paused via reduced-motion
    chargeBeacons.forEach((beacon) => {
      const r = phaseSpecs[beacon.ringIndex].radius;
      beacon.mesh.position.set(Math.cos(beacon.offset) * r, Math.sin(beacon.offset) * r, 0);
    });
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      io.disconnect();
      ro.disconnect();
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    };
  }, [onWebGLFallback]);

  const togglePause = () => {
    const next = !isPaused;
    pausedRef.current = next;
    setManualPaused(next);
  };

  const resetCore = () => {
    resetFlagRef.current = true;
    setFrequencyDisplay("50.00");
  };

  return (
    <div className="relative h-[380px] w-full sm:h-[440px] lg:h-[520px]">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D three-phase electromagnetic stator-rotor model"
      />

      {/* Precision Telemetry HUD */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-obsidian/80 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan tabular-nums">
            <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
            {frequencyDisplay} Hz
          </span>
          <span className="hidden sm:inline font-mono text-xs text-muted tabular-nums">
            415 V · 3-Φ RYB
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? "Resume electromagnetic core rotation" : "Pause electromagnetic core rotation"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-white/12 bg-panel text-photon transition-colors hover:border-cyan/45 hover:text-cyan touch-manipulation"
          >
            {isPaused ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={resetCore}
            aria-label="Reset rotor phase alignment"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-white/12 bg-panel text-photon transition-colors hover:border-amber/45 hover:text-amber touch-manipulation"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
