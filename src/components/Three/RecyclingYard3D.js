'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const NEON = 0x3dff8f;
const BG = 0x06100b;
const BALE_COLORS = [0x9a7350, 0x7c8a96, 0x3b82f6, 0xd4d4d8, 0x65a30d];

const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.75, ...extra });
const glow = (intensity = 1) =>
  new THREE.MeshStandardMaterial({ color: NEON, emissive: NEON, emissiveIntensity: intensity });

function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

function wheel(x, z) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12), mat(0x111111));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, 0.38, z);
  mesh.castShadow = true;
  return mesh;
}

function buildTruck() {
  const truck = new THREE.Group();
  truck.add(box(4.4, 0.3, 1.4, mat(0x1f2937), 0, 0.5, 0));
  truck.add(box(1.4, 1.5, 1.6, mat(0x22c55e), 1.6, 1.4, 0)); // cab
  truck.add(box(0.1, 0.6, 1.3, mat(0x0b1d2e, { emissive: 0x0e3a5c }), 2.31, 1.7, 0)); // windscreen
  truck.add(box(3, 1.7, 1.7, mat(0xe5e7eb), -0.6, 1.5, 0)); // cargo box
  truck.add(box(3.02, 0.25, 1.72, glow(0.8), -0.6, 1.3, 0)); // neon stripe
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3c4, emissiveIntensity: 1.5 });
  truck.add(box(0.06, 0.18, 0.3, lamp, 2.31, 0.85, 0.55), box(0.06, 0.18, 0.3, lamp, 2.31, 0.85, -0.55));
  truck.add(box(0.3, 0.1, 1.2, new THREE.MeshStandardMaterial({ color: 0xff9f1a, emissive: 0xff9f1a }), 1.6, 2.2, 0)); // beacon bar
  truck.add(box(0.15, 0.9, 0.15, mat(0x6b7280), 2.0, 2.45, 0.6)); // exhaust stack
  const wheels = [wheel(1.5, 0.75), wheel(1.5, -0.75), wheel(-1.4, 0.75), wheel(-1.4, -0.75)];
  wheels.forEach((w) => truck.add(w));
  return { truck, wheels };
}

function buildForklift() {
  const forklift = new THREE.Group();
  forklift.add(box(1.4, 0.8, 1, mat(0xf97316), 0, 0.6, 0));
  forklift.add(box(0.5, 0.9, 0.9, mat(0x1f2937), -0.3, 1.4, 0)); // seat cage
  forklift.add(box(0.12, 2.4, 0.8, mat(0x374151), 0.75, 1.2, 0)); // mast
  [0.35, -0.35].forEach((z) => forklift.add(wheel(0.45, z * 1.6)));
  [0.35, -0.35].forEach((z) => forklift.add(wheel(-0.45, z * 1.6)));
  const lift = new THREE.Group();
  lift.add(box(1, 0.08, 0.15, mat(0x9ca3af), 1.3, 0, 0.25));
  lift.add(box(1, 0.08, 0.15, mat(0x9ca3af), 1.3, 0, -0.25));
  lift.add(box(0.8, 0.7, 0.8, mat(BALE_COLORS[0]), 1.3, 0.4, 0)); // carried bale
  forklift.add(lift);
  return { forklift, lift };
}

