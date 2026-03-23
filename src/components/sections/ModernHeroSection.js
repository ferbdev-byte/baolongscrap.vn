'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import TypingEffect from '../Shared/TypingEffect';
import { Rocket, Zap, ShieldCheck, TrendingUp, BookOpen, Recycle, Leaf, Globe2, Sparkles } from 'lucide-react';

const ModernHeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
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
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-4">
                <TypingEffect
                  text="Bảo Long Scrap"
                  speed={60}
                  className="block"
                  showCursor={true}
                  textClassName="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400"
                />
              </h1>
            </motion.div>

            {/* Slogan */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-2xl text-slate-300 leading-relaxed max-w-xl"
            >
              Đơn vị thu mua phế liệu và tiêu hủy tài liệu hàng đầu tại{' '}
              <span className="text-cyan-400 font-semibold">Kiên Giang</span>
              <br />
              <span className="text-emerald-400 font-medium">Xanh – Sạch – Uy tín</span>
            </motion.p>

            {/* Service Features */}
            {/* Service Features - Premium 2x2 Grid on Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-2.5 sm:gap-4"
            >
              {[
                { icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" strokeWidth={1.5} />, text: 'Giá cao nhất' },
                { icon: <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" strokeWidth={1.5} />, text: 'Thu gom miễn phí' },
                { icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400" strokeWidth={1.5} />, text: 'Thanh toán nhanh' },
                { icon: <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-400" strokeWidth={1.5} />, text: 'Bảo mật 100%' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.15)' }}
                  className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-3 px-2 py-3 sm:p-4 bg-slate-800/40 backdrop-blur-sm rounded-xl border border-white/5 transition-all duration-300 text-center sm:text-left hover:border-cyan-500/30 group shadow-lg shadow-black/20"
                >
                  <span className="flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 drop-shadow-md">{feature.icon}</span>
                  <span className="text-[11px] sm:text-sm font-medium text-slate-300 tracking-wide group-hover:text-white transition-colors">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons & Contact Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 w-full mt-6"
            >
              {/* Buttons Row - Side by side on mobile */}
              <div className="flex flex-row gap-3 w-full max-w-md sm:max-w-none">
                <Link href="/contact" className="w-1/2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-full px-2 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 group overflow-hidden relative"
                  >
                    {/* Glossy overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-sm sm:text-base whitespace-nowrap">Liên Hệ Ngay</span>
                    <motion.span
                      className="text-sm sm:text-base hidden xs:inline-block"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.button>
                </Link>

                <Link href="/about" className="w-1/2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-full px-2 sm:px-6 py-3.5 sm:py-4 bg-slate-800/80 backdrop-blur-sm border border-cyan-500/30 text-slate-200 font-bold rounded-xl hover:bg-slate-700/80 hover:text-white hover:border-cyan-400/50 transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 group"
                  >
                    <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors hidden xs:inline-block">
                      <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm sm:text-base whitespace-nowrap">Tìm Hiểu Thêm</span>
                  </motion.button>
                </Link>
              </div>

              {/* Quick Contact Box - Sleek banner */}
              <div className="w-full max-w-md sm:max-w-[calc(100%-0.5rem)]">
                <Link href="tel:0876789252" className="block w-full">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-r from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-xl hover:bg-cyan-900/20 hover:border-cyan-500/30 transition-all duration-300 group cursor-pointer w-full box-border relative overflow-hidden"
                  >
                    {/* subtle light sweep effect */}
                    <div className="absolute -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-shine"></div>
                    
                    <div className="flex items-center gap-3 sm:gap-4 relative z-10 w-full">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center text-xl group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all shadow-inner border border-cyan-500/20 flex-shrink-0">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
                        </svg>
                      </div>
                      <div className="flex-1 flex flex-row items-center justify-between">
                        <div className="flex flex-col justify-center">
                          <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Hotline 24/7</p>
                          <p className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-200 group-hover:from-cyan-300 group-hover:to-cyan-400 transition-all leading-none">087.678.9252</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-700/30 flex items-center justify-center text-slate-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-all border border-slate-600/30 group-hover:border-cyan-500/30">
                          <svg className="w-4 h-4 transform group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Earth Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center mt-12 lg:mt-0"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-sm lg:max-w-md aspect-square">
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
                    <div
                      className="absolute w-24 h-24 rounded-full"
                      style={{
                        top: '25%',
                        left: '25%',
                        background:
                          'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 40%, transparent 70%)',
                      }}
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

                    {/* Continents Layer - Simplified to reduce repaint cost */}
                    <motion.div
                      className="absolute inset-0"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                      style={{ willChange: 'transform' }}
                    >
                      {/* North America-like */}
                      <div
                        className="absolute"
                        style={{ top: '15%', left: '15%', width: '28%', height: '35%' }}
                      >
                        <div className="relative w-full h-full">
                          <div className="absolute top-0 left-3 w-16 h-10 bg-emerald-800/80 rounded-tl-3xl rounded-br-2xl"></div>
                          <div className="absolute top-6 left-0 w-14 h-16 bg-emerald-700/80 rounded-bl-3xl"></div>
                          <div className="absolute top-12 right-2 w-10 h-8 bg-emerald-800/80 rounded-full"></div>
                        </div>
                      </div>

                      {/* South America-like */}
                      <div
                        className="absolute"
                        style={{ top: '35%', left: '22%', width: '18%', height: '30%' }}
                      >
                        <div className="w-10 h-20 bg-emerald-700/80 rounded-t-2xl rounded-bl-3xl"></div>
                        <div className="absolute bottom-2 left-2 w-8 h-6 bg-emerald-800/80 rounded-br-2xl"></div>
                      </div>

                      {/* Africa-like */}
                      <div
                        className="absolute"
                        style={{ top: '25%', left: '48%', width: '20%', height: '35%' }}
                      >
                        <div className="w-14 h-10 bg-emerald-800/80 rounded-t-3xl"></div>
                        <div className="absolute top-8 left-1 w-16 h-16 bg-emerald-700/80 rounded-2xl"></div>
                        <div className="absolute bottom-0 left-3 w-10 h-8 bg-emerald-800/80 rounded-b-2xl"></div>
                      </div>

                      {/* Europe-like */}
                      <div
                        className="absolute"
                        style={{ top: '18%', left: '52%', width: '15%', height: '15%' }}
                      >
                        <div className="w-12 h-8 bg-emerald-700/80 rounded-tr-2xl"></div>
                        <div className="absolute top-4 left-2 w-8 h-6 bg-emerald-800/80 rounded-bl-2xl"></div>
                      </div>

                      {/* Asia-like */}
                      <div
                        className="absolute"
                        style={{ top: '20%', left: '65%', width: '25%', height: '30%' }}
                      >
                        <div className="w-20 h-12 bg-emerald-800/80 rounded-t-3xl"></div>
                        <div className="absolute top-8 left-2 w-16 h-14 bg-emerald-700/80 rounded-2xl"></div>
                        <div className="absolute bottom-2 right-2 w-10 h-10 bg-emerald-800/80 rounded-full"></div>
                      </div>

                      {/* Australia-like */}
                      <div
                        className="absolute"
                        style={{ top: '60%', left: '75%', width: '15%', height: '12%' }}
                      >
                        <div className="w-12 h-10 bg-emerald-700/80 rounded-2xl"></div>
                      </div>

                      {/* Antarctica-like */}
                      <div className="absolute bottom-2 left-1/4 right-1/4 h-6">
                        <div className="w-full h-full bg-white/40 rounded-full"></div>
                      </div>
                    </motion.div>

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
              <div className="absolute inset-0 scale-[0.65] sm:scale-90 lg:scale-100 transform origin-center pointer-events-auto z-20">
              {[
                { icon: <Recycle className="w-8 h-8 text-emerald-400" strokeWidth={1.5} />, angle: 0, label: 'Recycle' },
                { icon: <Leaf className="w-8 h-8 text-green-400" strokeWidth={1.5} />, angle: 90, label: 'Green' },
                { icon: <Globe2 className="w-8 h-8 text-blue-400" strokeWidth={1.5} />, angle: 180, label: 'Earth' },
                { icon: <Sparkles className="w-8 h-8 text-amber-400" strokeWidth={1.5} />, angle: 270, label: 'Clean' },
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
                      <span className="flex items-center justify-center drop-shadow-md">{item.icon}</span>
                    </motion.div>
                  </div>
                );
              })}
              </div>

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
