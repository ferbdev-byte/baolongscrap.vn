'use client';

import { useEffect, useRef } from 'react';

/**
 * The home page's big name. The letters spell BAO LONG because the font's own Ả hook floats like a question mark;
 * the drawn hook (.hoi) goes over the A, measured once the font is in and again on every resize.
 * Screen readers get the real name from aria-label. The scrap pile lands on the [data-ran] words and the hook.
 */
export default function BrandName({ className = '' }) {
  const line = useRef(null);

  useEffect(() => {
    const d = line.current;
    const hook = d.querySelector('.hoi');
    const place = () => {
      const a = document.createRange();
      a.setStart(d.firstChild, 1);
      a.setEnd(d.firstChild, 2);
      const box = a.getBoundingClientRect();
      const cs = getComputedStyle(d);
      const fs = parseFloat(cs.fontSize);
      hook.style.left = `${box.left - d.getBoundingClientRect().left + box.width / 2 - 0.095 * fs}px`;
      hook.style.top = `${parseFloat(cs.paddingTop) - 0.16 * fs}px`;
    };
    let live = true;
    if (document.fonts?.ready) document.fonts.ready.then(() => live && place());
    else place();
    window.addEventListener('resize', place);
    return () => {
      live = false;
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <p
      className={`ten-lon chu-anh ${className}`.trim()}
      data-ran
      role="img"
      aria-label="Bảo Long Scrap"
    >
      <span className="d" data-chu="BAO LONG" aria-hidden="true" ref={line}>
        BAO LONG
        <i className="hoi" data-ran-hop />
      </span>
      <span className="d" data-chu="SCRAP" aria-hidden="true">
        SCRAP
      </span>
    </p>
  );
}
