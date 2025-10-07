'use client';
import React, { useState, useEffect } from 'react';
import { trackPhoneClick, trackEmailClick, trackButtonClick } from '@/src/lib/analytics.ts';

const ContactChatWidget = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');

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

  return (
    <div className="fixed bottom-4 left-4 z-50 hidden md:block">
      {/* Popup */}
      {showPopup && (
        <div className="absolute bottom-full left-0 mb-3 w-80 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden animate-slideInUp">
          {/* Header */}
          <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-4 border-b border-slate-700/50">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-300"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Liên Hệ & Hỗ Trợ</h3>
                <p className="text-slate-300 text-sm">Hỗ trợ 24/7 • Phản hồi nhanh</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-700/50">
            <button
              onClick={() => setActiveTab('contact')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                activeTab === 'contact'
                  ? 'text-blue-400 border-b-2 border-blue-500 bg-slate-800/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>Liên Hệ</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                activeTab === 'chat'
                  ? 'text-green-400 border-b-2 border-green-500 bg-slate-800/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Chat AI</span>
              </div>
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'contact' ? (
            <div className="p-4 space-y-3">
              <a
                href="tel:+84876789252"
                onClick={handlePhoneClick}
                className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-blue-400 font-medium uppercase">Hotline</p>
                  <p className="text-base font-bold text-white">(+84) 876.789.252</p>
                </div>
              </a>

              <a
                href="mailto:info@baolongscrap.vn"
                onClick={handleEmailClick}
                className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-green-500/50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-green-400 font-medium uppercase">Email</p>
                  <p className="text-sm font-semibold text-white truncate">info@baolongscrap.vn</p>
                </div>
              </a>

              <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/30">
                <p className="text-xs text-orange-400 font-medium uppercase mb-1">Địa chỉ</p>
                <p className="text-xs text-slate-300">
                  A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                </p>
              </div>

              <div className="flex space-x-2">
                <a
                  href="tel:+84876789252"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg text-center text-sm transition-all duration-300"
                >
                  Gọi ngay
                </a>
                <a
                  href="mailto:info@baolongscrap.vn"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg text-center text-sm transition-all duration-300"
                >
                  Email
                </a>
              </div>
            </div>
          ) : (
            <div className="p-6 h-80 bg-slate-800/30 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">💬 Chat với AI Assistant</h4>
                <p className="text-sm text-slate-300 mb-4">
                  Trợ lý AI thông minh sẵn sàng hỗ trợ bạn 24/7
                </p>
                <button
                  onClick={openTawkChat}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-lg text-sm transition-all duration-300 shadow-lg hover:scale-105"
                >
                  Mở Chat AI Ngay
                </button>
              </div>
              <p className="text-xs text-slate-400">Powered by Tawk.to AI ✨</p>
            </div>
          )}
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setShowPopup(!showPopup)}
        className="w-14 h-14 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 hover:from-blue-600 hover:via-purple-700 hover:to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
      >
        <svg className="w-7 h-7 mx-auto" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-sm animate-pulse"></div>
      </button>
    </div>
  );
};

export default ContactChatWidget;
