import * as THREE from "three";
import { remapRange } from "@/engine/scrollMath";

export type PortalSceneId =
  | "hero-discs"
  | "void-core"
  | "stator-launchpad"
  | "window-left"
  | "window-right"
  | "singularity";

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
      color: 0x001840,
      metalness: 0.88,
      roughness: 0.2,
    })
  );
  const disk = new THREE.Mesh(outerGeo, outerMat);
  disk.rotation.x = Math.PI / 2;
  group.add(disk);

  const rimGeo = tracker.track(new THREE.TorusGeometry(1.06, 0.06, 16, 64));
  const rimMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: accentHex,
      metalness: 0.9,
      roughness: 0.15,
      emissive: accentHex,
      emissiveIntensity: 0.26,
    })
  );
  group.add(new THREE.Mesh(rimGeo, rimMat));

  const coilGeo = tracker.track(new THREE.TorusGeometry(0.62, 0.036, 12, 48));
  const coilMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: secondaryHex,
      metalness: 0.9,
      roughness: 0.16,
    })
  );
  const coil = new THREE.Mesh(coilGeo, coilMat);
  coil.position.z = 0.055;
  group.add(coil);

  const hubGeo = tracker.track(new THREE.CylinderGeometry(0.24, 0.24, 0.15, 24));
  const hubMat = tracker.track(
    new THREE.MeshStandardMaterial({
      color: 0xf5f6f8,
      metalness: 0.78,
      roughness: 0.25,
    })
  );
  const hub = new THREE.Mesh(hubGeo, hubMat);
  hub.rotation.x = Math.PI / 2;
  group.add(hub);

  return group;
}

function addStarfield(
  scene: THREE.Scene,
  count: number,
  spreadX: number,
  spreadY: number,
  tracker: DisposableTracker
) {
  const geo = tracker.track(new THREE.BufferGeometry());
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spreadX;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
    pos[i * 3 + 2] = -1.2 - Math.random() * 3.5;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = tracker.track(
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.78,
    })
  );
  const stars = new THREE.Points(geo, mat);
  scene.add(stars);
  return stars;
}

/**
 * Central 3D Portal Registry.
 * Club members can register new Three.js scenes here and mount them via <div data-portal-scene="id" />.
 */
