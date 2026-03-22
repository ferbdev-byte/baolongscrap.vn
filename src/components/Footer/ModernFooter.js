'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ModernFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  // Services list
  const services = [
    { title: 'Tiêu hủy tài liệu định kỳ', href: '/services' },
    { title: 'Thu mua phế phẩm nông nghiệp', href: '/services' },
    { title: 'Xử lý chất thải nguy hại', href: '/services' },
    { title: 'Thu hồi pin cũ', href: '/services' },
    { title: 'Tiêu hủy thuốc hết hạn', href: '/services' },
    { title: 'Phá dỡ công trình', href: '/services' },
    { title: 'Tư vấn giải pháp xanh', href: '/services' },
  ];

  // Back to top scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set current date
  useEffect(() => {
    const date = new Date();
    const formatted = date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    setCurrentDate(formatted);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050B14] border-t border-white/5 pt-20 overflow-hidden font-mr">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-[10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] opacity-40 mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] opacity-30 mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Pre-footer Call to Action */}
        <div className="relative mb-20 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-900/80 to-[#0A1628]/80 border border-white/10 shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                Sẵn sàng kiến tạo <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">tương lai xanh?</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Đồng hành cùng Bảo Long Scrap để tối ưu hóa quy trình quản lý chất thải và đóng góp vào mục tiêu phát triển bền vững của doanh nghiệp bạn.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transform hover:-translate-y-1 transition-all duration-300">
                <span>Liên Hệ Ngay</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg overflow-hidden group-hover:bg-white/10 transition-colors duration-300 relative">
                <Image 
                  src="/logo.png" 
                  alt="Bảo Long Scrap Logo" 
                  fill
                  className="object-contain p-1 transform group-hover:scale-110 transition-transform duration-300"
                  sizes="48px"
                />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 group-hover:to-white transition-colors">
                Bảo Long Scrap
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Đơn vị tiên phong cung cấp các giải pháp thu gom, xử lý, và tái chế phế liệu toàn diện, hướng tới một môi trường xanh và bền vững tại Đồng Bằng Sông Cửu Long.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {[
                { name: 'Facebook', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2z' },
                { name: 'YouTube', icon: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z' }
              ].map((social, i) => (
                <a key={i} href="#" aria-label={social.name} className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-400 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d={social.icon}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-white text-lg font-bold tracking-wide flex items-center gap-2">
              Dịch Vụ
              <span className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent"></span>
            </h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className="group flex items-start gap-3 text-slate-400 hover:text-cyan-400 transition-colors duration-300">
                    <svg className="w-5 h-5 shrink-0 mt-0.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="leading-snug">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-white text-lg font-bold tracking-wide flex items-center gap-2">
              Liên Hệ
              <span className="w-8 h-px bg-gradient-to-r from-blue-400 to-transparent"></span>
            </h3>
            <ul className="space-y-5">
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  Hotline
                </span>
                <a href="tel:0876789252" className="text-white text-lg font-medium hover:text-cyan-400 transition-colors">0876 789 252</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  Email
                </span>
                <a href="mailto:info@baolongscrap.vn" className="text-slate-300 hover:text-cyan-400 transition-colors">info@baolongscrap.vn</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Địa Chỉ
                </span>
                <span className="text-slate-300 leading-relaxed text-sm">A17-36A khu Nam An Hòa, Rạch Giá, An Giang</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Giờ làm việc
                </span>
                <span className="text-slate-300 leading-relaxed text-sm">Thứ 2 - Thứ 7: 8:00 - 17:00</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Map */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-white text-lg font-bold tracking-wide flex items-center gap-2">
              Bản Đồ Vị Trí
              <span className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent"></span>
            </h3>
            <div className="relative h-48 md:h-full min-h-[12rem] rounded-xl overflow-hidden border border-slate-700/50 shadow-lg group hover:border-cyan-500/50 transition-colors duration-500">
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d982.3653267542196!2d105.10262856962211!3d9.978699799382852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0b554b75f0c41%3A0xbd4d768eeec11fb3!2zQ8O0bmcgTHkgVE5ISCBC4bqjbyBMb25nIFNjcmFwIC0gUGjhur8gTGnhu4d1IC0gTnBY4butIGzDvSByw6FjIHRh4bqjaSB5IHThur8gLSBOZ3V5IGjhuqFpIC0gQ8O0bmcgTmdoaeG7h3A!5e0!3m2!1svi!2s!4v1708390865079!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Bảo Long Scrap"
                className="absolute inset-0 w-full h-full object-cover filter contrast-125 grayscale-[20%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-white/5 bg-[#03070D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; 2025 Bảo Long Scrap. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500 hover:[&>a]:text-cyan-400 [&>a]:transition-colors">
            <Link href="/terms">Điều khoản</Link>
            <Link href="/privacy">Bảo mật</Link>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Cập nhật: {currentDate}
            </span>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 z-50 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] focus:outline-none ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'
        }`}
        aria-label="Cuộn lên đầu trang"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
