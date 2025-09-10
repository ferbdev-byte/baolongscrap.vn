'use client'
import { useEffect } from 'react';
import { trackPageView } from '@/src/utils/localAnalytics';

const AnalyticsTracker = () => {
  useEffect(() => {
    // Track initial page load
    if (typeof window !== 'undefined') {
      trackPageView(window.location.pathname, document.title);
    }
  }, []);

  return null;
};

export default AnalyticsTracker;
