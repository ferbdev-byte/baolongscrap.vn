'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';

const NAV = [
  ['/#dich-vu', 'Dịch vụ'],
  ['/ho-so-nang-luc', 'Hồ sơ năng lực'],
  ['/#doi-tac', 'Đối tác'],
  ['/careers', 'Tuyển dụng'],
  ['/contact', 'Liên hệ'],
];

const MENU = [
  ['/', 'Trang chủ'],
  ...LOCAL_PAGES.map(page => [`/${page.slug}`, page.footerLabel]),
  ['/ho-so-nang-luc', 'Hồ sơ năng lực'],
  ['/about', 'Giới thiệu'],
  ['/blog', 'Blog'],
  ['/careers', 'Tuyển dụng'],
  ['/contact', 'Liên hệ'],
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const current = href => (href === pathname ? 'page' : undefined);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="dau">
        <Link className="dau-ten" href="/">
          <Image src="/anh/logo.webp" width={34} height={36} alt="" priority />
          {COMPANY.name}
        </Link>
        <nav className="dau-nav" aria-label="Mục chính">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current(href)}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="nut nut-chanh dau-goi" href={`tel:${COMPANY.phoneIntl}`}>
          Gọi {COMPANY.phoneDisplay}
        </a>
        <button
          ref={button}
          className="dau-menu"
          type="button"
          aria-expanded={open}
          aria-controls="bang"
          onClick={() => setOpen(value => !value)}
        >
          {open ? 'Đóng' : 'Menu'}
        </button>
      </header>
      <nav className={open ? 'bang mo' : 'bang'} id="bang" aria-label="Menu">
        {MENU.map(([href, label]) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
