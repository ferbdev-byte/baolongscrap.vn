'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

/**
 * LikeButton Component
 * Toggle like for a blog post
 */
export default function LikeButton({ slug }) {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');

  useEffect(() => {
    if (!slug) return;

    // Get or create session ID
    let sid = localStorage.getItem('blog_session_id');
    if (!sid) {
      sid = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      localStorage.setItem('blog_session_id', sid);
    }
    setSessionId(sid);

    // Fetch current like status
    const fetchLikeStatus = async () => {
      try {
        const response = await fetch(`/api/blogs/${slug}/like?sessionId=${sid}`);
        const data = await response.json();
        if (data.success) {
          setLikes(data.total_likes);
          setIsLiked(data.is_liked);
        }
      } catch (error) {
        console.error('Error fetching like status:', error);
      }
    };

    fetchLikeStatus();
  }, [slug]);

  const handleLike = async () => {
    if (isLoading || !sessionId) return;

    setIsLoading(true);
    const previousLiked = isLiked;
    const previousLikes = likes;

    // Optimistic update
    setIsLiked(!isLiked);
    setLikes(prev => (isLiked ? prev - 1 : prev + 1));

    try {
      const response = await fetch(`/api/blogs/${slug}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();
      if (data.success) {
        setLikes(data.total_likes);
        setIsLiked(data.liked);
      } else {
        // Revert on error
        setIsLiked(previousLiked);
        setLikes(previousLikes);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      // Revert on error
      setIsLiked(previousLiked);
      setLikes(previousLikes);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={isLoading}
      className={`group flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-md transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${isLiked ? "border-primary bg-primary text-primary-foreground shadow-[var(--glow)]" : "border-white/10 bg-white/5 text-foreground hover:border-primary/60 hover:text-primary"}`}
      title={isLiked ? 'Bỏ thích' : 'Thích bài viết này'}
    >
      <Heart
        className={`
          w-5 h-5 transition-all duration-300
          ${isLiked ? 'fill-current scale-110' : 'group-hover:scale-110'}
        `}
      />
      <span className="font-mono">{likes.toLocaleString()}</span>
      <span className="text-xs hidden sm:inline">{isLiked ? 'Đã thích' : 'Thích'}</span>
    </button>
  );
}
