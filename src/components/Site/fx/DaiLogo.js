'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { cheDoChuyenDong } from './chuyenDong';
import '@/src/styles/fx-dai-logo.css';

const SPEED = 36; // px per second
// shortcut: 4 static copies cover screens up to ~3500 px (one copy of 7 logos is ~1200 px at most); measure and add copies if more partners shrink or wider screens matter.
const COPIES = [0, 1, 2, 3];

/** One row of partner logos that loops forever. Decorative: the named partner list follows it. */
export default function DaiLogo({ partners }) {
  const ref = useRef(null);

  useEffect(() => {
    const mode = cheDoChuyenDong();
    if (mode === 'tat') return undefined;
    const khung = ref.current;
    const day = khung.firstElementChild;
    const bo = day.children;
    let anim = null;
    let w = 0;
    let thay = false;
    let re = false;
    let ro;

    const chon = () => (thay && !re ? anim.play() : anim.pause());
    // Measured only once the strip is on screen: its section uses content-visibility, so earlier layout is skipped.
    const dung = () => {
      const w2 = bo[1].getBoundingClientRect().left - bo[0].getBoundingClientRect().left;
      if (w2 <= 0 || (anim && Math.abs(w2 - w) < 0.5)) return;
      const p = anim ? anim.effect.getComputedTiming().progress || 0 : 0;
      if (anim) anim.cancel();
      w = w2;
      const t = (w / SPEED) * 1000;
      anim = day.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-w}px)` }], {
        duration: t,
        iterations: Infinity,
      });
      anim.currentTime = p * t;
      chon();
    };
    const io = new IntersectionObserver(([e]) => {
      thay = e.isIntersecting;
      if (!anim && thay) {
        dung();
        if (!anim) return;
        ro = new ResizeObserver(dung);
        ro.observe(khung);
      }
      if (anim) chon();
    });
    io.observe(khung);

    // Mouse only: a tap on a phone must not stop the strip.
    const vao = e => {
      if (e.pointerType !== 'mouse' || !anim) return;
      re = true;
      chon();
    };
    const ra = () => {
      if (!re) return;
      re = false;
      chon();
    };
    if (mode === 'chuot') {
      khung.addEventListener('pointerenter', vao);
      khung.addEventListener('pointerleave', ra);
    }

    return () => {
      io.disconnect();
      if (ro) ro.disconnect();
      khung.removeEventListener('pointerenter', vao);
      khung.removeEventListener('pointerleave', ra);
      if (anim) anim.cancel();
    };
  }, []);

  return (
    <div className="doi-chay" aria-hidden="true" ref={ref}>
      <div className="doi-chay-day">
        {COPIES.map(n => (
          <p className="doi-chay-bo" key={n}>
            {partners.map(partner => (
              <Image
                key={partner.slug}
                src={`/doi-tac/${partner.slug}.svg`}
                width={partner.w}
                height={partner.h}
                alt=""
                unoptimized
              />
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
