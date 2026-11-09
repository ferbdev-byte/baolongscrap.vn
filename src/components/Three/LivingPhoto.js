'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// 2.5D "living photo": fake depth (bottom of frame = near, sky = far) drives
// pointer parallax, plus slow zoom, drifting sky, ground heat shimmer and a neon scan.
const fragmentShader = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uCover;
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uZoom;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 uv = (vUv - 0.5) * uCover / uZoom + 0.5;
    float lum = dot(texture2D(uTex, uv).rgb, vec3(0.299, 0.587, 0.114));
    float depth = (1.0 - smoothstep(0.0, 1.0, uv.y)) * 0.85 + lum * 0.15;

    vec2 p = uv - uPointer * depth * 0.035;
    float sky = smoothstep(0.72, 0.86, p.y);
    p.x += sky * sin(uTime * 0.07) * 0.018;
    p += (noise(p * 45.0 + uTime * 0.9) - 0.5) * 0.0016 * (1.0 - sky);

    vec3 col = texture2D(uTex, p).rgb;

    float scan = fract(uTime * 0.11) * 1.3 - 0.15;
    float line = smoothstep(0.01, 0.0, abs(p.y - scan));
    float trail = step(p.y, scan) * smoothstep(0.14, 0.0, scan - p.y);
    col += vec3(0.25, 1.0, 0.55) * (line * 0.5 + trail * 0.08) * (0.35 + lum);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Animated WebGL layer drawn over a static <img> of the same `src`.
 * The image stays underneath as LCP/fallback; the canvas fades in once ready.
 */
export default function LivingPhoto({ src }) {
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the static image remains
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    camera.position.z = 1;

    const uniforms = {
      uTex: { value: null },
      uCover: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2() },
      uTime: { value: 0 },
      uZoom: { value: 1.1 },
    };
    const planeGeo = new THREE.PlaneGeometry(2, 2);
    const planeMat = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
    scene.add(new THREE.Mesh(planeGeo, planeMat));

    // Foreground dust: moves more than the photo, which sells the depth
    const count = 90;
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * 2 - 1;
      pos[i * 3 + 1] = Math.random() * 2 - 1;
      pos[i * 3 + 2] = 0.5;
      speed[i] = 0.0008 + Math.random() * 0.002;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 2.5,
      sizeAttenuation: false,
      color: new THREE.Color('hsl(145, 100%, 70%)'),
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    let imageAspect = 1;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const boxAspect = w / h;
      uniforms.uCover.value.set(
        boxAspect < imageAspect ? boxAspect / imageAspect : 1,
        boxAspect < imageAspect ? 1 : imageAspect / boxAspect
      );
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let disposed = false;
    const texture = new THREE.TextureLoader().load(src, (tex) => {
      if (disposed) return;
      imageAspect = tex.image.width / tex.image.height;
      resize();
      setReady(true);
    });
    texture.minFilter = THREE.LinearFilter;
    uniforms.uTex.value = texture;

    // Pointer parallax; touch devices get a slow automatic sway instead
    const canHover = window.matchMedia('(hover: hover)').matches;
    const target = new THREE.Vector2();
    const onPointer = (e) => {
      const r = mount.getBoundingClientRect();
      target.set(
        THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1),
        THREE.MathUtils.clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1, 1)
      );
    };
    if (canHover) window.addEventListener('pointermove', onPointer, { passive: true });

    let frame = 0;
    let running = false;
    let visible = true;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      if (!canHover) target.set(Math.sin(t * 0.35) * 0.7, Math.cos(t * 0.27) * 0.4);
      uniforms.uPointer.value.lerp(target, 0.05);
      uniforms.uTime.value = t;
      uniforms.uZoom.value = 1.1 + Math.sin(t * 0.12) * 0.035;

      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += speed[i];
        if (pos[i * 3 + 1] > 1.05) pos[i * 3 + 1] = -1.05;
      }
      dustGeo.attributes.position.needsUpdate = true;
      dust.position.set(-uniforms.uPointer.value.x * 0.06, -uniforms.uPointer.value.y * 0.06, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const shouldRun = visible && !document.hidden;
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
    sync();

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointer);
      texture.dispose();
      planeGeo.dispose();
      planeMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [src]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
