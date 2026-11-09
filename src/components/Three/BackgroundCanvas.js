'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

// three.js stays out of the initial bundle; it loads once the browser is idle.
const SceneBackground = dynamic(() => import('./SceneBackground'), { ssr: false });

export default function BackgroundCanvas() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => setReady(true), { timeout: 2500 });
    return () => cancel(id);
  }, []);

  if (!ready || pathname?.startsWith('/admin')) return null;
  return <SceneBackground />;
}
