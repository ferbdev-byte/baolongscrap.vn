// Performance Monitoring Component
'use client';

import { useEffect } from 'react';

const PerformanceMonitor = () => {
  useEffect(() => {
    // Only run in production and on client side
    if (typeof window === 'undefined' || process.env.NODE_ENV !== 'production') {
      return;
    }

    // Core Web Vitals tracking
    const trackWebVital = metric => {
      // Send to analytics (Google Analytics 4)
      if (window.gtag) {
        window.gtag('event', metric.name, {
          event_category: 'Web Vitals',
          event_label: metric.id,
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          non_interaction: true,
        });
      }

      // Also log to console in development
      if (process.env.NODE_ENV === 'development') {
        console.log(`📊 ${metric.name}:`, Math.round(metric.value), 'ms');
      }
    };

    // Import web-vitals dynamically
    import('web-vitals')
      .then(({ onCLS, onFID, onFCP, onLCP, onTTFB }) => {
        onCLS(trackWebVital);
        onFID(trackWebVital);
        onFCP(trackWebVital);
        onLCP(trackWebVital);
        onTTFB(trackWebVital);
      })
      .catch(() => {
        // web-vitals not available, fallback to basic performance monitoring
        console.log('📊 Basic performance monitoring active');
      });

    // Track page load performance
    const trackPagePerformance = () => {
      if ('performance' in window && 'timing' in window.performance) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
        const firstPaint = timing.responseStart - timing.navigationStart;

        // Send to analytics
        if (window.gtag) {
          window.gtag('event', 'page_load_timing', {
            event_category: 'Performance',
            custom_map: {
              load_time: Math.round(loadTime),
              dom_ready: Math.round(domReady),
              first_paint: Math.round(firstPaint),
            },
          });
        }

        // Log performance metrics
        console.log('🚀 Page Performance:', {
          loadTime: `${Math.round(loadTime)}ms`,
          domReady: `${Math.round(domReady)}ms`,
          firstPaint: `${Math.round(firstPaint)}ms`,
        });
      }
    };

    // Track performance after page load
    if (document.readyState === 'complete') {
      trackPagePerformance();
    } else {
      window.addEventListener('load', trackPagePerformance);
    }

    // Track navigation performance (for SPA navigations)
    // The observer hands over an entry list, not an array
    const trackNavigation = list => {
      list.getEntries().forEach(entry => {
        if (entry.entryType === 'navigation') {
          const navEntry = entry;
          console.log('🧭 Navigation Performance:', {
            domContentLoaded: `${Math.round(navEntry.domContentLoadedEventEnd)}ms`,
            loadComplete: `${Math.round(navEntry.loadEventEnd)}ms`,
            firstContentfulPaint: `${Math.round(navEntry.domContentLoadedEventStart)}ms`,
          });
        }
      });
    };

    // Use PerformanceObserver for navigation timing
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver(trackNavigation);
        observer.observe({ entryTypes: ['navigation'] });

        // Cleanup observer
        return () => observer.disconnect();
      } catch (error) {
        console.warn('PerformanceObserver not supported');
      }
    }

    // Resource loading performance
    const trackResourcePerformance = () => {
      if ('performance' in window) {
        const resources = performance.getEntriesByType('resource');

        // Find slow resources (>1s)
        const slowResources = resources.filter(resource => resource.duration > 1000);

        if (slowResources.length > 0) {
          console.warn(
            '🐌 Slow Resources:',
            slowResources.map(r => ({
              name: r.name.split('/').pop(),
              duration: `${Math.round(r.duration)}ms`,
              size: r.transferSize ? `${Math.round(r.transferSize / 1024)}KB` : 'N/A',
            }))
          );

          // Send slow resources to analytics
          if (window.gtag) {
            slowResources.forEach(resource => {
              window.gtag('event', 'slow_resource', {
                event_category: 'Performance',
                event_label: resource.name,
                value: Math.round(resource.duration),
              });
            });
          }
        }
      }
    };

    // Track resource performance after 2 seconds
    setTimeout(trackResourcePerformance, 2000);
  }, []);

  return null; // This component doesn't render anything
};

export default PerformanceMonitor;
