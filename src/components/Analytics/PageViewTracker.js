'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView } from '@/src/lib/analytics.ts';

// Get GA ID from environment (must be NEXT_PUBLIC_ to be available in client)
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * PageViewTracker Component
 *
 * Automatically tracks page views in Next.js App Router
 * Triggers on route changes (pathname or search params)
 */
export default function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Only track if GA is loaded and we have a measurement ID
    if (!GA_ID || typeof window === 'undefined' || !window.gtag) {
      return; // Exit if no GA ID configured or not in browser
    }

    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    const title = document.title || 'Bảo Long Scrap';

    // Track page view
    trackPageView(url, title);

    // Also send to GA4 config for better tracking
    window.gtag('config', GA_ID, {
      page_path: url,
      page_title: title,
    });
  }, [pathname, searchParams]);

  return null; // This component doesn't render anything
}
