'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { Reveal, RevealItem } from '../UI/Reveal';
import { LOCAL_PAGES } from '@/src/data/localPages';

const SOCIALS = [
  {
    name: 'Facebook',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    name: 'LinkedIn',
    icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2z',
  },
  {
    name: 'YouTube',
    icon: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z',
  },
];

const NAV = [
  { href: '/', label: 'Trang Chủ' },
  { href: '/about', label: 'Giới Thiệu' },
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Tuyển Dụng' },
  { href: '/contact', label: 'Liên Hệ' },
  ...LOCAL_PAGES.map(page => ({ href: '/' + page.slug, label: page.footerLabel })),
];

const CONTACTS = [
  { Icon: Phone, label: 'Hotline', value: '0876 789 252', href: 'tel:0876789252' },
  { Icon: Mail, label: 'Email', value: 'info@baolongscrap.vn', href: 'mailto:info@baolongscrap.vn' },
  { Icon: MapPin, label: 'Địa Chỉ', value: 'A17-36A Khu Nam An Hòa, Rạch Giá, An Giang' },
  { Icon: Clock, label: 'Giờ làm việc', value: 'Thứ 2 - Thứ 7: 8:00 - 17:00' },
];

export default function ModernFooter() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
    );
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20 text-foreground">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <RevealItem className="glass flex flex-col justify-between gap-8 p-8 lg:col-span-5">
            <div className="space-y-5">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bảo Long Scrap
              </span>
              <p className="font-jakarta text-3xl font-bold leading-tight tracking-tight">
                Biến phế liệu thành{' '}
                <span className="text-gradient">giá trị bền vững.</span>
              </p>
              <p className="max-w-sm leading-relaxed text-muted-foreground">
                Đơn vị tiên phong cung cấp các giải pháp thu gom, xử lý, và tái chế phế liệu toàn
                diện, hướng tới một môi trường xanh và bền vững tại Đồng Bằng Sông Cửu Long.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-primary"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </RevealItem>

          {/* Contact + nav */}
          <RevealItem className="glass p-8 lg:col-span-4">
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Liên Hệ
            </h3>
            <ul className="space-y-5">
              {CONTACTS.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {label}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="font-medium text-foreground/90">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <nav aria-label="Liên kết chân trang" className="mt-8 flex flex-wrap gap-2">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </nav>
          </RevealItem>

          {/* Map */}
          <RevealItem className="glass relative min-h-[18rem] overflow-hidden p-2 lg:col-span-3">
            <div className="relative h-full min-h-[17rem] overflow-hidden rounded-[calc(var(--radius)-0.5rem)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d982.3653267542196!2d105.10262856962211!3d9.978699799382852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0b554b75f0c41%3A0xbd4d768eeec11fb3!2zQ8O0bmcgTHkgVE5ISCBC4bqjbyBMb25nIFNjcmFwIC0gUGjhur8gTGnhu4d1IC0gTnBY4butIGzDvSByw6FjIHRh4bqjaSB5IHThur8gLSBOZ3V5IGjhuqFpIC0gQ8O0bmcgTmdoaeG7h3A!5e0!3m2!1svi!2s!4v1708390865079!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Bảo Long Scrap"
                className="absolute inset-0 h-full w-full opacity-80 grayscale invert-[0.9] hue-rotate-180 transition-all duration-500 hover:opacity-100 hover:grayscale-0 hover:invert-0 hover:hue-rotate-0"
              />
            </div>
          </RevealItem>
        </Reveal>

        {/* Giant wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden pt-16">
          <p
            className="whitespace-nowrap text-center font-jakarta text-[18vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent lg:text-[13rem]"
            style={{ WebkitTextStroke: '1px hsl(var(--primary) / 0.35)' }}
          >
            BẢO LONG
          </p>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:px-6 md:flex-row lg:px-8">
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} CÔNG TY TNHH BẢO LONG SCRAP. Tất cả quyền được bảo
            lưu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-medium text-muted-foreground">
            <Link href="/chinh-sach-bao-mat" className="transition-colors hover:text-primary">
              Điều khoản & Bảo mật
            </Link>
            <span className="flex items-center gap-1.5 font-mono text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Cập nhật: {currentDate}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`btn btn-primary fixed bottom-8 right-8 z-50 !p-3.5 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-12 opacity-0'
        }`}
        aria-label="Cuộn lên đầu trang"
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </footer>
  );
}
