'use client';

import { useEffect, useRef } from 'react';
import { cheDoChuyenDong } from './chuyenDong';
import '@/src/styles/fx-dai-chu.css';

const WORDS = [
  'Thu mua sắt thép',
  'Đồng',
  'Nhôm',
  'Inox',
  'Tiêu hủy tài liệu',
  'Phá dỡ',
  'Chất thải y tế',
];
// shortcut: 3 static copies cover screens up to ~4500 px (one copy is ~57em, font caps at 40 px); measure and add copies if wider screens matter.
const COPIES = [0, 1, 2];

/** Lime strip of service words between the hero and the green band. Decorative: the services are listed below. */
export default function DaiChu() {
  const ref = useRef(null);

  useEffect(() => {
    if (cheDoChuyenDong() === 'tat') return undefined;
    const khung = ref.current;
    const day = khung.firstElementChild;
    const bo = day.children;
    let anim = null;
    let w = 0;
    let thay = false;
    let nhanh = 1;
    let raf = 0;
    let y0 = window.scrollY;
    let t0 = 0;
    let io;
    let ro;

    const chon = () => (thay ? anim.play() : anim.pause());
    // Re-measure on resize: the font size follows vw, and the speed follows the font size (40-70 px/s).
    const dung = () => {
      const w2 = bo[1].getBoundingClientRect().left - bo[0].getBoundingClientRect().left;
      if (w2 <= 0 || (anim && Math.abs(w2 - w) < 0.5)) return;
      const p = anim ? anim.effect.getComputedTiming().progress || 0 : 0;
      if (anim) anim.cancel();
      w = w2;
      const toc = Math.min(70, Math.max(40, 1.5 * parseFloat(getComputedStyle(bo[0]).fontSize)));
      const t = (w / toc) * 1000;
      anim = day.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-w}px)` }], {
        duration: t,
        iterations: Infinity,
      });
      anim.currentTime = p * t;
      anim.updatePlaybackRate(nhanh);
      chon();
    };
    const cham = () => {
      nhanh = 1 + (nhanh - 1) * 0.9;
      if (nhanh < 1.02) nhanh = 1;
      anim.updatePlaybackRate(nhanh);
      raf = nhanh > 1 ? requestAnimationFrame(cham) : 0;
    };
    // Scrolling speeds the strip up (up to 2.2x), then it eases back.
    const onScroll = () => {
      const y = window.scrollY;
      const t = performance.now();
      const v = Math.abs(y - y0) / Math.max(16, t - t0);
      y0 = y;
      t0 = t;
      if (!thay || !anim) return;
      nhanh = Math.max(nhanh, Math.min(2.2, 1 + v));
      if (!raf) raf = requestAnimationFrame(cham);
    };

    // Start after the first paint settles so the strip never competes with the hero for LCP.
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
    const hen = idle(() => {
      dung();
      if (!anim) return;
      ro = new ResizeObserver(dung);
      ro.observe(khung);
      io = new IntersectionObserver(([e]) => {
        thay = e.isIntersecting;
        chon();
      });
      io.observe(khung);
      window.addEventListener('scroll', onScroll, { passive: true });
    });

    return () => {
      (window.cancelIdleCallback || clearTimeout)(hen);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      if (anim) anim.cancel();
    };
  }, []);

  return (
    <div className="chay" aria-hidden="true" ref={ref}>
      <div className="chay-day">
        {COPIES.map(n => (
          <p className="chay-bo" key={n}>
            {WORDS.map(word => (
              <span key={word}>
                {word}
                <i />
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
