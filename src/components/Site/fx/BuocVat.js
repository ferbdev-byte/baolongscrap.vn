'use client';
import { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LinearSRGBColorSpace,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  TorusGeometry,
  WebGLRenderer,
} from 'three';
import { cheDoChuyenDong } from './chuyenDong';

// The small 3D object of the four steps (ported from the approved prototype, three r128 -> r185):
// phone -> quote slip -> truck -> money. On a step change the old one spins and shrinks, the new one pops in (~0.6 s).

// Studio light copied from the hero pile (pile/ScrapScene.js), so the metal reads the same
function studio(rd) {
  const es = new Scene();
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

const hop = (w, h, d) => new BoxGeometry(w, h, d);
const tru = (r, h, n) => new CylinderGeometry(r, r, h, n);
function them(cha, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  cha.add(m);
  return m;
}
// rounded rectangle centred on the origin
function oTron(w, h, r) {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Four objects, each about 1.3 units tall or wide, centred on the origin. */
function lamVat(M) {
  const { XANH, CHANH, GIAY, MAN, MUC, KINH, KIM, DONG, LOP } = M;
  function dienThoai() {
    const g = new Group();
    const z = 0.047;
    const v = 0.022;
    const d = 0.09 - 2 * v;
    const body = new ExtrudeGeometry(oTron(0.66 - 2 * v, 1.28 - 2 * v, 0.11), {
      depth: d,
      bevelEnabled: true,
      bevelThickness: v,
      bevelSize: v,
      bevelSegments: 3,
      curveSegments: 8,
    });
    them(g, body, XANH, 0, 0, -d / 2);
    them(g, new ShapeGeometry(oTron(0.56, 1.16, 0.07), 6), MAN, 0, 0, z); // lit screen
    them(g, new CircleGeometry(0.11, 28), XANH, 0, 0.3, z + 0.002); // caller photo
    them(g, hop(0.3, 0.04, 0.004), MUC, 0, 0.12, z + 0.002); // name
    them(g, hop(0.2, 0.028, 0.004), MUC, 0, 0.05, z + 0.002); // number
    them(g, new CircleGeometry(0.12, 28), CHANH, 0, -0.36, z + 0.002); // call button
    them(g, new CircleGeometry(0.018, 12), MUC, 0, 0.53, z + 0.002); // front camera
    [0.17, 0.29].forEach(r =>
      them(
        g,
        new TorusGeometry(r, 0.024, 8, 24, Math.PI / 3),
        CHANH,
        0.3,
        0.62,
        0,
        0,
        0,
        Math.PI / 12
      )
    ); // ringing waves
    g.rotation.set(-0.06, -0.5, 0.05);
    return g;
  }
  function phieu() {
    const g = new Group();
    const to = new BoxGeometry(0.92, 1.2, 0.016, 1, 12, 1);
    const p = to.attributes.position;
    const cong = y => (0.06 * y * y) / 0.36; // paper curls a little at both ends
    for (let j = 0; j < p.count; j++) p.setZ(j, p.getZ(j) + cong(p.getY(j)));
    to.computeVertexNormals();
    them(g, to, GIAY, 0, 0, 0);
    const dong = (w, h, x, y, mat) => them(g, hop(w, h, 0.004), mat, x, y, cong(y) + 0.01);
    dong(0.42, 0.075, -0.16, 0.45, XANH); // title
    [0.27, 0.17, 0.07, -0.03].forEach(y => {
      dong(0.4, 0.03, -0.11, y, MUC);
      dong(0.14, 0.03, 0.27, y, MUC);
    }); // rows: kind, amount
    dong(0.76, 0.008, 0, -0.12, XANH); // rule above the total
    dong(0.26, 0.05, 0.21, -0.2, XANH); // total
    const dau = new Group(); // lime stamp with a tick
    them(dau, tru(0.17, 0.03, 40), CHANH, 0, 0, 0, Math.PI / 2);
    them(dau, hop(0.085, 0.032, 0.01), XANH, -0.04, -0.012, 0.018, 0, 0, -0.8);
    them(dau, hop(0.16, 0.032, 0.01), XANH, 0.03, 0.01, 0.018, 0, 0, 0.9);
    dau.position.set(-0.2, -0.4, cong(-0.4) + 0.03);
    dau.rotation.z = 0.2;
    g.add(dau);
    g.rotation.set(-0.22, -0.42, 0.04);
    return g;
  }
  function xeTai() {
    const g = new Group();
    const y = -0.14;
    them(g, hop(1.46, 0.09, 0.42), LOP, -0.02, y - 0.1, 0); // chassis
    them(g, hop(0.94, 0.62, 0.62), XANH, -0.28, y + 0.3, 0); // box
    them(g, hop(0.945, 0.07, 0.625), CHANH, -0.28, y + 0.06, 0); // lime band
    them(g, hop(0.44, 0.52, 0.58), XANH, 0.45, y + 0.2, 0); // cab
    them(g, hop(0.02, 0.2, 0.46), KINH, 0.672, y + 0.3, 0); // windscreen
    them(g, hop(0.26, 0.18, 0.585), KINH, 0.47, y + 0.32, 0); // side windows
    them(g, hop(0.05, 0.09, 0.6), CHANH, 0.69, y - 0.06, 0); // bumper
    [-0.2, 0.2].forEach(z => them(g, hop(0.02, 0.05, 0.09), GIAY, 0.673, y + 0.1, z)); // lights
    [
      [0.44, 0.29],
      [0.44, -0.29],
      [-0.46, 0.29],
      [-0.46, -0.29],
    ].forEach(([x, z]) => {
      them(g, tru(0.155, 0.12, 24), LOP, x, y - 0.17, z, Math.PI / 2);
      them(g, tru(0.07, 0.125, 16), KIM, x, y - 0.17, z, Math.PI / 2);
    });
    g.rotation.set(0.1, -0.62, 0);
    return g;
  }
  function tienMat() {
    // a banded stack and two coins; no real banknote drawn
    const g = new Group();
    let to;
    for (let k = 0; k < 6; k++)
      to = them(
        g,
        hop(1, 0.024, 0.5),
        CHANH,
        Math.sin(k * 2.1) * 0.02,
        k * 0.026,
        Math.cos(k * 1.7) * 0.015,
        0,
        Math.sin(k * 1.3) * 0.05,
        0
      );
    them(to, hop(0.5, 0.004, 0.3), GIAY, 0.08, 0.013, 0); // paper panel on the top note
    them(to, tru(0.07, 0.006, 24), XANH, 0.08, 0.015, 0); // round seal
    them(g, hop(0.13, 0.17, 0.515), XANH, -0.28, 0.065, 0); // paper band
    them(g, tru(0.17, 0.045, 36), DONG, 0.38, 0.175, 0.12); // coins
    them(g, tru(0.15, 0.045, 36), KIM, 0.3, 0.22, 0.16, 0.25, 0, 0.15);
    g.rotation.set(0.5, -0.4, 0);
    g.position.y = -0.3;
    g.scale.setScalar(1.12);
    return g;
  }
  // [object, shadow width, shadow depth]
  return [
    [dienThoai(), 0.8, 0.34],
    [phieu(), 1, 0.42],
    [xeTai(), 1.7, 0.75],
    [tienMat(), 1.45, 0.8],
  ];
}

/** Builds the scene on the canvas; returns [change step, dispose], or null without WebGL. */
function tao(cv, buoc) {
  // r185 needs WebGL2: ask a throwaway canvas first, so a machine without it gets no console error
  const probe = document.createElement('canvas').getContext('webgl2');
  if (!probe) return null;
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  let rd;
  try {
    rd = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  } catch {
    return null;
  }
  const vung = cv.parentNode;
  const giam = cheDoChuyenDong() === 'tat';
  rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  rd.toneMapping = ACESFilmicToneMapping;
  rd.toneMappingExposure = 1.05;
  const sc = new Scene();
  const cam = new PerspectiveCamera(24, 1, 0.1, 40);
  const env = studio(rd);
  sc.environment = env.texture;
  // r128 lights were π times brighter per unit of intensity
  const nang = new DirectionalLight(0xffffff, 0.7 * Math.PI);
  nang.position.set(-2, 4, 3);
  sc.add(nang);

  // r185 reads hex colours as sRGB itself (r128 needed convertSRGBToLinear); sang: extra glow for screen and paper
  const chat = (mau, kl, nham, sang = 0) => {
    const c = new Color(mau);
    return new MeshStandardMaterial({
      color: c,
      metalness: kl,
      roughness: nham,
      emissive: c.clone().multiplyScalar(sang),
    });
  };
  const M = {
    XANH: chat('#104028', 0.3, 0.36),
    CHANH: chat('#c4e33e', 0.05, 0.5), // a touch deeper than #d4ef5c: studio light and ACES wash it out
    GIAY: chat('#f8f8f4', 0, 0.7, 0.1),
    MAN: chat('#f8f8f4', 0, 0.5, 0.3),
    MUC: chat('#4b5a52', 0, 0.8),
    KINH: chat('#dcede8', 0.1, 0.08),
    KIM: chat('#c9ced1', 1, 0.28),
    DONG: chat('#c8774a', 1, 0.3),
    LOP: chat('#1c2621', 0, 0.7),
  };

  const san = new Group(); // sways
  const noi = new Group(); // bobs
  san.add(noi);
  sc.add(san);
  // k: current size 0..1 (overshoots a little), v: speed, muc: shown or not, luc: when the pop-in starts
  const VAT = lamVat(M).map(([o0, w, d]) => {
    const o = new Group();
    o.add(o0);
    o.visible = false;
    noi.add(o);
    return { o, k: 0, v: 0, muc: 0, luc: 0, w, d };
  });
  // soft round shadow under the object, sized to what is showing
  const bc = document.createElement('canvas');
  bc.width = bc.height = 64;
  const g2 = bc.getContext('2d');
  const gr = g2.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(6,30,18,.5)');
  gr.addColorStop(0.5, 'rgba(6,30,18,.22)');
  gr.addColorStop(1, 'rgba(6,30,18,0)');
  g2.fillStyle = gr;
  g2.fillRect(0, 0, 64, 64);
  const bong = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({
      map: new CanvasTexture(bc),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
  );
  bong.rotation.x = -Math.PI / 2;
  bong.position.y = -0.86;
  san.add(bong);

  function datVat() {
    VAT.forEach(m => {
      m.o.visible = m.k > 0.01;
      m.o.scale.setScalar(Math.max(m.k, 0.01));
      m.o.rotation.y = (1 - m.k) * (m.muc ? -2.2 : 2.6); // leaving: spins away; coming: turns into place
    });
  }
  function ve() {
    let w = 0;
    let d = 0;
    VAT.forEach(m => {
      const k = Math.max(0, m.k);
      w += k * m.w;
      d += k * m.d;
    });
    bong.scale.set(Math.max(w, 0.01), Math.max(d, 0.01), 1);
    bong.material.opacity = 1 - noi.position.y * 4;
    rd.render(sc, cam);
  }
  function dung() {
    const w = vung.clientWidth;
    const h = vung.clientHeight;
    if (!w || !h) return;
    rd.setSize(w, h, false);
    cam.aspect = w / h;
    const d = 5 * Math.max(1, 1.15 / cam.aspect); // narrow frame: step back so the truck still fits
    cam.position.set(0, d * 0.2, d * 0.98);
    cam.lookAt(0, -0.06, 0);
    cam.updateProjectionMatrix();
    ve();
  }

  // springs: the old object shrinks without bounce, the new one grows with a small overshoot, ~0.6 s
  function loXo(h, s) {
    let dong = false;
    VAT.forEach(m => {
      const muc = m.muc && s >= m.luc ? 1 : 0;
      const cung = muc ? 170 : 400;
      const tat = muc ? 15 : 40;
      m.v += (cung * (muc - m.k) - tat * m.v) * h;
      m.k += m.v * h;
      if (!muc && m.k < 0) {
        m.k = 0;
        m.v = 0;
      }
      if (Math.abs(muc - m.k) > 1e-3 || Math.abs(m.v) > 1e-3 || muc !== m.muc) dong = true;
      else {
        m.k = muc;
        m.v = 0;
      }
    });
    return dong;
  }
  let chay = false;
  let raf = 0;
  let nhin = false;
  let tTr = 0;
  let tDoi = -99;
  let bien = 0;
  function lap(tg) {
    chay = false;
    const s = tg / 1000;
    const dt = tTr ? Math.min(0.05, s - tTr) : 1 / 60;
    const n = Math.max(1, Math.ceil(dt * 240));
    let dong = false;
    tTr = s;
    for (let i = 0; i < n; i++) dong = loXo(dt / n, s) || dong;
    datVat();
    // gentle sway and bob while watched; 12 s with no step change or scroll, it settles and drawing stops
    const muc = s - tDoi < 12 ? 1 : 0;
    bien += (muc - bien) * Math.min(1, dt * 1.6);
    san.rotation.y = Math.sin(s * 0.5) * 0.3 * bien;
    noi.position.y = (Math.sin(s * 1.25) * 0.5 + 0.5) * 0.05 * bien;
    ve();
    if (nhin && (dong || muc || bien > 0.003)) xin();
    else tTr = 0;
  }
  // rAF also pauses itself in a hidden tab
  function xin() {
    if (!chay) {
      chay = true;
      raf = requestAnimationFrame(lap);
    }
  }
  function song() {
    if (!nhin) return;
    tDoi = performance.now() / 1000;
    xin();
  }

  function doiVat(i) {
    const s = performance.now() / 1000;
    const cho = VAT.some((m, n) => n !== i && m.k > 0.05) ? 0.14 : 0;
    VAT.forEach((m, n) => {
      m.muc = n === i ? 1 : 0;
      m.luc = s + cho;
    });
    if (giam) {
      // reduced motion: swap at once, no spin
      VAT.forEach(m => {
        m.k = m.muc;
        m.v = 0;
      });
      datVat();
      ve();
      return;
    }
    song();
  }

  doiVat(buoc);
  datVat();
  rd.compile(sc, cam); // compile all four objects now, so a step change never stalls a frame
  const ro = new ResizeObserver(dung);
  ro.observe(vung);
  dung();
  let io;
  if (!giam) {
    io = new IntersectionObserver(e => {
      nhin = e[0].isIntersecting;
      song();
    });
    io.observe(vung);
    window.addEventListener('scroll', song, { passive: true }); // keeps the sway alive while scrolling here
  }

  return [
    doiVat,
    () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener('scroll', song);
      sc.traverse(o => o.geometry?.dispose());
      Object.values(M).forEach(m => m.dispose());
      bong.material.map.dispose();
      bong.material.dispose();
      env.dispose();
      rd.dispose();
    },
  ];
}

export default function BuocVat({ buoc, onLoi }) {
  const ref = useRef(null);
  const doi = useRef(null);
  const buocRef = useRef(buoc);
  buocRef.current = buoc;

  useEffect(() => {
    doi.current?.(buoc);
  }, [buoc]);

  useEffect(() => {
    let bo = null;
    // build when the browser is idle: the first shader compile takes ~0.2 s
    const idle = window.requestIdleCallback || (cb => setTimeout(cb, 50));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(
      () => {
        const r = tao(ref.current, buocRef.current);
        if (!r) return onLoi(false); // no WebGL: the parent hides the frame, steps still light up
        [doi.current, bo] = r;
      },
      { timeout: 800 }
    );
    return () => {
      cancel(id);
      doi.current = null;
      bo?.();
    };
  }, [onLoi]);

  return <canvas ref={ref} />;
}
