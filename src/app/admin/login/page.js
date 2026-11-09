'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/src/lib/supabase/client';
import {
  ArrowLeft,
  AtSign,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react';
import { trackEvent } from '@/src/lib/analytics.ts';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

const LoginScene = dynamic(() => import('@/src/components/admin/LoginScene'), { ssr: false });

// Only same-site admin paths; blocks open redirects like ?redirectTo=https://evil.example
function safeRedirect(value) {
  if (!value || !value.startsWith('/admin') || value.startsWith('//')) return '/admin';
  return value;
}

const INPUT =
  'block w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-11 font-medium text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-60';

const ease = [0.22, 1, 0.36, 1];

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get('redirectTo'));
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sceneStatus, setSceneStatus] = useState('idle');

  const handleLogin = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSceneStatus('loading');

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      trackEvent('admin_login', { status: 'success' });
      setSceneStatus('success');
      // Let the camera dive play before leaving
      setTimeout(() => {
        router.push(redirectTo);
        router.refresh();
      }, 700);
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
      setSceneStatus('error');
      trackEvent('admin_login', { status: 'failed', error: err.message });
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden font-jakarta">
      {/* 3D scene fills the screen; on desktop it sits behind the left half */}
      <div className="absolute inset-0 lg:right-[42%]">
        <LoginScene status={sceneStatus} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background lg:block" />
      </div>
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex w-full">
        {/* Brand side */}
        <div className="hidden w-[58%] flex-col justify-between p-12 lg:flex">
          <Link
            href="/"
            className="inline-flex w-max items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Quay lại trang chủ
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="max-w-md space-y-5"
          >
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Control Center
            </span>
            <h1 className="font-jakarta text-5xl font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground">
              Hệ thống Quản trị
              <span className="text-gradient glow-text block">Bảo Long Scrap</span>
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Quản lý toàn bộ quy trình thu gom, tái chế và cung cấp trải nghiệm số tốt nhất cho
              khách hàng B2B của bạn.
            </p>
          </motion.div>

          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Bao Long Scrap</span>
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span className="flex items-center gap-1.5">
              <LockKeyhole className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
              Bảo mật bởi Supabase Auth
            </span>
          </div>
        </div>

        {/* Form side */}
        <div className="flex w-full items-center justify-center p-5 sm:p-12 lg:w-[42%]">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={
              sceneStatus === 'error'
                ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -6, 6, 0] }
                : { opacity: 1, y: 0, scale: 1, x: 0 }
            }
            transition={{ duration: sceneStatus === 'error' ? 0.45 : 0.7, ease }}
            className="glass relative w-full max-w-md overflow-hidden !bg-[hsl(var(--background)/0.7)] p-8 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/25 blur-[80px]" />

            <Link
              href="/"
              className="relative mb-8 flex w-max items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground lg:hidden"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Quay lại
            </Link>

            <div className="relative mb-8">
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--glow)]">
                <KeyRound className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h2 className="mb-2 font-jakarta text-3xl font-bold tracking-tight text-foreground">
                Đăng nhập
              </h2>
              <p className="text-muted-foreground">
                Vui lòng nhập thông tin để truy cập không gian làm việc.
              </p>
            </div>

            <form onSubmit={handleLogin} className="relative space-y-5">
              <AnimatePresence>
                {error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-3 overflow-hidden rounded-2xl border border-destructive/40 bg-destructive/10 p-4"
                  >
                    <TriangleAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" strokeWidth={1.75} />
                    <p className="text-sm font-medium text-destructive">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-foreground/85">
                  Email quản trị
                </label>
                <div className="group relative">
                  <AtSign
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
                    strokeWidth={1.75}
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className={`${INPUT} pr-4`}
                    placeholder="admin@baolongscrap.vn"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-foreground/85">
                  Mật khẩu
                </label>
                <div className="group relative">
                  <LockKeyhole
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
                    strokeWidth={1.75}
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    className={`${INPUT} pr-12`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" strokeWidth={1.75} />
                    ) : (
                      <Eye className="h-5 w-5" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? (
                  <>
                    <LoaderCircle className="h-5 w-5 animate-spin" strokeWidth={1.75} />
                    {sceneStatus === 'success' ? 'Đang vào hệ thống...' : 'Đang xác thực...'}
                  </>
                ) : (
                  <>
                    Đăng nhập hệ thống
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                Quên mật khẩu? Liên hệ quản trị viên để được đặt lại.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
