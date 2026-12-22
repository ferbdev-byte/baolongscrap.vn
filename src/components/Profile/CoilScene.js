'use client';
import { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BackSide,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  LinearSRGBColorSpace,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { COMPANY } from '@/src/data/localPages';

// Copper coil on the profile's first screen, drawn in code (nothing to download): 104 loops, three steel ties, two
// loose ends and a brass tag with the company name and phone. It turns slowly, leans toward a mouse pointer and
// stands still with reduced motion. The canvas fills its parent; the parent gets "co-3d" once a frame is drawn,
// which fades out the photo that stands in for the coil without JS or WebGL.

const R = 1; // coil radius

// These hex colours are linear light values (studio walls, soft boxes, light tints), not sRGB
const linear = hex => new Color().setHex(hex, LinearSRGBColorSpace);

/** A dim room with soft boxes, so the copper has something to reflect. */
function studio(rd) {
  const room = new Scene();
  room.add(
    new Mesh(
      new BoxGeometry(12, 12, 12),
      new MeshBasicMaterial({ color: linear(0x5d554b), side: BackSide })
    )
  );
  const panel = (w, h, x, y, z, hex, k) => {
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: linear(hex).multiplyScalar(k), side: DoubleSide })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(8, 2.2, 0, 5.5, 0.6, 0xffffff, 4);
  panel(2.4, 6, -5.5, 0.6, 1.6, 0xfff0d8, 3.2);
  panel(2.4, 6, 5.5, 1.2, -1.2, 0xe4edff, 2);
  panel(6, 1.2, 0, -1.6, 5.5, 0xffffff, 2.2);
  panel(3, 3, 0, 2, -5.5, 0xffe6bd, 1.6);
  const pm = new PMREMGenerator(rd);
  const target = pm.fromScene(room, 0.035);
  pm.dispose();
  room.traverse(o => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return target;
}

/** Seeded random numbers, so the coil looks the same on every visit. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 104 loops, each a little off in radius, height and roundness, tied into one coil with a tag on it. */
function makeCoil(copper, steel, tag) {
  const rnd = seeded(2022);
  const coil = new Group();
  for (let i = 0; i < 104; i++) {
    const r0 = R + (rnd() - 0.5) * 0.25;
    const y0 = (rnd() - 0.5) * 0.27;
    const phase = rnd() * 6.283;
    const wobble = 0.012 + rnd() * 0.026;
    const points = [];
    for (let k = 0; k < 48; k++) {
      const g = (k / 48) * Math.PI * 2;
      const r = r0 + Math.sin(g * 3 + phase) * wobble + Math.sin(g * 7 + phase * 1.7) * 0.006;
      points.push(
        new Vector3(Math.cos(g) * r, y0 + Math.sin(g * 2 + phase) * 0.035, Math.sin(g) * r)
      );
    }
    const tube = new TubeGeometry(
      new CatmullRomCurve3(points, true),
      200,
      0.0125 + rnd() * 0.005,
      7,
      true
    );
    const loop = new Mesh(tube, copper[i % copper.length]);
    loop.rotation.set((rnd() - 0.5) * 0.1, rnd() * 6.283, (rnd() - 0.5) * 0.1);
    coil.add(loop);
  }
  // three steel ties around the bundle
  for (const a of [0.5, 2.6, 4.7]) {
    const tie = new Mesh(new TorusGeometry(0.16, 0.013, 10, 48), steel);
    tie.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
    tie.rotation.y = -a;
    tie.scale.set(1, 1.3, 1);
    coil.add(tie);
  }
  // two loose wire ends: this is recovered wire
  for (const [a, up] of [
    [0.95, 1],
    [3.95, -1],
  ]) {
    const points = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      points.push(
        new Vector3(R + 0.06 + u * 0.4, u * u * 0.3 * up, -u * 0.26 + Math.sin(u * 5) * 0.05)
      );
    }
    const end = new Mesh(
      new TubeGeometry(new CatmullRomCurve3(points), 60, 0.014, 7, false),
      copper[0]
    );
    end.rotation.y = -a;
    coil.add(end);
  }
  const at = 1.75;
  const plate = new Mesh(new PlaneGeometry(0.5, 0.293), tag);
  plate.position.set(Math.cos(at) * (R + 0.175), -0.02, Math.sin(at) * (R + 0.175));
  plate.rotation.y = Math.PI / 2 - at;
  coil.add(plate);
  return coil;
}

/** The tag's face: name and phone engraved on brass, in the page's font. */
function tagTexture(family) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const x = c.getContext('2d');
  const brass = x.createLinearGradient(0, 0, 512, 300);
  brass.addColorStop(0, '#ecc75c');
  brass.addColorStop(0.55, '#c9992c');
  brass.addColorStop(1, '#e3b94b');
  x.fillStyle = brass;
  x.fillRect(0, 0, 512, 300);
  x.strokeStyle = 'rgba(58, 38, 4, .6)';
  x.lineWidth = 6;
  x.strokeRect(14, 14, 484, 272);
  x.fillStyle = '#3a2a08';
  x.beginPath();
  x.arc(62, 150, 20, 0, Math.PI * 2);
  x.fill();
  x.textBaseline = 'middle';
  x.fillStyle = '#2b1f05';
  const words = COMPANY.name.toLocaleUpperCase('vi').split(' ');
  x.font = `800 60px ${family}`;
  x.fillText(words.slice(0, -1).join(' '), 108, 104);
  x.fillText(words[words.length - 1], 108, 166);
  x.font = `600 28px ${family}`;
  x.fillText(COMPANY.phoneDisplay, 110, 232);
  const texture = new CanvasTexture(c);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** A soft round shadow on the floor, so the coil seems to float. */
