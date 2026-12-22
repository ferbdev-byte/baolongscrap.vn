'use client';
import { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  InstancedMesh,
  LatheGeometry,
  LinearSRGBColorSpace,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  Path,
  PCFShadowMap,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Scene,
  ShadowMaterial,
  Shape,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import {
  dropIn,
  flattenGround,
  jolt,
  makeRng,
  pieceCount,
  pieceSize,
  rollOff,
  step,
  TICK,
} from './physics';

// The hero's 3D scrap pile (ported from the approved design prototype, three r128 -> r185): metal falls, collides and
// piles up on top of the big name; now and then the oldest piece rolls off an edge and falls in again, and scrolling
// down jolts the pile. The canvas fills its parent; the parent's [data-ran] words and [data-ran-hop] boxes are the ground.

function merge(list) {
  let p = [];
  let n = [];
  for (let g of list) {
    g = g.index ? g.toNonIndexed() : g;
    g.computeVertexNormals();
    p = p.concat(Array.from(g.attributes.position.array));
    n = n.concat(Array.from(g.attributes.normal.array));
  }
  const b = new BufferGeometry();
  b.setAttribute('position', new Float32BufferAttribute(p, 3));
  b.setAttribute('normal', new Float32BufferAttribute(n, 3));
  return b;
}

const lighten = hex => (hex === '#104028' ? '#3f8a5e' : hex);
const v2 = points => points.map(([x, y]) => new Vector2(x, y));
const metal = (metalness, roughness) =>
  new MeshStandardMaterial({ color: 0xffffff, metalness, roughness, side: DoubleSide });

/** [geometry, material, share, scale xyz, collision radius per size, colours]; sizes are ~1 unit, scaled in px. */
function makeKinds() {
  const can = new LatheGeometry(
    v2([
      [0, -0.8],
      [0.34, -0.8],
      [0.44, -0.75],
      [0.5, -0.62],
      [0.5, 0.58],
      [0.43, 0.72],
      [0.39, 0.8],
      [0.37, 0.84],
      [0.33, 0.84],
      [0.33, 0.8],
      [0, 0.78],
    ]),
    30
  );
  const pipe = new LatheGeometry(
    v2([
      [0.33, -0.9],
      [0.45, -0.9],
      [0.45, 0.9],
      [0.33, 0.9],
      [0.33, -0.9],
    ]),
    28
  );
  const coil = new TorusGeometry(0.4, 0.14, 14, 36);
  const thread = [];
  for (let y = -0.95; y < 0.42; y += 0.09) thread.push([0.25, y], [0.21, y + 0.045]);
  const bolt = merge([
    new CylinderGeometry(0.5, 0.5, 0.34, 6).translate(0, 0.6, 0),
    new LatheGeometry(v2([[0, -0.98], ...thread, [0.25, 0.45], [0, 0.45]]), 18),
  ]);
  const hex = new Shape();
  for (let a = 0; a < 6; a++) {
    const x = Math.cos((a * Math.PI) / 3) * 0.5;
    const y = Math.sin((a * Math.PI) / 3) * 0.5;
    if (a) hex.lineTo(x, y);
    else hex.moveTo(x, y);
  }
  const hole = new Path();
  hole.absarc(0, 0, 0.23, 0, Math.PI * 2, true);
  hex.holes.push(hole);
  const nut = new ExtrudeGeometry(hex, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 20,
  }).translate(0, 0, -0.15);
  const ingot = new CylinderGeometry(0.44, 0.7071, 1, 4, 1).rotateY(Math.PI / 4).toNonIndexed();
  ingot.computeVertexNormals();
  const billet = new BoxGeometry(1, 1, 1, 2, 2, 2);
  const normals = billet.attributes.normal;
  const positions = billet.attributes.position;
  const corner = new Vector3();
  const normal = new Vector3();
  for (let j = 0; j < normals.count; j++) {
    // normals lean toward the corner: the edges look rounded and catch light like real steel
    corner.fromBufferAttribute(positions, j).normalize();
    normal
      .fromBufferAttribute(normals, j)
      .multiplyScalar(0.72)
      .addScaledVector(corner, 0.28)
      .normalize();
    normals.setXYZ(j, normal.x, normal.y, normal.z);
  }
  return [
    [
      can,
      metal(0.55, 0.3),
      0.3,
      [1, 1, 1],
      0.82,
      ['#d4ef5c', '#104028', '#f1f1ec', '#d4ef5c', '#c9ced1'],
    ],
    [pipe, metal(1, 0.3), 0.17, [1, 1, 1], 0.9, ['#c8774a', '#b8693d', '#d58f61']],
    [coil, metal(1, 0.34), 0.09, [1.05, 1.05, 1.05], 0.56, ['#c8774a', '#a95c33']],
    [bolt, metal(1, 0.36), 0.14, [0.82, 0.82, 0.82], 0.8, ['#a9afb3', '#8e959a']],
    [nut, metal(1, 0.32), 0.1, [1, 1, 1], 0.5, ['#b3b8bb', '#9aa0a4']],
    [ingot, metal(1, 0.24), 0.1, [1.5, 0.42, 0.62], 0.82, ['#d6dadd']],
    [billet, metal(0.9, 0.52), 0.1, [1.25, 0.52, 0.52], 0.72, ['#6c757b', '#7b4a33', '#5d656b']],
  ];
}

