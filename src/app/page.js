import { getAllBlogs } from '../utils/getBlogs';
import Head from 'next/head';
import businessData from '../data/businessData.json';
import OptimizedImage from '../components/Shared/OptimizedImage';
import Link from 'next/link';
import { UltraLazySection } from '../components/UltraLazyLoading';
import ModernHeroSection from '../components/sections/ModernHeroSection';
import dynamic from 'next/dynamic';

const BlogCard = dynamic(() => import('../components/Blog/BlogCard'), {
  loading: () => <div className="h-[400px] bg-slate-100 rounded-2xl animate-pulse"></div>,
  ssr: true,
});

const ModernContactSection = dynamic(() => import('../components/sections/ModernContactSection'), {
  loading: () => <div className="h-[400px] bg-slate-100 animate-pulse"></div>,
  ssr: true,
});

import {
  Truck,
  Cpu,
  BookOpen,
  Lock,
  ShieldCheck,
  HeartHandshake,
  MessageCircle,
  Star,
  Phone,
  Recycle,
  Leaf,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';

export const revalidate = 0; // Disable cache so new posts show up immediately

export default async function Home() {
  const allBlogs = await getAllBlogs();
  const latestBlogs = [...allBlogs]
    .sort((a, b) =>
      new Date(b.publishedAt || b.date || 0) < new Date(a.publishedAt || a.date || 0) ? -1 : 1
    )
    .slice(0, 3);

  return (
    <>
      <script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />

      <main className="min-h-screen bg-slate-50">
        {/* Modern Hero Section */}
        <ModernHeroSection />

        {/* Trusted Partners Logo Section */}
        <section className="py-12 md:py-16 px-4 md:px-6 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <h2 className="text-lg md:text-xl font-bold text-slate-400 flex items-center justify-center gap-3 uppercase tracking-widest">
                ĐỐI TÁC TIN CẬY CỦA CÁC DOANH NGHIỆP HÀNG ĐẦU
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: 'BV ĐA KHOA AN GIANG', logo: '/blogs/dakhoalogo.png' },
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
                  className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:border-eco-300 transition-colors duration-300 flex flex-col items-center justify-center min-h-[140px] cursor-pointer group"
                >
                  <div className="relative w-full h-16 mb-3 flex items-center justify-center mix-blend-multiply">
                    <OptimizedImage
                      src={partner.logo}
                      alt={partner.name}
                      width={120}
                      height={60}
                      className="object-contain max-h-full grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100"
                    />
                  </div>
                  <div className="text-center mt-2">
                    <h3 className="font-bold text-slate-500 group-hover:text-eco-600 text-[11px] md:text-xs leading-tight uppercase tracking-widest transition-colors">
                      {partner.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <UltraLazySection className="py-12 md:py-20 px-4 md:px-6 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6 flex items-center justify-center gap-3 tracking-tight">
                <BookOpen
                  className="w-8 h-8 md:w-12 md:h-12 text-eco-600 flex-shrink-0"
                  strokeWidth={2}
                />
                <span className="text-left sm:text-center w-full sm:w-auto">
                  Tin tức & Kiến thức
                </span>
              </h2>
              <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
                Cập nhật những thông tin mới nhất về thị trường phế liệu và môi trường
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {latestBlogs.map((blog, index) => (
                <BlogCard key={blog._id || index} blog={blog} index={index} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-eco-100 text-eco-700 font-bold rounded-xl hover:bg-eco-200 transition-colors duration-300"
              >
                <BookOpen className="w-5 h-5" strokeWidth={2} />
                <span>Xem tất cả bài viết</span>
              </Link>
            </div>
          </div>
        </UltraLazySection>

        {/* Contact/Advisory Section */}
        <ModernContactSection />

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 md:px-6 relative bg-eco-700 overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-eco-600 rounded-full blur-[80px] -mr-48 -mt-48 pointer-events-none"></div>

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight">
                Sẵn sàng hợp tác với chúng tôi?
              </h2>
              <p className="text-lg md:text-xl text-green-100 leading-relaxed mb-10 font-medium">
                Liên hệ ngay để được tư vấn miễn phí và nhận báo giá tốt nhất cho doanh nghiệp của
                bạn!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <a
                  href="tel:0876789252"
                  className="px-8 py-4 bg-eco-orange text-white text-base sm:text-lg font-bold uppercase tracking-wider rounded-full hover:bg-eco-orangeHover transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto shadow-lg shadow-orange-900/20"
                >
                  <Phone className="w-5 h-5" strokeWidth={2.5} />
                  <span>Gọi Ngay: 087.678.9252</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
