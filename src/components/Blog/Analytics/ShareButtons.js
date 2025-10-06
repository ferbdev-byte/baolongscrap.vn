'use client';

import { Facebook, Twitter, Linkedin, Link2, MessageCircle } from 'lucide-react';
import { useState } from 'react';

/**
 * ShareButtons Component
 * Social media sharing buttons
 */
export default function ShareButtons({ slug, title, description }) {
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

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-600 dark:text-slate-400 font-medium mr-2">Chia sẻ:</span>

      {/* Facebook */}
      <button
        onClick={() => openShareWindow(shareLinks.facebook)}
        className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
        title="Chia sẻ lên Facebook"
      >
        <Facebook className="w-4 h-4" />
      </button>

      {/* Twitter */}
      <button
        onClick={() => openShareWindow(shareLinks.twitter)}
        className="p-2 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 hover:bg-sky-200 dark:hover:bg-sky-900/50 transition-colors"
        title="Chia sẻ lên Twitter"
      >
        <Twitter className="w-4 h-4" />
      </button>

      {/* LinkedIn */}
      <button
        onClick={() => openShareWindow(shareLinks.linkedin)}
        className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
        title="Chia sẻ lên LinkedIn"
      >
        <Linkedin className="w-4 h-4" />
      </button>

      {/* Zalo */}
      <button
        onClick={() => openShareWindow(shareLinks.zalo)}
        className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
        title="Chia sẻ qua Zalo"
      >
        <MessageCircle className="w-4 h-4" />
      </button>

      {/* Copy Link */}
      <button
        onClick={handleCopyLink}
        className={`
          p-2 rounded-lg transition-all duration-300
          ${
            copied
              ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }
        `}
        title={copied ? 'Đã sao chép!' : 'Sao chép link'}
      >
        <Link2 className={`w-4 h-4 ${copied ? 'animate-pulse' : ''}`} />
      </button>

      {copied && (
        <span className="text-xs text-green-600 dark:text-green-400 animate-fade-in">
          Đã sao chép!
        </span>
      )}
    </div>
  );
}
