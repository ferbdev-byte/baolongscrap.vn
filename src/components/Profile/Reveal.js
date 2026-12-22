'use client';
import { useEffect, useRef } from 'react';

/**
 * Root of the profile page. Blocks marked data-hien that start below the screen fade in once scrolled to.
 * The classes are set on the DOM after hydration, so server and client render the same markup; without JS or with
 * reduced motion nothing is ever hidden.
 */
export default function Reveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('vao');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 }
    );
    root.querySelectorAll('[data-hien]').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // on screen already: never hide it
      el.classList.add('cho');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="hs" ref={ref}>
      {children}
    </div>
  );
}
