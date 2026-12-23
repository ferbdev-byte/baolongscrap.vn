'use client';

import { useEffect, useRef, useState } from 'react';
import { COMPANY } from '@/src/data/localPages';

/** Round lime stamp in the hero: the ring of text turns slowly (faster on hover) and stops while off-screen. */
export default function Stamp() {
  const ref = useRef(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={away ? 'tem dung' : 'tem'}
      role="img"
      aria-label={`Thành lập năm ${COMPANY.foundingYear}`}
    >
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="tem-duong" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <circle className="tem-nen" cx="100" cy="100" r="99" />
        <g className="tem-xoay">
          <g>
            <text className="tem-vong">
              <textPath href="#tem-duong">BẢO LONG SCRAP • RẠCH GIÁ • AN GIANG •</textPath>
            </text>
          </g>
        </g>
        <text className="tem-nho" x="100" y="85.5" textAnchor="middle">
          Thành lập
        </text>
        <text className="tem-so" x="100" y="127.5" textAnchor="middle">
          {COMPANY.foundingYear}
        </text>
      </svg>
    </div>
  );
}
