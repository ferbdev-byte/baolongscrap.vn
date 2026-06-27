'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ModernFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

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
    <footer className="relative bg-slate-50 border-t border-slate-200 pt-20 overflow-hidden font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 group cursor-pointer">
              <span className="text-2xl font-black text-slate-900">
                Bảo Long <span className="text-eco-600">Scrap</span>
              </span>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed max-w-sm">
              Đơn vị tiên phong cung cấp các giải pháp thu gom, xử lý, và tái chế phế liệu toàn
              diện, hướng tới một môi trường xanh và bền vững tại Đồng Bằng Sông Cửu Long.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {[
                {
                  name: 'Facebook',
                  icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
                },
                {
                  name: 'LinkedIn',
                  icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2z',
                },
                {
                  name: 'YouTube',
                  icon: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z',
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:bg-eco-600 hover:text-white hover:border-eco-600 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Contact */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-slate-900 text-lg font-bold tracking-wide flex items-center gap-2">
              Liên Hệ
              <span className="w-8 h-1 rounded-full bg-eco-500"></span>
            </h3>
            <ul className="space-y-5">
              <li className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Hotline
                </span>
                <a
                  href="tel:0876789252"
                  className="text-slate-800 text-lg font-bold hover:text-eco-600 transition-colors"
                >
                  0876 789 252
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Email
                </span>
                <a
                  href="mailto:info@baolongscrap.vn"
                  className="text-slate-700 font-medium hover:text-eco-600 transition-colors"
                >
                  info@baolongscrap.vn
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Địa Chỉ
                </span>
                <span className="text-slate-700 font-medium leading-relaxed">
                  A17-36A khu Nam An Hòa, Rạch Giá, Kiên Giang
                </span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Giờ làm việc
                </span>
                <span className="text-slate-700 font-medium leading-relaxed">
                  Thứ 2 - Thứ 7: 8:00 - 17:00
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Map */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-slate-900 text-lg font-bold tracking-wide flex items-center gap-2">
              Bản Đồ Vị Trí
              <span className="w-8 h-1 rounded-full bg-eco-500"></span>
            </h3>
            <div className="relative h-48 md:h-full min-h-[16rem] rounded-2xl overflow-hidden border border-slate-200 shadow-sm group hover:border-eco-300 hover:shadow-md transition-all duration-300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d982.3653267542196!2d105.10262856962211!3d9.978699799382852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0b554b75f0c41%3A0xbd4d768eeec11fb3!2zQ8O0bmcgTHkgVE5ISCBC4bqjbyBMb25nIFNjcmFwIC0gUGjhur8gTGnhu4d1IC0gTnBY4butIGzDvSByw6FjIHRh4bqjaSB5IHThur8gLSBOZ3V5IGjhuqFpIC0gQ8O0bmcgTmdoaeG7h3A!5e0!3m2!1svi!2s!4v1708390865079!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Bảo Long Scrap"
                className="absolute inset-0 w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 font-medium text-sm">
            &copy; {new Date().getFullYear()} CÔNG TY TNHH BẢO LONG SCRAP. Tất cả quyền được bảo
            lưu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-slate-600 hover:[&>a]:text-eco-600 [&>a]:transition-colors">
            <Link href="/terms">Điều khoản</Link>
            <Link href="/privacy">Bảo mật</Link>
            <span className="flex items-center gap-1.5 font-medium text-slate-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Cập nhật: {currentDate}
            </span>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3.5 rounded-full bg-eco-600 text-white shadow-lg shadow-eco-600/30 transition-all duration-300 z-50 hover:-translate-y-1 hover:bg-eco-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-eco-500/30 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-12 pointer-events-none'
        }`}
        aria-label="Cuộn lên đầu trang"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
