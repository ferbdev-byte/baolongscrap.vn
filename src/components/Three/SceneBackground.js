'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Reads a token like "142 72% 29%" from :root/.dark and returns a THREE.Color.
function tokenColor(name) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const [h, s, l] = raw.split(/\s+/);
  return new THREE.Color(`hsl(${parseFloat(h)}, ${s}, ${l})`);
}

/**
 * Site-wide decorative WebGL layer: drifting eco particles + slow low-poly
 * "material" shapes that react to pointer and scroll. Purely visual
 * (aria-hidden, pointer-events: none).
 */
export default function SceneBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSmall,
        powerPreference: 'low-power',
      });
    } catch {
      return; // no WebGL: the page simply keeps its flat background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1 : 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 14;

    const world = new THREE.Group();
    scene.add(world);

    // Particles
    const count = isSmall ? 500 : 1400;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      speeds[i] = 0.004 + Math.random() * 0.01;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: isSmall ? 0.09 : 0.07,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    world.add(particles);

    // Low-poly floating shapes (recycled materials)
    const geometries = [
      new THREE.IcosahedronGeometry(1.4, 0),
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.TorusGeometry(1, 0.32, 8, 20),
      new THREE.DodecahedronGeometry(1.2, 0),
      new THREE.TetrahedronGeometry(1.3, 0),
    ];
    const shapeMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.16,
    });
    const shapes = [];
    const shapeCount = isSmall ? 4 : 8;
    for (let i = 0; i < shapeCount; i++) {
      const mesh = new THREE.Mesh(geometries[i % geometries.length], shapeMat);
      mesh.position.set(
        (Math.random() - 0.5) * 26,
        (Math.random() - 0.5) * 18,
        -2 - Math.random() * 8
      );
      mesh.userData = {
        spin: new THREE.Vector3(Math.random(), Math.random(), 0).multiplyScalar(0.004),
        floatOffset: Math.random() * Math.PI * 2,
        baseY: mesh.position.y,
      };
      shapes.push(mesh);
      world.add(mesh);
    }

    const applyTheme = () => {
      particleMat.color = tokenColor('--primary');
      shapeMat.color = tokenColor('--primary');
      const dark = document.documentElement.classList.contains('dark');
      particleMat.opacity = dark ? 0.7 : 0.5;
      shapeMat.opacity = dark ? 0.22 : 0.14;
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Input
    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reduceMotion) renderer.render(scene, camera);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    // Loop
    let frame = 0;
    let running = false;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      const pos = particleGeo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += speeds[i];
        if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = -15;
      }
      particleGeo.attributes.position.needsUpdate = true;

      for (const m of shapes) {
        m.rotation.x += m.userData.spin.x;
        m.rotation.y += m.userData.spin.y;
        m.position.y = m.userData.baseY + Math.sin(t * 0.5 + m.userData.floatOffset) * 0.6;
      }

      const scroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      world.rotation.y += (scroll * 0.8 - world.rotation.y) * 0.05;
      camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.8 - scroll * 4 - camera.position.y) * 0.04;
      camera.lookAt(0, -scroll * 4, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      clock.start();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    if (reduceMotion) renderer.render(scene, camera);
    else start();

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      themeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      shapeMat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 animate-fade-in"
    />
  );
}
