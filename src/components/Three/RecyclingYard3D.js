'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const NEON = 0x3dff8f;
const V2 = (x, y) => new THREE.Vector2(x, y);

/* ---------------- procedural textures (no image files) ---------------- */

function canvasTexture(w, h, draw, repeat = [1, 1]) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}

function speckle(g, w, h, base, count, strength = 0.18) {
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * strength})`;
    const s = 1 + Math.random() * 2;
    g.fillRect(Math.random() * w, Math.random() * h, s, s);
  }
}

function makeTextures() {
  const corrugated = (base, light, dark) =>
    canvasTexture(128, 128, (g, w, h) => {
      for (let x = 0; x < w; x += 16) {
        const grad = g.createLinearGradient(x, 0, x + 16, 0);
        grad.addColorStop(0, light);
        grad.addColorStop(0.5, dark);
        grad.addColorStop(1, light);
        g.fillStyle = grad;
        g.fillRect(x, 0, 16, h);
      }
      g.globalAlpha = 0.25;
      speckle(g, w, h, base, 600, 0.25);
      g.globalAlpha = 1;
    });

  const bale = (base, fiber) =>
    canvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        g.strokeStyle = fiber[i % fiber.length];
        g.globalAlpha = 0.35 + Math.random() * 0.5;
        g.lineWidth = 1 + Math.random() * 3;
        const x = Math.random() * w;
        const y = Math.random() * h;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 8);
        g.stroke();
      }
      g.globalAlpha = 1;
      g.fillStyle = '#1b1b1b';
      g.fillRect(0, h * 0.28, w, 5);
      g.fillRect(0, h * 0.68, w, 5);
    });

  return {
    sky: canvasTexture(4, 256, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#05120c');
      grad.addColorStop(0.5, '#123629');
      grad.addColorStop(0.8, '#4c7560');
      grad.addColorStop(1, '#e7b07a');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    }),
    grass: canvasTexture(256, 256, (g, w, h) => {
      g.fillStyle = '#2c4f26';
      g.fillRect(0, 0, w, h);
      const greens = ['#3b6b2f', '#244220', '#4a7d36', '#1d371a'];
      for (let i = 0; i < 4000; i++) {
        g.strokeStyle = greens[i % 4];
        g.globalAlpha = 0.6;
        const x = Math.random() * w;
        const y = Math.random() * h;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (Math.random() - 0.5) * 3, y - 3 - Math.random() * 4);
        g.stroke();
      }
    }, [24, 24]),
    concrete: canvasTexture(256, 256, (g, w, h) => {
      speckle(g, w, h, '#8a8f88', 6000, 0.22);
      g.fillStyle = 'rgba(40,30,20,0.08)';
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.arc(Math.random() * w, Math.random() * h, 20 + Math.random() * 40, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = 'rgba(0,0,0,0.35)';
      g.lineWidth = 3;
      g.strokeRect(0, 0, w, h);
    }, [6, 5]),
    asphalt: canvasTexture(256, 256, (g, w, h) => speckle(g, w, h, '#2a2c2e', 9000, 0.3), [0.35, 0.35]),
    block: canvasTexture(128, 128, (g, w, h) => speckle(g, w, h, '#9a9c96', 2500, 0.25)),
    wall: corrugated('#8fa79a', '#a9bfb3', '#71877c'),
    roof: corrugated('#5d6f68', '#71847c', '#46564f'),
    door: canvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = '#9aa3a8';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,0.35)';
      for (let y = 0; y < h; y += 10) g.fillRect(0, y, w, 2);
    }),
    solar: canvasTexture(128, 128, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#16336b');
      grad.addColorStop(1, '#0a1c40');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#8fa9d6';
      g.lineWidth = 2;
      for (let i = 0; i <= w; i += 32) {
        g.beginPath();
        g.moveTo(i, 0);
        g.lineTo(i, h);
        g.moveTo(0, i);
        g.lineTo(w, i);
        g.stroke();
      }
    }, [3, 2]),
    cargo: canvasTexture(512, 256, (g, w, h) => {
      g.fillStyle = '#eef1ee';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#15803d';
      g.fillRect(0, 175, w, 50);
      g.fillStyle = '#3dff8f';
      g.fillRect(0, 170, w, 5);
      g.fillStyle = '#14532d';
      g.font = 'bold 72px sans-serif';
      g.fillText('BẢO LONG', 34, 105);
      g.font = 'bold 30px sans-serif';
      g.fillText('SCRAP · TÁI CHẾ XANH', 38, 148);
      g.fillStyle = '#ffffff';
      g.font = 'bold 28px sans-serif';
      g.fillText('087.678.9252', 38, 211);
    }),
    sign: canvasTexture(512, 128, (g, w, h) => {
      g.fillStyle = '#04140b';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#3dff8f';
      g.shadowColor = '#3dff8f';
      g.shadowBlur = 18;
      g.font = 'bold 62px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('BẢO LONG SCRAP', w / 2, h / 2);
    }),
    vest: canvasTexture(64, 128, (g, w, h) => {
      g.fillStyle = '#f97316';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#e5e7eb';
      g.fillRect(0, h * 0.5, w, 10);
      g.fillRect(0, h * 0.72, w, 10);
    }),
    chain: (() => {
      const t = canvasTexture(64, 64, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.strokeStyle = '#b8bec4';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(w, h);
        g.moveTo(w, 0);
        g.lineTo(0, h);
        g.stroke();
      });
      return t;
    })(),
    smoke: canvasTexture(64, 64, (g, w, h) => {
      const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      grad.addColorStop(0, 'rgba(255,255,255,0.9)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    }),
    bales: [
      bale('#a37b52', ['#7a5634', '#c79a6a', '#5e4128']), // cardboard
      bale('#8b939b', ['#5f676f', '#c2c8ce', '#3f464d']), // metal
      bale('#4f7fbf', ['#e5e7eb', '#d64545', '#2f5a91', '#f2c94c']), // plastic
      bale('#e4e1d6', ['#b9b4a4', '#ffffff', '#8c8778']), // paper
    ],
  };
}

/* ---------------- geometry helpers ---------------- */

const geoCache = new Map();
function rounded(w, h, d, r) {
  const radius = Math.min(r ?? Math.min(w, h, d) * 0.18, 0.12, Math.min(w, h, d) / 2 - 0.002);
  const key = `${w}|${h}|${d}|${radius}`;
  if (!geoCache.has(key)) geoCache.set(key, new RoundedBoxGeometry(w, h, d, 2, radius));
  return geoCache.get(key);
}
function mesh(geometry, material, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent?.add(m);
  return m;
}
const rbox = (w, h, d, mat, x, y, z, parent, r) => mesh(rounded(w, h, d, r), mat, x, y, z, parent);
const cyl = (rt, rb, h, seg, mat, x, y, z, parent) =>
  mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, parent);

function makeMaterials(tx) {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  return {
    paintGreen: new THREE.MeshPhysicalMaterial({ color: 0x1f9d4c, metalness: 0.3, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
    paintYellow: new THREE.MeshPhysicalMaterial({ color: 0xe8b10c, metalness: 0.3, roughness: 0.4, clearcoat: 0.6 }),
    paintOrange: new THREE.MeshPhysicalMaterial({ color: 0xf26b12, metalness: 0.3, roughness: 0.4, clearcoat: 0.6 }),
    white: std({ color: 0xe9ece9, roughness: 0.5, metalness: 0.2 }),
    cargoSide: std({ map: tx.cargo, roughness: 0.5, metalness: 0.2 }),
    dark: std({ color: 0x1e2226, roughness: 0.6, metalness: 0.5 }),
    steel: std({ color: 0xa3a9ae, roughness: 0.35, metalness: 0.9 }),
    chrome: std({ color: 0xdfe3e6, roughness: 0.12, metalness: 1 }),
    rubber: std({ color: 0x161616, roughness: 0.95 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x1d3340, roughness: 0.05, metalness: 0.3, envMapIntensity: 1.6, clearcoat: 1 }),
    headlight: std({ color: 0xffffff, emissive: 0xfff1c4, emissiveIntensity: 2.2 }),
    beacon: std({ color: 0xff9f1a, emissive: 0xff8a00, emissiveIntensity: 2 }),
    neon: std({ color: NEON, emissive: NEON, emissiveIntensity: 1.6 }),
    lamp: std({ color: 0xffffff, emissive: 0xffe2b0, emissiveIntensity: 2.5 }),
    window: std({ color: 0xffe9bf, emissive: 0xffd58a, emissiveIntensity: 0.9, roughness: 0.2 }),
    wall: std({ map: tx.wall, roughness: 0.55, metalness: 0.45 }),
    roof: std({ map: tx.roof, roughness: 0.5, metalness: 0.55 }),
    door: std({ map: tx.door, roughness: 0.5, metalness: 0.5 }),
    solar: std({ map: tx.solar, roughness: 0.18, metalness: 0.6 }),
    sign: std({ map: tx.sign, emissiveMap: tx.sign, emissive: 0xffffff, emissiveIntensity: 1.4 }),
    block: std({ map: tx.block, roughness: 0.9 }),
    rubberBelt: std({ color: 0x232629, roughness: 0.85 }),
    bales: tx.bales.map((map) => std({ map, roughness: 0.9 })),
    rust: std({ color: 0x8a4b2a, roughness: 0.75, metalness: 0.6 }),
    copper: std({ color: 0xb8733d, roughness: 0.3, metalness: 1 }),
    darkSteel: std({ color: 0x5b636a, roughness: 0.45, metalness: 0.85 }),
    vest: std({ map: tx.vest, roughness: 0.7 }),
    pants: std({ color: 0x1f2f4a, roughness: 0.85 }),
    skin: std({ color: 0xc99a72, roughness: 0.7 }),
    hat: new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.3, clearcoat: 1 }),
    bark: std({ color: 0x4b3424, roughness: 0.95 }),
    leaves: [0x2f6b2a, 0x3d7d33, 0x285c25].map((color) => std({ color, roughness: 0.85 })),
    skipGreen: std({ color: 0x1d6b3a, roughness: 0.55, metalness: 0.5 }),
  };
}

/* ---------------- props ---------------- */

function makeWheel(m, r, w, parent, x, z) {
  const hub = new THREE.Group();
  hub.position.set(x, r, z);
  const spin = new THREE.Group();
  spin.rotation.x = Math.PI / 2;
  hub.add(spin);
  cyl(r, r, w, 28, m.rubber, 0, 0, 0, spin);
  cyl(r * 0.62, r * 0.62, w + 0.02, 20, m.steel, 0, 0, 0, spin);
  cyl(r * 0.2, r * 0.2, w + 0.06, 10, m.chrome, 0, 0, 0, spin);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    cyl(0.03, 0.03, w + 0.05, 6, m.dark, Math.cos(a) * r * 0.4, 0, Math.sin(a) * r * 0.4, spin);
  }
  parent.add(hub);
  return spin;
}

function buildTruck(m) {
  const truck = new THREE.Group();
  const body = new THREE.Group();
  truck.add(body);
  const spins = [];

  rbox(4.7, 0.22, 1.1, m.dark, -0.1, 0.66, 0, body); // chassis rails

  // Cab: side profile with a raked windscreen, extruded across the width
  const profile = new THREE.Shape([V2(0, 0), V2(1.55, 0), V2(1.6, 0.8), V2(1.32, 1.55), V2(0.05, 1.62), V2(0, 1.6)]);
  const cabGeo = new THREE.ExtrudeGeometry(profile, {
    depth: 1.62, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3,
  });
  cabGeo.translate(0, 0, -0.81);
  const cab = mesh(cabGeo, m.paintGreen, 1.0, 0.72, 0, body);
  const slope = Math.atan2(0.28, 0.75);
  const windscreen = rbox(0.03, 0.74, 1.46, m.glass, 1.495, 1.19, 0, cab, 0.012);
  windscreen.rotation.z = slope;
  [0.89, -0.89].forEach((z) => rbox(0.85, 0.55, 0.02, m.glass, 0.75, 1.15, z, cab, 0.009));
  rbox(0.05, 0.42, 1.0, m.dark, 1.66, 0.38, 0, cab); // grille
  [0.62, -0.62].forEach((z) => rbox(0.05, 0.16, 0.3, m.headlight, 1.67, 0.3, z, cab, 0.02));
  rbox(0.25, 0.28, 1.84, m.dark, 2.72, 0.78, 0, body); // bumper
  [1.0, -1.0].forEach((z) => {
    rbox(0.35, 0.04, 0.04, m.dark, 2.3, 2.0, z * 0.95, body);
    rbox(0.06, 0.32, 0.16, m.dark, 2.45, 1.9, z * 1.08, body);
  });
  const beacon = rbox(0.22, 0.1, 0.9, m.beacon, 1.65, 2.46, 0, body);
  cyl(0.06, 0.06, 1.05, 12, m.chrome, 0.92, 1.95, 0.72, body); // exhaust stack
  const tank = cyl(0.2, 0.2, 0.8, 16, m.steel, 0.55, 0.62, 0.72, body);
  tank.rotation.z = Math.PI / 2;

  // Compactor body with livery on both long sides
  const cargo = new THREE.Mesh(rounded(3.1, 1.95, 1.8, 0.1), [m.white, m.white, m.white, m.white, m.cargoSide, m.cargoSide]);
  cargo.position.set(-0.75, 1.75, 0);
  cargo.castShadow = cargo.receiveShadow = true;
  body.add(cargo);
  [-2.2, 0.72].forEach((x) => rbox(0.08, 1.98, 1.84, m.white, x, 1.75, 0, body));
  rbox(0.4, 1.9, 1.86, m.paintGreen, -2.48, 1.72, 0, body); // tailgate
  rbox(3.12, 0.05, 1.82, m.neon, -0.75, 0.82, 0, body);
  [1.75, -1.2, -1.95].forEach((x) =>
    [0.82, -0.82].forEach((z) => rbox(0.95, 0.08, 0.36, m.dark, x, 1.0, z, body))
  );

  [[1.75, 0.8], [1.75, -0.8], [-1.2, 0.8], [-1.2, -0.8], [-1.95, 0.8], [-1.95, -0.8]].forEach(([x, z]) =>
    spins.push(makeWheel(m, 0.45, 0.34, truck, x, z))
  );
  return { truck, body, spins, beacon, exhaust: new THREE.Vector3(0.92, 2.5, 0.72) };
}

function makeWorker(m) {
  const worker = new THREE.Group();
  const limb = (radius, length, mat, y) => {
    const pivot = new THREE.Group();
    mesh(new THREE.CapsuleGeometry(radius, length, 4, 10), mat, 0, y, 0, pivot);
    return pivot;
  };
  const legs = [0.1, -0.1].map((z) => {
    const leg = limb(0.075, 0.5, m.pants, -0.36);
    leg.position.set(0, 0.8, z);
    rbox(0.24, 0.1, 0.13, m.dark, 0.04, -0.76, 0, leg); // boot
    worker.add(leg);
    return leg;
  });
  mesh(new THREE.CapsuleGeometry(0.18, 0.36, 4, 12), m.vest, 0, 1.12, 0, worker);
  const arms = [0.25, -0.25].map((z) => {
    const arm = limb(0.055, 0.42, m.vest, -0.26);
    arm.position.set(0, 1.35, z);
    mesh(new THREE.SphereGeometry(0.06, 8, 6), m.skin, 0, -0.55, 0, arm);
    worker.add(arm);
    return arm;
  });
  mesh(new THREE.SphereGeometry(0.13, 16, 12), m.skin, 0, 1.6, 0, worker);
  mesh(new THREE.SphereGeometry(0.155, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), m.hat, 0, 1.64, 0, worker);
  cyl(0.2, 0.2, 0.02, 20, m.hat, 0.02, 1.645, 0, worker);
  return { worker, legs, arms };
}

function makeTree(m, x, z, s) {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);
  cyl(0.11 * s, 0.17 * s, 1.6 * s, 8, m.bark, 0, 0.8 * s, 0, tree);
  const crown = new THREE.Group();
  crown.position.y = 1.6 * s;
  tree.add(crown);
  for (let i = 0; i < 4; i++) {
    const geo = new THREE.IcosahedronGeometry((0.75 + Math.random() * 0.35) * s, 2);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const n = 1 + (Math.random() - 0.5) * 0.18;
      p.setXYZ(k, p.getX(k) * n, p.getY(k) * n, p.getZ(k) * n);
    }
    geo.computeVertexNormals();
    const a = (i / 4) * Math.PI * 2;
    mesh(geo, m.leaves[i % 3], Math.cos(a) * 0.45 * s, (0.4 + (i % 2) * 0.5) * s, Math.sin(a) * 0.45 * s, crown);
  }
  return { tree, crown };
}

/* ---------------- scene ---------------- */

/** Procedural recycling yard: compactor truck loop, forklift, conveyor, sorted bales, magnet crane, crew. */
export default function RecyclingYard3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: isSmall ? 'low-power' : 'high-performance' });
    } catch {
      return; // no WebGL: the card keeps its gradient background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.25 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
    mount.appendChild(renderer.domElement);

    const tx = makeTextures();
    const m = makeMaterials(tx);
    const scene = new THREE.Scene();
    scene.background = tx.sky;
    scene.fog = new THREE.Fog(0x2b4a3d, 30, 62);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.45;
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);

    // Golden-hour sun: low and warm for long, soft shadows
    scene.add(new THREE.HemisphereLight(0xcfe9dc, 0x33402f, 0.55));
    const sun = new THREE.DirectionalLight(0xffd2a1, 2.8);
    sun.position.set(-14, 11, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(isSmall ? 1024 : 2048, isSmall ? 1024 : 2048);
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);

    // Ground layers: grass, concrete yard, asphalt truck loop with lane dashes
    const layer = (geometry, material, y, offset) => {
      material.polygonOffset = true;
      material.polygonOffsetFactor = -offset;
      const g = mesh(geometry, material, 0, y, 0);
      g.rotation.x = -Math.PI / 2;
      g.castShadow = false;
      scene.add(g);
      return g;
    };
    layer(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: tx.grass, roughness: 1 }), 0, 0);
    layer(new THREE.PlaneGeometry(22, 17.5), new THREE.MeshStandardMaterial({ map: tx.concrete, roughness: 0.9 }), 0.01, 1)
      .position.set(0, 0.01, -0.25);
    const [rx, rz, cx, cz] = [5.5, 2.4, 0.5, 3.4];
    const road = new THREE.Shape().absellipse(0, 0, rx + 1.15, rz + 1.15, 0, Math.PI * 2);
    road.holes.push(new THREE.Path().absellipse(0, 0, rx - 1.15, Math.max(rz - 1.15, 0.4), 0, Math.PI * 2));
    layer(new THREE.ShapeGeometry(road, 64), new THREE.MeshStandardMaterial({ map: tx.asphalt, roughness: 0.95 }), 0.02, 2)
      .position.set(cx, 0.02, cz);
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xf5f0d8, roughness: 0.7 });
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const dash = layer(new THREE.PlaneGeometry(0.5, 0.08), dashMat, 0.03, 3);
      dash.position.set(cx + rx * Math.cos(a), 0.03, cz + rz * Math.sin(a));
      dash.rotation.z = Math.atan2(rz * Math.cos(a), -rx * Math.sin(a));
    }

    // Warehouse (front face at z = -2)
    rbox(10.1, 0.4, 6.1, m.block, -4, 0.2, -5, scene, 0.04);
    rbox(10, 3.8, 6, m.wall, -4, 2.3, -5, scene, 0.05);
    [1, -1].forEach((side) => {
      const half = rbox(10.6, 0.14, 3.7, m.roof, -4, 4.95, -5 + side * 1.65, scene, 0.03);
      half.rotation.x = side * 0.45;
      if (side === 1) {
        for (let i = 0; i < 6; i++) rbox(1.45, 0.05, 2.5, m.solar, -4.3 + i * 1.72, 0.1, 0, half, 0.02);
      }
    });
    const gable = new THREE.Shape([V2(-3, 0), V2(3, 0), V2(0, 1.5)]);
    [-9, 1].forEach((x) => {
      const end = mesh(new THREE.ShapeGeometry(gable), m.wall, x, 4.2, -5, scene);
      end.rotation.y = Math.PI / 2;
    });
    m.wall.side = THREE.DoubleSide;
    const gutter = cyl(0.08, 0.08, 10.4, 10, m.steel, -4, 4.15, -1.88, scene);
    gutter.rotation.z = Math.PI / 2;
    [-8.9, 0.9].forEach((x) => cyl(0.05, 0.05, 4.1, 8, m.steel, x, 2.1, -1.9, scene));
    [-6.5, -1.5].forEach((x) => {
      rbox(2.5, 3, 0.12, m.dark, x, 1.5, -1.96, scene, 0.03);
      rbox(2.2, 2.7, 0.06, m.door, x, 1.35, -1.9, scene, 0.02);
    });
    rbox(3.4, 0.85, 0.08, m.sign, -4, 3.45, -1.92, scene, 0.02);
    [-6.8, -5, -3.2].forEach((z) => rbox(0.05, 0.9, 1.3, m.window, 1.03, 2.7, z, scene, 0.02));

    // Sorting bays of interlocking concrete blocks, filled with strapped bales
    const blockWall = (x0, z0, alongX, count) => {
      for (let row = 0; row < 2; row++) {
        for (let i = 0; i < count; i++) {
          const off = i * 0.78 + (row % 2) * 0.2;
          if (alongX) rbox(0.76, 0.58, 0.6, m.block, x0 + off, 0.3 + row * 0.6, z0, scene, 0.05);
          else rbox(0.6, 0.58, 0.76, m.block, x0, 0.3 + row * 0.6, z0 + off, scene, 0.05);
        }
      }
    };
    [3.5, 5.9, 8.3].forEach((x, bay) => {
      blockWall(x - 0.85, -4.1, true, 3);
      blockWall(x - 1.25, -3.6, false, 3);
      if (bay === 2) blockWall(x + 1.25, -3.6, false, 3);
      const mat = m.bales[(bay + 1) % m.bales.length];
      for (let i = 0; i < 6; i++) {
        const b = rbox(0.8, 0.7, 0.8, mat, x - 0.45 + (i % 2) * 0.9, 0.36 + Math.floor(i / 4) * 0.72,
          -3.45 + (Math.floor(i / 2) % 2) * 0.88, scene, 0.06);
        b.rotation.y = (Math.random() - 0.5) * 0.16;
      }
    });

    // Conveyor rising into the warehouse
    const conveyor = new THREE.Group();
    conveyor.position.set(-6, 0.9, -0.2);
    conveyor.rotation.y = Math.PI / 2; // local +x points to world -z
    const belt = new THREE.Group();
    belt.rotation.z = 0.28;
    conveyor.add(belt);
    rbox(4.4, 0.1, 0.8, m.rubberBelt, 0, 0, 0, belt, 0.03);
    [0.46, -0.46].forEach((z) => {
      rbox(4.5, 0.16, 0.06, m.steel, 0, 0.02, z, belt, 0.02);
      rbox(4.5, 0.03, 0.03, m.neon, 0, 0.12, z, belt, 0.01);
    });
    for (let i = 0; i < 9; i++) {
      const roller = cyl(0.07, 0.07, 0.86, 10, m.steel, -2 + i * 0.5, -0.1, 0, belt);
      roller.rotation.x = Math.PI / 2;
    }
    const items = Array.from({ length: 6 }, (_, i) => {
      const item = i % 2
        ? cyl(0.1, 0.1, 0.24, 12, [m.chrome, m.copper][i % 2], 0, 0.17, 0, belt)
        : rbox(0.32, 0.24, 0.3, m.bales[i % m.bales.length], 0, 0.17, 0, belt, 0.04);
      if (i % 2) item.rotation.x = Math.PI / 2;
      return item;
    });
    [[-1.5, 0.9], [1.5, 1.8]].forEach(([x, h]) =>
      [0.35, -0.35].forEach((z) => cyl(0.05, 0.05, h, 8, m.steel, x, -h / 2 + 0.05, z, conveyor))
    );
    scene.add(conveyor);

    const { truck, body: truckBody, spins, beacon, exhaust } = buildTruck(m);
    scene.add(truck);

    // Forklift with overhead guard, mast and a seated operator
    const forklift = new THREE.Group();
    forklift.position.z = -0.8;
    rbox(1.6, 0.5, 1.05, m.paintOrange, 0, 0.55, 0, forklift);
    rbox(0.55, 0.75, 1.05, m.paintOrange, -0.62, 0.95, 0, forklift, 0.15);
    rbox(0.45, 0.12, 0.5, m.dark, -0.1, 0.86, 0, forklift);
    rbox(0.12, 0.45, 0.5, m.dark, -0.32, 1.1, 0, forklift);
    [[0.45, 0.45], [0.45, -0.45], [-0.4, 0.45], [-0.4, -0.45]].forEach(([x, z]) =>
      cyl(0.035, 0.035, 1.3, 8, m.dark, x, 1.45, z, forklift)
    );
    rbox(0.95, 0.05, 1.0, m.dark, 0.02, 2.1, 0, forklift, 0.02);
    [0.42, -0.42].forEach((z) => makeWheel(m, 0.3, 0.26, forklift, 0.5, z));
    [0.42, -0.42].forEach((z) => makeWheel(m, 0.24, 0.22, forklift, -0.55, z));
    [0.3, -0.3].forEach((z) => rbox(0.08, 2.4, 0.08, m.steel, 0.9, 1.2, z, forklift, 0.02));
    rbox(0.08, 0.08, 0.68, m.steel, 0.9, 2.38, 0, forklift, 0.02);
    const lift = new THREE.Group();
    forklift.add(lift);
    rbox(0.08, 0.5, 0.8, m.dark, 0.98, 0.25, 0, lift, 0.02);
    [0.25, -0.25].forEach((z) => rbox(1.0, 0.05, 0.12, m.darkSteel, 1.5, 0, z, lift, 0.015));
    rbox(0.8, 0.7, 0.8, m.bales[0], 1.5, 0.39, 0, lift, 0.06);
    const operator = makeWorker(m);
    operator.worker.position.set(-0.12, 0.2, 0);
    operator.worker.scale.setScalar(0.9);
    operator.legs.forEach((leg) => (leg.rotation.z = Math.PI / 2.3));
    operator.arms.forEach((arm) => (arm.rotation.z = 0.9));
    forklift.add(operator.worker);
    scene.add(forklift);

    // Perimeter: posts, top rail and chain-link mesh (gap at the front-right gate)
    [[-11, -9, 11, -9], [-11, -9, -11, 8.5], [11, -9, 11, 3], [-11, 8.5, 6, 8.5]].forEach(([x1, z1, x2, z2]) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const angle = -Math.atan2(z2 - z1, x2 - x1);
      const chain = tx.chain.clone();
      chain.repeat.set(len / 0.35, 1.4 / 0.35);
      chain.needsUpdate = true;
      const fenceMat = new THREE.MeshStandardMaterial({
        map: chain, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.5,
      });
      const panel = mesh(new THREE.PlaneGeometry(len, 1.4), fenceMat, (x1 + x2) / 2, 0.75, (z1 + z2) / 2, scene);
      panel.rotation.y = angle;
      const rail = cyl(0.035, 0.035, len, 8, m.steel, (x1 + x2) / 2, 1.48, (z1 + z2) / 2, scene);
      rail.rotation.set(0, angle, Math.PI / 2);
      for (let s = 0; s <= len + 0.01; s += 2.5) {
        const k = s / len;
        cyl(0.045, 0.045, 1.55, 8, m.steel, x1 + (x2 - x1) * k, 0.77, z1 + (z2 - z1) * k, scene);
      }
    });

    const trees = [[-13, -6], [-13.5, 2], [-12.5, 7], [-6, -11], [1, -11.5], [7, -11], [13, -6], [13.5, 0], [-2, 11], [9, 10.5], [-9, 11]]
      .map(([x, z], i) => {
        const t = makeTree(m, x, z, 0.9 + (i % 3) * 0.25);
        scene.add(t.tree);
        return t.crown;
      });

    // Yard light poles with warm lamp heads (two of them cast real light on desktop)
    [[-10.5, 7.8], [10.5, -8.5], [-10.5, -8.5], [10.5, 2.5]].forEach(([x, z], i) => {
      cyl(0.07, 0.1, 5, 10, m.darkSteel, x, 2.5, z, scene);
      const dir = Math.sign(-x);
      rbox(0.9, 0.06, 0.06, m.darkSteel, x + dir * 0.45, 4.95, z, scene, 0.02);
      rbox(0.5, 0.12, 0.3, m.lamp, x + dir * 0.85, 4.88, z, scene, 0.04);
      if (!isSmall && i < 2) {
        const light = new THREE.PointLight(0xffd9a0, 18, 11, 1.6);
        light.position.set(x + dir * 0.85, 4.6, z);
        scene.add(light);
      }
    });

    // Open-top skips with ribs and mixed scrap
    [[-2.6, 0.1], [-0.4, 0.1]].forEach(([x, z], i) => {
      rbox(1.9, 1, 1.2, m.skipGreen, x, 0.5, z, scene, 0.06);
      rbox(1.72, 0.06, 1.02, m.dark, x, 0.98, z, scene, 0.02);
      [-0.7, 0, 0.7].forEach((dx) => rbox(0.06, 0.95, 1.26, m.skipGreen, x + dx, 0.5, z, scene, 0.02));
      for (let k = 0; k < 7; k++) {
        const bit = rbox(0.3, 0.18, 0.24, m.bales[(k + i) % m.bales.length],
          x - 0.6 + (k % 3) * 0.6, 1.04, z - 0.25 + Math.floor(k / 3) * 0.3, scene, 0.03);
        bit.rotation.set(Math.random() * 0.4, k, Math.random() * 0.4);
      }
    });

    // Scrap metal heap: rusty chunks, steel plates, copper pipes
    const pileMats = [m.rust, m.steel, m.darkSteel, m.copper];
    const pileGeos = [
      new THREE.DodecahedronGeometry(0.42, 0),
      new THREE.TetrahedronGeometry(0.5, 0),
      new THREE.CylinderGeometry(0.07, 0.07, 1.2, 10),
      rounded(0.9, 0.04, 0.6, 0.015),
    ];
    for (let i = 0; i < (isSmall ? 34 : 60); i++) {
      const r = Math.random() * 1.9;
      const a = Math.random() * Math.PI * 2;
      const piece = mesh(pileGeos[i % 4], pileMats[i % 4], -8.3 + Math.cos(a) * r, 0.25 + (1.9 - r) * 0.65, 4 + Math.sin(a) * r, scene);
      piece.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    }

    // Lattice magnet crane
    const crane = new THREE.Group();
    crane.position.set(-8.6, 0, 0.6);
    scene.add(crane);
    rbox(1.8, 0.5, 1.8, m.block, 0, 0.25, 0, crane);
    [[0.2, 0.2], [0.2, -0.2], [-0.2, 0.2], [-0.2, -0.2]].forEach(([x, z]) =>
      cyl(0.04, 0.04, 4.6, 6, m.paintYellow, x, 2.8, z, crane)
    );
    for (let h = 0.9; h < 5; h += 0.7) {
      [0.2, -0.2].forEach((z) => {
        const brace = rbox(0.56, 0.035, 0.035, m.paintYellow, 0, h, z, crane, 0.01);
        brace.rotation.z = (h * 10) % 2 > 1 ? 0.62 : -0.62;
      });
    }
    const arm = new THREE.Group();
    arm.position.y = 5.1;
    crane.add(arm);
    rbox(4.6, 0.32, 0.32, m.paintYellow, 1.6, 0, 0, arm, 0.04);
    rbox(1, 0.6, 0.7, m.block, -0.9, 0, 0, arm, 0.05); // counterweight
    rbox(0.7, 0.6, 0.6, m.glass, 0.2, -0.45, 0, arm, 0.05); // operator cab
    const cable = cyl(0.02, 0.02, 1, 6, m.dark, 3.4, -0.5, 0, arm);
    const magnet = cyl(0.48, 0.48, 0.25, 24, m.darkSteel, 3.4, -1, 0, arm);
    cyl(0.5, 0.5, 0.04, 24, m.neon, 0, -0.14, 0, magnet);

    // Crew
    const crew = [
      { ...makeWorker(m), path: (t) => [3 + Math.sin(t * 0.4) * 2, -1.6], speed: (t) => Math.cos(t * 0.4) },
      { ...makeWorker(m), path: () => [-4.2, -1.2], speed: () => 0, face: Math.PI / 2 },
      { ...makeWorker(m), path: (t) => [-6.9, 2.2 + Math.sin(t * 0.3) * 1.2], speed: (t) => Math.cos(t * 0.3), axis: 'z' },
      { ...makeWorker(m), path: () => [7.6, 0.6], speed: () => 0, face: 2.2 },
    ];
    crew.forEach((c) => scene.add(c.worker));

    // Exhaust smoke puffs
    const puffs = Array.from({ length: isSmall ? 10 : 18 }, () => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tx.smoke, color: 0x9ea4a8, transparent: true, opacity: 0, depthWrite: false })
      );
      sprite.userData.age = 99;
      scene.add(sprite);
      return sprite;
    });
    let nextPuff = 0;
    const exhaustWorld = new THREE.Vector3();

    // A few neon motes keep the brand glow without hiding the scene
    const moteCount = isSmall ? 30 : 60;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) motePos.set([Math.random() * 20 - 10, Math.random() * 7, Math.random() * 14 - 7], i * 3);
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    scene.add(new THREE.Points(moteGeo, new THREE.PointsMaterial({
      color: NEON, size: 0.06, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
    })));

    const pointer = new THREE.Vector2();
    const smooth = new THREE.Vector2();
    const onPointer = (e) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    window.addEventListener('pointermove', onPointer, { passive: true });

    let lastT = 0;
    let forkHeading = 0;
    const render = (t) => {
      const dt = Math.min(t - lastT, 0.1);
      lastT = t;

      // Truck on the asphalt loop, with suspension bob, spinning wheels and blinking beacon
      const a = t * 0.25;
      truck.position.set(cx + rx * Math.cos(a), 0, cz + rz * Math.sin(a));
      truck.rotation.y = -Math.atan2(rz * Math.cos(a), -rx * Math.sin(a));
      truckBody.position.y = Math.sin(t * 9) * 0.012;
      spins.forEach((s) => (s.rotation.y = -t * 3.2));
      beacon.material.emissiveIntensity = Math.sin(t * 9) > 0 ? 2.4 : 0.15;

      // Smoke: spawn at the exhaust tip, rise, grow and fade
      nextPuff -= dt;
      if (nextPuff <= 0) {
        nextPuff = 0.18;
        const puff = puffs.find((p) => p.userData.age > 2.2);
        if (puff) {
          truck.localToWorld(exhaustWorld.copy(exhaust));
          puff.position.copy(exhaustWorld);
          puff.userData.age = 0;
        }
      }
      puffs.forEach((p) => {
        p.userData.age += dt;
        const k = p.userData.age / 2.2;
        if (k > 1) return (p.material.opacity = 0);
        p.position.y += dt * 0.7;
        p.position.x += dt * 0.25;
        p.scale.setScalar(0.25 + k * 1.1);
        p.material.opacity = 0.32 * (1 - k);
      });

      // Forklift shuttles between bays and the loading lane, turning smoothly
      forklift.position.x = 5 + Math.sin(t * 0.5) * 2.4;
      forkHeading += ((Math.cos(t * 0.5) > 0 ? 0 : Math.PI) - forkHeading) * 0.06;
      forklift.rotation.y = forkHeading;
      lift.position.y = 0.35 + (Math.sin(t * 1.2) + 1) * 0.35;

      items.forEach((item, i) => (item.position.x = ((t * 0.6 + i * 0.75) % 4.4) - 2.2));

      arm.rotation.y = -1.1 + Math.sin(t * 0.3) * 0.5;
      const drop = 1.6 + Math.sin(t * 0.9) * 1.2;
      magnet.position.y = -drop;
      cable.scale.y = drop;
      cable.position.y = -drop / 2;

      crew.forEach(({ worker, legs, arms, path, speed, axis, face = 0 }) => {
        const [x, z] = path(t);
        const v = speed(t);
        worker.position.set(x, 0, z);
        worker.rotation.y = v === 0 ? face : axis === 'z' ? (v > 0 ? -Math.PI / 2 : Math.PI / 2) : v > 0 ? 0 : Math.PI;
        const swing = v === 0 ? 0 : Math.sin(t * 7) * 0.5;
        legs[0].rotation.z = swing;
        legs[1].rotation.z = -swing;
        arms[0].rotation.z = -swing * 0.8;
        arms[1].rotation.z = swing * 0.8;
      });

      trees.forEach((crown, i) => (crown.rotation.z = Math.sin(t * 0.8 + i) * 0.025));

      const p = moteGeo.attributes.position.array;
      for (let i = 1; i < p.length; i += 3) p[i] = p[i] > 7 ? 0 : p[i] + 0.01;
      moteGeo.attributes.position.needsUpdate = true;

      smooth.lerp(pointer, 0.04);
      const orbit = 0.75 + Math.sin(t * 0.08) * 0.3 + smooth.x * 0.25;
      camera.position.set(Math.sin(orbit) * 17, 9.5 - smooth.y * 1.5, Math.cos(orbit) * 17);
      camera.lookAt(0, 0.8, -0.5);
      renderer.render(scene, camera);
    };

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
        [].concat(o.material || []).forEach((mt) => {
          Object.values(mt).forEach((v) => v?.isTexture && v.dispose());
          mt.dispose();
        });
      });
      geoCache.clear();
      tx.sky.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Mô hình 3D bãi tái chế Bảo Long: xe ép rác chạy vòng, xe nâng chở kiện, băng chuyền, cần cẩu nam châm và công nhân"
      className="absolute inset-0 bg-gradient-to-b from-[#0b1d14] to-[#06100b]"
    />
  );
}
