'use client';
import dynamic from 'next/dynamic';
import useHeavyReady from '@/src/hooks/useHeavyReady';

// The WebGL layer over a cover photo. three.js and the full-size photo it needs as a texture load only when
// useHeavyReady says so; until then the visitor sees the optimized <Image> underneath.
const LivingPhoto = dynamic(() => import('./LivingPhoto'), { ssr: false });

export default function LivingPhotoLazy(props) {
  const ready = useHeavyReady();
  return ready ? <LivingPhoto {...props} /> : null;
}
