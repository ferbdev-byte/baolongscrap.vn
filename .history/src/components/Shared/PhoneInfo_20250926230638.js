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
      {/* Contact Info Popup - Enhanced với animations */}
      {showContactInfo && (
        <div className="absolute bottom-full left-0 mb-4 w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-6 transform transition-all duration-500 scale-100 animate-slideInUp">
          {/* Close Button - Enhanced */}
          <button
            onClick={toggleContactInfo}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header - Enhanced với gradient animation */}
          <div className="text-center mb-6">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center mb-4 relative overflow-hidden group">
              {/* Rotating background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full animate-spin opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <svg className="w-8 h-8 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Liên Hệ Ngay
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Hỗ trợ 24/7 • Phản hồi nhanh</p>
          </div>

          {/* Contact Information - Enhanced với hover effects */}
          <div className="space-y-4">
            {/* Phone - Enhanced */}
            <div className="group flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase">Hotline</p>
                <a href="tel:+84876789252" className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                  (+84) 876.789.252
                </a>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Click để gọi ngay</p>
              </div>
            </div>

            {/* Email - Enhanced */}
            <div className="group flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:from-green-100 hover:to-emerald-100 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-green-600 dark:text-green-400 font-semibold tracking-wide uppercase">Email</p>
                <a href="mailto:info@baolongscrap.vn" className="text-base font-bold text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors duration-300 truncate block">
                  info@baolongscrap.vn
                </a>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Phản hồi trong 2 giờ</p>
              </div>
            </div>

            {/* Address - Enhanced */}
            <div className="group flex items-center space-x-4 p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:from-red-100 hover:to-pink-100 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-red-600 dark:text-red-400 font-semibold tracking-wide uppercase">Địa chỉ</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                  A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                </p>
              </div>
            </div>

            {/* Working Hours - Enhanced */}
            <div className="group flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:from-purple-100 hover:to-violet-100 transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold tracking-wide uppercase">Giờ làm việc</p>
                <p className="text-base font-bold text-gray-900 dark:text-white">
                  8:00 - 17:00
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Thứ 2 - Thứ 7</p>
              </div>
            </div>
          </div>

          {/* Action Buttons - Updated with correct contact info */}
          <div className="flex space-x-2 mt-4">
            <a
              href="tel:+84876789252"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-2 px-4 rounded-lg text-center text-sm hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
            >
              Gọi ngay
            </a>
            <a
              href="mailto:info@baolongscrap.vn"
              className="flex-1 bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-2 px-4 rounded-lg text-center text-sm hover:from-green-600 hover:to-teal-700 transition-all duration-300"
            >
              Gửi Email
            </a>
          </div>

          {/* Arrow pointing to button */}
          <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 transform rotate-45"></div>
        </div>
      )}

      {/* Phone Button */}
      <div className="relative group">
        <button
          onClick={toggleContactInfo}
          className={`relative flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 group-hover:shadow-pink-500/50 ${
            isVisible ? 'animate-bounce' : ''
          } ${showContactInfo ? 'scale-110' : ''}`}
        >
          <svg
            className="w-7 h-7 group-hover:animate-pulse"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>

          <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
        </button>
      </div>
    </div>
  );
};

export default PhoneInfo;
