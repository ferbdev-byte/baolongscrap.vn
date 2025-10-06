'use client';

import { useState, useEffect } from 'react';
import { Eye, TrendingUp } from 'lucide-react';

/**
 * ViewCounter Component
 * Displays view count and automatically tracks views
 */
export default function ViewCounter({ slug, title }) {
  const [views, setViews] = useState({ total_views: 0, unique_views: 0 });
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    if (!slug) return;

    // Get or create session ID for anonymous users
    let sessionId = localStorage.getItem('blog_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      localStorage.setItem('blog_session_id', sessionId);
    }

    // Track view
    const trackView = async () => {
      try {
        setIsTracking(true);
        const response = await fetch(`/api/blogs/${slug}/view`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });

        const data = await response.json();
        if (data.success && data.analytics) {
          setViews(data.analytics);
        }
      } catch (error) {
        console.error('Error tracking view:', error);
      } finally {
        setIsTracking(false);
      }
    };

    // Fetch current views
    const fetchViews = async () => {
      try {
        const response = await fetch(`/api/blogs/${slug}/view`);
        const data = await response.json();
        if (data.success && data.views) {
          setViews(data.views);
        }
      } catch (error) {
        console.error('Error fetching views:', error);
      }
    };

    // Track view on mount
    trackView();

    // Also update blog analytics metadata (admin API)
    if (title) {
      fetch(`/api/blogs/${slug}/analytics`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      }).catch(console.error);
    }

    // Refresh views every 30 seconds (for real-time updates)
    const interval = setInterval(fetchViews, 30000);

    return () => clearInterval(interval);
  }, [slug, title]);

  return (
    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
      <div className="flex items-center gap-1.5">
        <Eye className="w-4 h-4" />
        <span className="text-sm font-medium">{views.total_views.toLocaleString()}</span>
        <span className="text-xs hidden sm:inline">lượt xem</span>
      </div>

      {views.unique_views > 0 && (
        <div className="flex items-center gap-1.5 text-xs opacity-75">
          <TrendingUp className="w-3 h-3" />
          <span>{views.unique_views.toLocaleString()} độc giả</span>
        </div>
      )}
    </div>
  );
}
