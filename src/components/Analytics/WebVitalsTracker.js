'use client';

import { useEffect } from 'react';
import { trackWebVital } from '@/src/lib/analytics.ts';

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
    import('web-vitals').then(({ onCLS, onFID, onLCP, onFCP, onTTFB }) => {
      // Track Core Web Vitals
      onCLS(trackWebVital); // Cumulative Layout Shift
      onFID(trackWebVital); // First Input Delay
      onLCP(trackWebVital); // Largest Contentful Paint
      onFCP(trackWebVital); // First Contentful Paint
      onTTFB(trackWebVital); // Time to First Byte
    });
  }, []);

  return null;
}
