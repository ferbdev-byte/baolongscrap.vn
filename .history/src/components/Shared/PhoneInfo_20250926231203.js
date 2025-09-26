"use client";
import React, { useState, useEffect } from "react";

const PhoneInfo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    setMounted(true);
    // Delay animation for smooth entrance
    setTimeout(() => {
      setIsVisible(true);
    }, 500);

    // Auto-pulse every 10 seconds to get attention
    const pulseInterval = setInterval(() => {
      setPulseCount(prev => prev + 1);
    }, 10000);

    return () => clearInterval(pulseInterval);
  }, []);

  const toggleContactInfo = () => {
    setShowContactInfo(!showContactInfo);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 hidden md:block">
      {/* Contact Info Popup - Clean design matching website theme */}
      {showContactInfo && (
        <div className="absolute bottom-full left-0 mb-4 w-80 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-0 transform transition-all duration-500 scale-100 animate-slideInUp overflow-hidden">
          {/* Header với gradient matching website */}
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-6 text-white">
            {/* Close Button */}
            <button
              onClick={toggleContactInfo}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:scale-110"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Liên Hệ Ngay</h3>
              <p className="text-cyan-300 text-sm">Hỗ trợ 24/7 • Phản hồi nhanh</p>
            </div>
          </div>

          {/* Contact Information - Clean cards */}
          <div className="p-6 space-y-4">
            {/* Phone */}
            <div className="group flex items-center space-x-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 hover:bg-blue-100 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Hotline</p>
                <a href="tel:+84876789252" className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">
                  (+84) 876.789.252
                </a>
                <p className="text-xs text-gray-500">Nhấn để gọi ngay</p>
              </div>
            </div>

            {/* Email */}
            <div className="group flex items-center space-x-4 p-4 bg-green-50 rounded-2xl border border-green-100 hover:bg-green-100 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">Email</p>
                <a href="mailto:info@baolongscrap.vn" className="text-base font-bold text-gray-900 hover:text-green-600 transition-colors truncate block">
                  info@baolongscrap.vn
                </a>
                <p className="text-xs text-gray-500">Phản hồi trong 2 giờ</p>
              </div>
            </div>

            {/* Address */}
            <div className="group flex items-center space-x-4 p-4 bg-red-50 rounded-2xl border border-red-100 hover:bg-red-100 transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-red-600 font-semibold uppercase tracking-wide">Địa chỉ</p>
                <p className="text-sm font-semibold text-gray-900 leading-tight">
                  A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                </p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="group flex items-center space-x-4 p-4 bg-purple-50 rounded-2xl border border-purple-100 hover:bg-purple-100 transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-purple-600 font-semibold uppercase tracking-wide">Giờ làm việc</p>
                <p className="text-base font-bold text-gray-900">8:00 - 17:00</p>
                <p className="text-xs text-gray-500">Thứ 2 - Thứ 7</p>
              </div>
            </div>
          </div>

          {/* Action Buttons - Clean design matching image */}
          <div className="px-6 pb-6">
            <div className="flex space-x-3">
              <a
                href="tel:+84876789252"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-2xl text-center transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>Gọi ngay</span>
                </div>
              </a>
              <a
                href="mailto:info@baolongscrap.vn"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-2xl text-center transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span>Gửi Email</span>
                </div>
              </a>
            </div>
          </div>

          {/* Arrow pointing to button - Clean style */}
          <div className="absolute -bottom-3 left-8 w-6 h-6 bg-white border-r border-b border-gray-100 transform rotate-45 shadow-lg"></div>
        </div>
      )}

      {/* Phone Button - Completely redesigned */}
      <div 
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Floating notification badges */}
        <div className="absolute -top-2 -right-2 flex space-x-1">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping delay-100"></div>
        </div>

        {/* Main button với enhanced effects */}
        <button
          onClick={toggleContactInfo}
          className={`
            relative flex items-center justify-center w-16 h-16 
            bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 
            hover:from-cyan-400 hover:via-blue-500 hover:to-purple-600
            text-white rounded-full shadow-2xl 
            transform transition-all duration-500 ease-out
            hover:scale-110 hover:rotate-12
            ${isVisible ? 'animate-bounce' : 'translate-y-20 opacity-0'}
            ${showContactInfo ? 'scale-110 rotate-12' : ''}
            ${isHovered ? 'shadow-purple-500/50' : 'shadow-blue-500/30'}
            focus:outline-none focus:ring-4 focus:ring-purple-500/50
          `}
          key={pulseCount} // Force re-render for pulse effect
        >
          {/* Background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300"></div>
          
          {/* Icon với animations */}
          <svg
            className={`w-8 h-8 relative z-10 transition-all duration-300 ${isHovered ? 'scale-110 rotate-12' : ''} ${showContactInfo ? 'animate-pulse' : ''}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>

          {/* Ripple effect on click */}
          {showContactInfo && (
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
          )}
        </button>

        {/* Status indicator text */}
        {isHovered && !showContactInfo && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap animate-fadeIn">
            ☎️ Liên hệ tư vấn miễn phí
          </div>
        )}
      </div>
    </div>
  );
};

export default PhoneInfo;
