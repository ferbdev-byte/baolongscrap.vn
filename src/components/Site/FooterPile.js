'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import useHeavyReady from '@/src/hooks/useHeavyReady';

const ScrapScene = dynamic(() => import('./pile/ScrapScene'), { ssr: false });

/**
 * The scrap pile on the footer's big name. Same scene as the home hero, lighter green pieces for the dark band;
 * it starts only when the footer is within a screen of the viewport, so loading a page costs nothing for it.
 */
export default function FooterPile() {
  const ready = useHeavyReady();
  const [near, setNear] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '100% 0px' }
    );
    io.observe(ref.current.parentNode);
    return () => io.disconnect();
  }, []);

  return ready && near ? <ScrapScene dark /> : <span ref={ref} hidden />;
}
