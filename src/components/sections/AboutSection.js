'use client';
import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Link from 'next/link';
import { Droplets, Globe2, Leaf, Phone, Recycle, ShieldCheck, Sprout, Zap } from 'lucide-react';

const AboutSection = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Act locally, impact globally';
  const controls = useAnimation();

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, []);

  const tags = [
    { icon: Leaf, text: 'Hạn chế ô nhiễm', color: 'from-emerald-500 to-green-500' },
    { icon: Recycle, text: 'Tiết kiệm tài nguyên', color: 'from-primary to-primary-hover' },
    { icon: ShieldCheck, text: 'Bảo vệ môi trường', color: 'from-primary to-primary-hover' },
    { icon: Sprout, text: 'Tương lai bền vững', color: 'from-teal-500 to-emerald-500' },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -20, scale: 0.8 },
    show: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section className="relative py-20 px-6 overflow-hidden bg-transparent">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - 3D Environment Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center order-2 lg:order-1"
          >
            <div className="relative w-full max-w-2xl aspect-square">
              {/* Central Recycling Hub */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-20 flex items-center justify-center"
              >
                {/* Main Circle */}
                <div className="relative w-full h-full">
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-primary-hover/20 to-primary-hover/20 backdrop-blur-sm border-2 border-primary/30"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(6, 182, 212, 0.3)',
                        '0 0 60px rgba(6, 182, 212, 0.6)',
                        '0 0 20px rgba(6, 182, 212, 0.3)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {/* Center Icon - Larger and more prominent */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{
                          rotate: -360,
                          scale: [1, 1.15, 1],
                        }}
                        transition={{
                          rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                          scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                        }}
                        className="text-primary drop-shadow-[0_0_30px_hsl(var(--primary)/0.6)]"
                      >
                        <Recycle className="h-32 w-32" strokeWidth={1.25} aria-hidden="true" />
                      </motion.div>
                      {/* Pulse rings around center */}
                      <motion.div
                        animate={{
                          scale: [1, 1.8, 1],
                          opacity: [0.6, 0, 0.6],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                        className="absolute w-32 h-32 rounded-full border-4 border-primary/80"
                      />
                      <motion.div
                        animate={{
                          scale: [1, 2.2, 1],
                          opacity: [0.4, 0, 0.4],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeOut',
                          delay: 1,
                        }}
                        className="absolute w-32 h-32 rounded-full border-4 border-emerald-400/80"
                      />
                    </div>

                    {/* Inner rings */}
                    <motion.div
                      className="absolute inset-4 rounded-full border border-primary/20"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.div
                      className="absolute inset-8 rounded-full border border-primary/20"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                </div>
              </motion.div>

              {/* Orbiting Elements - Environment Icons - Fixed positions like homepage */}
              {[
                { icon: Globe2, angle: 0, color: 'cyan' },
                { icon: Sprout, angle: 60, color: 'emerald' },
                { icon: Droplets, angle: 120, color: 'blue' },
                { icon: Leaf, angle: 180, color: 'teal' },
                { icon: Zap, angle: 240, color: 'purple' },
                { icon: Sprout, angle: 300, color: 'green' },
              ].map((element, index) => {
                const radius = 180;
                const x = Math.cos((element.angle * Math.PI) / 180) * radius;
                const y = Math.sin((element.angle * Math.PI) / 180) * radius;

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
                      whileHover={{
                        scale: 1.4,
                        boxShadow: `0 0 40px rgba(6, 182, 212, 1)`,
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                        y: [0, -8, 0],
                      }}
                      transition={{
                        scale: {
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.4,
                        },
                        y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 },
                      }}
                      className={`w-18 h-18 bg-gradient-to-br from-card/90 via-background/95 to-black/90 backdrop-blur-md rounded-full flex items-center justify-center border-3 border-primary/50 shadow-2xl shadow-primary/30 cursor-pointer`}
                      style={{
                        boxShadow: `0 8px 32px hsl(145 100% 62% / 0.35), inset 0 2px 8px rgba(255, 255, 255, 0.1)`,
                      }}
                    >
                      <element.icon className="h-7 w-7 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    </motion.div>
                  </div>
                );
              })}

              {/* Floating Particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-2 h-2 bg-primary/60 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.2, 0.8, 0.2],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}

              {/* Outer Glow Rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/20"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-primary/20"
                animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white space-y-8 order-1 lg:order-2"
          >
            {/* Section Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-sm text-primary font-medium">Giới Thiệu</span>
            </motion.div>

            {/* Main Title with Typewriter Effect */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight min-h-[120px]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-hover to-primary-hover">
                  {typedText}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-primary"
                >
                  |
                </motion.span>
              </h2>

              {/* Animated Gradient Line */}
              <motion.div
                className="relative h-1.5 bg-gradient-to-r from-primary via-primary-hover to-primary-hover rounded-full overflow-hidden"
                initial={{ width: 0 }}
                whileInView={{ width: '70%' }}
                viewport={{ once: true }}
                transition={{ delay: 2.5, duration: 1.2, ease: 'easeOut' }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
                />
              </motion.div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed"
            >
              <span className="text-primary font-semibold">Bảo Long Scrap</span> là đơn vị tiên
              phong trong lĩnh vực thu mua phế liệu và tiêu hủy tài liệu tại An Giang. Chúng tôi cam
              kết mang đến dịch vụ chuyên nghiệp, an toàn và thân thiện với môi trường, góp phần xây
              dựng một tương lai bền vững cho thế hệ mai sau.
            </motion.p>

            {/* Tags with Enhanced Stagger Animation */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-4"
            >
              {tags.map((tag, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{
                    scale: 1.08,
                    borderColor: 'rgba(6, 182, 212, 1)',
                    boxShadow:
                      '0 0 30px rgba(6, 182, 212, 0.8), 0 0 60px rgba(6, 182, 212, 0.4), inset 0 0 15px rgba(6, 182, 212, 0.3)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-6 py-3.5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-md rounded-2xl border-2 border-slate-700/50 cursor-pointer transition-all duration-300 overflow-hidden"
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${tag.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  {/* Hover Shimmer Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-hover/20 to-transparent"
                    initial={{ x: '-100%', opacity: 0 }}
                    whileHover={{ x: '100%', opacity: 1 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                  />

                  <div className="relative flex items-center gap-3">
                    <motion.span
                      className="text-2xl"
                      whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      <tag.icon className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    </motion.span>
                    <span className="text-sm font-semibold text-foreground/90 group-hover:text-primary transition-colors duration-300">
                      {tag.text}
                    </span>
                  </div>

                  {/* Corner Glow */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-primary/0 group-hover:bg-primary/20 rounded-bl-full transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 bg-primary/0 group-hover:bg-primary/20 rounded-tr-full transition-all duration-300" />
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons with Advanced Hover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary-hover text-white font-bold rounded-xl overflow-hidden shadow-lg shadow-primary/50 transition-all duration-300"
                >
                  {/* Sliding Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    Tìm Hiểu Thêm
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.button>
              </Link>

              <Link href="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(6, 182, 212, 0.6)',
                    borderColor: 'rgba(6, 182, 212, 1)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 bg-transparent border-2 border-primary/50 text-primary font-bold rounded-xl overflow-hidden backdrop-blur-sm transition-all duration-300"
                >
                  {/* Hover Fill Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/0 to-primary-hover/0"
                    whileHover={{
                      background:
                        'linear-gradient(to right, rgba(6, 182, 212, 0.1), rgba(37, 99, 235, 0.1))',
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2"><Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> Liên Hệ Ngay</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-700/50"
            >
              {[
                { value: '15+', label: 'Năm kinh nghiệm' },
                { value: '500+', label: 'Tấn phế liệu/năm' },
                { value: '1000+', label: 'Khách hàng' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="text-center"
                >
                  <motion.div
                    className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover mb-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
