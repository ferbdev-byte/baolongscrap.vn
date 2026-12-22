'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import useHeavyReady from '@/src/hooks/useHeavyReady';
import { cheDoChuyenDong } from './chuyenDong';
import { buocSang } from './buocSang';
import '@/src/styles/fx-buoc.css';

const BuocVat = dynamic(() => import('./BuocVat'), { ssr: false });

// Four steps told by scroll: the step being read lights up, a sticky paper frame shows a 3D object for it.
// Server and first client render are the same full list with the frame box reserved (no layout shift later);
// JS only adds .sang (dim the others) and, without WebGL, .khong-vat.
export default function BuocKe({ steps }) {
  const ref = useRef(null);
  const [hien, setHien] = useState(0);
  const [sang, setSang] = useState(false);
  const [gan, setGan] = useState(false);
  const [vat, setVat] = useState(true);
  const heavy = useHeavyReady();

  useEffect(() => {
    setSang(cheDoChuyenDong() !== 'tat');
    const li = [...ref.current.firstChild.children];
    const tren = [];
    const io = new IntersectionObserver(
      es => {
        es.forEach(e => {
          tren[li.indexOf(e.target)] = e.isIntersecting;
        });
        setHien(h => buocSang(tren, h));
      },
      { rootMargin: '-49% 0px -50% 0px' }
    );
    li.forEach(l => io.observe(l));
    // watch the section, not the box: content-visibility: auto skips its children's layout while far away
    const near = new IntersectionObserver(
      e => {
        if (!e[0].isIntersecting) return;
        setGan(true);
        near.disconnect();
      },
      { rootMargin: '100% 0px' }
    );
    near.observe(ref.current.parentNode);
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`buoc-ke${sang ? ' sang' : ''}${vat ? '' : ' khong-vat'}`}>
      <ol className="buoc-ds">
        {steps.map(([name, text], i) => (
          <li
            key={name}
            className={i === hien ? 'dang' : undefined}
            aria-current={i === hien ? 'step' : undefined}
          >
            <b>{name}</b>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <div className="buoc-vat" aria-hidden="true">
        {vat && heavy && gan && <BuocVat buoc={hien} onLoi={setVat} />}
      </div>
    </div>
  );
}
