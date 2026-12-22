'use client';

import { useEffect, useRef } from 'react';
import { cheDoChuyenDong } from './chuyenDong';

/** Map frame: pauses the Rạch Giá ripple while the map is off-screen, and keeps it still under reduced motion. */
export default function BanDoSong({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (cheDoChuyenDong() === 'tat') {
      el.classList.add('bd-dung');
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => el.classList.toggle('bd-dung', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="ban-do-hinh">
      {children}
    </figure>
  );
}
