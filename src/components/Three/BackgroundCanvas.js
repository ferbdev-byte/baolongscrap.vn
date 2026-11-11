'use client';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import useHeavyReady from '@/src/hooks/useHeavyReady';

// three.js stays out of the initial bundle; see useHeavyReady for when it loads.
const SceneBackground = dynamic(() => import('./SceneBackground'), { ssr: false });

export default function BackgroundCanvas() {
  const pathname = usePathname();
  const ready = useHeavyReady();

  if (!ready || pathname?.startsWith('/admin')) return null;
  return <SceneBackground />;
}