/** Procedural low-poly recycling yard: truck loop, forklift, conveyor, sorted bales. */
export default function RecyclingYard3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSmall, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the card keeps its gradient background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1 : 1.5));
    renderer.setClearColor(BG, 1);
    renderer.shadowMap.enabled = !isSmall;
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(BG, 22, 45);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

    // Lights
    scene.add(new THREE.HemisphereLight(0xe0fff0, 0x1a2e24, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(8, 16, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 });
    scene.add(sun);
    const neonLight = new THREE.PointLight(NEON, 25, 14);
    neonLight.position.set(-4, 4, 0);
    scene.add(neonLight);

    // Ground + grid
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), mat(0x15261d));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(60, 60, NEON, NEON);
    grid.material.transparent = true;
    grid.material.opacity = 0.12;
    grid.position.y = 0.01;
    scene.add(grid);

    // Warehouse (front face at z = -2)
    const wall = mat(0x3a5246);
    scene.add(box(10, 4, 6, wall, -4, 2, -5));
    // Gable roof: two tilted halves, solar panels on the front slope, triangles closing the ends
    const roofMat = mat(0x5b7a6a);
    const solar = mat(0x1e3a8a, { roughness: 0.3, metalness: 0.6, emissive: 0x0b1f4d });
    [1, -1].forEach((side) => {
      const half = box(10.6, 0.25, 3.7, roofMat, -4, 4.8, -5 + side * 1.65);
      half.rotation.x = side * 0.45;
      if (side === 1) {
        for (let i = 0; i < 6; i++) half.add(box(1.4, 0.06, 2.4, solar, -4.2 + i * 1.7, 0.16, 0));
      }
      scene.add(half);
    });
    const gable = new THREE.Shape([new THREE.Vector2(-3, 0), new THREE.Vector2(3, 0), new THREE.Vector2(0, 1.5)]);
    [-9, 1].forEach((x) => {
      const end = new THREE.Mesh(new THREE.ShapeGeometry(gable), mat(0x3a5246, { side: THREE.DoubleSide }));
      end.rotation.y = Math.PI / 2;
      end.position.set(x, 4, -5);
      scene.add(end);
    });
    const windowMat = mat(0x9fffd0, { emissive: 0x5cffb0, emissiveIntensity: 0.35 });
    [-6.8, -5, -3.2].forEach((z) => scene.add(box(0.08, 0.8, 1.2, windowMat, 1.02, 2.6, z)));
    scene.add(box(10.4, 0.12, 0.08, glow(1.2), -4, 4.0, -1.68));
    scene.add(box(2.2, 2.6, 0.1, mat(0x050807), -6.5, 1.3, -1.96)); // doors
    scene.add(box(2.2, 2.6, 0.1, mat(0x050807), -1.5, 1.3, -1.96));
    scene.add(box(3, 0.7, 0.1, glow(0.9), -4, 3.2, -1.9)); // sign

    // Sorting bays with bales
    const concrete = mat(0x4b5563);
    [3.5, 5.9, 8.3].forEach((x, bay) => {
      scene.add(box(2.3, 1.3, 0.25, concrete, x, 0.65, -4));
      scene.add(box(0.25, 1.3, 2.2, concrete, x - 1.15, 0.65, -3));
      if (bay === 2) scene.add(box(0.25, 1.3, 2.2, concrete, x + 1.15, 0.65, -3));
      const color = BALE_COLORS[(bay + 1) % BALE_COLORS.length];
      for (let i = 0; i < 6; i++) {
        const layer = Math.floor(i / 4);
        scene.add(
          box(0.8, 0.7, 0.8, mat(color), x - 0.45 + (i % 2) * 0.9, 0.35 + layer * 0.72,
            -3.5 + (Math.floor(i / 2) % 2) * 0.9)
        );
      }
    });

    // Conveyor rising into the warehouse
    const conveyor = new THREE.Group();
    conveyor.position.set(-6, 0.9, -0.2);
    conveyor.rotation.y = Math.PI / 2; // local +x points to world -z
    const belt = new THREE.Group();
    belt.rotation.z = 0.28;
    belt.add(box(4.4, 0.18, 0.9, mat(0x111827)));
    belt.add(box(4.4, 0.06, 0.06, glow(1), 0, 0.12, 0.45));
    belt.add(box(4.4, 0.06, 0.06, glow(1), 0, 0.12, -0.45));
    const items = Array.from({ length: 5 }, (_, i) => {
      const item = box(0.35, 0.3, 0.35, mat(BALE_COLORS[i % BALE_COLORS.length]), 0, 0.25, 0);
      belt.add(item);
      return item;
    });
    conveyor.add(belt, box(0.2, 0.9, 0.2, concrete, -1.5, -0.45, 0), box(0.2, 1.8, 0.2, concrete, 1.5, 0, 0));
    scene.add(conveyor);

    const { truck, wheels } = buildTruck();
    scene.add(truck);
    const { forklift, lift } = buildForklift();
    forklift.position.z = -0.8;
    scene.add(forklift);

    // Perimeter fence (gap at the front-right gate)
    const steel = mat(0x6b7280, { metalness: 0.5, roughness: 0.5 });
    const fence = [
      [-11, -9, 11, -9], [-11, -9, -11, 8.5], [11, -9, 11, 3], [-11, 8.5, 6, 8.5],
    ];
    fence.forEach(([x1, z1, x2, z2]) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const rail = box(len, 0.08, 0.08, steel, (x1 + x2) / 2, 1.1, (z1 + z2) / 2);
      rail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      scene.add(rail);
      for (let s = 0; s <= len; s += 2) {
        const k = s / len;
        scene.add(box(0.1, 1.2, 0.1, steel, x1 + (x2 - x1) * k, 0.6, z1 + (z2 - z1) * k));
      }
    });

    // Trees outside the fence
    const leaf = mat(0x15803d);
    const trunk = mat(0x5b3a1e);
    [[-13, -6], [-13, 2], [-12.5, 7], [-6, -11], [1, -11.5], [7, -11], [13, -6], [13, 0], [-2, 11], [9, 10.5]].forEach(
      ([x, z], i) => {
        const s = 0.8 + (i % 3) * 0.25;
        scene.add(box(0.3, 1.2 * s, 0.3, trunk, x, 0.6 * s, z));
        const crown = new THREE.Mesh(new THREE.ConeGeometry(1.1 * s, 2.6 * s, 7), leaf);
        crown.position.set(x, 2.4 * s, z);
        crown.castShadow = true;
        scene.add(crown);
      }
    );

    // Yard light poles with neon heads
    [[-10.5, 7.8], [10.5, -8.5], [-10.5, -8.5], [10.5, 2.5]].forEach(([x, z]) => {
      scene.add(box(0.15, 5, 0.15, steel, x, 2.5, z));
      scene.add(box(0.7, 0.15, 0.4, glow(1.5), x, 5, z));
    });

    // Open-top skip containers holding mixed scrap
    const skipMat = mat(0x15803d, { metalness: 0.3 });
    [[-2.6, 0.1], [-0.4, 0.1]].forEach(([x, z], i) => {
      scene.add(box(1.9, 1, 1.2, skipMat, x, 0.5, z));
      scene.add(box(1.7, 0.1, 1.0, mat(0x0b0f0d), x, 0.96, z));
      for (let k = 0; k < 6; k++) {
        const bit = box(0.3, 0.2, 0.25, mat(BALE_COLORS[(k + i) % BALE_COLORS.length]),
          x - 0.6 + (k % 3) * 0.6, 1.05, z - 0.25 + Math.floor(k / 3) * 0.5);
        bit.rotation.y = k;
        scene.add(bit);
      }
    });

    // Scrap metal pile with a magnet crane over it
    const pileGeos = [new THREE.DodecahedronGeometry(0.45, 0), new THREE.TetrahedronGeometry(0.55, 0)];
    for (let i = 0; i < 36; i++) {
      const piece = new THREE.Mesh(pileGeos[i % 2], mat([0x8b8f96, 0x9a5b2e, 0x5f6b73, 0xb45309][i % 4], { metalness: 0.6, roughness: 0.5 }));
      const r = Math.random() * 1.8;
      const ang = Math.random() * Math.PI * 2;
      piece.position.set(-8.3 + Math.cos(ang) * r, 0.3 + (1.8 - r) * 0.6, 4 + Math.sin(ang) * r);
      piece.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      piece.castShadow = true;
      scene.add(piece);
    }
    const crane = new THREE.Group();
    crane.position.set(-8.6, 0, 0.6);
    crane.add(box(1.6, 0.6, 1.6, mat(0xeab308), 0, 0.3, 0), box(0.4, 4.6, 0.4, mat(0xeab308), 0, 2.9, 0));
    const arm = new THREE.Group();
    arm.position.y = 5.1;
    arm.add(box(4.2, 0.3, 0.3, mat(0xeab308), 1.7, 0, 0));
    const cable = box(0.04, 1, 0.04, mat(0x111111), 3.4, -0.5, 0);
    const magnet = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.25, 16), mat(0x374151, { metalness: 0.7 }));
    magnet.position.set(3.4, -1, 0);
    magnet.add(box(0.95, 0.04, 0.95, glow(0.6), 0, -0.14, 0));
    arm.add(cable, magnet);
    crane.add(arm);
    scene.add(crane);

    // Workers in hi-vis vests and hard hats
    const vest = mat(0xf97316);
    const skin = mat(0xd6a77a);
    const hat = mat(0xfacc15);
    const makeWorker = () => {
      const w = new THREE.Group();
      w.add(box(0.15, 0.6, 0.15, mat(0x1e293b), 0, 0.3, 0.1), box(0.15, 0.6, 0.15, mat(0x1e293b), 0, 0.3, -0.1));
      w.add(box(0.3, 0.6, 0.45, vest, 0, 0.9, 0));
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skin);
      head.position.y = 1.35;
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), hat);
      helmet.position.y = 1.4;
      w.add(head, helmet);
      w.traverse((o) => (o.castShadow = true));
      scene.add(w);
      return w;
    };
    const workers = [
      { w: makeWorker(), path: (t) => [3 + Math.sin(t * 0.4) * 2, -1.6] , dir: (t) => Math.cos(t * 0.4) },
      { w: makeWorker(), path: () => [-4.2, -1.2], dir: () => 0 },
      { w: makeWorker(), path: (t) => [-6.8, 2.2 + Math.sin(t * 0.3) * 1.2], dir: (t) => Math.cos(t * 0.3) * 2 },
      { w: makeWorker(), path: () => [7.6, 0.6], dir: () => 2 },
    ];

    // Recycling sparks rising over the bays
    const sparkCount = isSmall ? 60 : 140;
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos.set([Math.random() * 20 - 10, Math.random() * 8, Math.random() * 14 - 7], i * 3);
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparks = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        color: NEON, size: 0.08, transparent: true, opacity: 0.8,
        blending: THREE.AdditiveBlending, depthWrite: false,
      })
    );
    scene.add(sparks);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Portrait cards need a wider framing to keep the yard in view
      camera.fov = camera.aspect < 1 ? 46 : 36;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(4); // static frame must be redrawn after a resize
    });
    ro.observe(mount);
    resize();

    const pointer = new THREE.Vector2();
    const smooth = new THREE.Vector2();
    const onPointer = (e) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const render = (t) => {
      // Truck drives an ellipse around the yard
      const a = t * 0.25;
      const [rx, rz, cx, cz] = [5.5, 2.4, 0.5, 3.4];
      truck.position.set(cx + rx * Math.cos(a), 0, cz + rz * Math.sin(a));
      truck.rotation.y = -Math.atan2(rz * Math.cos(a), -rx * Math.sin(a));
      wheels.forEach((w) => (w.rotation.y = -a * 6));

      // Forklift shuttles between bays and the loading lane
      const f = Math.sin(t * 0.5);
      forklift.position.x = 5 + f * 2.4;
      forklift.rotation.y = Math.cos(t * 0.5) > 0 ? 0 : Math.PI;
      lift.position.y = 0.4 + (Math.sin(t * 1.2) + 1) * 0.35;

      items.forEach((item, i) => (item.position.x = ((t * 0.6 + i * 0.9) % 4.4) - 2.2));

      // Crane swings over the pile and dips the magnet
      arm.rotation.y = -1.1 + Math.sin(t * 0.3) * 0.5;
      const drop = 1.6 + Math.sin(t * 0.9) * 1.2;
      magnet.position.y = -drop;
      cable.scale.y = drop;
      cable.position.y = -drop / 2;

      workers.forEach(({ w, path, dir }) => {
        const [x, z] = path(t);
        w.position.set(x, 0, z);
        w.rotation.y = dir(t);
      });

      const p = sparkGeo.attributes.position.array;
      for (let i = 1; i < p.length; i += 3) p[i] = p[i] > 8 ? 0 : p[i] + 0.015;
      sparkGeo.attributes.position.needsUpdate = true;

      smooth.lerp(pointer, 0.04);
      const orbit = 0.75 + Math.sin(t * 0.08) * 0.3 + smooth.x * 0.25;
      camera.position.set(Math.sin(orbit) * 17, 10 - smooth.y * 1.5, Math.cos(orbit) * 17);
      camera.lookAt(0, 0.6, -0.5);
      renderer.render(scene, camera);
    };

    let frame = 0;
    let running = false;
    let visible = true;
    const clock = new THREE.Clock();
    const tick = () => {
      render(clock.getElapsedTime());
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const shouldRun = visible && !document.hidden && !reduceMotion;
      if (shouldRun && !running) {
        running = true;
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(mount);
    document.addEventListener('visibilitychange', sync);
    if (reduceMotion) render(4);
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Mô hình 3D bãi tái chế Bảo Long: xe tải thu gom, xe nâng, băng chuyền và các ô phân loại phế liệu"
      className="absolute inset-0 bg-gradient-to-b from-[#0b1d14] to-[#06100b]"
    />
  );
}
