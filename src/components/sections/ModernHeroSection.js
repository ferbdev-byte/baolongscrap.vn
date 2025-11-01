'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const ModernHeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              <span className="text-sm text-cyan-300 font-medium">Uy tín #1 tại Kiên Giang</span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  BẢO LONG
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                  SCRAP
                </span>
              </h1>
            </motion.div>

            {/* Slogan */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-xl"
            >
              Đơn vị thu mua phế liệu và tiêu hủy tài liệu hàng đầu tại{' '}
              <span className="text-cyan-400 font-semibold">Kiên Giang</span>
              <br />
              <span className="text-emerald-400 font-medium">Xanh – Sạch – Uy tín</span>
            </motion.p>

            {/* Service Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: '💰', text: 'Giá cao nhất' },
                { icon: '🚛', text: 'Thu gom miễn phí' },
                { icon: '⚡', text: 'Thanh toán nhanh' },
                { icon: '📞', text: 'Hotline 24/7' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                  className="flex items-center gap-3 p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 transition-all duration-300"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <span className="text-sm font-medium text-slate-300">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>📞</span>
                  <span>Liên Hệ Ngay</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </Link>

              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-slate-800/80 backdrop-blur-sm border-2 border-cyan-500/50 text-white font-bold rounded-xl hover:bg-slate-700/80 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>📋</span>
                  <span>Tìm Hiểu Thêm</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl backdrop-blur-sm"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/50">
                📞
              </div>
              <div>
                <p className="text-xs text-slate-400">Hotline 24/7</p>
                <a
                  href="tel:0876789252"
                  className="text-xl font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  087.678.9252
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Earth Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Outermost Orbit Ring with Dots */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/20"
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-cyan-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-lg shadow-cyan-400/50"></div>
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full -translate-x-1/2 translate-y-1/2 shadow-lg shadow-blue-400/50"></div>
              </motion.div>

              {/* Outer Glow Ring with Particles */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/30"
              >
                {[...Array(8)].map((_, i) => {
                  const angle = i * 45;
                  const particleX = Math.cos((angle * Math.PI) / 180) * 100;
                  const particleY = Math.sin((angle * Math.PI) / 180) * 100;

                  return (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.25,
                      }}
                      className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `translate(-50%, -50%) translate(${particleX}px, ${particleY}px)`,
                      }}
                    ></motion.div>
                  );
                })}
              </motion.div>

              {/* Middle Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full border border-blue-500/30"
              ></motion.div>

              {/* Inner Ring with Gradient */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-12 rounded-full border-2 border-emerald-500/30 shadow-inner"
              ></motion.div>

              {/* Earth/Globe Center - Enhanced Realistic Version */}
              <div className="absolute inset-16 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                    rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
                  }}
                  className="w-full h-full rounded-full relative"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 30%, #22d3ee 0%, #0ea5e9 25%, #0284c7 50%, #0369a1 75%, #065f46 100%)',
                    boxShadow:
                      '0 0 80px rgba(6, 182, 212, 0.8), inset -20px -20px 60px rgba(0, 0, 0, 0.5), inset 20px 20px 60px rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {/* Outer Atmosphere Glow */}
                  <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyan-400/30 via-blue-500/20 to-transparent blur-2xl"></div>

                  {/* Inner Atmosphere */}
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-cyan-300/20 via-blue-400/15 to-transparent blur-xl"></div>

                  {/* Globe Surface Container */}
                  <div
                    className="absolute inset-0 rounded-full overflow-hidden"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Day/Night Terminator - Light gradient */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      style={{ left: '20%', width: '30%' }}
                    ></div>

                    {/* Sun Reflection Spot */}
                    <motion.div
                      className="absolute w-24 h-24 rounded-full"
                      style={{
                        top: '25%',
                        left: '25%',
                        background:
                          'radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.3) 30%, transparent 70%)',
                        filter: 'blur(8px)',
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 0.8, 0.6],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Grid Lines Layer */}
                    <div className="absolute inset-0">
                      {/* Horizontal latitude lines */}
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={`h-line-${i}`}
                          className="absolute left-0 right-0 h-px bg-cyan-300/20"
                          style={{
                            top: `${i * 10}%`,
                            boxShadow: '0 0 2px rgba(6, 182, 212, 0.3)',
                          }}
                        />
                      ))}

                      {/* Vertical longitude lines with rotation effect */}
                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                      >
                        {[...Array(12)].map((_, i) => (
                          <div
                            key={`v-line-${i}`}
                            className="absolute top-0 bottom-0 w-px bg-cyan-300/15 left-1/2"
                            style={{
                              transform: `translateX(-50%) rotate(${i * 15}deg)`,
                              transformOrigin: 'center',
                              boxShadow: '0 0 2px rgba(6, 182, 212, 0.2)',
                            }}
                          />
                        ))}
                      </motion.div>
                    </div>

                    {/* Continents Layer - More Realistic Shapes */}
                    <motion.div
                      className="absolute inset-0"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                    >
                      {/* North America-like */}
                      <div
                        className="absolute"
                        style={{ top: '15%', left: '15%', width: '28%', height: '35%' }}
                      >
                        <div className="relative w-full h-full">
                          <div className="absolute top-0 left-3 w-16 h-10 bg-emerald-800/70 rounded-tl-3xl rounded-br-2xl blur-[2px]"></div>
                          <div className="absolute top-6 left-0 w-14 h-16 bg-emerald-700/75 rounded-bl-3xl blur-[2px]"></div>
                          <div className="absolute top-12 right-2 w-10 h-8 bg-emerald-800/65 rounded-full blur-[2px]"></div>
                        </div>
                      </div>

                      {/* South America-like */}
                      <div
                        className="absolute"
                        style={{ top: '35%', left: '22%', width: '18%', height: '30%' }}
                      >
                        <div className="w-10 h-20 bg-emerald-700/70 rounded-t-2xl rounded-bl-3xl blur-[2px]"></div>
                        <div className="absolute bottom-2 left-2 w-8 h-6 bg-emerald-800/60 rounded-br-2xl blur-[2px]"></div>
                      </div>

                      {/* Africa-like */}
                      <div
                        className="absolute"
                        style={{ top: '25%', left: '48%', width: '20%', height: '35%' }}
                      >
                        <div className="w-14 h-10 bg-emerald-800/75 rounded-t-3xl blur-[2px]"></div>
                        <div className="absolute top-8 left-1 w-16 h-16 bg-emerald-700/70 rounded-2xl blur-[2px]"></div>
                        <div className="absolute bottom-0 left-3 w-10 h-8 bg-emerald-800/65 rounded-b-2xl blur-[2px]"></div>
                      </div>

                      {/* Europe-like */}
                      <div
                        className="absolute"
                        style={{ top: '18%', left: '52%', width: '15%', height: '15%' }}
                      >
                        <div className="w-12 h-8 bg-emerald-700/75 rounded-tr-2xl blur-[2px]"></div>
                        <div className="absolute top-4 left-2 w-8 h-6 bg-emerald-800/70 rounded-bl-2xl blur-[2px]"></div>
                      </div>

                      {/* Asia-like */}
                      <div
                        className="absolute"
                        style={{ top: '20%', left: '65%', width: '25%', height: '30%' }}
                      >
                        <div className="w-20 h-12 bg-emerald-800/75 rounded-t-3xl blur-[2px]"></div>
                        <div className="absolute top-8 left-2 w-16 h-14 bg-emerald-700/70 rounded-2xl blur-[2px]"></div>
                        <div className="absolute bottom-2 right-2 w-10 h-10 bg-emerald-800/65 rounded-full blur-[2px]"></div>
                      </div>

                      {/* Australia-like */}
                      <div
                        className="absolute"
                        style={{ top: '60%', left: '75%', width: '15%', height: '12%' }}
                      >
                        <div className="w-12 h-10 bg-emerald-700/70 rounded-2xl blur-[2px]"></div>
                      </div>

                      {/* Antarctica-like */}
                      <div className="absolute bottom-2 left-1/4 right-1/4 h-6">
                        <div className="w-full h-full bg-white/40 rounded-full blur-sm"></div>
                      </div>
                    </motion.div>

                    {/* Ocean Waves Effect */}
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      style={{
                        background:
                          'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)',
                        backgroundSize: '200% 200%',
                      }}
                    />

                    {/* Cloud Layer */}
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={`cloud-${i}`}
                          className="absolute w-16 h-4 bg-white/15 rounded-full blur-md"
                          style={{
                            top: `${15 + i * 12}%`,
                            left: `${-20 + i * 5}%`,
                          }}
                          animate={{
                            x: ['0%', '400%'],
                            opacity: [0.2, 0.4, 0.2],
                          }}
                          transition={{
                            duration: 15 + i * 3,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: i * 2,
                          }}
                        />
                      ))}
                    </div>

                    {/* City Lights on dark side */}
                    <div className="absolute inset-0">
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={`light-${i}`}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            top: `${20 + Math.random() * 60}%`,
                            left: `${60 + Math.random() * 30}%`,
                            background:
                              'radial-gradient(circle, rgba(255,200,100,0.8) 0%, transparent 70%)',
                            boxShadow: '0 0 3px rgba(255,200,100,0.8)',
                          }}
                          animate={{
                            opacity: [0.3, 0.8, 0.3],
                          }}
                          transition={{
                            duration: 1 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                          }}
                        />
                      ))}
                    </div>

                    {/* Shimmer/Light Sweep */}
                    <motion.div
                      animate={{
                        x: ['-200%', '200%'],
                        opacity: [0, 0.6, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        repeatDelay: 3,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      style={{ width: '40%' }}
                    />

                    {/* Atmospheric Haze on edges */}
                    <div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-black/30"
                      style={{
                        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.3)',
                      }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Floating Icons Around Globe - Evenly Distributed */}
              {[
                { icon: '♻️', angle: 0, label: 'Recycle' },
                { icon: '🌱', angle: 90, label: 'Green' },
                { icon: '🌍', angle: 180, label: 'Earth' },
                { icon: '✨', angle: 270, label: 'Clean' },
              ].map((item, index) => {
                const radius = 170;
                const x = Math.cos((item.angle * Math.PI) / 180) * radius;
                const y = Math.sin((item.angle * Math.PI) / 180) * radius;

                return (
                  <div
                    key={index}
                    className="absolute"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.3, boxShadow: '0 0 30px rgba(6, 182, 212, 0.8)' }}
                      animate={{
                        scale: [1, 1.15, 1],
                        y: [0, -10, 0],
                      }}
                      transition={{
                        scale: {
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.5,
                        },
                        y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 },
                      }}
                      className="w-16 h-16 bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-cyan-400/50 shadow-2xl shadow-cyan-500/40 cursor-pointer"
                      style={{
                        boxShadow:
                          '0 8px 32px rgba(6, 182, 212, 0.4), inset 0 2px 8px rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <span className="text-3xl">{item.icon}</span>
                    </motion.div>
                  </div>
                );
              })}

              {/* Orbiting satellites/particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`satellite-${i}`}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0"
                >
                  <div
                    className="absolute top-0 left-1/2 w-2 h-2 bg-cyan-300 rounded-full shadow-lg shadow-cyan-300/50"
                    style={{ transform: `translateX(-50%) translateY(-${20 + i * 10}px)` }}
                  ></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ModernHeroSection;
