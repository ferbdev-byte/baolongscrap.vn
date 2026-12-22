'use client';
import { useEffect, useRef } from 'react';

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
