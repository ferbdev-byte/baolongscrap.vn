import { allBlogs } from '.contentlayer/generated';
import Script from 'next/script';
import Head from 'next/head';
import businessData from '../data/businessData.json';
import OptimizedImage from '../components/Shared/OptimizedImage';
import Link from 'next/link';
import BlogCard from '../components/Blog/BlogCard';
import { Suspense } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import dynamic from 'next/dynamic';
import { UltraLazySection } from '../components/UltraLazyLoading';
import ModernHeroSection from '../components/sections/ModernHeroSection';
import AnimatedCounter from '../components/UI/AnimatedCounter';
import { Rocket, Phone, Mail, Zap, Recycle, Lock, Leaf, CheckCircle, Award, Users, ShieldCheck, HeartHandshake, MessageCircle, BookOpen, Star, TrendingUp } from 'lucide-react';

export default function Home() {
  // Lấy 3 blog mới nhất dựa trên ngày xuất bản để hiển thị ở trang chủ 
  // (Tránh gửi toàn bộ blogs xuống client như việc dùng shuffle random client-side)
  const latestBlogs = [...allBlogs]
    .sort((a, b) => new Date(b.publishedAt || b.date || 0) < new Date(a.publishedAt || a.date || 0) ? -1 : 1)
    .slice(0, 3);

  const services = [
    {
      id: 1,
      title: 'Thu Mua Phế Liệu',
      description:
        'Thu mua các loại phế liệu: sắt, thép, đồng, nhôm, inox với giá cao nhất thị trường',
      icon: <Recycle className="w-7 h-7" strokeWidth={1.5} />,
      features: ['Giá cao nhất', 'Thu gom tận nơi', 'Thanh toán nhanh'],
      accentColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
      iconBorder: 'border-blue-500/20',
      buttonClass: 'bg-blue-600 hover:bg-blue-500 border-blue-500/50',
    },
    {
      id: 2,
      title: 'Tiêu Hủy Tài Liệu',
      description: 'Dịch vụ tiêu hủy tài liệu, hồ sơ bảo mật theo chuẩn ISO với quy trình an toàn',
      icon: <Lock className="w-7 h-7" strokeWidth={1.5} />,
      features: ['Chuẩn ISO', 'Bảo mật tuyệt đối', 'Có biên bản'],
      accentColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
      iconBorder: 'border-emerald-500/20',
      buttonClass: 'bg-emerald-600 hover:bg-emerald-500 border-emerald-500/50',
    },
    {
      id: 3,
      title: 'Tái Chế Môi Trường',
      description: 'Xử lý chất thải công nghiệp, tái chế vật liệu thân thiện môi trường',
      icon: <Leaf className="w-7 h-7" strokeWidth={1.5} />,
      features: ['Thân thiện MT', 'Quy trình chuẩn', 'Chứng nhận đầy đủ'],
      accentColor: 'text-cyan-400',
      iconBg: 'bg-cyan-500/10',
      iconBorder: 'border-cyan-500/20',
      buttonClass: 'bg-cyan-600 hover:bg-cyan-500 border-cyan-500/50',
    },
  ];

  const stats = [
    { number: '500+', label: 'Tấn Phế Liệu/Năm', icon: <CheckCircle className="w-8 h-8 text-blue-400" strokeWidth={1.5} /> },
    { number: '15+', label: 'Năm Kinh Nghiệm', icon: <Award className="w-8 h-8 text-yellow-400" strokeWidth={1.5} /> },
    { number: '1000+', label: 'Khách Hàng Tin Tưởng', icon: <Users className="w-8 h-8 text-purple-400" strokeWidth={1.5} /> },
    { number: '100%', label: 'An Toàn Môi Trường', icon: <ShieldCheck className="w-8 h-8 text-emerald-400" strokeWidth={1.5} /> },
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
      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />

      <main className="min-h-screen">
        {/* Modern Hero Section */}
        <ModernHeroSection />

        {/* Services Section */}
        <section className="py-20 md:py-28 px-4 md:px-6 relative bg-[#0B1120] border-t border-slate-800/50">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800A_1px,transparent_1px),linear-gradient(to_bottom,#8080800A_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 md:mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-6 border border-slate-800 bg-slate-800/20">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">Dịch Vụ Cốt Lõi</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Giải Pháp Toàn Diện
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto font-normal">
                Hệ sinh thái dịch vụ chuyên nghiệp, từ thu mua phế liệu đến bảo mật tài liệu và trách nhiệm môi trường.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {services &&
                services.map((service, index) => (
                  <div
                    key={service.id}
                    className="flex flex-col p-8 rounded-2xl bg-[#111827] border border-slate-800 hover:border-slate-600 transition-colors duration-300 group"
                  >
                    {/* Icon Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl border ${service.iconBg} ${service.iconBorder}`}>
                        <span className="drop-shadow-sm">{service.icon}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-3 text-slate-300 text-sm"
                        >
                          <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${service.accentColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action Button */}
                    <button className={`w-full py-3.5 px-4 rounded-xl text-white font-medium text-sm transition-colors duration-200 border ${service.buttonClass} flex items-center justify-center gap-2`}>
                      <span>Tìm hiểu thêm</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 md:py-28 px-4 md:px-6 bg-[#0B1120]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                <Star className="w-8 h-8 md:w-10 md:h-10 text-yellow-500" fill="currentColor" opacity={0.9} />
                Tại sao chọn Bảo Long Scrap?
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left Side: Features List */}
              <div className="space-y-10 lg:pr-8">
                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-2xl flex items-center justify-center border border-slate-700/50 group-hover:border-blue-500/50 transition-colors text-blue-400">
                    <Award className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-blue-400 transition-colors">
                      15+ năm kinh nghiệm
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Đơn vị tiên phong trong lĩnh vực thu mua phế liệu tại Kiên Giang với kinh nghiệm lâu năm.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-2xl flex items-center justify-center border border-slate-700/50 group-hover:border-yellow-500/50 transition-colors text-yellow-400">
                    <TrendingUp className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-yellow-400 transition-colors">
                      Giá cả cạnh tranh nhất
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Cam kết đưa ra mức giá cao nhất thị trường cho mọi loại phế liệu.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-2xl flex items-center justify-center border border-slate-700/50 group-hover:border-purple-500/50 transition-colors text-purple-400">
                    <Rocket className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-purple-400 transition-colors">
                      Dịch vụ tận tâm 24/7
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Thu gom tận nơi, thanh toán ngay, hỗ trợ khách hàng mọi lúc mọi nơi.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-2xl flex items-center justify-center border border-slate-700/50 group-hover:border-emerald-500/50 transition-colors text-emerald-400">
                    <Leaf className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-emerald-400 transition-colors">
                      Thân thiện môi trường
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Quy trình tái chế chuẩn quốc tế, góp phần bảo vệ môi trường xanh.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Stats Panel */}
              <div className="bg-[#0f172a] rounded-[2rem] p-6 sm:p-8 md:p-10 border border-slate-800 shadow-xl">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <TrendingUp className="w-6 h-6 text-blue-400" strokeWidth={2} />
                  <h3 className="text-xl font-bold text-white">Thành tích nổi bật</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-[#111827] p-6 rounded-2xl border border-cyan-900/40 text-center hover:border-cyan-700/60 transition-colors flex flex-col items-center justify-center min-h-[140px]">
                      <div className="mb-3">{stat.icon}</div>
                      <div className="text-2xl font-bold text-white mb-1.5">{stat.number}</div>
                      <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#022c22]/20 p-6 rounded-2xl border border-emerald-900/40 text-center hover:border-emerald-800/60 transition-colors flex flex-col items-center justify-center mt-2">
                  <div className="mb-3"><Award className="w-8 h-8 text-emerald-400" strokeWidth={1.5} /></div>
                  <div className="font-bold text-emerald-100 mb-1.5">Chứng nhận ISO 14001</div>
                  <div className="text-xs text-emerald-500/80 font-medium">Hệ thống quản lý môi trường</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted Partners Logo Section */}
        <section className="py-12 md:py-16 px-4 md:px-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-12 animate-slide-up">
              <h2 className="text-2xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4 flex items-center justify-center gap-3">
                <HeartHandshake className="w-8 h-8 md:w-10 md:h-10 text-blue-500" strokeWidth={1.5} /> Khách hàng tin tưởng
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
                Được tin tưởng bởi các doanh nghiệp hàng đầu tại Kiên Giang
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: 'BV ĐA KHOA KIÊN GIANG', logo: '/blogs/dakhoalogo.png' },
                { name: 'MM MEGA MARKET', logo: '/blogs/logo-mm-mega-mart-compressed.png' },
                { name: 'BIA SÀI GÒN KG', logo: '/blogs/biasaigonkiengianglogo.png' },
                { name: 'BV Y HỌC CỔ TRUYỀN', logo: '/blogs/benhvienyhoccotruyen.png' },
                { name: 'BV SẢN NHI KG', logo: '/blogs/sannhilogo.png' },
                { name: 'BV HÒA BÌNH RẠCH GIÁ', logo: '/blogs/hoabinhrachgia.png' },
                { name: 'BV UNG BƯỚU KG', logo: '/blogs/ungbuoulogo.png' },
                { name: 'Y DƯỢC CỔ TRUYỀN KG', logo: '/blogs/yduoccotruyenkg.png' },
              ].map((partner, index) => (
                <div
                  key={index}
                  className={`
                    group bg-white dark:bg-slate-700 p-6 rounded-2xl 
                    border border-white/10 dark:border-slate-600/50
                    hover:bg-slate-50 dark:hover:bg-slate-600
                    hover:scale-105 hover:shadow-xl
                    transition-all duration-300 ease-out
                    animate-fade-scale delay-${((index % 4) + 1) * 200}
                    flex flex-col items-center justify-center
                    min-h-[140px] cursor-pointer
                    backdrop-blur-sm
                  `}
                >
                  <div className="relative w-full h-16 mb-3 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    <OptimizedImage
                      src={partner.logo}
                      alt={partner.name}
                      width={120}
                      height={60}
                      className="object-contain max-h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-slate-800 dark:text-white text-[11px] md:text-xs leading-tight uppercase tracking-wider">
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
          className="py-12 md:py-20 px-4 md:px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20"
          rootMargin="100px"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16 animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6 flex items-center justify-center gap-3 text-center">
                <MessageCircle className="w-8 h-8 md:w-10 md:h-10 text-blue-500 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-left w-full sm:w-auto">Khách hàng nói gì về chúng tôi</span>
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
                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400 ml-0.5" strokeWidth={0} />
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

        {/* CTA Section - Premium Redesign */}
        <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden bg-[#0B1120]">
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="bg-[#0f172a] border border-slate-800 p-8 sm:p-16 rounded-3xl shadow-xl relative group animate-fade-scale">
              
              <div className="text-center max-w-3xl mx-auto relative z-10">
                <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-blue-500/10 rounded-2xl mb-6 border border-blue-500/20 text-blue-500">
                  <Zap className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={1.5} />
                </div>
                
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white tracking-tight animate-slide-up">
                  Sẵn sàng hợp tác với chúng tôi?
                </h2>
                <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 font-medium animate-slide-up delay-200">
                  Liên hệ ngay để được tư vấn miễn phí và nhận báo giá tốt nhất cho phế liệu của bạn!
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-slide-up delay-400">
                  <a
                    href="tel:0876789252"
                    className="relative px-8 py-4 bg-blue-600 text-white text-base sm:text-lg font-bold rounded-2xl hover:bg-blue-500 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto border border-blue-500 shadow-lg shadow-blue-500/20"
                  >
                    <Phone className="w-5 h-5" />
                    <span>087.6789.252</span>
                  </a>
                  
                  <Link
                    href="/contact"
                    className="px-8 py-4 bg-slate-800 text-white text-base sm:text-lg font-bold rounded-2xl hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto border border-slate-700 shadow-md"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Liên hệ online</span>
                  </Link>
                </div>

                {/* Floating stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-16 pt-10 border-t border-slate-800 relative">
                  {[
                    { value: '500+', label: 'TẤN PHẾ LIỆU/NĂM', delay: 'delay-600' },
                    { value: '15+', label: 'NĂM KINH NGHIỆM', delay: 'delay-700' },
                    { value: '1000+', label: 'KHÁCH HÀNG', delay: 'delay-800' },
                    { value: '100%', label: 'AN TOÀN MÔI TRƯỜNG', delay: 'delay-[900ms]' }
                  ].map((stat, i) => (
                    <div key={i} className={`text-center p-2 animate-fade-scale ${stat.delay}`}>
                      <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                      <div className="text-[10px] sm:text-xs text-slate-500 font-bold tracking-widest uppercase">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts - Keep some blog content */}
        <UltraLazySection className="py-12 md:py-20 px-4 md:px-6" rootMargin="150px">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16 animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6 flex items-center justify-center gap-3">
                <BookOpen className="w-8 h-8 md:w-12 md:h-12 text-blue-500 flex-shrink-0" strokeWidth={1.5} /> 
                <span className="text-left sm:text-center w-full sm:w-auto">Tin tức & Kiến thức</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
                Cập nhật những thông tin mới nhất về thị trường phế liệu và môi trường
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {latestBlogs.map((blog, index) => (
                <BlogCard key={blog._id || index} blog={blog} index={index} />
              ))}
            </div>

            <div className="text-center mt-12 animate-slide-up delay-600">
              <Link
                href="/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 hover:border-cyan-300 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/30 high-contrast-button"
              >
                <BookOpen className="w-5 h-5 text-blue-400" strokeWidth={1.5} />
                <span>Xem tất cả bài viết</span>
              </Link>
            </div>
          </div>
        </UltraLazySection>
      </main>
    </>
  );
}
