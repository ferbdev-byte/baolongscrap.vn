'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PhoneCall, CheckCircle, ArrowRight } from 'lucide-react';
import OptimizedImage from '../Shared/OptimizedImage';

const ModernHeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-24 pb-12 lg:pt-32 lg:pb-24">
      {/* Soft Background Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-eco-50 rounded-full blur-[100px] opacity-70 -mr-64 -mt-64 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-50 rounded-full blur-[100px] opacity-50 -ml-64 -mb-64 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start text-left space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
              <span className="w-2.5 h-2.5 bg-eco-500 rounded-full animate-pulse"></span>
              <span className="text-sm text-eco-700 font-bold uppercase tracking-wide">
                Uy tín #1 tại Kiên Giang
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-slate-900 tracking-tight">
              Thu Mua Phế Liệu & <br className="hidden md:block" />
              <span className="text-eco-700">Tiêu Hủy Tài Liệu Giá Cao</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
              Dịch vụ thu gom tận nơi, thanh toán nhanh chóng, minh bạch. Cam kết xanh - sạch - uy
              tín.
            </p>

            {/* Key Features Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
              {['Giá cao nhất', 'Thu gom miễn phí', 'Thanh toán nhanh', 'Bảo mật 100%'].map(
                (feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-eco-500 flex-shrink-0" />
                    <span className="text-slate-700 font-semibold">{feature}</span>
                  </div>
                )
              )}
            </div>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-4">
              <Link href="tel:0876789252" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 bg-eco-orange hover:bg-eco-orangeHover text-white font-bold rounded-full shadow-lg shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2">
                  <PhoneCall className="w-5 h-5" />
                  <span className="text-lg">Gọi ngay: 087.678.9252</span>
                </button>
              </Link>

              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 bg-white text-slate-700 border border-slate-200 hover:border-eco-500 hover:text-eco-600 font-bold rounded-full transition-all duration-300 flex items-center justify-center gap-2 group">
                  <span className="text-lg">Tư Vấn Miễn Phí</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none"
          >
            {/* Main Image Container */}
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <OptimizedImage
                src="/hero-image.webp" // We will generate this image
                alt="Xe tải thu gom phế liệu chuyên nghiệp"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce-slow">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-eco-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-900 font-bold text-lg">ISO 14001</p>
                <p className="text-slate-500 text-sm font-medium">Chuẩn Môi Trường</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ModernHeroSection;
