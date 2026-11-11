'use client';
import { useEffect, useState } from 'react';

const FIRST_INPUT = ['scroll', 'pointerdown', 'touchstart', 'keydown'];

/**
 * When a decorative WebGL scene may start.
 * Wide screens: once the browser is idle. Phones and data-saver: at the visitor's first scroll, touch or key press,
 * so three.js never competes with the first paint on a slow CPU (it blocked the main thread for seconds there).
 */
export default function useHeavyReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    const small =
      window.matchMedia('(max-width: 768px)').matches || navigator.connection?.saveData === true;

    if (!small) {
      const idle = window.requestIdleCallback || (cb => setTimeout(cb, 1200));
      const cancel = window.cancelIdleCallback || clearTimeout;
      const id = idle(start, { timeout: 2500 });
      return () => cancel(id);
    }

    const options = { passive: true };
    const off = () =>
      FIRST_INPUT.forEach(name => window.removeEventListener(name, onInput, options));
    function onInput() {
      off();
      start();
    }
    FIRST_INPUT.forEach(name => window.addEventListener(name, onInput, options));
    return off;
  }, []);

  return ready;
}
