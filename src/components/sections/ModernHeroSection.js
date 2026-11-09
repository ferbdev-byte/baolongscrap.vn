'use client';
import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PhoneCall, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import dynamic from 'next/dynamic';
import OptimizedImage from '../Shared/OptimizedImage';

const LivingPhoto = dynamic(() => import('../Three/LivingPhoto'), { ssr: false });

const FEATURES = ['Giá cao nhất', 'Thu gom miễn phí', 'Thanh toán nhanh', 'Bảo mật 100%'];

const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, ease, delay },
});

const ModernHeroSection = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80]);
  const imageRotate = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -4]);

  return (
    <section className="relative flex min-h-[calc(100vh-6rem)] items-center overflow-hidden pb-20 pt-8 lg:pt-12">
      <div className="grid-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="flex flex-col items-start space-y-8 lg:col-span-7">
            <motion.span className="eyebrow" {...fadeUp(0)}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Uy tín #1 tại An Giang
            </motion.span>

            <h1 className="heading-xl">
              <motion.span className="block" {...fadeUp(0.1)}>
                Thu Mua Phế Liệu &
              </motion.span>
              <motion.span className="text-gradient glow-text block pb-2" {...fadeUp(0.25)}>
                Tiêu Hủy Tài Liệu Giá Cao
              </motion.span>
            </h1>

            <motion.p className="lead max-w-xl" {...fadeUp(0.4)}>
              Dịch vụ thu gom tận nơi, thanh toán nhanh chóng, minh bạch. Cam kết xanh - sạch - uy
              tín.
            </motion.p>

            <motion.ul className="flex flex-wrap gap-2" {...fadeUp(0.5)}>
              {FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/90 backdrop-blur-md"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center"
              {...fadeUp(0.6)}
            >
              <Link href="tel:0876789252" className="btn btn-cta btn-lg">
                <PhoneCall className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Gọi ngay: 087.678.9252
              </Link>
              <Link href="/contact" className="btn btn-outline btn-lg group">
                Tư Vấn Miễn Phí
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
            style={{ y: imageY, rotate: imageRotate }}
            className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none"
          >
            {/* Neon halo */}
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/30 via-transparent to-[hsl(var(--neon-2)/0.25)] blur-2xl" />

            <div className="glass relative aspect-[4/5] w-full overflow-hidden p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius)-0.5rem)]">
                <OptimizedImage
                  src="/hero-image.webp"
                  alt="Xe tải thu gom phế liệu chuyên nghiệp"
                  fill
                  className="object-cover"
                />
                <LivingPhoto src="/hero-image.webp" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.8 }}
              className="glass absolute -left-4 bottom-10 flex items-center gap-4 p-4 sm:-left-10"
            >
              <span className="flex h-12 w-12 animate-float items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--glow)]">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-bold text-foreground">ISO 14001</p>
                <p className="text-sm text-muted-foreground">Chuẩn Môi Trường</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

export default ModernHeroSection;
