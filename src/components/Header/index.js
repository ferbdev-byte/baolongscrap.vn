'use client';
import Link from 'next/link';
import Logo from './Logo';
import { GithubIcon, LinkedinIcon, MoonIcon, SunIcon, TwitterIcon } from '../Icons';
import siteMetadata from '@/src/utils/siteMetaData';
import useThemeSwitch from '../Hooks/useThemeSwitch';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { cx } from '@/src/utils';
import OptimizedImage from '../Shared/OptimizedImage';
import Script from 'next/script';
import { useResponsive } from '../../hooks/useResponsive';
import { useThrottle, useDebounce } from '../../hooks/usePerformance';
import BlogSearch from '../BlogSearch';
import { KEYBOARD_KEYS, isActivationKey, generateAriaLabel } from '@/src/utils/accessibility';

const Header = () => {
  const [mode, setMode] = useThemeSwitch();
  const [click, setClick] = useState(false);
  const [showEcolong, setShowEcolong] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  // Responsive hooks
  const { isMobile, isTablet, breakpoint } = useResponsive();

  // Debounced scroll value for performance
  const debouncedScrolled = useDebounce(scrolled, 100);

  // Mount effect to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = useCallback(() => setClick(!click), [click]);
  const handleToggleEcolong = useCallback(() => setShowEcolong(!showEcolong), [showEcolong]);

  // Throttled scroll handler for better performance
  const handleScroll = useThrottle(() => {
    if (typeof window !== 'undefined') {
      setScrolled(window.scrollY > 50);
    }
  }, 16);

  // Throttled mouse tracking for performance
  const handleMouseMove = useThrottle(e => {
    if (typeof window !== 'undefined' && e) {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    }
  }, 32);

  // Scroll effect with performance optimization
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Mouse tracking effect with performance optimization
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (false && !isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [handleMouseMove, isMobile]);

  // Memoized navigation items for performance
  const navigationItems = useMemo(
    () => [
      { href: '/', label: 'Trang Chủ' },
      { href: '/about', label: 'Giới Thiệu' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Liên Hệ' },
      { href: '/careers', label: 'Tuyển Dụng' },
    ],
    []
  );

  // Memoized social links for performance
  const socialLinks = useMemo(
    () => [
      {
        href: siteMetadata.facebook || '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        ),
        colors:
          'from-blue-500/20 to-blue-600/20 border-blue-400/50 text-blue-300 hover:from-blue-500/30 hover:to-blue-600/30',
        lightColors: 'bg-blue-100/20 border-blue-300/50 text-blue-600 hover:bg-blue-100/30',
      },
      {
        href: 'https://zalo.me/0876789252',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.031-.338-.049-.51-.055-.146-.006-.294.003-.44.024-.073.01-.145.025-.216.042-.144.035-.285.082-.42.14-.27.116-.516.27-.731.458-.43.377-.739.872-.875 1.41-.068.27-.089.549-.062.822.054.546.263 1.065.595 1.483.166.209.357.395.568.553.422.315.92.525 1.44.608.26.041.525.044.788.009.525-.069 1.028-.279 1.44-.6.206-.161.39-.349.544-.562.309-.428.481-.94.494-1.464.006-.262-.024-.525-.089-.78-.13-.512-.4-.984-.781-1.336-.191-.176-.407-.32-.641-.427-.234-.107-.486-.175-.744-.201-.129-.013-.26-.016-.39-.009-.065.003-.13.01-.194.02zm-5.568 5.84c-.812 0-1.597-.32-2.17-.887-.287-.284-.512-.626-.659-1.004-.074-.189-.127-.386-.158-.587-.031-.201-.04-.405-.027-.608.026-.406.12-.804.276-1.175.312-.742.83-1.37 1.496-1.813.333-.222.701-.382 1.088-.472.194-.045.393-.068.593-.069.1-.001.2.003.3.012.2.018.396.056.586.113.38.114.734.304 1.037.558.606.508.996 1.24 1.09 1.935.047.348.025.701-.065 1.04-.18.678-.573 1.28-1.12 1.71-.274.216-.583.378-.914.478-.331.1-.679.135-1.023.103-.172-.016-.342-.048-.508-.094-.332-.092-.646-.248-.919-.459-.546-.422-.94-1.01-1.128-1.675-.094-.333-.127-.683-.095-1.025.064-.684.34-1.33.787-1.842.224-.256.49-.471.786-.635.148-.082.305-.149.467-.201.162-.052.329-.089.498-.111.169-.022.34-.029.51-.021.34.016.675.084.99.201.315.117.609.285.866.495.514.42.868.98.99 1.593.061.307.062.625.003.933-.118.616-.424 1.186-.871 1.621-.224.218-.483.395-.766.523-.283.128-.588.208-.898.237-.155.015-.312.015-.467 0z" />
          </svg>
        ),
        colors:
          'from-blue-500/20 to-cyan-500/20 border-cyan-400/50 text-cyan-300 hover:from-blue-500/30 hover:to-cyan-500/30',
        lightColors: 'bg-cyan-100/20 border-cyan-300/50 text-cyan-600 hover:bg-cyan-100/30',
      },
      {
        href: siteMetadata.tiktok || '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
          </svg>
        ),
        colors:
          'from-pink-500/20 to-purple-500/20 border-pink-400/50 text-pink-300 hover:from-pink-500/30 hover:to-purple-500/30',
        lightColors: 'bg-pink-100/20 border-pink-300/50 text-pink-600 hover:bg-pink-100/30',
      },
    ],
    []
  );

  // Dynamic header styles based on device and scroll
  const headerStyles = useMemo(() => {
    const baseClasses =
      'w-full flex items-center justify-between fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-700/20';
    const responsivePadding = isMobile ? 'p-3 px-4' : isTablet ? 'p-4 px-6' : 'p-4 px-6 lg:px-10';

    return cx(baseClasses, responsivePadding);
  }, [isMobile, isTablet]);

  return (
    <>
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-cyan-600 focus:text-white focus:rounded-lg focus:shadow-lg"
        onFocus={() => {
          if (typeof document !== 'undefined') {
            document.getElementById('main-content')?.setAttribute('tabindex', '-1');
          }
        }}
      >
        Chuyển đến nội dung chính
      </a>

      {/* Animated Background - Only on desktop for performance */}
      {/* FIXED: Disabled mouse tracking animation that was overlaying cursor icon */}
      {false && !isMobile && (
        <div
          className="fixed inset-0 pointer-events-none z-0 opacity-30 will-change-transform"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%,
                        rgba(6, 182, 212, 0.1) 0%,
                        rgba(59, 130, 246, 0.05) 25%,
                        transparent 50%)`,
          }}
        />
      )}

      <header className={headerStyles} suppressHydrationWarning={true}>
        {/* Google Analytics */}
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
        <div className="flex-shrink-0">
          <Logo />
        </div>

        {/* Center Navigation - Responsive & Adaptive */}
        <nav
          className={cx(
            'hidden lg:flex items-center space-x-6 xl:space-x-10 py-3 xl:py-4 px-8 xl:px-12 mt-2 rounded-full border backdrop-blur-md transition-all duration-500',
            debouncedScrolled
              ? 'bg-slate-900/95 border-cyan-400/50 shadow-2xl shadow-cyan-500/20'
              : 'bg-white/10 border-white/20',
            'text-sm xl:text-base'
          )}
        >
          {navigationItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cx(
                'font-medium transition-all duration-300 hover:scale-105 relative group',
                mode === 'light' && !debouncedScrolled
                  ? 'text-gray-700'
                  : 'text-white hover:text-cyan-300'
              )}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          {/* EcoLong menu - Temporarily hidden */}
          {/* <div className="relative group">
            <button
              onClick={handleToggleEcolong}
              className={cx(
                'font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1',
                mode === 'light' && !debouncedScrolled
                  ? 'text-gray-700'
                  : 'text-white hover:text-cyan-300'
              )}
            >
              <span>ECOLONG</span>
              <svg
                className={`w-4 h-4 xl:w-5 xl:h-5 transition-transform duration-300 ${showEcolong ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showEcolong && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-md border border-cyan-400/30 rounded-xl shadow-2xl py-2 z-50 animate-fadeInUp">
                <Link
                  href="/ecolong"
                  className="block px-4 py-2 text-sm text-white hover:text-cyan-300 hover:bg-white/5 transition-colors"
                  onClick={() => setShowEcolong(false)}
                >
                  Dự Án EcoLong
                </Link>
              </div>
            )}
          </div> */}
        </nav>

        {/* Right side - Social Icons + Theme Switcher - Responsive */}
        <div className="flex items-center space-x-2 xl:space-x-3">
          {/* Social Icons - Hidden on mobile, adaptive sizing */}
          <div className="hidden md:flex items-center space-x-1 xl:space-x-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={cx(
                  'w-8 h-8 xl:w-10 xl:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border',
                  debouncedScrolled || mode === 'dark'
                    ? `bg-gradient-to-br ${social.colors}`
                    : social.lightColors
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Social link ${index + 1}`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Blog Search - Tích hợp tự nhiên */}
          <BlogSearch />

          {/* Theme Switcher - Responsive sizing */}
          <button
            onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
            className={cx(
              'hidden',
              'w-8 h-8 xl:w-10 xl:h-10 ease ml-2 xl:ml-3 flex items-center justify-center rounded-full p-2 transition-all duration-300 hover:scale-110 border',
              debouncedScrolled || mode === 'dark'
                ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/50 text-cyan-300 hover:from-cyan-500/30 hover:to-blue-500/30'
                : 'bg-gray-100/20 border-gray-300/50 text-gray-700 hover:bg-gray-100/30'
            )}
            aria-label="theme-switcher"
          >
            {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Mobile Menu Button - Enhanced with Accessibility */}
          <button
            className={cx(
              'lg:hidden ml-2 xl:ml-3 w-8 h-8 xl:w-10 xl:h-10 flex items-center justify-center rounded-full backdrop-blur-md border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2',
              debouncedScrolled || mode === 'dark'
                ? 'bg-slate-900/60 border-cyan-400/30'
                : 'bg-white/10 border-white/20'
            )}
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
                aria-hidden="true"
              ></span>
              <span
                className={`bg-current block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm my-0.5 ${click ? 'opacity-0' : 'opacity-100'}`}
                aria-hidden="true"
              ></span>
              <span
                className={`bg-current block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${click ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}
                aria-hidden="true"
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation - Enhanced with Accessibility */}
        {click && (
          <div
            className={cx(
              'lg:hidden absolute top-full left-0 right-0 z-50',
              'animate-fadeInDown will-change-transform',
              isMobile ? 'mt-2 mx-2' : 'mt-4 mx-4'
            )}
          >
            <nav
              id="mobile-navigation"
              className="bg-slate-900/95 backdrop-blur-md border border-cyan-400/30 rounded-2xl shadow-2xl py-4"
              role="navigation"
              aria-label="Menu điều hướng chính trên thiết bị di động"
            >
              <ul className="flex flex-col space-y-1 px-4 sm:px-6" role="list">
                {navigationItems.map((item, index) => (
                  <li key={item.href} role="listitem">
                    <Link
                      href={item.href}
                      className="text-white hover:text-cyan-300 hover:bg-white/5 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-inset transition-all duration-200 py-3 px-2 rounded-lg font-medium block"
                      onClick={handleToggle}
                      tabIndex={0}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                {/* EcoLong menu - Temporarily hidden */}
                {/* <li role="listitem">
                  <button
                    onClick={handleToggleEcolong}
                    onKeyDown={e => {
                      if (isActivationKey(e.key)) {
                        e.preventDefault();
                        handleToggleEcolong();
                      }
                    }}
                    className="w-full text-white hover:text-cyan-300 hover:bg-white/5 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-inset transition-all duration-200 py-3 px-2 rounded-lg text-left flex items-center justify-between font-medium"
                    aria-expanded={showEcolong}
                    aria-controls="ecolong-submenu"
                    aria-label="Menu ECOLONG"
                  >
                    <span>ECOLONG</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${showEcolong ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </li>

                {showEcolong && (
                  <li role="listitem">
                    <ul
                      id="ecolong-submenu"
                      className="pl-4 space-y-1 animate-fadeInUp"
                      role="list"
                      aria-label="Menu con ECOLONG"
                    >
                      <li role="listitem">
                        <Link
                          href="/ecolong"
                          className="text-gray-300 hover:text-cyan-300 hover:bg-white/5 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-inset transition-all duration-200 py-2 px-2 rounded-lg block"
                          onClick={handleToggle}
                          tabIndex={0}
                        >
                          Dự Án EcoLong
                        </Link>
                      </li>
                    </ul>
                  </li>
                )} */}

                {/* Mobile Social Links - Optimized Grid */}
                <li role="listitem">
                  <div className="flex items-center justify-center space-x-6 pt-4 mt-4 border-t border-white/10">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="transition-colors hover:scale-110 transform duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg p-1"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={generateAriaLabel.link(`mạng xã hội ${index + 1}`, 'liên kết')}
                        tabIndex={0}
                      >
                        <div className="w-6 h-6 text-white/80 hover:text-cyan-300">
                          {social.icon}
                        </div>
                      </a>
                    ))}
                  </div>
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
