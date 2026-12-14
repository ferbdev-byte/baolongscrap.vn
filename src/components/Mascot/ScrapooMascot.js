'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Scrapoo 3D, modelled on the company's mascot: a yellow cub in a green spiky hood-costume,
// big head over a small body, green ears on the hood, green mitts and feet, the Bảo Long Scrap
// logo badge on the chest and a small green recycling bag on a crossbody strap.
// mountScrapoo(THREE, el, { size, logoUrl }) -> { setMood('idle'|'wave'|'happy'), dispose() }
function mountScrapoo(mount, { size = 112, logoUrl = '/logo.png' } = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(size, size);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0.2, 9.4);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4a6a4a, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(2.5, 3.5, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff2d0, 0.5); fill.position.set(-3, 1, 3); scene.add(fill);

  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...o });
  const YEL = M(0xf6c80f), GREEN = M(0x1e8a3a), DGREEN = M(0x14592c), CREAM = M(0xf3ead2);
  const WHITE = M(0xf7f3ea, { roughness: 0.25 }), IRIS = M(0x4a2a14, { roughness: 0.2 }), BLACK = M(0x120804, { roughness: 0.1 });
  const NOSE = M(0x6b4423, { roughness: 0.35 }), MOUTH = M(0x5a1f1a), TONGUE = M(0xe2766e), INNER = M(0xf2c04a);
  const mats = [YEL, GREEN, DGREEN, CREAM, WHITE, IRIS, BLACK, NOSE, MOUTH, TONGUE, INNER];

  const root = new THREE.Group(); scene.add(root);
  const add = (geo, mat, x = 0, y = 0, z = 0, p = root) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); p.add(m); return m; };
  const S = (r, w = 32, h = 24) => new THREE.SphereGeometry(r, w, h);

  // ---- body (small, below the big head) ----
  const bodyG = new THREE.Group(); bodyG.position.y = -1.15; root.add(bodyG);
  add(S(0.82), YEL, 0, 0, 0, bodyG).scale.set(1, 1.05, 0.9);
  for (const sd of [-1, 1]) add(S(0.3), GREEN, sd * 0.38, -0.82, 0.12, bodyG).scale.set(1.15, 0.62, 1.35);
  // logo badge on the chest
  const badge = new THREE.Group(); badge.position.set(-0.08, 0.05, 0.8); badge.rotation.x = -0.08; bodyG.add(badge);
  add(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 40), GREEN, 0, 0, 0, badge).rotation.x = Math.PI / 2;
  const logoMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }); mats.push(logoMat);
  new THREE.TextureLoader().load(logoUrl, (tex) => { tex.colorSpace = THREE.SRGBColorSpace; logoMat.map = tex; logoMat.needsUpdate = true; });
  add(new THREE.CircleGeometry(0.36, 40), logoMat, 0, 0, 0.035, badge);
  // crossbody strap (right shoulder -> left hip) and the little green bag
  const pts = [];
  for (let i = 0; i <= 16; i++) { const u = i / 16; const x = 0.55 - u * 1.2, y = 0.62 - u * 0.95; const r = Math.max(0, 1 - (x / 0.86) ** 2 - (y / 0.9) ** 2); pts.push(new THREE.Vector3(x, y, Math.sqrt(r) * 0.78 + 0.04)); }
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.045, 8, false), DGREEN, 0, 0, 0, bodyG);
  const bag = add(new THREE.BoxGeometry(0.34, 0.4, 0.18, 2, 2, 2), GREEN, -0.72, -0.42, 0.42, bodyG); bag.rotation.set(0, 0.5, 0.12);
  add(new THREE.TorusGeometry(0.08, 0.025, 6, 16), CREAM, -0.7, -0.42, 0.53, bodyG).rotation.y = 0.5;

  // ---- arms with green mitts (pivot at the shoulder) ----
  const arm = (sd) => {
    const p = new THREE.Group(); p.position.set(sd * 0.7, -0.78, 0.05); root.add(p);
    add(new THREE.CapsuleGeometry(0.17, 0.3, 6, 12), YEL, 0, -0.22, 0, p);
    add(S(0.24), GREEN, 0, -0.52, 0.02, p).scale.set(1, 1.05, 0.9);
    p.rotation.z = sd * 0.55; return p;
  };
  const armL = arm(-1), armR = arm(1);

  // ---- head: green hood-costume with a yellow face ----
  const head = new THREE.Group(); head.position.y = 0.45; root.add(head);
  add(S(1.22, 48, 32), GREEN, 0, 0.08, -0.32, head).scale.set(1.08, 1.02, 0.98);
  add(S(1.06, 48, 32), YEL, 0, -0.1, 0.24, head).scale.set(1.0, 0.9, 0.86);
  const spikes = [];
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (-0.12 + (i / 14) * 1.24);
    const c = add(new THREE.ConeGeometry(0.3, 0.85 + (i % 2) * 0.2, 14), GREEN, Math.cos(a) * 1.36, Math.sin(a) * 1.3 + 0.1, -0.45, head);
    c.rotation.z = a - Math.PI / 2; c.rotation.x = -0.25;
    spikes.push(c);
  }
  for (const sd of [-1, 1]) {
    add(S(0.3), GREEN, sd * 0.88, 1.02, -0.1, head).scale.set(1, 1, 0.6);
    add(S(0.17), INNER, sd * 0.88, 1.02, 0.07, head).scale.set(1, 1, 0.35);
  }
  const eyes = [];
  for (const sd of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(sd * 0.4, 0.02, 1.1); g.rotation.y = sd * 0.25; head.add(g);
    add(S(0.26), WHITE, 0, 0, 0, g).scale.set(1, 1.08, 0.4);
    add(S(0.17), IRIS, 0, -0.02, 0.08, g).scale.set(1, 1.05, 0.3);
    add(S(0.09), BLACK, 0, -0.02, 0.12, g).scale.set(1, 1, 0.3);
    add(S(0.05, 12, 8), WHITE, 0.06, 0.06, 0.15, g);
    eyes.push(g);
  }
  for (const sd of [-1, 1]) { const b = add(new THREE.CapsuleGeometry(0.035, 0.18, 4, 8), DGREEN, sd * 0.42, 0.36, 1.04, head); b.rotation.z = Math.PI / 2 + sd * -0.18; }
  add(S(0.12), NOSE, 0, -0.2, 1.16, head).scale.set(1.25, 0.85, 0.7);
  add(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), MOUTH, 0, -0.38, 1.08, head).scale.set(1.15, 0.85, 0.35);
  add(S(0.1, 12, 8), TONGUE, 0, -0.5, 1.1, head).scale.set(1.2, 0.55, 0.35);

  // ---- interaction ----
  let mood = 'idle', moodT = 0;
  const pointer = new THREE.Vector2();
  const onPointer = (e) => {
    const r = mount.getBoundingClientRect();
    pointer.set(
      THREE.MathUtils.clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1),
      THREE.MathUtils.clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1));
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  const clock = new THREE.Clock();
  let nextBlink = 2, frame = 0;
  const render = () => {
    const t = clock.getElapsedTime(), since = t - moodT;
    root.position.y = 0.15 + Math.sin(t * 2.2) * 0.06;
    head.rotation.y += (pointer.x * 0.5 - head.rotation.y) * 0.08;
    head.rotation.x += (pointer.y * 0.25 - head.rotation.x) * 0.08;
    head.rotation.z = Math.sin(t * 1.1) * 0.04;
    spikes.forEach((s, i) => { s.scale.y = 1 + Math.sin(t * 4 + i) * 0.05; });
    if (t > nextBlink) { const p = (t - nextBlink) / 0.16; const s = p < 1 ? Math.abs(1 - p * 2) : 1; eyes.forEach((e) => (e.scale.y = Math.max(0.08, s))); if (p >= 1) nextBlink = t + 2 + ((t * 7.13) % 3); }
    armL.rotation.z = -0.55 + Math.sin(t * 2.2) * 0.06;
    if (mood === 'wave') armR.rotation.z = 2.5 + Math.sin(t * 11) * 0.45;
    else armR.rotation.z += (0.55 - armR.rotation.z) * 0.15;
    if (mood === 'happy' && since < 1) {
      root.position.y += Math.sin(since * Math.PI) * 0.6; root.rotation.y = since * Math.PI * 2;
      armL.rotation.z = -2.5; armR.rotation.z = 2.5;
    } else root.rotation.y += (0 - root.rotation.y) * 0.1;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  if (reduceMotion) renderer.render(scene, camera); else frame = requestAnimationFrame(render);

  return {
    setMood(m) { mood = m; moodT = clock.getElapsedTime(); },
    dispose() {
      cancelAnimationFrame(frame); window.removeEventListener('pointermove', onPointer);
      scene.traverse((o) => o.geometry && o.geometry.dispose()); mats.forEach((m) => m.dispose());
      renderer.dispose(); mount.removeChild(renderer.domElement);
    },
  };
}

/**
 * Scrapoo, the Bảo Long Scrap mascot, in WebGL. Same API as the old RobotMascot:
 *   idle  – bobs, blinks, head follows the pointer
 *   wave  – waves its right arm
 *   happy – hops and spins once (on click)
 */
export default function ScrapooMascot({ mood = 'idle', size = 112 }) {
  const mountRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    apiRef.current = mountScrapoo(mount, { size, logoUrl: '/logo.png' });
    return () => { apiRef.current?.dispose(); apiRef.current = null; };
  }, [size]);

  useEffect(() => { apiRef.current?.setMood(mood); }, [mood]);

  return <div ref={mountRef} aria-hidden="true" style={{ width: size, height: size }} />;
}
