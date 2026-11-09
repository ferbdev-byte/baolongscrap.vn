'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const NEON = new THREE.Color(0x3dff8f);
const AQUA = new THREE.Color(0x1affe0);
const DANGER = new THREE.Color(0xff5470);

/**
 * Admin login backdrop: a wireframe "recycling core" with orbiting particle
 * rings. `status` ('idle' | 'loading' | 'error' | 'success') is read through a
 * ref so the scene never rebuilds:
 *   loading → core spins up, rings accelerate
 *   error   → red flash + shake
 *   success → rings expand and the camera dives in
 */
export default function LoginScene({ status = 'idle' }) {
  const mountRef = useRef(null);
  const statusRef = useRef(status);
  const changedAtRef = useRef(0);

  useEffect(() => {
    statusRef.current = status;
    changedAtRef.current = performance.now();
  }, [status]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 768px)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !small });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1 : 1.75));
    const size = () => [mount.clientWidth, mount.clientHeight];
    renderer.setSize(...size());
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05110c, 0.045);
    const camera = new THREE.PerspectiveCamera(50, size()[0] / size()[1], 0.1, 100);
    camera.position.set(0, 0, 11);

    const root = new THREE.Group();
    scene.add(root);

    // Core: nested wireframe polyhedra
    const coreMat = new THREE.MeshBasicMaterial({
      color: NEON.clone(),
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const innerMat = coreMat.clone();
    innerMat.color = AQUA.clone();
    innerMat.opacity = 0.35;
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), coreMat);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.3, 0), innerMat);
    const glowCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 24, 16),
      new THREE.MeshBasicMaterial({ color: NEON.clone(), transparent: true, opacity: 0.9 })
    );
    root.add(core, inner, glowCore);

    // Orbiting particle rings
    const rings = [];
    const ringDefs = [
      { r: 3.6, n: small ? 140 : 260, tilt: [1.2, 0, 0.2], speed: 0.25, color: NEON },
      { r: 4.4, n: small ? 120 : 220, tilt: [0.4, 0.9, 0], speed: -0.18, color: AQUA },
      { r: 5.3, n: small ? 100 : 200, tilt: [-0.6, 0.3, 1.1], speed: 0.12, color: NEON },
    ];
    for (const def of ringDefs) {
      const pos = new Float32Array(def.n * 3);
      for (let i = 0; i < def.n; i++) {
        const a = (i / def.n) * Math.PI * 2;
        const jitter = (Math.random() - 0.5) * 0.25;
        pos[i * 3] = Math.cos(a) * (def.r + jitter);
        pos[i * 3 + 1] = (Math.random() - 0.5) * 0.15;
        pos[i * 3 + 2] = Math.sin(a) * (def.r + jitter);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: def.color.clone(),
        size: 0.06,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pts = new THREE.Points(geo, mat);
      const holder = new THREE.Group();
      holder.rotation.set(...def.tilt);
      holder.add(pts);
      root.add(holder);
      rings.push({ pts, holder, mat, def });
    }

    // Distant dust
    const dustN = small ? 300 : 700;
    const dustPos = new Float32Array(dustN * 3);
    for (let i = 0; i < dustN; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 40;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      dustPos[i * 3 + 2] = -Math.random() * 25;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: NEON.clone(),
      size: 0.05,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    const pointer = new THREE.Vector2();
    const onPointer = e => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => {
      const [w, h] = size();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let spin = 1;
    let frame = 0;
    const tmp = new THREE.Color();

    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const s = statusRef.current;
      const since = (performance.now() - changedAtRef.current) / 1000;

      const targetSpin = s === 'loading' ? 6 : s === 'success' ? 10 : 1;
      spin += (targetSpin - spin) * 0.05;

      core.rotation.y += 0.15 * spin * dt;
      core.rotation.x += 0.07 * spin * dt;
      inner.rotation.y -= 0.4 * spin * dt;
      inner.rotation.z += 0.2 * spin * dt;
      glowCore.scale.setScalar(1 + Math.sin(t * 3) * 0.08 + (s === 'loading' ? 0.25 : 0));

      for (const ring of rings) {
        ring.pts.rotation.y += ring.def.speed * spin * dt;
        const expand = s === 'success' ? 1 + Math.min(since, 1.2) * 0.8 : 1;
        ring.holder.scale.setScalar(ring.holder.scale.x + (expand - ring.holder.scale.x) * 0.08);
      }

      // Error: red flash fading back to neon, plus a short shake
      const errorMix = s === 'error' ? Math.max(0, 1 - since / 1.2) : 0;
      tmp.copy(NEON).lerp(DANGER, errorMix);
      coreMat.color.copy(tmp);
      glowCore.material.color.copy(tmp);
      rings[0].mat.color.copy(tmp);
      root.position.x = errorMix > 0 ? Math.sin(t * 60) * 0.15 * errorMix : 0;

      // Camera: pointer parallax, dives in on success
      const targetZ = s === 'success' ? 6 : 11;
      camera.position.z += (targetZ - camera.position.z) * 0.04;
      camera.position.x += (pointer.x * 1.5 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 1 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };

    if (reduceMotion) renderer.render(scene, camera);
    else frame = requestAnimationFrame(render);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) {
        clock.getDelta();
        frame = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="absolute inset-0" />;
}