/** A grey photo studio with soft boxes, so the metal reflects like a product shot. */
function studio(rd) {
  const es = new Scene();
  // r128 read this hex as linear; keep the same grey
  const wall = new MeshBasicMaterial({
    color: new Color().setHex(0x8d918e, LinearSRGBColorSpace),
    side: BackSide,
  });
  es.add(new Mesh(new BoxGeometry(10, 10, 10), wall));
  const panel = (x, y, z, w, h, k) => {
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ side: DoubleSide, toneMapped: false })
    );
    m.material.color.setScalar(k);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    es.add(m);
  };
  panel(0, 4.8, 1, 6, 3, 5);
  panel(-4.8, 1, 2, 2.5, 5, 2.4);
  panel(4.8, 0, -1, 2, 4, 1.6);
  panel(0, 0, 4.8, 4, 1.2, 1.2);
  panel(0, -4.8, 0, 8, 8, 0.55);
  const pm = new PMREMGenerator(rd);
  const target = pm.fromScene(es, 0.04);
  pm.dispose();
  es.traverse(o => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return target;
}

// dark: on the footer's green band the logo-green pieces would vanish, so they take a lighter green
export default function ScrapScene({ dark = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const area = cv?.parentNode;
    if (!area) return undefined;
    // r185 needs WebGL2: ask a throwaway canvas first, so a machine without it gets no console error, only the words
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
    rd.toneMappingExposure = 1.05;
    rd.shadowMap.enabled = true;
    rd.shadowMap.type = PCFShadowMap;
    const sc = new Scene();
    const cam = new OrthographicCamera(0, 1, 0, -1, -2000, 2000);
    cam.position.z = 1000;
    const env = studio(rd);
    sc.environment = env.texture;
    // r128 lights were π times brighter per unit of intensity
    const sun = new DirectionalLight(0xffffff, 1.15 * Math.PI);
    sun.castShadow = true;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.6;
    sun.shadow.radius = 3;
    sc.add(sun, sun.target);
    const floor = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.17 }));
    floor.receiveShadow = true;
    sc.add(floor);

    const KINDS = makeKinds();
    const rng = makeRng(7);
    const pieces = [];
    const meshes = [];
    const M = new Matrix4();
    const Qd = new Quaternion();
    const P = new Vector3();
    const S = new Vector3();
    const Wv = new Vector3();
    let W = 0;
    let H = 0;
    let ground = [];
    let idle = 0;
    let t0 = 0;
    let raf = 0;
    let started = false;
    let stopped = false;
    let visible = true;
    // the living pile: its timer, the drop count, when the next piece may fall in again, scrolling down
    let timer = 0;
    let drops = 0;
    let nextDrop = 0;
    let scrolled = 0;
    let rolledAt = 0;
    let lastY = window.scrollY;

    // The ground: the top of the name in 2 px columns, from the same words drawn on a 2D canvas in the same font
    function measureGround() {
      const r = area.getBoundingClientRect();
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(W));
      c.height = Math.max(1, Math.round(H));
      const g = c.getContext('2d', { willReadFrequently: true });
      const words = [];
      area.querySelectorAll('[data-ran] span, [data-ran-hop]').forEach(el => {
        let box = el;
        if (!el.hasAttribute('data-ran-hop')) {
          // the word's own text: a whole-line block padded above for a drawn accent is wider and taller than its letters
          box = document.createRange();
          box.selectNodeContents(el.firstChild || el);
        }
        const b = box.getBoundingClientRect();
        const x = b.left - r.left;
        const y0 = b.top - r.top;
        if (el.hasAttribute('data-ran-hop')) {
          g.fillRect(x, y0, b.width, b.height);
          return;
        }
        const cs = getComputedStyle(el);
        g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ('letterSpacing' in g)
          g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
        const base =
          y0 + (g.measureText('Hg').fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.95);
        g.fillText(el.textContent.toLocaleUpperCase('vi'), x, base);
        words.push([x, x + b.width, base - g.measureText('H').actualBoundingBoxAscent]);
      });
      const d = g.getImageData(0, 0, c.width, c.height).data;
      const cols = [];
      for (let x = 0; x < c.width; x += 2) {
        let y = 0;
        while (y < c.height && d[(y * c.width + x) * 4 + 3] <= 100) y++;
        cols.push(y);
      }
      ground = flattenGround(cols, words);
    }

    function size() {
      W = area.clientWidth;
      H = area.clientHeight;
      rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      rd.setSize(W, H, false);
      cam.left = 0;
      cam.right = W;
      cam.top = 0;
      cam.bottom = -H;
      cam.updateProjectionMatrix();
      floor.scale.set(W * 1.4, H * 1.6, 1);
      floor.position.set(W / 2, -H / 2, -90);
      sun.target.position.set(W / 2, -H / 2, 0);
      sun.position.set(W / 2 - 500, -H / 2 + 900, 1400);
      const k = Math.max(W, H) * 0.9;
      const sh = sun.shadow.camera;
      sh.left = -k;
      sh.right = k;
      sh.top = k;
      sh.bottom = -k;
      sh.near = 10;
      sh.far = 4000;
      sh.updateProjectionMatrix();
      const mapSize = W > 700 ? 2048 : 1024;
      sun.shadow.mapSize.set(mapSize, mapSize);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
      measureGround();
    }

    function createPieces() {
      const co = pieceSize(W);
      const n = pieceCount(W, H);
      const counts = KINDS.map(() => 0);
      for (let i = 0; i < n; i++) {
        const k = rng();
        let l = 0;
        let sum = KINDS[0][2];
        while (k > sum && l < KINDS.length - 1) sum += KINDS[++l][2];
        const s = co * (0.78 + rng() * 0.45);
        const colours = KINDS[l][5];
        pieces.push({
          l,
          i: counts[l]++,
          s,
          r: s * KINDS[l][4],
          x: 0,
          y: 0,
          px: 0,
          py: 0,
          z: (rng() - 0.5) * 40,
          vao: false,
          tre: i * (1.9 / n) + rng() * 0.25,
          q: new Quaternion().setFromEuler(new Euler(rng() * 6.3, rng() * 6.3, rng() * 6.3)),
          w: new Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).multiplyScalar(7),
          mau: dark
            ? lighten(colours[Math.floor(rng() * colours.length)])
            : colours[Math.floor(rng() * colours.length)],
          cham: 0,
          rolling: 0, // frames spent rolling off an edge
          vroll: 0,
          again: false, // has rolled off once: falls in again, one piece at a time
          born: 0,
        });
      }
      KINDS.forEach(([geometry, material], index) => {
        const im = new InstancedMesh(geometry, material, Math.max(1, counts[index]));
        im.count = counts[index];
        im.castShadow = true;
        im.receiveShadow = true;
        im.frustumCulled = false;
        sc.add(im);
        meshes.push(im);
      });
      const colour = new Color();
      pieces.forEach(m => meshes[m.l].setColorAt(m.i, colour.set(m.mau)));
      meshes.forEach(im => {
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
      });
    }

    // falling: tumbles freely; touching: rolls the way it slides, then stops
    function spin(m, s) {
      const vx = (m.x - m.px) / TICK;
      if (m.cham) {
        Wv.set(0, 0, (-vx / m.r) * 0.9);
        m.w.lerp(Wv, 0.25);
      } else m.w.multiplyScalar(0.999);
      const angle = m.w.length() * s;
      if (angle > 1e-5) {
        Qd.setFromAxisAngle(Wv.copy(m.w).normalize(), angle);
        m.q.premultiply(Qd);
      }
    }

    function draw() {
      for (const m of pieces) {
        const scale = KINDS[m.l][3];
        P.set(m.vao ? m.x : -999, m.vao ? -m.y : 999, m.z);
        S.set(scale[0] * m.s, scale[1] * m.s, scale[2] * m.s);
        M.compose(P, m.q, S);
        meshes[m.l].setMatrixAt(m.i, M);
      }
      meshes.forEach(im => {
        im.instanceMatrix.needsUpdate = true;
      });
      rd.render(sc, cam);
    }

    function loop(time) {
      raf = 0;
      if (!t0) t0 = time;
      const t = (time - t0) / 1000;
      let moving = 0;
      if (scrolled) {
        // a scroll step of 20 px or more may also roll a piece off, at most one every 0.22 s
        if (scrolled >= 20 && t - rolledAt > 0.22) {
          if (rollOff(pieces, ground, W, 380 + Math.random() * 160, Math.random)) rolledAt = t;
        }
        jolt(pieces, scrolled, Math.random);
        scrolled = 0;
      }
      for (let b = 0; b < 2; b++) {
        for (const m of pieces) {
          if (m.vao || t <= m.tre) continue;
          if (m.again) {
            // pieces that rolled off fall in again one at a time, not in a clump
            if (t < nextDrop) continue;
            nextDrop = t + 0.35 + Math.random() * 0.5;
          }
          dropIn(m, W, rng, ++drops);
        }
        step(pieces, ground, W, H);
      }
      for (const m of pieces) {
        if (!m.vao) {
          moving++;
          continue;
        }
        if (m.rolling) {
          m.z += (100 - m.z) * 0.12; // comes out in front of the pile, eased so its shadow does not jump
          // out of the frame (further out on the left, where its shadow trails to the right) or stuck: it leaves
          if (m.x < -m.s * 1.2 - 90 || m.x > W + m.s * 1.2 || ++m.rolling > 300) {
            leave(m, t);
            moving++;
            continue;
          }
        }
        spin(m, TICK * 2);
        if (Math.abs(m.x - m.px) + Math.abs(m.y - m.py) > 0.05) moving++;
      }
      draw();
      idle = moving ? 0 : idle + 1;
      if (idle < 40 && visible) ask(); // still for 40 frames: stop drawing to spare the device
    }
    function ask() {
      if (started && !stopped && !raf) raf = requestAnimationFrame(loop);
    }

    // rolled out of the frame: a moment later it falls in again from the top, like a new piece
    function leave(m, t) {
      m.vao = false;
      m.rolling = 0;
      m.again = true;
      m.cham = 0;
      m.z = (Math.random() - 0.5) * 40;
      m.tre = t + 0.3 + Math.random() * 1.2;
      m.w.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(7);
    }

    // every 2.6-4.2 s while the pile is on screen, the oldest free piece rolls off an edge
    function liven() {
      timer = setTimeout(liven, 2600 + Math.random() * 1600);
      if (!visible || document.hidden) return;
      if (rollOff(pieces, ground, W, 240 + Math.random() * 120, Math.random)) {
        idle = 0;
        ask();
      }
    }

    function start() {
      if (stopped) return;
      size();
      createPieces();
      started = true;
      if (reduce) {
        // reduced motion: work out the settled pile first, draw it once
        for (const m of pieces) {
          dropIn(m, W, rng);
          m.y = -m.r - rng() * H;
          m.py = m.y;
        }
        for (let i = 0; i < 900; i++) step(pieces, ground, W, H);
        for (const m of pieces) m.w.set(0, 0, 0);
        draw();
        return;
      }
      ask();
      timer = setTimeout(liven, 4200); // the first drop has settled by then
    }

    // New size (window, phone turned): a piece that ends up inside the letters is lifted above them and falls again
    function resize() {
      if (!started || stopped) return;
      const w0 = W;
      if (area.clientWidth === w0 && area.clientHeight === H) return;
      size();
      for (const m of pieces) {
        if (!m.vao) continue;
        m.x = Math.max(m.r, Math.min(W - m.r, (m.x * W) / w0));
        const c1 = Math.min(ground.length - 1, Math.ceil((m.x + m.r) / 2));
        let top = H;
        for (let c = Math.max(0, Math.floor((m.x - m.r) / 2)); c <= c1; c++)
          top = Math.min(top, ground[c]);
        m.y = Math.min(m.y, top - m.r);
        m.px = m.x;
        m.py = m.y;
      }
      if (reduce) for (let i = 0; i < 600; i++) step(pieces, ground, W, H);
      draw(); // a resized canvas is blank until drawn
      if (!reduce) {
        idle = 0;
        ask();
      }
    }
    const ro = new ResizeObserver(resize);
    ro.observe(area);

    // the pointer pushes pieces aside
    function nudge(e) {
      const r = area.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (y < 0 || y > H) return;
      let hit = false;
      for (const m of pieces) {
        if (!m.vao || m.rolling) continue;
        const dx = m.x - x;
        const dy = m.y - y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const R = m.r + 46;
        if (d < R && d > 0.1) {
          m.x += (dx / d) * (R - d) * 0.22;
          m.y += Math.min(0, (dy / d) * (R - d) * 0.3) - 1.5;
          hit = true;
        }
      }
      if (hit) {
        idle = 0;
        ask();
      }
    }
    // scrolling down while the pile is on screen jolts it
    function onScroll() {
      const y = window.scrollY;
      const d = y - lastY;
      lastY = y;
      if (d > 0 && visible && pieces.length) {
        scrolled += d;
        idle = 0;
        ask();
      }
    }
    let io;
    if (!reduce) {
      window.addEventListener('pointermove', nudge, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      io = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible) ask();
      });
      io.observe(area);
    }

    // measure the letters only once the web font is in, or pieces would rest on the fallback font's outline
    let first = 0;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!stopped) first = requestAnimationFrame(start);
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(first);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener('pointermove', nudge);
      window.removeEventListener('scroll', onScroll);
      meshes.forEach(im => im.dispose());
      KINDS.forEach(([geometry, material]) => {
        geometry.dispose();
        material.dispose();
      });
      floor.geometry.dispose();
      floor.material.dispose();
      sun.dispose();
      env.dispose();
      rd.dispose();
    };
  }, [dark]);

  return <canvas ref={ref} className="canh" aria-hidden="true" />;
}