export function createPortalScenes(
  tracker: DisposableTracker
): Map<PortalSceneId, PortalSceneInstance> {
  const scenes = new Map<PortalSceneId, PortalSceneInstance>();

  // 1. HERO DISCS — spread & rotate outward dynamically as user scrolls out of Hero
  {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 2.2, 0.1, 60);
    camera.position.set(0, 0, 8.6);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const key = new THREE.DirectionalLight(0xf8c000, 2.6);
    key.position.set(5, 4, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x1e6bff, 2.3);
    fill.position.set(-5, -2, 4);
    scene.add(fill);
    const redSpot = new THREE.PointLight(0xd80000, 15, 16);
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
        const spread = remapRange(p, 0.45, 0.96, 0, 1.85, true);
        discs.forEach(({ mesh, base }, i) => {
          const dir = i < 2 ? -1 : 1;
          mesh.position.x = base.x + dir * spread * (0.48 + Math.abs(base.x) * 0.28);
          mesh.position.y =
            base.y + Math.sin(time * 1.15 + i * 1.4) * 0.08 + spread * 0.55;
          mesh.position.z = spread * (i % 2 === 0 ? 1.1 : -0.6);
          mesh.rotation.x = base.rx + py * 0.24 + Math.sin(time * 0.9 + i) * 0.08 + spread * 0.35;
          mesh.rotation.y =
            base.ry + px * 0.34 + Math.cos(time * 0.7 + i) * 0.18 + p * 1.85;
        });
      },
    });
  }

  // 2. VOID CORE — Dark problem statement starfield + glowing high-voltage induction rotor
  {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1.3, 0.1, 60);
    camera.position.set(0, 0, 6.2);

    scene.add(new THREE.AmbientLight(0xb8c7e0, 0.9));
    const pGold = new THREE.PointLight(0xf8c000, 28, 16);
    pGold.position.set(3.5, 2.5, 3.5);
    scene.add(pGold);
    const pRed = new THREE.PointLight(0xd80000, 24, 16);
    pRed.position.set(-3.5, -2.2, 3.2);
    scene.add(pRed);
    const pBlue = new THREE.PointLight(0x1e6bff, 22, 16);
    pBlue.position.set(0, 3.5, -2);
    scene.add(pBlue);

    addStarfield(scene, 75, 9, 6, tracker);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const torus = new THREE.Mesh(
      tracker.track(new THREE.TorusGeometry(1.18, 0.28, 22, 72)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0x001840,
          metalness: 0.9,
          roughness: 0.18,
        })
      )
    );
    coreGroup.add(torus);

    const knot = new THREE.Mesh(
      tracker.track(new THREE.TorusKnotGeometry(0.68, 0.075, 96, 12, 2, 3)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0xf8c000,
          emissive: 0xd88c00,
          emissiveIntensity: 0.6,
          metalness: 0.92,
          roughness: 0.15,
        })
      )
    );
    coreGroup.add(knot);

    const cage = new THREE.LineSegments(
      tracker.track(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.9, 1))),
      tracker.track(
        new THREE.LineBasicMaterial({
          color: 0x1e6bff,
          transparent: true,
          opacity: 0.62,
        })
      )
    );
    coreGroup.add(cage);

    scenes.set("void-core", {
      scene,
      camera,
      update: (time, p, px, py) => {
        const scale = remapRange(p, 0.1, 0.85, 0.82, 1.08);
        coreGroup.scale.setScalar(scale);
        coreGroup.rotation.y = time * 0.48 + px * 0.45 + p * 1.8;
        coreGroup.rotation.x = 0.32 + py * 0.28 + Math.sin(time * 0.6) * 0.12;
        knot.rotation.z = -time * 0.72;
        cage.rotation.y = -time * 0.22;
      },
    });
  }

  // 3. STATOR LAUNCHPAD — Scroll-synchronized pylon ignition + stage separation!
  {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.set(0, 0.35, 7.8);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));
    const goldLight = new THREE.PointLight(0xf8c000, 30, 18);
    goldLight.position.set(4, 3, 4);
    scene.add(goldLight);
    const redLight = new THREE.PointLight(0xd80000, 24, 16);
    redLight.position.set(-3.5, -2.5, 4);
    scene.add(redLight);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // Base transmission gantry tower (remains anchored)
    const towerGroup = new THREE.Group();
    assembly.add(towerGroup);

    const mast = new THREE.Mesh(
      tracker.track(new THREE.CylinderGeometry(0.16, 0.36, 3.2, 6)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0x001840,
          metalness: 0.85,
          roughness: 0.25,
        })
      )
    );
    mast.position.y = -0.3;
    towerGroup.add(mast);

    const lattice = new THREE.LineSegments(
      tracker.track(
        new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.42, 0.76, 3.2, 6, 4))
      ),
      tracker.track(new THREE.LineBasicMaterial({ color: 0xd80000 }))
    );
    lattice.position.y = -0.3;
    towerGroup.add(lattice);

    // Detachable upper HV Rotor Stage (separates & ignites on scroll!)
    const rotorStage = new THREE.Group();
    assembly.add(rotorStage);

    const capsule = new THREE.Mesh(
      tracker.track(new THREE.ConeGeometry(0.42, 1.2, 8)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0xf5f6f8,
          metalness: 0.75,
          roughness: 0.2,
        })
      )
    );
    capsule.position.y = 1.45;
    rotorStage.add(capsule);

    const phaseColors = [0xd80000, 0xf8c000, 0x0040b0];
    const rings: THREE.Mesh[] = phaseColors.map((col, i) => {
      const ring = new THREE.Mesh(
        tracker.track(new THREE.TorusGeometry(1.05 + i * 0.26, 0.045, 14, 72)),
        tracker.track(
          new THREE.MeshStandardMaterial({
            color: col,
            emissive: col,
            emissiveIntensity: 0.4,
            metalness: 0.85,
            roughness: 0.18,
          })
        )
      );
      ring.position.y = i * 0.55 - 0.1;
      ring.rotation.x = Math.PI / 2.4;
      rotorStage.add(ring);
      return ring;
    });

    // Plasma spark exhaust cone visible during scroll launch phase
    const plumeMat = tracker.track(
      new THREE.MeshBasicMaterial({
        color: 0xf8c000,
        transparent: true,
        opacity: 0,
      })
    );
    const plume = new THREE.Mesh(
      tracker.track(new THREE.ConeGeometry(0.32, 1.5, 12)),
      plumeMat
    );
    plume.rotation.x = Math.PI;
    plume.position.y = 0.25;
    rotorStage.add(plume);

    scenes.set("stator-launchpad", {
      scene,
      camera,
      update: (time, p, px, py) => {
        const launchLift = remapRange(p, 0.4, 0.92, 0, 2.25, true);
        const ignition = remapRange(p, 0.25, 0.65, 0, 1, true);
        assembly.rotation.z = remapRange(p, 0.14, 0.8, 0.07, -0.32, true);
        assembly.rotation.y = time * 0.55 + px * 0.35;
        assembly.rotation.x = 0.16 + py * 0.18;

        rotorStage.position.y = launchLift;
        plumeMat.opacity = ignition * (0.6 + Math.sin(time * 26) * 0.25);
        plume.scale.setScalar(0.85 + ignition * 0.55);

        rings.forEach((r, idx) => {
          r.rotation.y =
            time * (0.75 + idx * 0.24 + ignition * 0.9) * (idx % 2 === 0 ? 1 : -1);
        });
      },
    });
  }

  // 4 & 5. DUAL PORTAL WINDOWS — Dark beveled starfield frames flanking Tesla quote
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

    addStarfield(scene, 70, 7, 4.5, tracker);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    const ring = new THREE.Mesh(
      tracker.track(new THREE.TorusGeometry(1.18, 0.065, 16, 72)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0xf8c000 : 0xd80000,
          emissive: idx === 0 ? 0xf8c000 : 0xd80000,
          emissiveIntensity: 0.52,
        })
      )
    );
    orbGroup.add(ring);

    const core = new THREE.Mesh(
      tracker.track(new THREE.IcosahedronGeometry(0.7, 1)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0x001840,
          metalness: 0.9,
          roughness: 0.18,
        })
      )
    );
    orbGroup.add(core);

    const wire = new THREE.LineSegments(
      tracker.track(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.86, 1))),
      tracker.track(new THREE.LineBasicMaterial({ color: 0x1e6bff }))
    );
    orbGroup.add(wire);

    scenes.set(id, {
      scene,
      camera,
      update: (time, p, px, py) => {
        orbGroup.rotation.y = time * (idx === 0 ? 0.58 : -0.58) + px * 0.4 + p * 1.2;
        orbGroup.rotation.x = 0.25 + py * 0.25 + Math.sin(time * 0.8 + idx) * 0.15;
        ring.rotation.x = time * 0.48;
      },
    });
  });

  // 6. ELECTROMAGNETIC SINGULARITY — PortalGL's Figure-8 Black Hole Finale in Oorja R-Y-B Plasma
  {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1.8, 0.1, 80);
    camera.position.set(0, 0, 7.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const coreLight = new THREE.PointLight(0xf8c000, 32, 20);
    coreLight.position.set(0, 0, 2);
    scene.add(coreLight);

    const stars = addStarfield(scene, 140, 14, 8, tracker);

    const plasmaGroup = new THREE.Group();
    scene.add(plasmaGroup);

    const voidSphere = new THREE.Mesh(
      tracker.track(new THREE.SphereGeometry(0.85, 32, 32)),
      tracker.track(new THREE.MeshBasicMaterial({ color: 0x020612 }))
    );
    plasmaGroup.add(voidSphere);

    const outerCorona = new THREE.Mesh(
      tracker.track(new THREE.TorusKnotGeometry(1.42, 0.09, 140, 16, 2, 3)),
      tracker.track(
        new THREE.MeshStandardMaterial({
          color: 0xf8c000,
          emissive: 0xf8c000,
          emissiveIntensity: 0.72,
          metalness: 0.8,
          roughness: 0.18,
        })
      )
    );
    plasmaGroup.add(outerCorona);

    const equatorialDisk = new THREE.Mesh(
      tracker.track(new THREE.TorusGeometry(2.15, 0.04, 16, 96)),
      tracker.track(
        new THREE.MeshBasicMaterial({
          color: 0xd80000,
          transparent: true,
          opacity: 0.85,
        })
      )
    );
    equatorialDisk.rotation.x = Math.PI / 2.25;
    plasmaGroup.add(equatorialDisk);

    const polarArc = new THREE.Mesh(
      tracker.track(new THREE.TorusGeometry(1.75, 0.03, 14, 84)),
      tracker.track(
        new THREE.MeshBasicMaterial({
          color: 0x1e6bff,
          transparent: true,
          opacity: 0.8,
        })
      )
    );
    polarArc.rotation.y = Math.PI / 3;
    plasmaGroup.add(polarArc);

    scenes.set("singularity", {
      scene,
      camera,
      update: (time, p, px, py) => {
        const zoom = remapRange(p, 0.1, 0.85, 8.8, 5.1);
        camera.position.z = zoom;
        plasmaGroup.rotation.y = time * 0.42 + px * 0.3;
        plasmaGroup.rotation.x = 0.22 + py * 0.2;
        outerCorona.rotation.z = time * 0.35;
        equatorialDisk.rotation.z = -time * 0.55;
        polarArc.rotation.x = time * 0.48;
        stars.rotation.z = time * 0.03;
      },
    });
  }

  return scenes;
}
