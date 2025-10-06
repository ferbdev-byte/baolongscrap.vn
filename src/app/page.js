'use client';

import { allBlogs } from '.contentlayer/generated';
import Script from 'next/script';
import Head from 'next/head';
import businessData from '../data/businessData.json';
import OptimizedImage from '../components/Shared/OptimizedImage';
import Link from 'next/link';
import BlogCard from '../components/Blog/BlogCard';
import { Suspense, lazy, useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import dynamic from 'next/dynamic';
import { UltraLazySection } from '../components/UltraLazyLoading';

// Ultra-lazy load non-critical sections with aggressive optimization
const TestimonialsSection = dynamic(() => import('../components/sections/TestimonialsSection'), {
  loading: () => <div className="h-64 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-lg" />,
  ssr: false,
});

const PartnersSection = dynamic(() => import('../components/sections/PartnersSection'), {
  loading: () => <div className="h-32 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-lg" />,
  ssr: false,
});

const StatsSection = dynamic(() => import('../components/sections/StatsSection'), {
  loading: () => <div className="h-48 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-lg" />,
  ssr: false,
});

export default function Home() {
  // Initialize with first 3 blogs for SSR (stable, prevents hydration mismatch)
  const initialBlogs = allBlogs.slice(0, 3);
  const [randomBlogs, setRandomBlogs] = useState(initialBlogs);

  // Shuffle blogs only on client-side (prevents hydration error from Math.random)
  useEffect(() => {
    const shuffled = [...allBlogs].sort(() => 0.5 - Math.random());
    setRandomBlogs(shuffled.slice(0, 3));
  }, []);

  const services = [
    {
      id: 1,
      title: 'Thu Mua Phế Liệu',
      description:
        'Thu mua các loại phế liệu: sắt, thép, đồng, nhôm, inox với giá cao nhất thị trường',
      icon: '♻️',
      features: ['Giá cao nhất', 'Thu gom tận nơi', 'Thanh toán nhanh'],
      color: 'blue',
    },
    {
      id: 2,
      title: 'Tiêu Hủy Tài Liệu',
      description: 'Dịch vụ tiêu hủy tài liệu, hồ sơ bảo mật theo chuẩn ISO với quy trình an toàn',
      icon: '🔒',
      features: ['Chuẩn ISO', 'Bảo mật tuyệt đối', 'Có biên bản'],
      color: 'green',
    },
    {
      id: 3,
      title: 'Tái Chế Môi Trường',
      description: 'Xử lý chất thải công nghiệp, tái chế vật liệu thân thiện môi trường',
      icon: '🌱',
      features: ['Thân thiện MT', 'Quy trình chuẩn', 'Chứng nhận đầy đủ'],
      color: 'emerald',
    },
  ];

  const stats = [
    { number: '500+', label: 'Tấn Phế Liệu/Năm', icon: '⚖️' },
    { number: '15+', label: 'Năm Kinh Nghiệm', icon: '🏆' },
    { number: '1000+', label: 'Khách Hàng Tin Tưởng', icon: '👥' },
    { number: '100%', label: 'An Toàn Môi Trường', icon: '🌍' },
  ];

  const testimonials = [
    {
      name: 'Bệnh viện Đa khoa Kiên Giang',
      position: 'Giám đốc bệnh viện',
      content:
        'Bảo Long Scrap luôn đưa ra mức giá cạnh tranh và dịch vụ chuyên nghiệp. Chúng tôi đã hợp tác được 3 năm và rất hài lòng.',
      rating: 5,
    },
    {
      name: 'MEGA MARKET',
      position: 'Quản lý vận hành',
      content:
        'Dịch vụ tiêu hủy tài liệu của công ty rất uy tín, đảm bảo bảo mật và có đầy đủ biên bản chứng nhận.',
      rating: 5,
    },
    {
      name: 'BIA SÀI GÒN',
      position: 'Trưởng phòng logistics',
      content:
        'Thu gom phế liệu nhanh chóng, giá cả hợp lý. Đội ngũ nhân viên chuyên nghiệp và nhiệt tình.',
      rating: 5,
    },
    {
      name: 'Y DƯỢC CỔ TRUYỀN KIÊN GIANG',
      position: 'Phó giám đốc',
      content:
        'Dịch vụ xử lý chất thải y tế và tiêu hủy thuốc hết hạn rất chuyên nghiệp, đúng quy chuẩn.',
      rating: 5,
    },
  ];

  return (
    <>
      {/* Homepage-specific resource preloading */}
      <Head>
        <link rel="preload" href="/7.jpg" as="image" type="image/jpeg" />
        <link
          rel="preload"
          href="/bang-bao-gia-tieu-huy-giay-tai-lieu-bao-long-scrap.jpg"
          as="image"
          type="image/jpeg"
        />
      </Head>

      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          {/* Background Animation */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-float animation-delay-300"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl animate-float animation-delay-500"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 hero-equal-height gap-8 lg:gap-12">
            {/* Left Content - Exactly 50% */}
            <div className="text-center lg:text-left py-8 lg:py-12">
              <div className="mb-6 animate-slide-up">
                <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold border border-blue-300 dark:border-cyan-400 neon-glow">
                  🏆 Uy tín #1 tại Kiên Giang
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up delay-200">
                <span className="text-cyan-600 dark:text-cyan-500">BẢO LONG</span>
                <br />
                <span className="text-lime-500 dark:text-lime-400">SCRAP</span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed animate-slide-up delay-400">
                Đơn vị thu mua phế liệu và tiêu hủy tài liệu hàng đầu tại
                <span className="font-bold text-blue-600 dark:text-blue-400 highlight-text">
                  {' '}
                  Kiên Giang
                </span>
                . Cam kết giá cao nhất, dịch vụ chuyên nghiệp.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up delay-600">
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 text-center hover:scale-105 group relative overflow-hidden animate-pulse-glow"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span className="text-xl animate-bounce">📞</span>
                    <span>Liên Hệ Ngay</span>
                  </span>
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 text-center hover:scale-105"
                >
                  📋 Tìm Hiểu Thêm
                </Link>
              </div>

              {/* Quick Stats - 2x2 Grid for better height balance */}
              <div className="grid grid-cols-2 gap-4 animate-slide-up delay-800 max-w-md mx-auto lg:mx-0">
                {stats &&
                  stats.map((stat, index) => (
                    <div
                      key={index}
                      className={`text-center p-3 glass-effect-light dark:glass-effect-dark border border-blue-300/70 dark:border-cyan-400/50 rounded-xl hover:scale-110 transition-all duration-300 animate-fade-scale delay-${(index + 1) * 100}`}
                    >
                      <div className="text-xl mb-1">{stat.icon}</div>
                      <div
                        className="text-lg font-bold text-blue-600 dark:text-blue-400 animate-number-count"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        {stat.number}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Right Content - Visual - Exactly 50% */}
            <div className="relative animate-slide-right delay-300 py-8 lg:py-12">
              <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-blue-300/70 dark:border-cyan-400/50">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 highlight-text">
                    🚚 Dịch vụ thu gom 24/7
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Liên hệ ngay để được báo giá và thu gom tận nơi
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 bg-green-50 dark:bg-green-900/30 rounded-xl border border-green-300 dark:border-emerald-400 hover:scale-105 transition-all duration-300 animate-slide-left delay-500">
                    <span className="text-lg">✅</span>
                    <span className="font-semibold text-green-700 dark:text-green-300 text-sm">
                      Giá cao nhất thị trường
                    </span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-300 dark:border-cyan-400 hover:scale-105 transition-all duration-300 animate-slide-left delay-600">
                    <span className="text-lg">🚛</span>
                    <span className="font-semibold text-blue-700 dark:text-blue-300 text-sm">
                      Thu gom tận nơi miễn phí
                    </span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-xl border border-purple-300 dark:border-violet-400 hover:scale-105 transition-all duration-300 animate-slide-left delay-700">
                    <span className="text-lg">💰</span>
                    <span className="font-semibold text-purple-700 dark:text-purple-300 text-sm">
                      Thanh toán ngay khi nhận hàng
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 rounded-xl border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">📞</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      Hotline 24/7
                    </span>
                  </div>
                  <a
                    href="tel:087.6789.252"
                    className="text-2xl font-bold text-orange-600 dark:text-orange-300 hover:text-orange-700 dark:hover:text-orange-200 hover:underline transition-colors duration-300 hover:scale-105 transform"
                  >
                    087.6789.252
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
            <div className="w-6 h-10 border-2 border-blue-500 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-blue-500 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">
                🔧 Dịch vụ của chúng tôi
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto font-medium">
                Bảo Long Scrap cung cấp đa dạng dịch vụ từ thu mua phế liệu đến tiêu hủy tài liệu
                bảo mật, đảm bảo chất lượng và uy tín hàng đầu.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {services &&
                services.map((service, index) => (
                  <div
                    key={service.id}
                    className={`glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-white hover:scale-105 transition-all duration-500 group animate-fade-scale delay-${(index + 1) * 200}`}
                  >
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-500">
                        {service.icon}
                      </div>
                      <h3
                        className={`text-2xl font-bold text-${service.color}-700 dark:text-${service.color}-300 mb-4`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className={`flex items-center gap-3 animate-slide-left delay-${(featureIndex + 1) * 100}`}
                        >
                          <span className={`text-${service.color}-500 text-xl`}>✓</span>
                          <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 transform group touch-target hero-cta">
                      <span className="flex items-center justify-center gap-2">
                        Tìm hiểu thêm
                        <svg
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">
                🌟 Tại sao chọn Bảo Long Scrap?
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="flex items-start gap-4 animate-slide-left delay-200 hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                      15+ năm kinh nghiệm
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Đơn vị tiên phong trong lĩnh vực thu mua phế liệu tại Kiên Giang với kinh
                      nghiệm lâu năm.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 animate-slide-left delay-400 hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Giá cả cạnh tranh nhất
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Cam kết đưa ra mức giá cao nhất thị trường cho mọi loại phế liệu.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 animate-slide-left delay-600 hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🚛</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Dịch vụ tận tâm 24/7
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Thu gom tận nơi, thanh toán ngay, hỗ trợ khách hàng mọi lúc mọi nơi.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 animate-slide-left delay-800 hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Thân thiện môi trường
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Quy trình tái chế chuẩn quốc tế, góp phần bảo vệ môi trường xanh.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative animate-slide-right delay-300">
                <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-blue-300/70 dark:border-cyan-400/50">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">
                    📈 Thành tích nổi bật
                  </h3>

                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div
                        key={index}
                        className={`text-center p-6 bg-white/80 dark:bg-slate-800/80 rounded-xl border border-blue-300 dark:border-cyan-400 animate-fade-scale delay-${(index + 1) * 200} hover:scale-110 transition-all duration-300 backdrop-blur-sm`}
                      >
                        <div
                          className="text-3xl mb-2"
                          style={{ animationDelay: `${index * 0.2}s` }}
                        >
                          {stat.icon}
                        </div>
                        <div
                          className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1 animate-number-count"
                          style={{ animationDelay: `${index * 0.2}s` }}
                        >
                          {stat.number}
                        </div>
                        <div className="text-sm text-slate-700 dark:text-slate-200 font-medium">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/50 dark:to-emerald-900/50 rounded-xl border border-green-300 dark:border-emerald-400">
                    <div className="text-center">
                      <div className="text-2xl mb-2">🏅</div>
                      <div className="font-bold text-green-800 dark:text-green-200">
                        Chứng nhận ISO 14001
                      </div>
                      <div className="text-sm text-green-700 dark:text-green-300 font-medium">
                        Hệ thống quản lý môi trường
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted Partners Logo Section */}
        <section className="py-16 px-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
                🤝 Khách hàng tin tưởng
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
                Được tin tưởng bởi các doanh nghiệp hàng đầu tại Kiên Giang
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'BỆNH VIỆN ĐA KHOA KIÊN GIANG', logo: '🏥' },
                { name: 'MEGA MARKET', logo: '🛒' },
                { name: 'BIA SÀI GÒN', logo: '🍺' },
                { name: 'Y DƯỢC CỔ TRUYỀN KIÊN GIANG', logo: '💊' },
              ].map((partner, index) => (
                <div
                  key={index}
                  className={`
                    group bg-white dark:bg-slate-700 p-6 rounded-2xl 
                    border border-white/10 dark:border-slate-600/50
                    hover:bg-slate-50 dark:hover:bg-slate-600
                    hover:scale-105 hover:shadow-xl
                    transition-all duration-300 ease-out
                    animate-fade-scale delay-${(index + 1) * 200}
                    flex flex-col items-center justify-center
                    min-h-[120px] cursor-pointer
                    backdrop-blur-sm
                  `}
                >
                  <div className="text-4xl mb-3 group-hover:scale-105 transition-transform duration-300">
                    {partner.logo}
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm leading-tight">
                      {partner.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <UltraLazySection
          className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20"
          rootMargin="100px"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">
                💬 Khách hàng nói gì về chúng tôi
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials &&
                testimonials.length > 0 &&
                testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`bg-white/90 dark:bg-slate-800/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:scale-105 transition-all duration-500 animate-fade-scale delay-${(index + 1) * 200} shadow-lg backdrop-blur-sm h-full flex flex-col`}
                  >
                    <div className="mb-4 flex-grow">
                      <div className="flex items-center justify-center gap-1 mb-4">
                        {testimonial?.rating &&
                          [...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-500 text-xl">
                              ⭐
                            </span>
                          ))}
                      </div>
                      <p className="text-slate-700 dark:text-slate-200 italic leading-relaxed font-medium text-center">
                        &quot;{testimonial.content}&quot;
                      </p>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-600 pt-4 text-center">
                      <div className="font-bold text-slate-800 dark:text-white text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-300 font-medium mt-1">
                        {testimonial.position}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </UltraLazySection>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-slate-800 text-white  relative overflow-hidden">
          {/* Background Animation */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-float animation-delay-300"></div>
            <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-float animation-delay-500"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="bg-slate-100/80 dark:bg-slate-800/60 p-12 rounded-3xl  animate-fade-scale backdrop-blur-sm">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-slide-up">
                <span className="animate-sparkle inline-block">🚀</span> Sẵn sàng hợp tác với chúng
                tôi?
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed mb-8 animate-slide-up delay-200">
                Liên hệ ngay để được tư vấn miễn phí và báo giá tốt nhất cho phế liệu của bạn!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-400">
                <a
                  href="tel:087.6789.252"
                  className="px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-700 border-2 border-white text-white font-bold rounded-xl  flex items-center justify-center gap-2 "
                >
                  <span className="text-xl animate-bounce">📞</span>
                  <span className="highlight-text">087.6789.252</span>
                </a>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl flex items-center justify-center gap-2 contact-button"
                >
                  <span className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                    ✉️
                  </span>
                  <span>Liên hệ online</span>
                </Link>
              </div>

              {/* Floating stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                <div className="text-center animate-fade-scale delay-600">
                  <div className="text-2xl font-bold text-white animate-number-count">500+</div>
                  <div className="text-sm text-white/90 font-medium">Tấn/Năm</div>
                </div>
                <div className="text-center animate-fade-scale delay-700">
                  <div className="text-2xl font-bold text-white animate-number-count">15+</div>
                  <div className="text-sm text-white/90 font-medium">Năm KN</div>
                </div>
                <div className="text-center animate-fade-scale delay-800">
                  <div className="text-2xl font-bold text-white animate-number-count">1000+</div>
                  <div className="text-sm text-white/90 font-medium">Khách hàng</div>
                </div>
                <div className="text-center animate-fade-scale delay-[900ms]">
                  <div className="text-2xl font-bold text-white animate-number-count">100%</div>
                  <div className="text-sm text-white/90 font-medium">An toàn</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts - Keep some blog content */}
        <UltraLazySection className="py-20 px-6" rootMargin="150px">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6">
                📰 Tin tức & Kiến thức
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
                Cập nhật những thông tin mới nhất về thị trường phế liệu và môi trường
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {randomBlogs.map((blog, index) => (
                <BlogCard key={blog._id || index} blog={blog} index={index} />
              ))}
            </div>

            <div className="text-center mt-12 animate-slide-up delay-600">
              <Link
                href="/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-slate-800 text-white  font-bold rounded-xl hover:bg-slate-700 hover:border-cyan-300 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/30 high-contrast-button"
              >
                📚 Xem tất cả bài viết
              </Link>
            </div>
          </div>
        </UltraLazySection>
      </main>
    </>
  );
}
