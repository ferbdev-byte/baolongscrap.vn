'use client';
import dynamic from 'next/dynamic';
import useHeavyReady from '@/src/hooks/useHeavyReady';

// three.js stays out of the first load (see useHeavyReady). Server and first client render are both empty,
// so the scene can never cause a hydration mismatch; the photo under it shows until the coil is drawn.
const CoilScene = dynamic(() => import('./CoilScene'), { ssr: false });

export default function CopperCoil() {
  return useHeavyReady() ? <CoilScene /> : null;
}
