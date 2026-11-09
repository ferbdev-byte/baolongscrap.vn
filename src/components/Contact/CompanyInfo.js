'use client';

import React from 'react';

export default function CompanyInfo() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: 'Chứng nhận ISO',
      description: 'Đạt chuẩn quốc tế',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      title: 'Bảo mật tuyệt đối',
      description: 'Cam kết không tiết lộ',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: 'Xử lý nhanh chóng',
      description: 'Tiết kiệm thời gian',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      title: 'Thân thiện môi trường',
      description: 'Bảo vệ hành tinh xanh',
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto mt-16">
      {/* Company Logo & Name */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-500 to-primary-hover rounded-2xl mb-6 shadow-2xl shadow-emerald-500/30">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
            />
          </svg>
        </div>
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
          CÔNG TY TNHH BẢO LONG SCRAP
        </h2>
        <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Chuyên cung cấp dịch vụ tiêu hủy tài liệu bảo mật, thu mua phế liệu và xử lý chất thải
          công nghiệp. Với hơn 10 năm kinh nghiệm, chúng tôi cam kết mang đến giải pháp an toàn,
          hiệu quả và thân thiện với môi trường.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {features.map((feature, index) => (
          <div key={index} className="group relative">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 h-full transform transition-all duration-300 hover:scale-105 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/20">
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-primary-hover rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm group-hover:text-slate-300 transition-colors">
                {feature.description}
              </p>

              {/* Hover overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-primary-hover/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-emerald-500/20 to-primary-hover/20 backdrop-blur-xl rounded-3xl border border-emerald-400/30 p-8 lg:p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="group">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-primary-hover bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              1000+
            </div>
            <p className="text-slate-300 font-medium">Khách hàng tin tương</p>
          </div>

          <div className="group">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              500+
            </div>
            <p className="text-slate-300 font-medium">Tấn tài liệu đã tiêu hủy</p>
          </div>

          <div className="group">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              24/7
            </div>
            <p className="text-slate-300 font-medium">Hỗ trợ khách hàng</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-emerald-400 font-medium">Đang hoạt động</span>
          </div>
          <span className="text-slate-300">•</span>
          <span className="text-slate-300">Sẵn sàng phục vụ bạn ngay hôm nay</span>
        </div>
      </div>
    </div>
  );
}
