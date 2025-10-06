'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import PhoneInfo from '../Shared/PhoneInfo';

// Static assets
import iso27001 from '../../../public/blogs/iso_27001.png';
import iso140001 from '../../../public/blogs/iso-140001-2015.png';
import partner1 from '../../../public/blogs/biasaigonkiengianglogo.png';
import partner2 from '../../../public/blogs/sannhilogo.png';
import partner3 from '../../../public/blogs/ungbuoulogo.png';
import partner4 from '../../../public/blogs/dakhoalogo.png';
import partner5 from '../../../public/blogs/logo-mm-mega-mart-compressed.png';
import partner6 from '../../../public/blogs/sg-rg.jpg';
import partner7 from '../../../public/blogs/hoabinhrachgia.png';
import partner8 from '../../../public/blogs/yduoccotruyenkg.png';

// Constants
const Partners = [partner2, partner4, partner8, partner3, partner5, partner1, partner6, partner7];

const SkillList = [
  'TRUNG TÂM Y TẾ CHÂU THÀNH',
  'TRUNG TÂM Y TẾ VĨNH THUẬN',
  'TRUNG TÂM Y TẾ TÂN HIỆP',
  'TRUNG TÂM Y TẾ AN MINH',
];

const Services = [
  'Tiêu Hủy Giấy Tờ - Hồ Sơ Mật',
  'Xử Lý Chất Thải Y Tế - Nguy Hại',
  'Phá Dở Công Trình',
  'Thu Mua Tài Sản Thanh Lý - Tài Sản Ngân Hàng',
];

const companyInfo = {
  companyName: 'CÔNG TY TNHH BẢO LONG SCRAP',
  tradingName: 'BLS.COM',
  taxCode: '1702260628',
  issueDate: '2022-08-15',
  operationDate: '2022-08-15',
  status: 'Đang Hoạt Động',
  address: 'A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang',
  representative: 'Lê Thanh Duy',
  phone: '0876789252',
  email: 'thanhduyqdtp@gmail.com',
  companyType: 'Công Ty TNHH 2 TV Trở Lên Ngoài Quốc Doanh (100% Vốn Tư Nhân)',
  industry: 'Thu Gom Rác Thải Không Độc Hại',
};

// Floating elements data
const floatingElements = [
  { id: 1, size: 'w-2 h-2', delay: '0s', duration: '20s', opacity: 'opacity-20' },
  { id: 2, size: 'w-1 h-1', delay: '2s', duration: '15s', opacity: 'opacity-30' },
  { id: 3, size: 'w-3 h-3', delay: '4s', duration: '25s', opacity: 'opacity-10' },
  { id: 4, size: 'w-1.5 h-1.5', delay: '6s', duration: '18s', opacity: 'opacity-25' },
  { id: 5, size: 'w-2.5 h-2.5', delay: '8s', duration: '22s', opacity: 'opacity-15' },
];

