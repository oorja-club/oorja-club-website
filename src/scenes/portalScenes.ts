import * as THREE from "three";
import { remapRange } from "@/engine/scrollMath";

export type PortalSceneId = "hero-discs";

export interface PortalSceneInstance {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (time: number, scrollProgress: number, px: number, py: number) => void;
}

export interface DisposableTracker {
  track: <T extends { dispose: () => void }>(resource: T) => T;
}

function buildInductionDisc(
  accentHex: number,
  secondaryHex: number,
  tracker: DisposableTracker
) {
  const group = new THREE.Group();

  const outerGeo = tracker.track(new THREE.CylinderGeometry(1.06, 1.06, 0.09, 48));
  const outerMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: 0x0a2b63,
      metalness: 0.35,
      roughness: 0.42,
    })
  );
  const disk = new THREE.Mesh(outerGeo, outerMat);
  disk.rotation.x = Math.PI / 2;
  group.add(disk);

  const rimGeo = tracker.track(new THREE.TorusGeometry(1.06, 0.065, 16, 64));
  const rimMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: accentHex,
      metalness: 0.25,
      roughness: 0.28,
      emissive: accentHex,
      emissiveIntensity: 0.32,
    })
  );
  group.add(new THREE.Mesh(rimGeo, rimMat));

  const coilGeo = tracker.track(new THREE.TorusGeometry(0.62, 0.04, 12, 48));
  const coilMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: secondaryHex,
      metalness: 0.3,
      roughness: 0.28,
      emissive: secondaryHex,
      emissiveIntensity: 0.16,
    })
  );
  const coil = new THREE.Mesh(coilGeo, coilMat);
  coil.position.z = 0.055;
  group.add(coil);

  const hubGeo = tracker.track(new THREE.CylinderGeometry(0.24, 0.24, 0.15, 24));
  const hubMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: 0xf5f6f8,
      metalness: 0.18,
      roughness: 0.32,
    })
  );
  const hub = new THREE.Mesh(hubGeo, hubMat);
  hub.rotation.x = Math.PI / 2;
  group.add(hub);

  return group;
}

/**
 * Central 3D Portal Registry — currently hosting the Hero Orbital Discs stage
 * as subsequent showcase sections are added one by one.
 */
export function createPortalScenes(
  tracker: DisposableTracker
): Map<PortalSceneId, PortalSceneInstance> {
  const scenes = new Map<PortalSceneId, PortalSceneInstance>();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 2.2, 0.1, 60);
  camera.position.set(0, 0, 8.6);

  scene.add(new THREE.AmbientLight(0xffffff, 2.0));
  const key = new THREE.DirectionalLight(0xfff4d6, 2.2);
  key.position.set(4, 5, 8);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9ec5ff, 1.8);
  fill.position.set(-5, -2, 6);
  scene.add(fill);
  const redSpot = new THREE.PointLight(0xd80000, 10, 16);
  redSpot.position.set(0, 2, 4);
  scene.add(redSpot);

  const specs = [
    { x: -3.2, y: -0.08, rx: 0.44, ry: 0.55, a: 0xd80000, b: 0xf8c000 },
    { x: -1.1, y: 0.16, rx: 0.34, ry: -0.24, a: 0xf8c000, b: 0x0040b0 },
    { x: 1.1, y: -0.04, rx: 0.4, ry: 0.28, a: 0x0040b0, b: 0xf8c000 },
    { x: 3.2, y: 0.12, rx: 0.46, ry: -0.46, a: 0xd80000, b: 0x1e6bff },
  ];
  const discs = specs.map((s) => {
    const d = buildInductionDisc(s.a, s.b, tracker);
    d.position.set(s.x, s.y, 0);
    d.rotation.set(s.rx, s.ry, 0);
    scene.add(d);
    return { mesh: d, base: s };
  });

  scenes.set("hero-discs", {
    scene,
    camera,
    update: (time, p, px, py) => {
      const spread = remapRange(p, 0.45, 0.96, 0, 1.55, true);
      const compactMobile = camera.aspect < 1.7;
      const mobilePositions = [
        { x: -1.6, y: 0.92 },
        { x: 1.6, y: 0.92 },
        { x: -1.6, y: -0.92 },
        { x: 1.6, y: -0.92 },
      ];
      discs.forEach(({ mesh, base }, i) => {
        const home = compactMobile ? mobilePositions[i] : { x: base.x, y: base.y };
        const dir = compactMobile ? (i % 2 === 0 ? -1 : 1) : i < 2 ? -1 : 1;
        const scale = compactMobile ? 0.72 : 1;
        mesh.scale.setScalar(scale);
        mesh.position.x = home.x + dir * spread * (compactMobile ? 0.36 : 0.42 + Math.abs(base.x) * 0.24);
        mesh.position.y =
          home.y + Math.sin(time * 1.15 + i * 1.4) * 0.07 + spread * (compactMobile ? 0.24 : 0.45);
        mesh.position.z = spread * (i % 2 === 0 ? 0.85 : -0.45);
        mesh.rotation.x =
          base.rx + py * 0.24 + Math.sin(time * 0.9 + i) * 0.08 + spread * 0.35;
        mesh.rotation.y =
          base.ry + px * 0.34 + Math.cos(time * 0.7 + i) * 0.18 + p * 1.85;
      });
    },
  });

  return scenes;
}
