'use client';

import { useEffect } from 'react';
import { trackWebVital } from '@/src/lib/analytics';

/**
 * WebVitalsTracker Component
 *
 * Tracks Core Web Vitals (CLS, FID, LCP, FCP, TTFB) and sends to Google Analytics
 * Helps monitor real user performance metrics
 */
export default function WebVitalsTracker() {
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    // Dynamically import web-vitals to reduce bundle size
    import('web-vitals')
      .then(webVitals => {
        const safeCall = (fn, arg) => {
          if (typeof fn === 'function') {
            try {
              fn(arg);
            } catch (e) {}
          }
        };

        // Track Core Web Vitals (compatible with web-vitals v2 to v5)
        safeCall(onCLS, trackWebVital); // Cumulative Layout Shift
        safeCall(onINP, trackWebVital); // Interaction to Next Paint (v3+)
        if (typeof onINP !== 'function') {
          safeCall(onFID, trackWebVital); // First Input Delay (v2 fallback)
        }
        safeCall(onLCP, trackWebVital); // Largest Contentful Paint
        safeCall(onFCP, trackWebVital); // First Contentful Paint
        safeCall(onTTFB, trackWebVital); // Time to First Byte
      })
      .catch(() => {
        // web-vitals not available — silently skip
      });
  }, []);

  return null;
}
