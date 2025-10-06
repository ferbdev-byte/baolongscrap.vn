'use client';
import React, { useState, useEffect, useRef } from 'react';
import { trackPhoneClick, trackEmailClick, trackButtonClick } from '@/src/lib/analytics.ts';

const PhoneInfo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  // Draggable state
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({
    x: 16,
    y: typeof window !== 'undefined' ? window.innerHeight - 80 : 600,
  }); // bottom-4 left-4
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    // Set initial position (only in browser)
    if (typeof window !== 'undefined') {
      setPosition({ x: 16, y: window.innerHeight - 80 });
    }

    // Delay animation for smooth entrance
    setTimeout(() => {
      setIsVisible(true);
    }, 500);

    // Auto-pulse every 10 seconds to get attention
    const pulseInterval = setInterval(() => {
      setPulseCount(prev => prev + 1);
    }, 10000);

    // Handle window resize (only in browser)
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        setPosition(prev => ({
          x: Math.min(prev.x, window.innerWidth - 64),
          y: Math.min(prev.y, window.innerHeight - 64),
        }));
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
    }

    return () => {
      clearInterval(pulseInterval);
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  const toggleContactInfo = () => {
    const newState = !showContactInfo;
    setShowContactInfo(newState);

    // Track contact popup toggle
    if (newState) {
      trackButtonClick('contact_popup_open', { location: 'bottom_left' });
    }
  };

  const handlePhoneClick = () => {
    trackPhoneClick('+84876789252', 'contact_popup');
  };

  const handleEmailClick = () => {
    trackEmailClick('info@baolongscrap.vn', 'contact_popup');
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Draggable handlers
  const handleDragStart = e => {
    e.stopPropagation();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = e => {
    if (!isDragging || typeof window === 'undefined') return;
    const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - 64));
    const newY = Math.max(0, Math.min(e.clientY - dragOffset.y, window.innerHeight - 64));
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={buttonRef}
      className="fixed z-50 hidden md:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Contact Info Popup - Compact dark theme */}
      {showContactInfo && (
        <div className="absolute bottom-full left-0 mb-3 w-72 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden transform transition-all duration-500 scale-100 animate-slideInUp">
          {/* Header - Compact */}
          <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-4 border-b border-slate-700/50">
            {/* Close Button */}
            <button
              onClick={toggleContactInfo}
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
                <h3 className="text-lg font-bold text-white">Liên Hệ Ngay</h3>
                <p className="text-slate-300 text-sm">Hỗ trợ 24/7 • Phản hồi nhanh</p>
              </div>
            </div>
          </div>

          {/* Contact Information - Compact dark cards */}
          <div className="p-4 space-y-3">
            {/* Phone */}
            <a
              href="tel:+84876789252"
              onClick={handlePhoneClick}
              className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-300">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-blue-400 font-medium uppercase tracking-wide">Hotline</p>
                <p className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                  (+84) 876.789.252
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:info@baolongscrap.vn"
              onClick={handleEmailClick}
              className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-green-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-green-400 font-medium uppercase tracking-wide">Email</p>
                <p className="text-sm font-semibold text-white group-hover:text-green-300 transition-colors truncate">
                  info@baolongscrap.vn
                </p>
              </div>
            </a>

            {/* Address */}
            <div className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-orange-500/50 transition-all duration-300">
              <div className="flex-shrink-0 w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:bg-orange-500/30 transition-colors duration-300">
                <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-orange-400 font-medium uppercase tracking-wide">
                  Địa chỉ
                </p>
                <p className="text-xs font-medium text-slate-300 leading-tight">
                  A17-36A đường số 02, khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang.
                </p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="group flex items-center space-x-3 p-3 bg-slate-800/50 hover:bg-slate-700/70 rounded-xl border border-slate-700/30 hover:border-purple-500/50 transition-all duration-300">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-300">
                <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-purple-400 font-medium uppercase tracking-wide">
                  Giờ làm việc
                </p>
                <p className="text-sm font-semibold text-white">8:00 - 17:00 (T2-T7)</p>
              </div>
            </div>
          </div>

          {/* Action Buttons - Compact */}
          <div className="px-4 pb-4">
            <div className="flex space-x-2">
              <a
                href="tel:+84876789252"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg text-center text-sm transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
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
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg text-center text-sm transition-all duration-300 shadow-lg hover:shadow-green-500/25"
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

          {/* Arrow - Dark theme */}
          <div className="absolute -bottom-2 left-6 w-4 h-4 bg-slate-900 border-r border-b border-slate-700/50 transform rotate-45"></div>
        </div>
      )}

      {/* Phone Button - Clean design matching website theme */}
      <div className="relative group">
        {/* Drag Handle - Small icon on top */}
        <div
          onMouseDown={handleDragStart}
          className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-move z-10"
          title="Kéo để di chuyển"
        >
          <div className="bg-slate-800/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg shadow-lg border border-white/10">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </div>
        </div>

        {/* Main button - Clean và professional */}
        <button
          onClick={toggleContactInfo}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={`
            relative flex items-center justify-center w-14 h-14 
            bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 
            hover:from-blue-600 hover:via-purple-700 hover:to-pink-600
            text-white rounded-full shadow-lg hover:shadow-xl
            transform transition-all duration-300 ease-out
            hover:scale-110
            ${isVisible ? 'animate-bounce' : 'translate-y-10 opacity-0'}
            ${showContactInfo ? 'scale-110' : ''}
            ${isDragging ? 'cursor-grabbing scale-105' : ''}
            focus:outline-none focus:ring-4 focus:ring-blue-500/30
          `}
          style={{
            cursor: isDragging ? 'grabbing' : 'pointer',
          }}
        >
          {/* Icon - Simple và clean */}
          <svg
            className={`w-7 h-7 transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>

          {/* Notification dot - Clean */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-sm animate-pulse"></div>
        </button>

        {/* Tooltip - Professional */}
        {isHovered && !showContactInfo && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap animate-fadeIn shadow-lg">
            <span>💬 Liên hệ tư vấn miễn phí</span>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhoneInfo;
