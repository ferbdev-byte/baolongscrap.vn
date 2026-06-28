'use client';
import Link from 'next/link';
import Logo from './Logo';
import { FacebookIcon, ZaloIcon, TiktokIcon } from '../Icons';
import siteMetadata from '@/src/utils/siteMetaData';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { cx } from '@/src/utils';
import Script from 'next/script';
import { useResponsive } from '../../hooks/useResponsive';
import { useThrottle, useDebounce } from '../../hooks/usePerformance';
import BlogSearch from '../BlogSearch';
import { isActivationKey, generateAriaLabel } from '@/src/utils/accessibility';
import { PhoneCall } from 'lucide-react';

const Header = () => {
  const [click, setClick] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Responsive hooks
  const { isMobile, isTablet } = useResponsive();
  const debouncedScrolled = useDebounce(scrolled, 100);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = useCallback(() => setClick(!click), [click]);

  const handleScroll = useThrottle(() => {
    if (typeof window !== 'undefined') {
      setScrolled(window.scrollY > 50);
    }
  }, 16);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const navigationItems = useMemo(
    () => [
      { href: '/', label: 'Trang Chủ' },
      { href: '/blog', label: 'Blog' },
      { href: '/careers', label: 'Tuyển Dụng' },
      { href: '/tra-cuu', label: 'Tra Cứu B2B' },
      { href: '/contact', label: 'Liên Hệ' },
    ],
    []
  );

  const socialLinks = useMemo(
    () => [
      {
        icon: (
          <FacebookIcon className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110" />
        ),
        href: siteMetadata.facebook || '#',
        classes: 'text-slate-400 hover:text-blue-600 hover:bg-blue-50',
      },
      {
        icon: (
          <ZaloIcon className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110" />
        ),
        href: siteMetadata.zalo || 'https://zalo.me/0876789252',
        classes: 'text-slate-400 hover:text-blue-500 hover:bg-blue-50',
      },
      {
        icon: (
          <TiktokIcon className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110" />
        ),
        href: siteMetadata.tiktok || '#',
        classes: 'text-slate-400 hover:text-slate-900 hover:bg-slate-100',
      },
    ],
    []
  );

  const headerStyles = useMemo(() => {
    const baseClasses =
      'w-full flex items-center justify-between fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm';
    const responsivePadding = isMobile ? 'p-3 px-4' : isTablet ? 'p-4 px-6' : 'p-4 px-6 lg:px-10';

    return cx(baseClasses, responsivePadding);
  }, [isMobile, isTablet]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-eco-600 focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Chuyển đến nội dung chính
      </a>

      <header className={headerStyles} suppressHydrationWarning={true}>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-E54JLWXSZ5" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-E54JLWXSZ5');
          `}
        </Script>

        {/* Logo - Left side */}
        <div className="flex-1 flex items-center justify-start">
          <Logo />
        </div>

        {/* Center Navigation - Responsive & Adaptive */}
        <nav className="hidden lg:flex flex-none items-center justify-center space-x-8 xl:space-x-12 py-2 text-base font-bold text-slate-700 transition-all duration-500">
          {navigationItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-eco-700 relative group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-eco-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Right side - Social Icons + CTA - Responsive */}
        <div className="flex-1 flex items-center justify-end space-x-2 xl:space-x-4">
          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-2 mr-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={cx(
                  'w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group',
                  social.classes
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Social link ${index + 1}`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <BlogSearch />

          {/* Hotline CTA Button */}
          <a
            href="tel:0876789252"
            className="hidden lg:flex items-center gap-2 px-6 py-2.5 ml-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold uppercase rounded-xl shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.23)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="relative flex h-5 w-5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
              <PhoneCall className="w-4 h-4 relative z-10" />
            </div>
            <span className="tracking-wide text-[15px]">GỌI NGAY: 087.678.9252</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden ml-2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-eco-500"
            onClick={handleToggle}
            onKeyDown={e => {
              if (isActivationKey(e.key)) {
                e.preventDefault();
                handleToggle();
              }
            }}
            aria-label={click ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={click}
            aria-controls="mobile-navigation"
            aria-haspopup="true"
          >
            <div className="w-5 h-5 flex flex-col justify-center items-center">
              <span
                className={`bg-current block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${click ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}
              ></span>
              <span
                className={`bg-current block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm my-0.5 ${click ? 'opacity-0' : 'opacity-100'}`}
              ></span>
              <span
                className={`bg-current block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${click ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {click && (
          <div
            className={cx(
              'lg:hidden absolute top-full left-0 right-0 z-50 animate-fadeInDown will-change-transform',
              isMobile ? 'mt-2 mx-2' : 'mt-4 mx-4'
            )}
          >
            <nav
              id="mobile-navigation"
              className="bg-white border border-slate-200 rounded-2xl shadow-2xl py-4"
              role="navigation"
            >
              <ul className="flex flex-col space-y-1 px-4 sm:px-6" role="list">
                {navigationItems.map(item => (
                  <li key={item.href} role="listitem">
                    <Link
                      href={item.href}
                      className="text-slate-800 hover:text-eco-600 hover:bg-slate-50 transition-all duration-200 py-3 px-2 rounded-lg font-bold block"
                      onClick={handleToggle}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li role="listitem" className="pt-4 mt-2 border-t border-slate-100">
                  <a
                    href="tel:0876789252"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-eco-orange text-white font-bold rounded-lg shadow-md hover:bg-eco-orangeHover transition-colors"
                  >
                    <PhoneCall className="w-5 h-5" />
                    <span>Gọi Ngay: 087.678.9252</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
