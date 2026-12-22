'use client';
import dynamic from 'next/dynamic';
import useHeavyReady from '@/src/hooks/useHeavyReady';

// three.js stays out of the first load (see useHeavyReady). Server and first client render are both empty,
// so the scene can never cause a hydration mismatch.
const ScrapScene = dynamic(() => import('./pile/ScrapScene'), { ssr: false });

export default function ScrapPile() {
  return useHeavyReady() ? <ScrapScene /> : null;
}
