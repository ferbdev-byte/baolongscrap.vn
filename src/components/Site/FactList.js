'use client';
import { useEffect, useRef } from 'react';
import { cheDoChuyenDong } from './fx/chuyenDong';
import { coSo, soLuc } from './fx/demSo';
import '@/src/styles/fx-dem-so.css';

/**
 * Facts on the green band: rows rise in once when scrolled to. The classes are set on the DOM after hydration,
 * so server and client render the same markup and reduced motion simply never adds them.
 */
export default function FactList({ facts }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined; // already on screen
    el.classList.add('cho-hien');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('hien');
        io.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Count-up runs once when the list is seen (even if already on screen at load, as in the demo); the real text never changes.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || cheDoChuyenDong() === 'tat') return undefined;
    // delay matches the rise-in: row --i * 110ms
    const hang = [...el.querySelectorAll('.so-hang b')]
      .map((b, i) => [b, i * 110])
      .filter(([b]) => coSo(b.textContent));
    const bo = b => {
      b.classList.remove('dem');
      b.removeAttribute('data-so');
    };
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        hang.forEach(([b]) => {
          b.setAttribute('data-so', soLuc(b.textContent, 0));
          b.classList.add('dem');
        });
        const lap = t => {
          let xong = 0;
          hang.forEach(([b, cho]) => {
            const k = (t - t0 - cho) / 1400;
            if (k < 1) b.setAttribute('data-so', soLuc(b.textContent, k));
            else {
              bo(b);
              xong++;
            }
          });
          if (xong < hang.length) raf = requestAnimationFrame(lap);
        };
        raf = requestAnimationFrame(lap);
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      hang.forEach(([b]) => bo(b));
    };
  }, []);

  return (
    <dl className="so-ds" ref={ref}>
      {facts.map(([label, value, text], i) => (
        <div className="so-hang" style={{ '--i': i }} key={label}>
          <dt>{label}</dt>
          <dd>
            <b>{value}</b>
            <span>{text}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
