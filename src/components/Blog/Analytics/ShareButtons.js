'use client';

import { Check, Facebook, Twitter, Linkedin, Link2, MessageCircle } from 'lucide-react';
import { useState } from 'react';

/**
 * ShareButtons Component
 * Social media sharing buttons
 */
export default function ShareButtons({ slug, title, description, vertical = false }) {
  const [copied, setCopied] = useState(false);

  const url = typeof window !== 'undefined' ? `${window.location.origin}/blogs/${slug}` : '';

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    zalo: `https://zalo.me/share?url=${encodeURIComponent(url)}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error copying link:', error);
    }
  };

  const openShareWindow = link => {
    if (typeof window !== 'undefined') {
      window.open(link, '_blank', 'width=600,height=400');
    }
  };

  const btn =
    'flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary';

  const items = [
    { label: 'Chia sẻ lên Facebook', Icon: Facebook, onClick: () => openShareWindow(shareLinks.facebook) },
    { label: 'Chia sẻ lên Twitter', Icon: Twitter, onClick: () => openShareWindow(shareLinks.twitter) },
    { label: 'Chia sẻ lên LinkedIn', Icon: Linkedin, onClick: () => openShareWindow(shareLinks.linkedin) },
    { label: 'Chia sẻ qua Zalo', Icon: MessageCircle, onClick: () => openShareWindow(shareLinks.zalo) },
  ];

  return (
    <div className={`flex items-center gap-2 ${vertical ? 'flex-col' : 'flex-wrap'}`}>
      <span
        className={`font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground ${
          vertical ? 'mb-1 [writing-mode:vertical-rl] rotate-180' : 'mr-1'
        }`}
      >
        Chia sẻ
      </span>

      {items.map(({ label, Icon, onClick }) => (
        <button key={label} type="button" onClick={onClick} className={btn} title={label} aria-label={label}>
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </button>
      ))}

      <button
        type="button"
        onClick={handleCopyLink}
        className={`${btn} ${copied ? '!border-primary !text-primary shadow-[var(--glow)]' : ''}`}
        title={copied ? 'Đã sao chép!' : 'Sao chép link'}
        aria-label={copied ? 'Đã sao chép link' : 'Sao chép link'}
      >
        {copied ? (
          <Check className="h-4 w-4" strokeWidth={1.75} />
        ) : (
          <Link2 className="h-4 w-4" strokeWidth={1.75} />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Đã sao chép link' : ''}
      </span>
    </div>
  );
}
