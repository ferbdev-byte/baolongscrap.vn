'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { cheDoChuyenDong } from './chuyenDong';
import '@/src/styles/fx-con-tro.css';

const kep = v => Math.max(-1, Math.min(1, v));

/** Ring style over element t: 'o' text field (system cursor), 'dv' service row ("Xem" disc), 'lk' link or button, '' plain. */
export function kieuTro(t) {
  if (!t?.closest) return '';
  if (t.closest('input, select, textarea, [contenteditable]')) return 'o';
  if (t.closest('.dv-ds a')) return 'dv';
  return t.closest('a[href], button, summary, label, [role="button"]') ? 'lk' : '';
}

/**
 * Real mouse only: a dark green dot with a lime ring that follows, and .nut buttons that drift up to 9 px toward it.
 * Elements are made on the first mouse move; rAF runs only until the ring catches up.
 */
export default function ConTro() {
  const pathname = usePathname();
  const lamMoi = useRef(null);

  // the layout stays across pages: re-read what is under the mouse on the new page
  useEffect(() => lamMoi.current?.(), [pathname]);

  useEffect(() => {
    if (cheDoChuyenDong() !== 'chuot') return undefined;
    const goc = document.documentElement;
    let cham = null;
    let vong = null;
    let mx = 0;
    let my = 0;
    let vx = 0;
    let vy = 0;
    let kieu = '';
    let bam = false;
    let an = true;
    let hen = 0;
    let t0 = 0;
    let hut = null;
    let hr = null;

    const lop = () => {
      const c = `${kieu}${bam ? ' bam' : ''}${an ? ' an' : ''}`;
      cham.className = `tro-cham ${c}`;
      vong.className = `tro-vong ${c}`;
    };
    const tren = t => {
      const k = kieuTro(t);
      if (k !== kieu) {
        kieu = k;
        lop();
      }
    };
    const thaHut = () => {
      if (!hut) return;
      hut.classList.remove('hut');
      hut.style.translate = '';
      hut = null;
    };
    const khung = t => {
      hen = 0;
      const dt = t0 ? Math.min(t - t0, 50) : 16.7;
      t0 = t;
      const k = 1 - Math.pow(0.8, dt / 16.7);
      vx += (mx - vx) * k;
      vy += (my - vy) * k;
      cham.style.transform = `translate3d(${mx}px,${my}px,0)`;
      vong.style.transform = `translate3d(${vx.toFixed(1)}px,${vy.toFixed(1)}px,0)`;
      if (Math.abs(mx - vx) + Math.abs(my - vy) > 0.3) hen = requestAnimationFrame(khung);
      else t0 = 0;
    };
    // hide ours, give the system cursor back
    const tat = () => {
      thaHut();
      if (an) return;
      an = true;
      lop();
      goc.classList.remove('tro-con');
    };

    const onMove = e => {
      if (e.pointerType !== 'mouse') return tat(); // touch or pen on a mouse device
      mx = e.clientX;
      my = e.clientY;
      if (!cham) {
        cham = document.createElement('div');
        vong = document.createElement('div');
        cham.setAttribute('aria-hidden', 'true');
        vong.setAttribute('aria-hidden', 'true');
        vong.innerHTML = '<i></i><b>Xem</b>';
        document.body.append(cham, vong);
      }
      if (an) {
        vx = mx;
        vy = my;
        an = false;
        kieu = kieuTro(e.target);
        lop();
        goc.classList.add('tro-con');
      }
      // button rect is read on entry only: once it drifts, re-reading would drag its centre along
      const el = e.target.closest?.('.nut') ?? null;
      if (el !== hut) {
        thaHut();
        if (el) {
          hut = el;
          hr = el.getBoundingClientRect();
          el.classList.add('hut');
        }
      }
      if (hut) {
        const x = kep(((mx - hr.left) / hr.width) * 2 - 1) * 9;
        const y = kep(((my - hr.top) / hr.height) * 2 - 1) * 5.4;
        hut.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      }
      if (!hen) hen = requestAnimationFrame(khung);
    };
    const onOver = e => {
      if (e.pointerType === 'mouse' && !an) tren(e.target);
    };
    const onOut = e => {
      if (!e.relatedTarget) tat(); // mouse left the window
    };
    const onDown = e => {
      if (e.pointerType !== 'mouse' || an) return;
      bam = true;
      lop();
    };
    const onUp = () => {
      if (!bam) return;
      bam = false;
      lop();
    };
    const onShow = e => {
      if (!e.persisted) return;
      bam = false;
      tat();
    };
    lamMoi.current = () => {
      thaHut();
      if (!an) tren(document.elementFromPoint(mx, my));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('mouseout', onOut);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('scroll', thaHut, { passive: true });
    window.addEventListener('pageshow', onShow);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', thaHut);
      window.removeEventListener('pageshow', onShow);
      cancelAnimationFrame(hen);
      thaHut();
      cham?.remove();
      vong?.remove();
      goc.classList.remove('tro-con');
      lamMoi.current = null;
    };
  }, []);

  return null;
}
