'use client';
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { trackPhoneClick, trackButtonClick, trackEmailClick } from '@/src/lib/analytics.ts';
import useHeavyReady from '@/src/hooks/useHeavyReady';

// Shown while the 3D mascot is loading, and on phones until the visitor first touches the page
const MascotPlaceholder = () => (
  <span className="flex h-full w-full items-center justify-center text-primary">
    <Bot className="h-9 w-9" strokeWidth={1.75} />
  </span>
);

const RobotMascot = dynamic(() => import('../Mascot/RobotMascot'), {
  ssr: false,
  loading: MascotPlaceholder,
});

const MASCOT_NAME = 'Bot Bảo Long';

// Canned answers, built only from information already published on the site.
const QUICK_QUESTIONS = [
  {
    q: 'Bên mình thu mua gì?',
    a: 'Bảo Long Scrap thu mua phế liệu và cung cấp dịch vụ tiêu hủy tài liệu bảo mật, với giá cao và thanh toán nhanh, minh bạch.',
  },
  {
    q: 'Có thu gom tận nơi không?',
    a: 'Có! Đội ngũ thu gom tận nơi miễn phí. Bạn chỉ cần gọi hotline 087.678.9252 để hẹn lịch.',
  },
  {
    q: 'Làm sao để nhận báo giá?',
    a: 'Gọi 087.678.9252 hoặc nhắn Zalo cho tụi mình để được tư vấn và báo giá miễn phí nhé.',
  },
  {
    q: 'Địa chỉ ở đâu?',
    a: 'A17-36A Khu Nam An Hòa, Phường Rạch Giá, Tỉnh An Giang.',
  },
];

const GREETING = `Xin chào! Mình là ${MASCOT_NAME}. Bạn cần bán phế liệu hay tiêu hủy tài liệu?`;

const ContactChatWidget = () => {
  const pathname = usePathname();
  const mascotReady = useHeavyReady();
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [mood, setMood] = useState('idle');
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }]);
  const [typing, setTyping] = useState(false);
  const logRef = useRef(null);

  // Greet once after a few seconds, waving
  useEffect(() => {
    const show = setTimeout(() => {
      setBubble(true);
      setMood('wave');
    }, 4000);
    const calm = setTimeout(() => setMood('idle'), 7000);
    const hide = setTimeout(() => setBubble(false), 12000);
    return () => [show, calm, hide].forEach(clearTimeout);
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (pathname?.startsWith('/admin')) return null;

  const toggle = () => {
    setOpen((o) => !o);
    setBubble(false);
    setMood('happy');
    setTimeout(() => setMood('idle'), 1000);
  };

  const ask = ({ q, a }) => {
    if (typing) return;
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setTyping(true);
    setMood('wave');
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: a }]);
      setTyping(false);
      setMood('idle');
    }, 700);
    trackButtonClick('mascot_quick_question', { question: q });
  };

  const asked = new Set(messages.filter((m) => m.from === 'user').map((m) => m.text));

  return (
    // Bottom-left on phones/tablets; from lg the hero CTAs sit bottom-left, so move above the scroll-to-top button
    <div className="fixed bottom-3 left-2 z-50 origin-bottom-left scale-75 sm:bottom-5 sm:left-6 sm:scale-100 lg:bottom-24 lg:left-auto lg:right-6 lg:origin-bottom-right">
      <AnimatePresence>
        {open && (
          <motion.div
            id="mascot-panel"
            role="dialog"
            aria-label={`Trò chuyện với ${MASCOT_NAME}`}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="glass absolute bottom-[8.5rem] left-0 flex origin-bottom-left lg:left-auto lg:right-0 lg:origin-bottom-right w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden !bg-[hsl(var(--background)/0.85)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-jakarta font-bold text-foreground">{MASCOT_NAME}</p>
                <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  Phục vụ & Báo giá 24/7
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div ref={logRef} className="max-h-72 space-y-3 overflow-y-auto px-5 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={
                    m.from === 'bot'
                      ? 'mr-8 rounded-2xl rounded-tl-sm border border-primary/20 bg-primary/10 px-4 py-2.5 text-sm text-foreground'
                      : 'ml-8 rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-right text-sm font-medium text-primary-foreground'
                  }
                >
                  {m.text}
                </motion.p>
              ))}
              {typing && (
                <span className="mr-8 inline-flex gap-1 rounded-2xl rounded-tl-sm border border-primary/20 bg-primary/10 px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                      style={{ animationDelay: `${d * 120}ms` }}
                    />
                  ))}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 px-5 pb-4">
              {QUICK_QUESTIONS.filter((item) => !asked.has(item.q)).map((item) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => ask(item)}
                  className="rounded-full border border-primary/30 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  {item.q}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-white/10 p-3">
              <a
                href="tel:0876789252"
                onClick={() => trackPhoneClick('+84876789252', 'contact_widget')}
                className="btn btn-primary !rounded-2xl !px-2 !py-2.5 text-xs"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Gọi
              </a>
              <a
                href="https://zalo.me/0876789252"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackButtonClick('zalo_clicked', { source: 'contact_widget' })}
                className="btn btn-outline !rounded-2xl !px-2 !py-2.5 text-xs"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Zalo
              </a>
              <a
                href="mailto:info@baolongscrap.vn"
                onClick={() => trackEmailClick('info@baolongscrap.vn', 'contact_widget')}
                className="btn btn-outline !rounded-2xl !px-2 !py-2.5 text-xs"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bubble && !open && (
          <motion.button
            type="button"
            onClick={toggle}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass absolute bottom-[7.5rem] left-2 w-60 rounded-2xl rounded-bl-sm lg:left-auto lg:right-2 lg:rounded-bl-2xl lg:rounded-br-sm px-4 py-3 text-left text-sm text-foreground"
          >
            {GREETING}
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={toggle}
        onHoverStart={() => !open && setMood('wave')}
        onHoverEnd={() => setMood('idle')}
        whileTap={{ scale: 0.92 }}
        aria-label={open ? `Đóng ${MASCOT_NAME}` : `Mở ${MASCOT_NAME} để được tư vấn`}
        aria-expanded={open}
        aria-controls="mascot-panel"
        className="group relative flex h-28 w-28 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Neon pedestal */}
        <span className="absolute bottom-1 h-5 w-20 rounded-[50%] bg-primary/40 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-primary/60" />
        <span className="absolute bottom-2 h-2 w-16 rounded-[50%] border border-primary/60" />
        {mascotReady ? <RobotMascot mood={mood} size={112} /> : <MascotPlaceholder />}
      </motion.button>
    </div>
  );
};

export default ContactChatWidget;
