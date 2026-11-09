import Image from 'next/image';
import React from 'react';
import profileCharacter from '../../../public/character.png';

// Define constants outside component
const IMAGE_SIZES = '(max-width: 768px) 100vw, (max-width: 1180px) 50vw, 50vw';

const AboutCoverSection = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center text-foreground dark:text-foreground overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-primary/20 to-primary-hover/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: '2s' }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Container */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-primary-hover/30 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative glass-effect-dark rounded-3xl p-8 group-hover:scale-105 transition-all duration-500">
              <div className="relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-hover/10 z-10"></div>
                <Image
                  src={profileCharacter}
                  alt="Bảo Long Scrap Character"
                  className="w-full h-auto object-contain object-center transform group-hover:scale-110 transition-transform duration-700"
                  width={600}
                  height={750}
                  loading="lazy"
                  sizes={IMAGE_SIZES}
                  style={{ maxHeight: '100%', maxWidth: '100%' }}
                />
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
                <div
                  className="absolute bottom-8 left-8 w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                  style={{ animationDelay: '1s' }}
                ></div>
              </div>
            </div>
          </div>

          {/* Text Content Container */}
          <div className="relative space-y-8">
            <div className="space-y-6">
              {/* Quote Mark */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 text-6xl text-cyan-500/20 font-bold">
                  &quot;
                </div>
                <h2 className="relative font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight text-gradient animate-fade-in-up">
                  Act locally, impact globally
                </h2>
                <div className="absolute -bottom-4 -right-4 text-6xl text-blue-500/20 font-bold rotate-180">
                  &quot;
                </div>
              </div>

              {/* Accent Line */}
              <div className="flex items-center space-x-4">
                <div className="h-1 bg-gradient-to-r from-primary to-primary-hover rounded-full flex-1 animate-pulse-border"></div>
                <div className="w-3 h-3 bg-gradient-to-r from-primary to-primary-hover rounded-full animate-glow"></div>
                <div
                  className="h-1 bg-gradient-to-r from-primary to-primary-hover rounded-full w-20 animate-pulse-border"
                  style={{ animationDelay: '1s' }}
                ></div>
              </div>

              {/* Main Content */}
              <div
                className="glass-effect-dark rounded-2xl p-6 space-y-4 animate-fade-in-up"
                style={{ animationDelay: '0.2s' }}
              >
                <p className="font-medium text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-slate-300">
                  Mọi hành động nhỏ bé tại địa phương đều có thể tạo nên sự thay đổi tích cực to
                  lớn. Mỗi hành động cụ thể, mỗi kilôgam phế liệu được tái chế, mỗi tấn chất thải
                  được xử lý an toàn đều giảm thiểu tác động tiêu cực đến môi trường.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="relative glass-effect p-4 rounded-xl group hover:scale-105 transition-all duration-500 border-2 border-cyan-500/30 hover:border-primary hover:shadow-lg hover:shadow-cyan-500/25">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary-hover/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-3">
                      <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
                      <span className="text-cyan-300 font-semibold group-hover:text-cyan-200 transition-colors duration-300">
                        Hạn chế ô nhiễm
                      </span>
                    </div>
                  </div>
                  <div
                    className="relative glass-effect p-4 rounded-xl group hover:scale-105 transition-all duration-500 border-2 border-blue-500/30 hover:border-primary hover:shadow-lg hover:shadow-primary/20"
                    style={{ animationDelay: '0.1s' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary-hover/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
                      <span className="text-blue-300 font-semibold group-hover:text-blue-200 transition-colors duration-300">
                        Tiết kiệm tài nguyên
                      </span>
                    </div>
                  </div>
                  <div
                    className="relative glass-effect p-4 rounded-xl group hover:scale-105 transition-all duration-500 border-2 border-purple-500/30 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/25"
                    style={{ animationDelay: '0.2s' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-primary-hover/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce"></div>
                      <span className="text-purple-300 font-semibold group-hover:text-purple-200 transition-colors duration-300">
                        Bảo vệ môi trường
                      </span>
                    </div>
                  </div>
                  <div
                    className="relative glass-effect p-4 rounded-xl group hover:scale-105 transition-all duration-500 border-2 border-pink-500/30 hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/25"
                    style={{ animationDelay: '0.3s' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-pink-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-3">
                      <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>
                      <span className="text-pink-300 font-semibold group-hover:text-pink-200 transition-colors duration-300">
                        Tương lai bền vững
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div
                className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
                style={{ animationDelay: '0.4s' }}
              >
                <button className="glass-effect-dark px-6 py-3 rounded-xl text-slate-300 hover:text-white transition-colors duration-300 group border border-cyan-500/30 hover:border-primary flex-1">
                  <span className="flex items-center justify-center space-x-2">
                    <span>Tìm Hiểu Thêm</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </button>

                <button className="glass-effect-dark px-6 py-3 rounded-xl text-slate-300 hover:text-white transition-colors duration-300 group border border-cyan-500/30 hover:border-primary">
                  <span className="flex items-center justify-center space-x-2">
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>Liên Hệ</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCoverSection;
