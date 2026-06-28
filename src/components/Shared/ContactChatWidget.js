'use client';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPhoneClick, trackEmailClick, trackButtonClick } from '@/src/lib/analytics.ts';

const ContactChatWidget = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');
  const pathname = usePathname();

  // Ẩn hoàn toàn widget nếu đang ở trang admin
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    // Load Tawk.to script
    if (typeof window !== 'undefined' && !window.Tawk_API) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://embed.tawk.to/68e5809bd9f6331950c5f92c/1j707sol1';
      script.charset = 'UTF-8';
      script.setAttribute('crossorigin', '*');
      document.body.appendChild(script);

      script.onload = () => {
        window.Tawk_API = window.Tawk_API || {};
        window.Tawk_API.onLoad = function () {
          window.Tawk_API.hideWidget();
        };
      };
    }
  }, []);

  const handlePhoneClick = () => {
    trackPhoneClick('+84876789252', 'contact_widget');
  };

  const handleEmailClick = () => {
    trackEmailClick('info@baolongscrap.vn', 'contact_widget');
  };

  const openTawkChat = () => {
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.maximize();
      trackButtonClick('tawk_chat_opened', { source: 'contact_widget' });
    }
  };

  if (isAdmin) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 hidden md:block font-sans text-slate-800">
      {/* Premium Widget Container */}
      <div
        className={`
          absolute bottom-[calc(100%+16px)] left-0 transition-all duration-300 origin-bottom-left
          ${showPopup ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'}
          w-[340px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-200/80 overflow-hidden flex flex-col
        `}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20 text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg leading-tight text-slate-800">
                Liên Hệ & Hỗ Trợ
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Phản hồi nhanh chóng 24/7</p>
            </div>
          </div>
          <button
            onClick={() => setShowPopup(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Tabs - Segmented Control */}
        <div className="p-4 border-b border-slate-100 bg-white">
          <div className="flex p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setActiveTab('contact')}
              className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === 'contact' ? 'bg-white text-blue-700 shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Liên Hệ
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              Chat AI
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4 bg-white">
          {activeTab === 'contact' ? (
            <div className="flex flex-col gap-3">
              {/* Phone Item */}
              <a
                href="tel:+84876789252"
                onClick={handlePhoneClick}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-slate-500 tracking-wider mb-0.5 uppercase">
                    Hotline 24/7
                  </span>
                  <span className="block text-slate-800 font-bold text-lg tracking-wide group-hover:text-blue-700 transition-colors">
                    (+84) 876.789.252
                  </span>
                </div>
              </a>

              {/* Email Item */}
              <a
                href="mailto:info@baolongscrap.vn"
                onClick={handleEmailClick}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 hover:border-emerald-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:border-emerald-500 group-hover:text-white transition-all shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold text-slate-500 tracking-wider mb-0.5 uppercase">
                    Email Hỗ Trợ
                  </span>
                  <span className="block text-slate-800 font-semibold text-sm truncate group-hover:text-emerald-700 transition-colors">
                    info@baolongscrap.vn
                  </span>
                </div>
              </a>

              {/* Address Item */}
              <div className="flex items-start gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-orange-500 shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="pt-0.5">
                  <span className="block text-[11px] font-bold text-slate-500 tracking-wider mb-1 uppercase">
                    Địa Chỉ Thu Mua
                  </span>
                  <span className="block text-sm text-slate-600 leading-snug">
                    A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3 mt-2 pt-3 border-t border-slate-100">
                <a
                  href="tel:+84876789252"
                  onClick={handlePhoneClick}
                  className="flex-[3] py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl text-center shadow-md shadow-blue-600/20 transition-all active:scale-95"
                >
                  Gọi ngay
                </a>
                <a
                  href="mailto:info@baolongscrap.vn"
                  onClick={handleEmailClick}
                  className="flex-[2] py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl text-center transition-all border border-slate-200 shadow-sm active:scale-95"
                >
                  Gửi Email
                </a>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-6 px-4">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 mb-5 relative shadow-inner">
                <svg
                  className="w-10 h-10 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                <span className="absolute 0 right-0 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500 border-2 border-white"></span>
                </span>
              </div>

              <h4 className="text-lg font-bold text-slate-800 mb-2">Trợ lý Tawk.to AI</h4>
              <p className="text-[13px] text-slate-500 mb-6 leading-relaxed">
                Bạn có câu hỏi? Trợ lý AI của chúng tôi sẵn sàng giải đáp và hỗ trợ bạn ngay lập
                tức.
              </p>

              <button
                onClick={openTawkChat}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 active:scale-95"
              >
                Bắt Đầu Trò Chuyện
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowPopup(!showPopup)}
        className="group relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/30 transition-all duration-300 hover:scale-105 active:scale-95 z-50 focus:outline-none ring-4 ring-blue-600/20"
      >
        <div className="relative flex items-center justify-center w-full h-full">
          {showPopup ? (
            <svg
              className="w-6 h-6 animate-[spin_0.3s_ease-out]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg className="w-[24px] h-[24px]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          )}
        </div>

        {/* Pulse indicator when closed */}
        {!showPopup && (
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
          </span>
        )}
      </button>
    </div>
  );
};

export default ContactChatWidget;
