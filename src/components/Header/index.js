"use client";
import Link from "next/link";
import Logo from "./Logo";
import {
  GithubIcon,
  LinkedinIcon,
  MoonIcon,
  SunIcon,
  TwitterIcon,
} from "../Icons";
import siteMetadata from "@/src/utils/siteMetaData";
import { useThemeSwitch } from "../Hooks/useThemeSwitch";
import { useState, useEffect } from "react";
import { cx } from "@/src/utils";
import Image from "next/image";
import Script from "next/script";

const Header = () => {
  const [mode, setMode] = useThemeSwitch();
  const [click, setClick] = useState(false);
  const [showEcolong, setShowEcolong] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleToggle = () => setClick(!click);
  const handleToggleEcolong = () => setShowEcolong(!showEcolong);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse tracking effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Animated Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%,
                      rgba(6, 182, 212, 0.1) 0%,
                      rgba(59, 130, 246, 0.05) 25%,
                      transparent 50%)`
        }}
      />

      <header className="w-full p-4 px-6 lg:px-10 mb-8 md:mb-12 flex items-center justify-between relative z-50">
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-E54JLWXSZ5"
        />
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

        {/* Center Navigation - Floating */}
        <nav className={cx(
          "hidden lg:flex items-center space-x-10 py-4 px-12 mt-2 text-base rounded-full border backdrop-blur-md transition-all duration-500",
          scrolled 
            ? "bg-slate-900/95 border-cyan-400/50 shadow-2xl shadow-cyan-500/20" 
            : "bg-white/10 border-white/20"
        )}>
          <Link 
            href="/" 
            className={cx(
              "text-base font-medium transition-all duration-300 hover:scale-105 relative group",
              mode === "light" && !scrolled ? "text-gray-700" : "text-white hover:text-cyan-300"
            )}
          >
            Trang Chủ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <div className="relative group">
            <button
              onClick={handleToggleEcolong}
              className={cx(
                "text-base font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1",
                mode === "light" && !scrolled ? "text-gray-700" : "text-white hover:text-cyan-300"
              )}
            >
              <span>ECOLONG</span>
              <svg className={`w-5 h-5 transition-transform duration-300 ${showEcolong ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {showEcolong && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-md border border-cyan-400/30 rounded-xl shadow-2xl py-2 z-50">
                <Link href="/ecolong-1" className="block px-4 py-2 text-sm text-white hover:text-cyan-300 hover:bg-white/5 transition-colors">
                  EcoLong Option 1
                </Link>
                <Link href="/ecolong-2" className="block px-4 py-2 text-sm text-white hover:text-cyan-300 hover:bg-white/5 transition-colors">
                  EcoLong Option 2
                </Link>
              </div>
            )}
          </div>

          <Link 
            href="/about" 
            className={cx(
              "text-base font-medium transition-all duration-300 hover:scale-105 relative group",
              mode === "light" && !scrolled ? "text-gray-700" : "text-white hover:text-cyan-300"
            )}
          >
            Giới Thiệu
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link 
            href="/contact" 
            className={cx(
              "text-base font-medium transition-all duration-300 hover:scale-105 relative group",
              mode === "light" && !scrolled ? "text-gray-700" : "text-white hover:text-cyan-300"
            )}
          >
            Liên Hệ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link 
            href="/careers" 
            className={cx(
              "text-base font-medium transition-all duration-300 hover:scale-105 relative group",
              mode === "light" && !scrolled ? "text-gray-700" : "text-white hover:text-cyan-300"
            )}
          >
            Tuyển Dụng
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Right side - Social Icons + Theme Switcher */}
        <div className="flex items-center space-x-3">
          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Facebook */}
            <a
              href={siteMetadata.facebook || "#"}
              className={cx(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border",
                scrolled || mode === "dark"
                  ? "bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/50 text-blue-300 hover:from-blue-500/30 hover:to-blue-600/30"
                  : "bg-blue-100/20 border-blue-300/50 text-blue-600 hover:bg-blue-100/30"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* Zalo */}
            <a
              href="https://zalo.me/0876789252"
              className={cx(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border",
                scrolled || mode === "dark"
                  ? "bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-cyan-400/50 text-cyan-300 hover:from-blue-500/30 hover:to-cyan-500/30"
                  : "bg-cyan-100/20 border-cyan-300/50 text-cyan-600 hover:bg-cyan-100/30"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.031-.338-.049-.51-.055-.146-.006-.294.003-.44.024-.073.01-.145.025-.216.042-.144.035-.285.082-.42.14-.27.116-.516.27-.731.458-.43.377-.739.872-.875 1.41-.068.27-.089.549-.062.822.054.546.263 1.065.595 1.483.166.209.357.395.568.553.422.315.92.525 1.44.608.26.041.525.044.788.009.525-.069 1.028-.279 1.44-.6.206-.161.39-.349.544-.562.309-.428.481-.94.494-1.464.006-.262-.024-.525-.089-.78-.13-.512-.4-.984-.781-1.336-.191-.176-.407-.32-.641-.427-.234-.107-.486-.175-.744-.201-.129-.013-.26-.016-.39-.009-.065.003-.13.01-.194.02zm-5.568 5.84c-.812 0-1.597-.32-2.17-.887-.287-.284-.512-.626-.659-1.004-.074-.189-.127-.386-.158-.587-.031-.201-.04-.405-.027-.608.026-.406.12-.804.276-1.175.312-.742.83-1.37 1.496-1.813.333-.222.701-.382 1.088-.472.194-.045.393-.068.593-.069.1-.001.2.003.3.012.2.018.396.056.586.113.38.114.734.304 1.037.558.606.508.996 1.24 1.09 1.935.047.348.025.701-.065 1.04-.18.678-.573 1.28-1.12 1.71-.274.216-.583.378-.914.478-.331.1-.679.135-1.023.103-.172-.016-.342-.048-.508-.094-.332-.092-.646-.248-.919-.459-.546-.422-.94-1.01-1.128-1.675-.094-.333-.127-.683-.095-1.025.064-.684.34-1.33.787-1.842.224-.256.49-.471.786-.635.148-.082.305-.149.467-.201.162-.052.329-.089.498-.111.169-.022.34-.029.51-.021.34.016.675.084.99.201.315.117.609.285.866.495.514.42.868.98.99 1.593.061.307.062.625.003.933-.118.616-.424 1.186-.871 1.621-.224.218-.483.395-.766.523-.283.128-.588.208-.898.237-.155.015-.312.015-.467 0z"/>
              </svg>
            </a>

            {/* TikTok */}
            <a
              href={siteMetadata.tiktok || "#"}
              className={cx(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border",
                scrolled || mode === "dark"
                  ? "bg-gradient-to-br from-pink-500/20 to-purple-500/20 border-pink-400/50 text-pink-300 hover:from-pink-500/30 hover:to-purple-500/30"
                  : "bg-pink-100/20 border-pink-300/50 text-pink-600 hover:bg-pink-100/30"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
          </div>

          {/* Theme Switcher */}
          <button
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            className={cx(
              "w-10 h-10 ease ml-3 flex items-center justify-center rounded-full p-2 transition-all duration-300 hover:scale-110 border",
              scrolled || mode === "dark"
                ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/50 text-cyan-300 hover:from-cyan-500/30 hover:to-blue-500/30"
                : "bg-gray-100/20 border-gray-300/50 text-gray-700 hover:bg-gray-100/30"
            )}
            aria-label="theme-switcher"
          >
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden ml-3 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
            onClick={handleToggle}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${click ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${click ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${click ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {click && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-4 mx-4 bg-slate-900/95 backdrop-blur-md border border-cyan-400/30 rounded-2xl shadow-2xl py-4 z-50">
            <nav className="flex flex-col space-y-4 px-6">
              <Link href="/" className="text-white hover:text-cyan-300 transition-colors py-2" onClick={handleToggle}>
                Trang Chủ
              </Link>
              <button 
                onClick={handleToggleEcolong}
                className="text-white hover:text-cyan-300 transition-colors py-2 text-left flex items-center justify-between"
              >
                <span>ECOLONG</span>
                <svg className={`w-5 h-5 transition-transform duration-300 ${showEcolong ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showEcolong && (
                <div className="pl-4 space-y-2">
                  <Link href="/ecolong-1" className="block text-cyan-300 hover:text-white transition-colors py-1" onClick={handleToggle}>
                    EcoLong Option 1
                  </Link>
                  <Link href="/ecolong-2" className="block text-cyan-300 hover:text-white transition-colors py-1" onClick={handleToggle}>
                    EcoLong Option 2
                  </Link>
                </div>
              )}
              <Link href="/about" className="text-white hover:text-cyan-300 transition-colors py-2" onClick={handleToggle}>
                Giới Thiệu
              </Link>
              <Link href="/contact" className="text-white hover:text-cyan-300 transition-colors py-2" onClick={handleToggle}>
                Liên Hệ
              </Link>
              <Link href="/careers" className="text-white hover:text-cyan-300 transition-colors py-2" onClick={handleToggle}>
                Tuyển Dụng
              </Link>
              
              {/* Mobile Social Links */}
              <div className="flex items-center justify-center space-x-4 pt-4 border-t border-white/10">
                <a href={siteMetadata.facebook || "#"} className="text-blue-400 hover:text-blue-300 transition-colors" target="_blank" rel="noopener noreferrer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://zalo.me/0876789252" className="text-cyan-400 hover:text-cyan-300 transition-colors" target="_blank" rel="noopener noreferrer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.031-.338-.049-.51-.055-.146-.006-.294.003-.44.024-.073.01-.145.025-.216.042-.144.035-.285.082-.42.14-.27.116-.516.27-.731.458-.43.377-.739.872-.875 1.41-.068.27-.089.549-.062.822.054.546.263 1.065.595 1.483.166.209.357.395.568.553.422.315.92.525 1.44.608.26.041.525.044.788.009.525-.069 1.028-.279 1.44-.6.206-.161.39-.349.544-.562.309-.428.481-.94.494-1.464.006-.262-.024-.525-.089-.78-.13-.512-.4-.984-.781-1.336-.191-.176-.407-.32-.641-.427-.234-.107-.486-.175-.744-.201-.129-.013-.26-.016-.39-.009-.065.003-.13.01-.194.02zm-5.568 5.84c-.812 0-1.597-.32-2.17-.887-.287-.284-.512-.626-.659-1.004-.074-.189-.127-.386-.158-.587-.031-.201-.04-.405-.027-.608.026-.406.12-.804.276-1.175.312-.742.83-1.37 1.496-1.813.333-.222.701-.382 1.088-.472.194-.045.393-.068.593-.069.1-.001.2.003.3.012.2.018.396.056.586.113.38.114.734.304 1.037.558.606.508.996 1.24 1.09 1.935.047.348.025.701-.065 1.04-.18.678-.573 1.28-1.12 1.71-.274.216-.583.378-.914.478-.331.1-.679.135-1.023.103-.172-.016-.342-.048-.508-.094-.332-.092-.646-.248-.919-.459-.546-.422-.94-1.01-1.128-1.675-.094-.333-.127-.683-.095-1.025.064-.684.34-1.33.787-1.842.224-.256.49-.471.786-.635.148-.082.305-.149.467-.201.162-.052.329-.089.498-.111.169-.022.34-.029.51-.021.34.016.675.084.99.201.315.117.609.285.866.495.514.42.868.98.99 1.593.061.307.062.625.003.933-.118.616-.424 1.186-.871 1.621-.224.218-.483.395-.766.523-.283.128-.588.208-.898.237-.155.015-.312.015-.467 0z"/>
                  </svg>
                </a>
                <a href={siteMetadata.tiktok || "#"} className="text-pink-400 hover:text-pink-300 transition-colors" target="_blank" rel="noopener noreferrer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