function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(24, 36, 30, .5)');
  g.addColorStop(0.45, 'rgba(24, 36, 30, .2)');
  g.addColorStop(1, 'rgba(24, 36, 30, 0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export default function CoilScene() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const stage = cv?.parentNode;
    if (!stage) return undefined;
    // three.js needs WebGL2: ask a throwaway canvas first, so a machine without it gets no console error, only the photo
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return undefined;
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    let rd;
    try {
      rd = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rd.toneMapping = ACESFilmicToneMapping;
    rd.toneMappingExposure = 1.08;
    const scene = new Scene();
    const cam = new PerspectiveCamera(30, 1, 0.1, 60);
    const env = studio(rd);
    scene.environment = env.texture;

    const metal = (color, roughness) =>
      new MeshStandardMaterial({ color, metalness: 1, roughness });
    const copper = metal('#c97a45', 0.26);
    // half the loops in the base copper, a quarter darker, a quarter lighter
    const coppers = [copper, copper, metal('#b05d2c', 0.34), metal('#dc9d6c', 0.22)];
    const tag = new MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.4,
      side: DoubleSide,
    });
    const coil = makeCoil(coppers, metal('#babec0', 0.3), tag);
    // spin turns and bobs the whole; tilt leans the coil toward the viewer
    const spin = new Group();
    const tilt = new Group();
    tilt.rotation.set(0.98, 0, -0.2);
    tilt.add(coil);
    spin.add(tilt);
    spin.rotation.y = -0.5;
    scene.add(spin);

    const shadowMat = new MeshBasicMaterial({
      map: shadowTexture(),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const shadow = new Mesh(new PlaneGeometry(3.4, 3.4), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.3;
    scene.add(shadow);

    // intensities are in physical units already: no factor needed
    const key = new DirectionalLight(linear(0xfff2e2), 2.4);
    key.position.set(-3, 4, 3);
    const fill = new DirectionalLight(linear(0xdfe8ff), 0.9);
    fill.position.set(4, 1, -2);
    scene.add(key, fill, new AmbientLight(0xffffff, 0.12));

    let stopped = false;
    let lost = false;
    let shown = false;
    let raf = 0;
    function draw() {
      if (lost) return;
      rd.render(scene, cam);
      if (shown) return;
      shown = true;
      stage.classList.add('co-3d');
    }

    function size() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      rd.setSize(w, h, false);
      cam.aspect = w / h;
      // the coil takes about 70% of the stage's short side, clear of the corner labels
      const far = 6.1 / Math.min(1, cam.aspect);
      cam.position.set(0, far * 0.15, far);
      cam.lookAt(0, -0.08, 0);
      cam.updateProjectionMatrix();
      draw();
    }
    const ro = new ResizeObserver(size);
    ro.observe(stage);

    const family = getComputedStyle(cv).fontFamily;
    const fonts = document.fonts;
    Promise.all([fonts?.load(`800 60px ${family}`), fonts?.load(`600 28px ${family}`)])
      .catch(() => {})
      .then(() => {
        if (stopped) return;
        tag.map = tagTexture(family);
        tag.needsUpdate = true;
        draw();
      });

    // a lost context (GPU reset, memory pressure on phones) brings the photo back for good
    const onLost = () => {
      lost = true;
      stage.classList.remove('co-3d');
    };
    cv.addEventListener('webglcontextlost', onLost);

    let visible = true;
    let io;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    const t0 = performance.now();
    function frame(now) {
      raf = 0;
      if (stopped || lost || !visible || document.hidden) return;
      const t = (now - t0) / 1000;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      spin.rotation.y = -0.5 + t * 0.22 + window.scrollY * 0.0016 + mx;
      tilt.rotation.x = 0.98 + my;
      coil.rotation.y = t * 0.05;
      const bob = Math.sin(t * 0.9) * 0.06;
      spin.position.y = bob;
      shadow.scale.setScalar(1 - bob * 0.8);
      shadowMat.opacity = 0.9 - bob * 2;
      draw();
      raf = requestAnimationFrame(frame);
    }
    const play = () => {
      if (!raf && !stopped) raf = requestAnimationFrame(frame);
    };
    const onMove = e => {
      const b = stage.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width - 0.5) * 0.35;
      ty = ((e.clientY - b.top) / b.height - 0.5) * 0.25;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    // reduced motion: the frames drawn on resize and when the tag is ready are all there is
    if (!reduce) {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        play();
      });
      io.observe(stage);
      document.addEventListener('visibilitychange', play);
      if (window.matchMedia('(pointer: fine)').matches) {
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);
      }
      play();
    }

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', play);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      cv.removeEventListener('webglcontextlost', onLost);
      stage.classList.remove('co-3d');
      const materials = new Set();
      scene.traverse(o => {
        if (!o.isMesh) return;
        o.geometry.dispose();
        materials.add(o.material);
      });
      materials.forEach(m => {
        m.map?.dispose();
        m.dispose();
      });
      env.dispose();
      rd.dispose();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
