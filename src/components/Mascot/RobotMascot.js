'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const NEON = 0x3dff8f;
const AQUA = 0x1affe0;

/**
 * Small WebGL recycling robot. Reads `mood` through a ref so prop changes
 * never rebuild the scene:
 *   idle  – bobs, blinks, eyes follow the pointer
 *   wave  – waves its right arm
 *   happy – hops and spins once (on click)
 */
export default function RobotMascot({ mood = 'idle', size = 112 }) {
  const mountRef = useRef(null);
  const moodRef = useRef(mood);
  const moodStartRef = useRef(0);

  useEffect(() => {
    moodRef.current = mood;
    moodStartRef.current = performance.now();
  }, [mood]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.35, 6.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rim = new THREE.PointLight(NEON, 6, 8);
    rim.position.set(-2, 1, -1.5);
    scene.add(rim);

    const shell = new THREE.MeshStandardMaterial({ color: 0xe8fff1, metalness: 0.25, roughness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x06140d, metalness: 0.4, roughness: 0.25 });
    const glow = new THREE.MeshStandardMaterial({ color: NEON, emissive: NEON, emissiveIntensity: 1.6 });
    const glow2 = new THREE.MeshStandardMaterial({ color: AQUA, emissive: AQUA, emissiveIntensity: 1.4 });

    const robot = new THREE.Group();
    scene.add(robot);

    // Body
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 0.45, 8, 24), shell);
    body.position.y = -0.85;
    robot.add(body);
    const belly = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 12, 32, Math.PI * 1.6), glow);
    belly.position.set(0, -0.8, 0.6);
    robot.add(belly);

    // Head
    const head = new THREE.Group();
    head.position.y = 0.35;
    robot.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.82, 32, 24), shell);
    skull.scale.set(1.15, 0.9, 0.95);
    head.add(skull);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), dark);
    visor.scale.set(1.25, 0.72, 0.6);
    visor.position.set(0, -0.02, 0.5);
    head.add(visor);

    const eyes = new THREE.Group();
    eyes.position.set(0, 0, 0.86);
    head.add(eyes);
    const eyeGeo = new THREE.CapsuleGeometry(0.1, 0.12, 6, 12);
    const eyeL = new THREE.Mesh(eyeGeo, glow);
    const eyeR = new THREE.Mesh(eyeGeo, glow);
    eyeL.position.x = -0.28;
    eyeR.position.x = 0.28;
    eyes.add(eyeL, eyeR);

    // Antenna
    const antenna = new THREE.Group();
    antenna.position.y = 0.72;
    head.add(antenna);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4), dark);
    stalk.position.y = 0.2;
    antenna.add(stalk);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), glow2);
    bulb.position.y = 0.45;
    antenna.add(bulb);

    // Arms (pivot at shoulder)
    const makeArm = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.68, -0.55, 0);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 6, 12), shell);
      arm.position.y = -0.3;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), glow);
      hand.position.y = -0.62;
      pivot.add(arm, hand);
      pivot.rotation.z = side * 0.25;
      robot.add(pivot);
      return pivot;
    };
    const armL = makeArm(-1);
    const armR = makeArm(1);

    // Pointer tracking (whole window)
    const pointer = new THREE.Vector2();
    const onPointer = (e) => {
      const r = mount.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      pointer.set(
        THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1),
        THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight / 2), -1, 1)
      );
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let frame = 0;
    let nextBlink = 2;
    const clock = new THREE.Clock();

    const render = () => {
      const t = clock.getElapsedTime();
      const m = moodRef.current;
      const since = (performance.now() - moodStartRef.current) / 1000;

      // Idle bob + look-at
      robot.position.y = Math.sin(t * 2) * 0.06;
      head.rotation.y += (pointer.x * 0.6 - head.rotation.y) * 0.1;
      head.rotation.x += (pointer.y * 0.35 - head.rotation.x) * 0.1;
      eyes.position.x = pointer.x * 0.08;
      eyes.position.y = -pointer.y * 0.06;
      antenna.rotation.z = Math.sin(t * 3) * 0.12;
      bulb.material.emissiveIntensity = 1.1 + Math.sin(t * 5) * 0.5;
      belly.rotation.z = -t * 1.5;

      // Blink
      if (t > nextBlink) {
        const p = (t - nextBlink) / 0.14;
        const s = p < 1 ? Math.abs(1 - p * 2) : 1;
        eyeL.scale.y = eyeR.scale.y = Math.max(0.1, s);
        if (p >= 1) nextBlink = t + 2 + Math.random() * 3;
      }

      // Moods
      armL.rotation.z = -0.25 + Math.sin(t * 2) * 0.05;
      if (m === 'wave') {
        armR.rotation.z = 2.4 + Math.sin(t * 10) * 0.45;
      } else {
        armR.rotation.z += (0.25 - armR.rotation.z) * 0.15;
      }
      if (m === 'happy' && since < 0.9) {
        const p = since / 0.9;
        robot.position.y += Math.sin(p * Math.PI) * 0.55;
        robot.rotation.y = p * Math.PI * 2;
        armL.rotation.z = -2.2;
        armR.rotation.z = 2.2;
      } else {
        robot.rotation.y += (0 - robot.rotation.y) * 0.1;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };

    if (reduceMotion) renderer.render(scene, camera);
    else frame = requestAnimationFrame(render);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(render);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
      [shell, dark, glow, glow2].forEach((mat) => mat.dispose());
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [size]);

  return <div ref={mountRef} aria-hidden="true" style={{ width: size, height: size }} />;
}
