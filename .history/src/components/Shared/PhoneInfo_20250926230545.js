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

          {/* Contact Information - Using exact info from attachment */}
          <div className="space-y-3">
            {/* Phone */}
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-black font-medium">PHONE</p>
                <a href="tel:+84876789252" className="text-sm font-bold text-black hover:text-blue-500">
                  (+84) 876.789.252
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-black font-medium">EMAIL</p>
                <a href="mailto:info@baolongscrap.vn" className="text-sm font-bold text-black hover:text-green-500 truncate block">
                  info@baolongscrap.vn
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-black font-medium">ADDRESS</p>
                <p className="text-sm font-bold text-black">
                  A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                </p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-black font-medium">Giờ làm việc</p>
                <p className="text-sm font-bold text-black">
                  8:00 - 17:00 (T2-T7)
                </p>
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
