'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { cheDoChuyenDong } from './chuyenDong';
import '@/src/styles/fx-chuyen-trang.css';

/** Path to open with a view transition for this click on link a, or null to leave the click to the browser and Next. */
export function duongChuyen(e, a, here) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented)
    return null;
  if (typeof a.href !== 'string' || a.hasAttribute('download')) return null; // SVG links have no string href
  const target = a.getAttribute('target');
  if (target && target !== '_self') return null;
  const url = new URL(a.href, here.href);
  // other sites, tel:, mailto:, the same page or a #section on it
  if (url.origin !== here.origin || url.pathname === here.pathname) return null;
  // files (PDF, sitemap) and API routes need a real page load
  if (/\.\w+$/.test(url.pathname) || url.pathname.startsWith('/api/')) return null;
  return url.pathname + url.search + url.hash;
}

/**
 * Page change with View Transitions (Chrome, Edge): the old page fades out, the new one rises in, the header keeps still.
 * Next navigates on the client, so clicks are taken here and router.push runs inside startViewTransition.
 * No API or reduced motion: nothing is taken, navigation stays as it was.
 */
export default function ChuyenTrang() {
  const router = useRouter();
  const pathname = usePathname();
  const cho = useRef(null); // { path, xong } of the page being opened

  useEffect(() => {
    if (cho.current?.path === pathname) cho.current.xong();
  }, [pathname]);

  useEffect(() => {
    if (!document.startViewTransition || cheDoChuyenDong() === 'tat') return undefined;
    const goc = document.documentElement;
    let dang = null;
    const onClick = e => {
      const a = e.target.closest?.('a[href]');
      const path = a && duongChuyen(e, a, window.location);
      if (!path) return;
      e.preventDefault();
      cho.current?.xong();
      // the header keeps still only if it is on screen in both pages; a #section link opens mid-page
      const dau = document.querySelector('.dau');
      goc.classList.toggle(
        'ct-dau',
        !!dau && dau.getBoundingClientRect().bottom > 0 && !path.includes('#')
      );
      const vt = document.startViewTransition(
        () =>
          new Promise(resolve => {
            const xong = () => {
              clearTimeout(het);
              if (cho.current?.xong === xong) cho.current = null;
              resolve();
            };
            const het = setTimeout(xong, 1500); // slow page: stop waiting, it shows without the effect
            cho.current = { path: path.split(/[?#]/)[0], xong };
            router.push(path);
          })
      );
      dang = vt;
      vt.finished.finally(() => {
        if (dang === vt) goc.classList.remove('ct-dau');
      });
    };
    // capture on window: runs before Link's own handler, which then sees defaultPrevented and stays out
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
}