const Footer = () => {
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  const toggleInfoModal = () => setShowInfoModal(!showInfoModal);

  // Mount effect to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = e => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.getElementById('footer-main');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => {
      if (footerElement) {
        observer.unobserve(footerElement);
      }
    };
  }, []);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // Sử dụng Moment.js để lấy năm và ngày đầy đủ
  const currentYear =
    typeof window !== 'undefined' && window.moment
      ? window.moment().format('YYYY')
      : new Date().getFullYear();

  const fullDate =
    typeof window !== 'undefined' && window.moment
      ? window.moment().locale('vi').format('dddd, DD [tháng] MM, YYYY')
      : new Date().toLocaleDateString('vi-VN', {
          weekday: 'long',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });

  return (
    <footer
      id="footer-main"
      className="relative mt-20 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 58, 138, 0.85) 35%, rgba(15, 23, 42, 0.95) 100%),
                     radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)`,
      }}
      suppressHydrationWarning={true}
    >
      {/* Floating Animation Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingElements.map(element => (
          <div
            key={element.id}
            className={`absolute ${element.size} ${element.opacity} bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: element.delay,
              animationDuration: element.duration,
            }}
          />
        ))}
      </div>

      {/* Organic Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full opacity-5"
          viewBox="0 0 1000 1000"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#0ea5e9', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path
            d="M200,100 Q400,50 600,150 T900,200 L900,400 Q700,350 500,400 T100,350 Z"
            fill="url(#grad1)"
          />
          <path
            d="M100,600 Q300,550 500,650 T800,700 L800,900 Q600,850 400,900 T100,850 Z"
            fill="url(#grad1)"
          />
        </svg>
      </div>

      {/* Nhúng Scripts */}
      <Script
        src={`https://giatuidana.com/scripts/moment.min.js?t=${Date.now()}`}
        strategy="lazyOnload"
        onError={e => console.error('Failed to load Moment.js', e)}
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.4/moment-with-locales.min.js"
        strategy="lazyOnload"
        onError={e => console.error('Failed to load Moment.js locales', e)}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Section with Elegant Typography */}
        <div
          className={`pt-20 pb-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="relative inline-block">
            <h2 className="text-5xl md:text-7xl font-thin text-white mb-4 tracking-wider relative">
              <span className="relative z-10">
                Act <span className="font-light italic text-cyan-300">Locally</span>
              </span>
              <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            </h2>
            <p className="text-2xl md:text-3xl font-extralight text-blue-200 tracking-widest">
              Impact <span className="text-cyan-300">Globally</span>
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Partners Section - Enhanced Visibility for All Logos */}
        <div
          className={`py-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-light text-white tracking-wide">Đối Tác Tin Cậy</h3>
            <div className="mt-4 w-16 h-px bg-cyan-400 mx-auto"></div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-2xl p-8 backdrop-blur-sm border border-slate-700/50 shadow-xl">
              <Slider {...sliderSettings}>
                {Partners.map((partner, index) => (
                  <div key={index} className="px-4">
                    <div className="group relative">
                      <div className="relative bg-white hover:bg-gray-50 rounded-xl p-8 border-2 border-slate-300 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 hover:scale-105 min-h-[120px] flex items-center justify-center">
                        {/* Light background specifically for logos */}
                        <div className="absolute inset-2 bg-gradient-to-br from-gray-50 to-white rounded-lg opacity-95 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="relative z-10 flex items-center justify-center h-20 w-full bg-white/80 rounded-lg">
                          <Image
                            src={partner}
                            width={200}
                            height={120}
                            alt={`Partner ${index + 1}`}
                            className="object-contain max-h-16 max-w-full transition-all duration-300 group-hover:scale-110"
                            loading="lazy"
                            style={{
                              filter:
                                'contrast(1.4) brightness(1.2) saturate(1.3) drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                            }}
                          />
                        </div>

                        {/* Enhanced glow for visibility */}
                        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-gradient-to-r from-cyan-400 to-blue-500 transition-opacity duration-300"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>

        {/* ISO Certifications Section - Enhanced Visibility for Dark Logos */}
        <div
          className={`py-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-light text-white tracking-wide">Chứng Nhận Chất Lượng</h3>
            <div className="mt-4 w-16 h-px bg-cyan-400 mx-auto"></div>
          </div>
          <div className="flex justify-center items-stretch gap-8 md:gap-12">
            <div className="group relative flex-1 max-w-xs">
              <div className="bg-white hover:bg-gray-50 rounded-xl p-6 border-2 border-slate-300 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-xl h-full flex flex-col">
                {/* Light background specifically for dark logos */}
                <div className="absolute inset-3 bg-gradient-to-br from-gray-50 to-white rounded-lg opacity-95 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10 flex items-center justify-center flex-grow bg-white/80 rounded-lg mb-4 min-h-[100px]">
                  <Image
                    src={iso27001}
                    width={120}
                    height={80}
                    alt="ISO 27001 Certificate"
                    className="object-contain max-h-20 max-w-full transition-all duration-300 group-hover:scale-110"
                    loading="lazy"
                    style={{
                      filter:
                        'contrast(1.4) brightness(1.2) saturate(1.3) drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    }}
                  />
                </div>
                <div className="relative z-10 text-center">
                  <p className="text-slate-800 font-bold text-sm">ISO 27001</p>
                  <p className="text-slate-600 text-xs font-medium">Quản lý bảo mật thông tin</p>
                </div>

                {/* Enhanced glow for visibility */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-gradient-to-r from-cyan-400 to-blue-500 transition-opacity duration-300"></div>
              </div>
            </div>
            <div className="group relative flex-1 max-w-xs">
              <div className="bg-white hover:bg-gray-50 rounded-xl p-6 border-2 border-slate-300 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-xl h-full flex flex-col">
                {/* Light background specifically for dark logos */}
                <div className="absolute inset-3 bg-gradient-to-br from-gray-50 to-white rounded-lg opacity-95 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10 flex items-center justify-center flex-grow bg-white/80 rounded-lg mb-4 min-h-[100px]">
                  <Image
                    src={iso140001}
                    width={120}
                    height={80}
                    alt="ISO 14001 Certificate"
                    className="object-contain max-h-20 max-w-full transition-all duration-300 group-hover:scale-110"
                    loading="lazy"
                    style={{
                      filter:
                        'contrast(1.4) brightness(1.2) saturate(1.3) drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    }}
                  />
                </div>
                <div className="relative z-10 text-center">
                  <p className="text-slate-800 font-bold text-sm">ISO 14001</p>
                  <p className="text-slate-600 text-xs font-medium">Quản lý môi trường</p>
                </div>

                {/* Enhanced glow for visibility */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-gradient-to-r from-cyan-400 to-blue-500 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Healthcare Centers - Card Grid */}
        <div
          className={`py-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-light text-white tracking-wide">Khu Vực Phục Vụ</h3>
            <div className="mt-4 w-16 h-px bg-cyan-400 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SkillList.map((item, index) => (
              <div
                key={item}
                className={`group relative transition-all duration-700 delay-${index * 100}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-full bg-white/90 dark:bg-slate-800/90 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 hover:border-cyan-400 transition-all duration-500 hover:scale-105 cursor-pointer shadow-lg backdrop-blur-sm">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full flex items-center justify-center border border-cyan-400/50">
                      <svg
                        className="w-6 h-6 text-cyan-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                      </svg>
                    </div>
                    <h4 className="text-base font-medium text-slate-800 dark:text-white leading-relaxed group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-500">
                      {item}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content - Sophisticated Layout */}
        <div
          className={`py-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Contact Section - Spans 4 columns */}
            <div className="lg:col-span-4">
              <div className="relative group h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"></div>
                <div className="relative h-full bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-700">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-lg flex items-center justify-center border border-cyan-400/50">
                      <svg
                        className="w-4 h-4 text-cyan-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-light text-white tracking-wide">Connect</h3>
                  </div>

                  <div className="space-y-6">
                    <a
                      href="tel:+84876789252"
                      className="group/item flex items-center space-x-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 group-hover/item:scale-110 transition-transform duration-300">
                        <svg
                          className="w-4 h-4 text-cyan-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-light text-slate-400 uppercase tracking-widest">
                          Phone
                        </p>
                        <p className="text-white font-light">(+84) 87.6789.252</p>
                      </div>
                    </a>

                    <a
                      href="mailto:info@baolongscrap.vn"
                      className="group/item flex items-center space-x-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 group-hover/item:scale-110 transition-transform duration-300">
                        <svg
                          className="w-4 h-4 text-cyan-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-light text-slate-400 uppercase tracking-widest">
                          Email
                        </p>
                        <p className="text-white font-light">info@baolongscrap.vn</p>
                      </div>
                    </a>

                    <div className="flex items-start space-x-4 p-4 rounded-2xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 mt-1">
                        <svg
                          className="w-4 h-4 text-cyan-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-light text-slate-400 uppercase tracking-widest mb-1">
                          Address
                        </p>
                        <p className="text-white font-light leading-relaxed text-base">
                          A17-36A đường số 02, khu Nam An Hòa,
                          <br />
                          phường Rạch Giá, tỉnh An Giang.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={toggleInfoModal}
                      className="w-full mt-6 flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-400/30 hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/50 transition-all duration-500 group/button"
                    >
                      <svg
                        className="w-4 h-4 text-cyan-300 group-hover/button:scale-110 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-white font-light tracking-wide">
                        Company Information
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Section - Spans 4 columns */}
            <div className="lg:col-span-4">
              <div className="relative group h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"></div>
                <div className="relative h-full bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-700">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-lg flex items-center justify-center border border-cyan-400/50">
                      <svg
                        className="w-4 h-4 text-cyan-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-light text-white tracking-wide">Services</h3>
                  </div>

                  <div className="space-y-4">
                    {Services.map((service, index) => (
                      <a
                        key={service}
                        href="/"
                        className="group/item block p-4 rounded-2xl hover:bg-white/5 transition-all duration-300"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover/item:scale-150 transition-transform duration-300"></div>
                          <span className="text-white font-light text-base leading-relaxed group-hover/item:text-cyan-300 transition-colors duration-300">
                            {service}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map Section - Spans 4 columns */}
            <div className="lg:col-span-4">
              <div className="relative group h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"></div>
                <div className="relative h-full bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-700">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-lg flex items-center justify-center border border-cyan-400/50">
                      <svg
                        className="w-4 h-4 text-cyan-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-light text-white tracking-wide">Location</h3>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-white/20 hover:border-cyan-400/50 transition-all duration-700 group/map">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover/map:opacity-100 transition-all duration-500 z-10 pointer-events-none"></div>
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d982.3653267542196!2d105.10262856962211!3d9.978699799382852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0b554b75f0c41%3A0xbd4d768eeec11fb3!2zQ8O0bmcgTHkgVE5ISCBC4bqjbyBMb25nIFNjcmFwIC0gUGjhur8gTGnhu4d1IC0gTnBY4bytIGzDvSByw6FjIHRh4bqjaSB5IHThur8gLSBOZ3V5IGjhuqFpIC0gQ8O0bmcgTmdoaeG7h3A!5e0!3m2!1svi!2s!4v1708390865079!5m2!1svi!2s"
                      width="100%"
                      height="280"
                      allowFullScreen=""
                      loading="lazy"
                      className="w-full transition-all duration-700"
                      title="Bản đồ công ty Bảo Long Scrap"
                      aria-label="Bản đồ vị trí công ty Bảo Long Scrap"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal with Enhanced Design */}
        {showInfoModal && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-lg flex items-center justify-center z-50 overflow-y-auto p-4"
            onClick={toggleInfoModal}
          >
            <div
              className="bg-slate-900/90 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl max-w-4xl w-full relative max-h-[90vh] overflow-y-auto border border-white/20"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={toggleInfoModal}
                className="absolute top-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="text-center mb-12">
                <h3 className="text-4xl font-thin text-white mb-4">
                  Company <span className="font-light italic text-cyan-300">Information</span>
                </h3>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {[
                    { label: 'Company Name', value: 'CÔNG TY TNHH BẢO LONG SCRAP' },
                    { label: 'Trading Name', value: 'BLS.COM' },
                    { label: 'Tax Code', value: '1702260628' },
                    {
                      label: 'Issue Date',
                      value:
                        typeof window !== 'undefined' && window.moment
                          ? window.moment(companyInfo.issueDate).locale('vi').format('DD/MM/YYYY')
                          : new Date(companyInfo.issueDate).toLocaleDateString('vi-VN'),
                    },
                    { label: 'Status', value: 'Đang Hoạt Động', isStatus: true },
                  ].map((item, index) => (
                    <div key={index} className="group">
                      <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500">
                        <p className="text-cyan-300 text-xs font-light uppercase tracking-widest mb-2">
                          {item.label}
                        </p>
                        <p
                          className={`font-light text-lg ${item.isStatus ? 'text-green-400' : 'text-white'}`}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  {[
                    { label: 'Representative', value: 'Lê Thanh Duy' },
                    { label: 'Phone', value: '0876789252' },
                    { label: 'Email', value: 'thanhduyqdtp@gmail.com' },
                    { label: 'Business Type', value: 'Thu Gom Rác Thải Không Độc Hại' },
                  ].map((item, index) => (
                    <div key={index} className="group">
                      <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500">
                        <p className="text-cyan-300 text-xs font-light uppercase tracking-widest mb-2">
                          {item.label}
                        </p>
                        <p className="text-white font-light text-lg">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="md:col-span-2">
                  <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500">
                    <p className="text-cyan-300 text-xs font-light uppercase tracking-widest mb-2">
                      Address
                    </p>
                    <p className="text-white font-light text-lg leading-relaxed">
                      A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Bottom - Minimalist */}
        <div
          className={`py-12 border-t border-white/10 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-slate-400 font-light tracking-wide">
                © {currentYear} Bảo Long Scrap. All rights reserved.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-slate-500 text-base">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-light">Last updated: {fullDate}</span>
            </div>
          </div>
        </div>
      </div>

      <PhoneInfo />

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-30px) rotate(120deg);
          }
          66% {
            transform: translateY(30px) rotate(240deg);
          }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
