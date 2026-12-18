"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

type PortalSceneId =
  | "hero-discs"
  | "void-core"
  | "stator-launchpad"
  | "window-left"
  | "window-right";

interface SceneEntry {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (time: number, progress: number, pointerX: number, pointerY: number) => void;
}

export function PortalWebGLStage() {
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
    const scenes = new Map<PortalSceneId, SceneEntry>();

    // Helper: create copper-stator iridescent ring disc (Oorja logo palette: Navy, Gold, Red, Cobalt)
    const buildInductionDisc = (accentHex: number, secondaryHex: number) => {
      const group = new THREE.Group();

      const outerGeo = new THREE.CylinderGeometry(1.05, 1.05, 0.08, 48, 1, false);
      const outerMat = new THREE.MeshStandardMaterial({
        color: 0x001840,
        metalness: 0.86,
        roughness: 0.22,
      });
      const disk = new THREE.Mesh(outerGeo, outerMat);
      disk.rotation.x = Math.PI / 2;
      group.add(disk);

      const rimGeo = new THREE.TorusGeometry(1.05, 0.055, 14, 64);
      const rimMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        metalness: 0.9,
        roughness: 0.16,
        emissive: accentHex,
        emissiveIntensity: 0.22,
      });
      const rim = new THREE.Mesh(rimGeo, rimMat);
      group.add(rim);

      const innerCoilGeo = new THREE.TorusGeometry(0.62, 0.035, 12, 48);
      const innerCoilMat = new THREE.MeshStandardMaterial({
        color: secondaryHex,
        metalness: 0.88,
        roughness: 0.18,
      });
      const innerCoil = new THREE.Mesh(innerCoilGeo, innerCoilMat);
      innerCoil.position.z = 0.05;
      group.add(innerCoil);

      const hubGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24);
      const hubMat = new THREE.MeshStandardMaterial({
        color: 0xf5f6f8,
        metalness: 0.75,
        roughness: 0.28,
      });
      const hub = new THREE.Mesh(hubGeo, hubMat);
      hub.rotation.x = Math.PI / 2;
      group.add(hub);

      disposables.push(
        outerGeo,
        outerMat,
        rimGeo,
        rimMat,
        innerCoilGeo,
        innerCoilMat,
        hubGeo,
        hubMat
      );
      return group;
    };

    // 1. HERO DISCS (4 floating 3-phase copper/ferrite induction discs across bottom of Hero)
    {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 2.2, 0.1, 60);
      camera.position.set(0, 0, 8.6);

      scene.add(new THREE.AmbientLight(0xffffff, 1.35));
      const key = new THREE.DirectionalLight(0xf8c000, 2.6);
      key.position.set(5, 4, 6);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0x1e6bff, 2.2);
      fill.position.set(-5, -2, 4);
      scene.add(fill);
      const redSpot = new THREE.PointLight(0xd80000, 14, 14);
      redSpot.position.set(0, 2, 4);
      scene.add(redSpot);

      const specs = [
        { x: -3.2, y: -0.1, rx: 0.45, ry: 0.55, a: 0xd80000, b: 0xf8c000 },
        { x: -1.1, y: 0.15, rx: 0.35, ry: -0.25, a: 0xf8c000, b: 0x0040b0 },
        { x: 1.1, y: -0.05, rx: 0.42, ry: 0.28, a: 0x0040b0, b: 0xf8c000 },
        { x: 3.2, y: 0.12, rx: 0.48, ry: -0.48, a: 0xd80000, b: 0x1e6bff },
      ];
      const discs = specs.map((s) => {
        const d = buildInductionDisc(s.a, s.b);
        d.position.set(s.x, s.y, 0);
        d.rotation.set(s.rx, s.ry, 0);
        scene.add(d);
        return { mesh: d, base: s };
      });

      scenes.set("hero-discs", {
        scene,
        camera,
        update: (time, progress, px, py) => {
          discs.forEach(({ mesh, base }, i) => {
            mesh.rotation.x = base.rx + py * 0.22 + Math.sin(time * 0.9 + i) * 0.08;
            mesh.rotation.y =
              base.ry + px * 0.32 + Math.cos(time * 0.7 + i * 1.1) * 0.18 + progress * 0.8;
            mesh.position.y = base.y + Math.sin(time * 1.1 + i * 1.5) * 0.08;
          });
        },
      });
    }

    // 2. VOID CORE (Dark problem statement central glowing 3-phase induction rotor)
    {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1.3, 0.1, 60);
      camera.position.set(0, 0, 6.2);

      scene.add(new THREE.AmbientLight(0xb8c7e0, 0.9));
      const pGold = new THREE.PointLight(0xf8c000, 26, 16);
      pGold.position.set(3.5, 2.5, 3.5);
      scene.add(pGold);
      const pRed = new THREE.PointLight(0xd80000, 22, 16);
      pRed.position.set(-3.5, -2.2, 3.2);
      scene.add(pRed);
      const pBlue = new THREE.PointLight(0x1e6bff, 22, 16);
      pBlue.position.set(0, 3.5, -2);
      scene.add(pBlue);

      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      const torusGeo = new THREE.TorusGeometry(1.18, 0.28, 22, 72);
      const torusMat = new THREE.MeshStandardMaterial({
        color: 0x001840,
        metalness: 0.9,
        roughness: 0.18,
      });
      const torus = new THREE.Mesh(torusGeo, torusMat);
      coreGroup.add(torus);

      const arcGeo = new THREE.TorusKnotGeometry(0.68, 0.07, 96, 12, 2, 3);
      const arcMat = new THREE.MeshStandardMaterial({
        color: 0xf8c000,
        emissive: 0xd88c00,
        emissiveIntensity: 0.55,
        metalness: 0.92,
        roughness: 0.16,
      });
      const knot = new THREE.Mesh(arcGeo, arcMat);
      coreGroup.add(knot);

      const wireGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.85, 1));
      const wireMat = new THREE.LineBasicMaterial({
        color: 0x1e6bff,
        transparent: true,
        opacity: 0.55,
      });
      const cage = new THREE.LineSegments(wireGeo, wireMat);
      coreGroup.add(cage);

      disposables.push(torusGeo, torusMat, arcGeo, arcMat, wireGeo, wireMat);

      scenes.set("void-core", {
        scene,
        camera,
        update: (time, progress, px, py) => {
          coreGroup.rotation.y = time * 0.45 + px * 0.45 + progress * 1.4;
          coreGroup.rotation.x = 0.35 + py * 0.28 + Math.sin(time * 0.6) * 0.12;
          knot.rotation.z = -time * 0.7;
          cage.rotation.y = -time * 0.2;
        },
      });
    }

    // 3. STATOR LAUNCHPAD ("Every red frame on this page is a plain div": 3D HV Pylon + Stator Assembly)
    {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
      camera.position.set(0, 0.3, 7.6);

      scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const goldLight = new THREE.PointLight(0xf8c000, 28, 18);
      goldLight.position.set(4, 3, 4);
      scene.add(goldLight);
      const redLight = new THREE.PointLight(0xd80000, 22, 16);
      redLight.position.set(-3.5, -2.5, 4);
      scene.add(redLight);

      const assembly = new THREE.Group();
      scene.add(assembly);

      // Vertical transmission lattice shaft + 3 insulator rings
      const mastGeo = new THREE.CylinderGeometry(0.16, 0.36, 3.6, 6);
      const mastMat = new THREE.MeshStandardMaterial({
        color: 0x001840,
        metalness: 0.85,
        roughness: 0.25,
      });
      const mast = new THREE.Mesh(mastGeo, mastMat);
      assembly.add(mast);

      const cageGeo = new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.45, 0.78, 3.6, 6, 4));
      const cageMat = new THREE.LineBasicMaterial({ color: 0xd80000 });
      const lattice = new THREE.LineSegments(cageGeo, cageMat);
      assembly.add(lattice);

      const phaseColors = [0xd80000, 0xf8c000, 0x0040b0];
      const rings: THREE.Mesh[] = [];
      phaseColors.forEach((col, i) => {
        const rg = new THREE.TorusGeometry(1.12 + i * 0.26, 0.04, 14, 72);
        const rm = new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 0.32,
          metalness: 0.85,
          roughness: 0.2,
        });
        const ring = new THREE.Mesh(rg, rm);
        ring.position.y = (i - 1) * 0.75;
        ring.rotation.x = Math.PI / 2.4;
        assembly.add(ring);
        rings.push(ring);
        disposables.push(rg, rm);
      });

      disposables.push(mastGeo, mastMat, cageGeo, cageMat);

      scenes.set("stator-launchpad", {
        scene,
        camera,
        update: (time, progress, px, py) => {
          // Scroll-driven dynamic tilt & energization matching PortalGL launchpad motion
          assembly.rotation.z = (progress - 0.45) * 0.42;
          assembly.rotation.y = time * 0.52 + px * 0.4;
          assembly.rotation.x = 0.18 + py * 0.2;
          rings.forEach((r, idx) => {
            r.rotation.y = time * (0.65 + idx * 0.2) * (idx % 2 === 0 ? 1 : -1);
          });
        },
      });
    }

    // 4 & 5. DUAL PORTAL WINDOWS (High-Voltage Corona Lenses + Starfield Sparks)
    (["window-left", "window-right"] as const).forEach((id, idx) => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1.3, 0.1, 60);
      camera.position.set(0, 0, 5.2);

      scene.add(new THREE.AmbientLight(0xdbeafe, 0.9));
      const key = new THREE.PointLight(idx === 0 ? 0xf8c000 : 0xd80000, 28, 16);
      key.position.set(2.5, 2.5, 3);
      scene.add(key);
      const sec = new THREE.PointLight(0x1e6bff, 24, 16);
      sec.position.set(-2.5, -2, 3);
      scene.add(sec);

      // Subtle flux stars inside dark portal window
      const starGeo = new THREE.BufferGeometry();
      const starPos = new Float32Array(70 * 3);
      for (let i = 0; i < 70; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 7;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
        starPos[i * 3 + 2] = -1.5 - Math.random() * 2;
      }
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.055,
        transparent: true,
        opacity: 0.75,
      });
      scene.add(new THREE.Points(starGeo, starMat));

      const orbGroup = new THREE.Group();
      scene.add(orbGroup);

      const g1 = new THREE.TorusGeometry(1.18, 0.065, 16, 72);
      const m1 = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0xf8c000 : 0xd80000,
        emissive: idx === 0 ? 0xf8c000 : 0xd80000,
        emissiveIntensity: 0.5,
      });
      const r1 = new THREE.Mesh(g1, m1);
      orbGroup.add(r1);

      const g2 = new THREE.IcosahedronGeometry(0.7, 1);
      const m2 = new THREE.MeshStandardMaterial({
        color: 0x001840,
        metalness: 0.9,
        roughness: 0.18,
      });
      const core = new THREE.Mesh(g2, m2);
      orbGroup.add(core);

      const ew = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.86, 1));
      const em = new THREE.LineBasicMaterial({ color: 0x1e6bff });
      const wire = new THREE.LineSegments(ew, em);
      orbGroup.add(wire);

      disposables.push(starGeo, starMat, g1, m1, g2, m2, ew, em);

      scenes.set(id, {
        scene,
        camera,
        update: (time, progress, px, py) => {
          orbGroup.rotation.y = time * (idx === 0 ? 0.55 : -0.55) + px * 0.4 + progress;
          orbGroup.rotation.x = 0.25 + py * 0.25 + Math.sin(time * 0.8 + idx) * 0.15;
          r1.rotation.x = time * 0.45;
        },
      });
    });

    let pointerX = 0;
    let pointerY = 0;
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

    const renderAllPortals = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!prefersReduced) {
        simTime += dt;
      }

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

        const viewportY = canvasH - rect.bottom;
        const scissorY = canvasH - clampedBottom;

        entry.camera.aspect = rect.width / rect.height;
        entry.camera.updateProjectionMatrix();

        const scrollProgress = Math.max(
          0,
          Math.min(1, (canvasH - rect.top) / (canvasH + rect.height))
        );
        entry.update(simTime, scrollProgress, pointerX, pointerY);

        renderer.setViewport(rect.left, viewportY, rect.width, rect.height);
        renderer.setScissor(clampedLeft, scissorY, scissorW, scissorH);
        renderer.render(entry.scene, entry.camera);
      });

      if (!prefersReduced && !document.hidden) {
        rafId = requestAnimationFrame(renderAllPortals);
      }
    };

    renderAllPortals(performance.now());
    if (!prefersReduced) {
      rafId = requestAnimationFrame(renderAllPortals);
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
