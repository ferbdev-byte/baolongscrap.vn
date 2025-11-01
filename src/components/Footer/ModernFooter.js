'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ModernFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  // Services list
  const services = [
    'Tiêu hủy tài liệu định kỳ',
    'Thu mua phế phẩm nông nghiệp',
    'Xử lý chất thải nguy hại',
    'Thu hồi pin cũ',
    'Tiêu hủy thuốc hết hạn',
    'Phá dỡ công trình',
    'Tư vấn giải pháp xanh',
  ];

  // Contact info
  const contactInfo = [
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
          />
        </svg>
      ),
      label: 'Hotline',
      value: '0876 789 252',
      href: 'tel:0876789252',
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      ),
      label: 'Email',
      value: 'info@baolongscrap.vn',
      href: 'mailto:info@baolongscrap.vn',
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
      ),
      label: 'Địa chỉ',
      value:
        'A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, thành phố Rạch Giá, tỉnh Kiên Giang',
      multiline: true,
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      label: 'Giờ làm việc',
      value: 'Thứ 2 - Thứ 7: 8:00 - 17:00',
    },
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
    <footer className="relative bg-[#0B1220] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 lg:px-8">
        {/* Main Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* 1. Liên Hệ Column */}
          <div className="space-y-6">
            <h3 className="text-white text-base font-semibold tracking-tight">Liên Hệ</h3>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="group">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-start gap-3 transition-colors duration-200 hover:text-[#00E0B8] focus:outline-none focus:text-[#00E0B8]"
                    >
                      <div className="flex-shrink-0 text-slate-400 group-hover:text-[#00E0B8] transition-colors duration-200">
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                        <p className="text-slate-300 text-sm leading-relaxed group-hover:text-[#00E0B8] transition-colors duration-200">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 text-slate-400">{item.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                        <p
                          className={`text-slate-300 text-sm leading-relaxed ${item.multiline ? '' : ''}`}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Company Info Button */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-700 rounded-lg text-slate-300 text-sm font-medium hover:border-[#00E0B8] hover:text-[#00E0B8] transition-all duration-200 focus:outline-none focus:border-[#00E0B8] focus:text-[#00E0B8]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                  />
                </svg>
                <span>Thông Tin Công Ty</span>
              </Link>
            </div>
          </div>

          {/* 2. Dịch Vụ Column */}
          <div className="space-y-6">
            <h3 className="text-white text-base font-semibold tracking-tight">Dịch Vụ</h3>

            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href="/blog"
                    className="group flex items-center gap-2.5 py-1.5 text-slate-400 text-sm hover:text-slate-200 transition-colors duration-200 focus:outline-none focus:text-slate-200"
                  >
                    <span className="flex-shrink-0 w-1 h-1 rounded-full bg-[#00E0B8]" />
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200 underline-offset-4 group-hover:underline decoration-1">
                      {service}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Vị Trí Column */}
          <div className="space-y-6">
            <h3 className="text-white text-base font-semibold tracking-tight">Vị Trí</h3>

            <div className="space-y-4">
              {/* Google Maps */}
              <div className="relative rounded-xl overflow-hidden border border-slate-800">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d982.3653267542196!2d105.10262856962211!3d9.978699799382852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0b554b75f0c41%3A0xbd4d768eeec11fb3!2zQ8O0bmcgTHkgVE5ISCBC4bqjbyBMb25nIFNjcmFwIC0gUGjhur8gTGnhu4d1IC0gTnBY4butIGzDvSByw6FjIHRh4bqjaSB5IHThur8gLSBOZ3V5IGjhuqFpIC0gQ8O0bmcgTmdoaeG7h3A!5e0!3m2!1svi!2s!4v1708390865079!5m2!1svi!2s"
                  width="100%"
                  height="240"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vị trí Bảo Long Scrap"
                  className="w-full"
                />
              </div>

              {/* Map Link */}
              <a
                href="https://maps.app.goo.gl/7qYqyqYqyqYqyqYq6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 text-sm hover:text-[#00E0B8] transition-colors duration-200 focus:outline-none focus:text-[#00E0B8]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
                <span>Mở bản đồ lớn hơn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <p className="text-slate-500">© 2025 Bảo Long Scrap. Bảo lưu mọi quyền.</p>

            {currentDate && (
              <div className="flex items-center gap-2 text-slate-500">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Cập nhật: {currentDate}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-11 h-11 bg-[#00E0B8] rounded-full flex items-center justify-center text-[#0B1220] shadow-lg hover:bg-[#00F5C8] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00E0B8] focus:ring-offset-2 focus:ring-offset-[#0B1220] z-50 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Về đầu trang"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
        </svg>
      </button>
    </footer>
  );
}
