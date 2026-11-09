'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { FacebookIcon, ZaloIcon, TiktokIcon } from '../Icons';
import siteMetadata from '@/src/utils/siteMetaData';
import { useState, useEffect, useCallback } from 'react';
import { cx } from '@/src/utils';
import { useThrottle } from '../../hooks/usePerformance';
import { isActivationKey } from '@/src/utils/accessibility';
import { PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const BlogSearch = dynamic(() => import('../BlogSearch'), { ssr: false });

const NAV_ITEMS = [
  { href: '/', label: 'Trang Chủ' },
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Tuyển Dụng' },
  { href: '/tra-cuu', label: 'Tra Cứu B2B' },
  { href: '/contact', label: 'Liên Hệ' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: siteMetadata.facebook || '#', Icon: FacebookIcon },
  { label: 'Zalo', href: siteMetadata.zalo || 'https://zalo.me/0876789252', Icon: ZaloIcon },
  { label: 'TikTok', href: siteMetadata.tiktok || '#', Icon: TiktokIcon },
];

const isActive = (pathname, href) =>
  href === '/' ? pathname === '/' : pathname?.startsWith(href);

const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  const handleScroll = useThrottle(() => setScrolled(window.scrollY > 24), 16);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Admin has its own shell
  if (pathname?.startsWith('/admin')) return null;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Chuyển đến nội dung chính
      </a>

      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 sm:px-4',
          scrolled ? 'pt-2' : 'pt-4'
        )}
        suppressHydrationWarning={true}
      >
        <div
          className={cx(
            'glass mx-auto flex max-w-7xl items-center justify-between gap-4 !rounded-full pl-3 pr-2 transition-all duration-500 sm:pl-5',
            scrolled ? 'py-1.5' : 'py-2.5'
          )}
        >
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cx(
                    'relative isolate whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold xl:px-4 transition-colors duration-300',
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary"
                      style={{ boxShadow: 'var(--glow)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
            <div className="hidden items-center md:flex">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:bg-white/5 hover:text-primary"
                >
                  <Icon className="h-[17px] w-[17px]" />
                </a>
              ))}
            </div>

            <BlogSearch />

            <a href="tel:0876789252" className="btn btn-cta hidden whitespace-nowrap px-5 py-2.5 lg:inline-flex">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              087.678.9252
            </a>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-white/5 text-foreground transition-colors hover:border-primary/60 lg:hidden"
              onClick={toggle}
              onKeyDown={(e) => {
                if (isActivationKey(e.key)) {
                  e.preventDefault();
                  toggle();
                }
              }}
              aria-label={open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <span className="flex h-5 w-5 flex-col items-center justify-center">
                <span
                  className={cx(
                    'block h-0.5 w-5 rounded-sm bg-current transition-all duration-300',
                    open ? 'translate-y-1 rotate-45' : '-translate-y-0.5'
                  )}
                />
                <span
                  className={cx(
                    'my-0.5 block h-0.5 w-5 rounded-sm bg-current transition-all duration-300',
                    open ? 'opacity-0' : 'opacity-100'
                  )}
                />
                <span
                  className={cx(
                    'block h-0.5 w-5 rounded-sm bg-current transition-all duration-300',
                    open ? '-translate-y-1 -rotate-45' : 'translate-y-0.5'
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Điều hướng di động"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass mx-auto mt-2 max-w-7xl p-3 lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                      className={cx(
                        'block rounded-2xl px-4 py-3 text-base font-semibold transition-colors',
                        isActive(pathname, item.href)
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground hover:bg-white/5'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
                <li className="mt-2 border-t border-white/10 pt-3">
                  <a href="tel:0876789252" className="btn btn-cta w-full">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    Gọi Ngay: 087.678.9252
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
