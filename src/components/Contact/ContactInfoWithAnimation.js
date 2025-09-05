'use client';

import React from 'react';
import LottieAnimation from './LottieAnimation';
import ContactInfo from './ContactInfo';

export default function ContactInfoWithAnimation() {
  return (
    <div className="w-full space-y-8 lg:space-y-12">
      {/* Header với Lottie Animation */}
      <div className="text-center">
        <LottieAnimation 
          type="contact" 
          size="large" 
          autoPlay={true} 
        />
        <div className="mt-6">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
            Kết nối với chúng tôi
          </h2>
          <p className="text-slate-300 text-lg">
            Nhiều cách để bạn có thể liên hệ và được hỗ trợ
          </p>
        </div>
      </div>

      {/* Contact Info Grid */}
      <ContactInfo />

      {/* Bottom Section với Success Animation */}
      <div className="text-center pt-8 border-t border-white/10">
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-8">
          
          {/* Success Animation */}
          <div className="flex items-center space-x-4">
            <LottieAnimation 
              type="success" 
              size="medium" 
              autoPlay={true} 
            />
            <div>
              <p className="text-green-300 font-semibold">Phản hồi nhanh chóng</p>
              <p className="text-slate-400 text-sm">Trong vòng 24 giờ</p>
            </div>
          </div>

          {/* Loading Animation */}
          <div className="flex items-center space-x-4">
            <LottieAnimation 
              type="loading" 
              size="medium" 
              autoPlay={true} 
            />
            <div>
              <p className="text-cyan-300 font-semibold">Hỗ trợ 24/7</p>
              <p className="text-slate-400 text-sm">Luôn sẵn sàng phục vụ</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
