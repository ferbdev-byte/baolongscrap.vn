'use client';

import { useEffect, useRef } from 'react';

/**
 * The home page's big name. The letters spell BAO LONG because the font's own Ả hook floats like a question mark;
 * the drawn hook (.hoi) goes over the A, measured once the font is in and again on every resize.
 * Screen readers get the real name from aria-label. The scrap pile lands on the [data-ran] words and the hook.
 */
export default function BrandName() {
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
    <>
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden="true"
        focusable="false"
      >
        <filter id="hai-tong" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.043 0.063 0.32 0.831" />
            <feFuncG type="table" tableValues="0.184 0.251 0.52 0.937" />
            <feFuncB type="table" tableValues="0.114 0.157 0.25 0.361" />
          </feComponentTransfer>
        </filter>
      </svg>
      <p className="ten-lon chu-anh" data-ran role="img" aria-label="Bảo Long Scrap">
        <span className="d" data-chu="BAO LONG" aria-hidden="true" ref={line}>
          BAO LONG
          <i className="hoi" data-ran-hop />
        </span>
        <span className="d" data-chu="SCRAP" aria-hidden="true">
          SCRAP
        </span>
      </p>
    </>
  );
}
