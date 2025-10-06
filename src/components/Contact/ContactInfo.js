'use client';

import React from 'react';

export default function ContactInfo() {
  const contactItems = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L6.16 10.928c-.35.18-.374.648-.078.973 1.554 1.71 3.73 3.886 5.439 5.439.325.296.793.272.973-.078l1.541-4.064a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: 'Hotline 24/7',
      info: '0912 345 678',
      link: 'tel:+84912345678',
      description: 'Tư vấn miễn phí',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-400/30',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: 'Email',
      info: 'contact@baolongscrap.vn',
      link: 'mailto:contact@baolongscrap.vn',
      description: 'Phản hồi trong 24h',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-400/30',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      ),
      title: 'Địa chỉ',
      info: '123 Đường ABC, Q.1, TP.HCM',
      link: 'https://maps.google.com',
      description: 'Phục vụ toàn quốc',
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-500/20 to-teal-500/20',
      borderColor: 'border-emerald-400/30',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: 'Giờ làm việc',
      info: '8:00 - 17:00',
      link: '#',
      description: 'Thứ 2 - Thứ 6',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-400/30',
    },
  ];

  return (
    <div className="w-full">
      {/* Header với animation */}
      <div className="text-center mb-8 lg:mb-12">
        {/* Lottie-style Animation */}
        <div className="relative mx-auto w-32 h-32 lg:w-40 lg:h-40 mb-8">
          {/* Main circle with phone icon */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-purple-600/30 rounded-full animate-pulse"></div>
          <div className="absolute inset-4 bg-gradient-to-tr from-blue-500/40 to-pink-500/40 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-8 bg-gradient-to-br from-emerald-400/30 to-cyan-500/30 rounded-full animate-ping"></div>

          {/* Center icon */}
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-cyan-500/50">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
          </div>

          {/* Floating particles */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-bounce"></div>
          <div
            className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce"
            style={{ animationDelay: '0.5s' }}
          ></div>
          <div
            className="absolute top-1/4 -right-6 w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-pulse"
            style={{ animationDelay: '1s' }}
          ></div>
          <div
            className="absolute bottom-1/4 -left-6 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full animate-pulse"
            style={{ animationDelay: '1.5s' }}
          ></div>
        </div>

        <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
          Thông tin liên hệ
        </h3>
        <p className="text-slate-300 text-base lg:text-lg max-w-2xl mx-auto">
          Bảo Long Scrap - Đối tác tin cậy trong dịch vụ tiêu hủy tài liệu và thu mua phế liệu
        </p>
      </div>

      {/* Contact Grid với Hover Effects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className={`
              group relative overflow-hidden
              bg-gradient-to-br ${item.bgGradient} backdrop-blur-xl
              border ${item.borderColor} rounded-2xl p-6
              transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25
              cursor-pointer
            `}
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          >
            {/* Hover overlay effect */}
            <div
              className={`
              absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 
              group-hover:opacity-20 transition-opacity duration-500
            `}
            ></div>

            {/* Icon với animation */}
            <div className="relative text-center mb-6">
              <div
                className={`
                w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${item.gradient} 
                flex items-center justify-center text-white shadow-2xl shadow-cyan-500/20
                transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500
              `}
              >
                {item.icon}
              </div>
              {/* Icon glow effect */}
              <div
                className={`
                absolute inset-0 mx-auto w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl opacity-0 blur-xl
                group-hover:opacity-50 transition-opacity duration-500
              `}
              ></div>
            </div>

            {/* Content */}
            <div className="relative text-center space-y-2">
              <h4 className="font-bold text-white text-sm lg:text-base group-hover:text-cyan-200 transition-colors">
                {item.title}
              </h4>

              {item.link !== '#' ? (
                <a
                  href={item.link}
                  className={`
                    block text-xs lg:text-sm font-medium
                    bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent
                    hover:from-white hover:to-slate-200 transition-all duration-300
                  `}
                >
                  {item.info}
                </a>
              ) : (
                <p
                  className={`
                  text-xs lg:text-sm font-medium
                  bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent
                `}
                >
                  {item.info}
                </p>
              )}

              <p className="text-slate-400 text-xs group-hover:text-slate-300 transition-colors">
                {item.description}
              </p>
            </div>

            {/* Corner decoration */}
            <div
              className={`
              absolute top-0 right-0 w-8 h-8 
              bg-gradient-to-br ${item.gradient} opacity-20 rounded-bl-2xl
              transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0
              transition-transform duration-500
            `}
            ></div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-8 lg:mt-12">
        <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-400/30 backdrop-blur-sm">
          <span className="text-cyan-300 text-sm lg:text-base font-medium">
            🚀 Liên hệ ngay để được tư vấn miễn phí
          </span>
        </div>
      </div>
    </div>
  );
}
