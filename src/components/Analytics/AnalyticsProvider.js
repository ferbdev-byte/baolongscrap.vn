'use client';

import { useEffect, useState } from 'react';
import PageViewTracker from './PageViewTracker';
import WebVitalsTracker from './WebVitalsTracker';
import CookieConsent from './CookieConsent';

/**
 * AnalyticsProvider Component
 *
 * Client-only wrapper for all analytics components
 * Prevents SSR issues with dynamic imports
 */
export default function AnalyticsProvider({ measurementId }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render on server
  if (!mounted || !measurementId) {
    return null;
  }

  return (
    <>
      <PageViewTracker />
      <WebVitalsTracker />
      <CookieConsent />
    </>
  );
}
