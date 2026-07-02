'use client';
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { trackPhoneClick, trackButtonClick, trackEmailClick } from '@/src/lib/analytics.ts';

const ContactChatWidget = () => {
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();

  // Ẩn hoàn toàn widget nếu đang ở trang admin
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) return null;

  const handlePhoneClick = () => {
    trackPhoneClick('+84876789252', 'contact_widget');
  };

  const handleZaloClick = () => {
    trackButtonClick('zalo_clicked', { source: 'contact_widget' });
  };

  const handleEmailClick = () => {
    trackEmailClick('info@baolongscrap.vn', 'contact_widget');
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans">
      {/* Popup Window */}
      {showPopup && (
        <div className="absolute bottom-20 left-0 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-500 animate-slideInUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Liên Hệ Bảo Long</h3>
                <p className="text-blue-100 text-sm">Phục vụ & Báo giá 24/7</p>
              </div>
            </div>
          </div>

          {/* Contact Content */}
          <div className="p-4 space-y-3">
            {/* Zalo Button (Primary for Scrap Business) */}
            <a
              href="https://zalo.me/0876789252"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleZaloClick}
              className="group flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded-xl border border-blue-100 dark:border-blue-800/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-[#0068FF] rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-sm">Zalo</span>
              </div>
              <div>
                <p className="text-xs text-[#0068FF] font-bold uppercase">Gửi ảnh báo giá ngay</p>
                <p className="text-base font-bold text-slate-800 dark:text-white">Chat Zalo</p>
              </div>
            </a>

            {/* Hotline Button */}
            <a
              href="tel:0876789252"
              onClick={handlePhoneClick}
              className="group flex items-center space-x-3 p-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:hover:bg-emerald-900/40 rounded-xl border border-emerald-100 dark:border-emerald-800/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-bold uppercase">Gọi Hotline 24/7</p>
                <p className="text-base font-bold text-slate-800 dark:text-white">087.6789.252</p>
              </div>
            </a>

            {/* Address Info */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center space-x-2 mb-1">
                <svg
                  className="w-4 h-4 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <p className="text-xs text-orange-500 font-bold uppercase">Địa chỉ thu mua</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                A17-36A Khu Nam An Hòa, Rạch Giá, An Giang.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setShowPopup(!showPopup)}
        className="w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-full shadow-2xl hover:shadow-blue-500/50 transform transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-500/30 flex items-center justify-center relative"
        aria-label="Mở hộp thoại liên hệ"
      >
        {showPopup ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        )}
        {!showPopup && (
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white dark:border-slate-900 shadow-sm animate-pulse"></div>
        )}
      </button>
    </div>
  );
};

export default ContactChatWidget;
