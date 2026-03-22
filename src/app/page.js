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
      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />

      <main className="min-h-screen">
        {/* Modern Hero Section */}
        <ModernHeroSection />

        {/* Services Section */}
        <section className="py-12 md:py-20 px-4 md:px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16 animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6">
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
        <section className="py-12 md:py-20 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16 animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6">
                🌟 Tại sao chọn Bảo Long Scrap?
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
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

                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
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
        <section className="py-12 md:py-16 px-4 md:px-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-12 animate-slide-up">
              <h2 className="text-2xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
                🤝 Khách hàng tin tưởng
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
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6">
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

        {/* CTA Section - Premium Redesign */}
        <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden bg-slate-900">
          {/* Background Animation */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] mix-blend-screen animate-float"></div>
            <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen animate-float" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="bg-slate-800/40 backdrop-blur-2xl border border-white/10 p-8 sm:p-16 rounded-[2.5rem] shadow-2xl overflow-hidden relative group animate-fade-scale">
              
              {/* Decorative inner glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              <div className="text-center max-w-3xl mx-auto relative z-10">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white tracking-tight animate-slide-up">
                  <span className="inline-block animate-sparkle mr-3">🚀</span> 
                  Sẵn sàng hợp tác với chúng tôi?
                </h2>
                <p className="text-lg md:text-2xl text-slate-300 leading-relaxed mb-10 font-light animate-slide-up delay-200">
                  Liên hệ ngay để được <span className="text-cyan-400 font-semibold">tư vấn miễn phí</span> và báo giá tốt nhất cho phế liệu của bạn!
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center mt-8 animate-slide-up delay-400">
                  <a
                    href="tel:0876789252"
                    className="relative px-8 py-4 sm:py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-bold rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group/btn overflow-hidden w-full sm:w-auto"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    <span className="text-2xl relative z-10 group-hover/btn:scale-110 transition-transform">📞</span>
                    <span className="relative z-10 tracking-wide text-xl">087.6789.252</span>
                  </a>
                  
                  <Link
                    href="/contact"
                    className="px-8 py-4 sm:py-5 bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 text-white text-lg font-bold rounded-2xl hover:bg-slate-700/80 hover:border-cyan-400/80 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group/btn w-full sm:w-auto shadow-lg"
                  >
                    <span className="text-2xl group-hover/btn:scale-110 transition-transform duration-300">✉️</span>
                    <span className="tracking-wide text-xl">Liên hệ online</span>
                  </Link>
                </div>

                {/* Floating stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-16 pt-10 border-t border-white/5 relative">
                  {/* Decorative line */}
                  <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  
                  {[
                    { value: '500+', label: 'Tấn/Năm', delay: 'delay-600' },
                    { value: '5+', label: 'Năm KN', delay: 'delay-700' },
                    { value: '1000+', label: 'Khách hàng', delay: 'delay-800' },
                    { value: '100%', label: 'An toàn', delay: 'delay-[900ms]' }
                  ].map((stat, i) => (
                    <div key={i} className={`text-center p-4 rounded-2xl transition-all duration-300 hover:bg-slate-700/30 border border-transparent hover:border-slate-600/50 group animate-fade-scale ${stat.delay}`}>
                      <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 group-hover:from-cyan-300 group-hover:to-cyan-500 transition-colors duration-300 mb-2 animate-number-count">{stat.value}</div>
                      <div className="text-xs md:text-sm text-slate-400 font-semibold tracking-wide uppercase">{stat.label}</div>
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
              <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4 md:mb-6">
                📰 Tin tức & Kiến thức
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
