'use client';

import { useEffect } from 'react';
import { cheDoChuyenDong } from './chuyenDong';
import '@/src/styles/fx-anh-bay.css';

const kep = v => (v < -1 ? -1 : v > 1 ? 1 : v);

/**
 * Service rows (ul.dv-ds, sibling in #dich-vu). Mouse on a wide screen: the row's photo shows big and follows the
 * cursor; Tab focus shows it inside the row. Touch or narrow: each photo slides in from the right once. Reduced motion: nothing.
 */
export default function AnhBay() {
  useEffect(() => {
    const ds = document.querySelector('#dich-vu .dv-ds');
    const che = cheDoChuyenDong();
    if (!ds || che === 'tat') return undefined;
    const hang = [...ds.children];
    const rong = window.matchMedia('(min-width: 861px)');
    const ac = new AbortController();
    const on = { passive: true, signal: ac.signal };
    let io = null;
    let anh = null;
    let hen = 0;

    function truot() {
      io = new IntersectionObserver(
        es =>
          es.forEach(({ target: li, isIntersecting }) => {
            if (!isIntersecting) {
              li.classList.add('ab-an');
              return;
            }
            io.unobserve(li);
            if (!li.classList.contains('ab-an')) return; // already on screen at start: leave it
            const im = li.querySelector('img');
            // Lazy loader skips a fully clipped image, so load it now and slide only once decoded.
            im.loading = 'eager';
            im.decode()
              .catch(() => {})
              .then(() => li.classList.replace('ab-an', 'ab-ra'));
          }),
        { threshold: 0.35 }
      );
      hang.forEach(li => io.observe(li));
    }

    function bay() {
      const imgs = [];
      let chon = -1;
      let banPhim = null;
      let mx = 0;
      let my = 0;
      let ax = 0;
      let ay = 0;
      let as = 1;
      let aw = 0;
      let ah = 0;
      let nhay = false;
      let t0 = 0;

      const xin = () => {
        if (!hen) hen = requestAnimationFrame(khung);
      };

      function hien(i) {
        if (i === chon || (i < 0 && !anh)) return;
        if (i >= 0) {
          if (!anh) {
            anh = document.createElement('div');
            anh.className = 'ab-anh';
            anh.setAttribute('aria-hidden', 'true');
            const trong = anh.appendChild(document.createElement('div'));
            hang.forEach(() => {
              const im = trong.appendChild(new Image());
              im.alt = '';
              im.decoding = 'async';
              imgs.push(im);
            });
            document.body.appendChild(anh);
          }
          // Same file the row already loaded (currentSrc): no extra request.
          const src = hang[i].querySelector('img')?.currentSrc;
          if (src && !imgs[i].getAttribute('src')) imgs[i].src = src;
          if (chon < 0) {
            anh.classList.add('hien');
            aw = anh.offsetWidth;
            ah = anh.offsetHeight;
            nhay = true;
          }
          imgs.forEach((im, j) => im.classList.toggle('chon', j === i));
        } else anh.classList.remove('hien'); // keep the chosen photo so it fades out with the frame
        hang.forEach((li, j) => li.classList.toggle('ab-chon', j === i));
        chon = i;
        xin();
      }

      function khung(t) {
        hen = 0;
        if (chon < 0) {
          t0 = 0;
          return;
        }
        const dt = t0 ? Math.min(t - t0, 50) : 16.7;
        t0 = t;
        let tx;
        let ty;
        let ts = 1;
        if (banPhim) {
          // Keyboard: shrink to fit the row, right edge on the thumbnail, clear of the focus ring.
          const r = banPhim.getBoundingClientRect();
          const g = banPhim.querySelector('img').getBoundingClientRect();
          ts = Math.min(1, (r.height - 20) / ah);
          tx = g.right - (aw * (1 + ts)) / 2;
          ty = r.top + r.height / 2 - ah / 2;
        } else {
          tx = mx + 28; // right of the cursor so the service name stays readable
          ty = my - ah / 2;
        }
        tx = Math.max(12, Math.min(innerWidth - aw - 12, tx));
        ty = Math.max(12, Math.min(innerHeight - ah - 12, ty));
        if (nhay) {
          ax = tx;
          ay = ty;
          as = ts;
          nhay = false;
        }
        const k = 1 - Math.pow(0.86, dt / 16.7);
        ax += (tx - ax) * k;
        ay += (ty - ay) * k;
        as += (ts - as) * k;
        const nghieng = (kep((tx - ax) / 90) * 8).toFixed(2);
        anh.style.transform = `translate3d(${ax.toFixed(1)}px,${ay.toFixed(1)}px,0) rotate(${nghieng}deg) scale(${as.toFixed(3)})`;
        if (Math.abs(tx - ax) + Math.abs(ty - ay) > 0.3 || Math.abs(ts - as) > 0.002) xin();
        else t0 = 0;
      }

      const chuot = e => e.pointerType === 'mouse' && rong.matches;
      ds.addEventListener(
        'pointermove',
        e => {
          if (!chuot(e)) return;
          mx = e.clientX;
          my = e.clientY;
          banPhim = null;
          hien(hang.indexOf(e.target.closest('.dv-ds > li')));
          xin();
        },
        on
      );
      ds.addEventListener('pointerleave', () => hien(-1), on);
      ds.addEventListener(
        'focusin',
        e => {
          const li = e.target.closest('.dv-ds > li');
          if (!li || !rong.matches || !e.target.matches(':focus-visible')) return;
          banPhim = li;
          hien(hang.indexOf(li));
          xin();
        },
        on
      );
      ds.addEventListener(
        'focusout',
        e => {
          if (banPhim && !ds.contains(e.relatedTarget)) {
            banPhim = null;
            hien(-1);
          }
        },
        on
      );
      window.addEventListener('scroll', () => banPhim && xin(), on);
    }

    // After idle so nothing here competes with the hero for LCP.
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
    const huyIdle = window.cancelIdleCallback || clearTimeout;
    const h = idle(() => (che === 'chuot' && rong.matches ? bay() : truot()));
    return () => {
      huyIdle(h);
      ac.abort();
      io?.disconnect();
      cancelAnimationFrame(hen);
      anh?.remove();
    };
  }, []);

  return null;
}
