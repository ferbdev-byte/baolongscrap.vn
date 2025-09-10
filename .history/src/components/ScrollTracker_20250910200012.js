'use client'
import { useEffect } from 'react';
import { trackEvent } from '@/src/utils/localAnalytics';

const ScrollTracker = () => {
  useEffect(() => {
    let scrollDepthMarks = new Set();
    let maxScroll = 0;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      
      // Track max scroll
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
      }

      // Track scroll depth milestones
      [25, 50, 75, 90].forEach(milestone => {
        if (scrollPercent >= milestone && !scrollDepthMarks.has(milestone)) {
          scrollDepthMarks.add(milestone);
          trackEvent('scroll_depth', {
            percentage: milestone,
            page: window.location.pathname
          });
        }
      });
    };

    const throttledScroll = throttle(handleScroll, 500);
    window.addEventListener('scroll', throttledScroll);

    // Track when user leaves page
    const handleBeforeUnload = () => {
      trackEvent('max_scroll_depth', {
        percentage: maxScroll,
        page: window.location.pathname
      });
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return null;
};

// Throttle utility
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

export default ScrollTracker;
