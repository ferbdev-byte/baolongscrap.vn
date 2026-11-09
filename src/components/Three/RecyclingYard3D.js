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
    scene.add(box(10.6, 0.35, 6.6, mat(0x5b7a6a), -4, 4.15, -5));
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
