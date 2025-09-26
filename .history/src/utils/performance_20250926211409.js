/**
 * Performance Monitoring Utilities
 * Theo dõi hiệu suất website mà không ảnh hưởng đến UI/UX
 */

// Web Vitals Metrics
export const measureWebVitals = () => {
  if (typeof window === 'undefined') return;

  // Largest Contentful Paint (LCP)
  const observeLCP = () => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime);
        
        // Gửi metrics về analytics (tuỳ chọn)
        if (window.gtag) {
          window.gtag('event', 'LCP', {
            value: Math.round(lastEntry.startTime),
            event_category: 'Web Vitals',
          });
        }
      });
      
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }
  };

  // First Input Delay (FID)
  const observeFID = () => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          console.log('FID:', entry.processingStart - entry.startTime);
          
          if (window.gtag) {
            window.gtag('event', 'FID', {
              value: Math.round(entry.processingStart - entry.startTime),
              event_category: 'Web Vitals',
            });
          }
        });
      });
      
      observer.observe({ entryTypes: ['first-input'] });
    }
  };

  // Cumulative Layout Shift (CLS)
  const observeCLS = () => {
    if ('PerformanceObserver' in window) {
      let clsValue = 0;
      let clsEntries = [];

      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            const firstSessionEntry = clsEntries[0];
            const lastSessionEntry = clsEntries[clsEntries.length - 1];

            if (!firstSessionEntry || 
                entry.startTime - lastSessionEntry.startTime > 1000 ||
                entry.startTime - firstSessionEntry.startTime > 5000) {
              clsEntries = [entry];
            } else {
              clsEntries.push(entry);
            }
          }
        });

        clsValue = clsEntries.reduce((sum, entry) => sum + entry.value, 0);
        console.log('CLS:', clsValue);
        
        if (window.gtag) {
          window.gtag('event', 'CLS', {
            value: Math.round(clsValue * 1000),
            event_category: 'Web Vitals',
          });
        }
      });
      
      observer.observe({ entryTypes: ['layout-shift'] });
    }
  };

  // First Contentful Paint (FCP)
  const observeFCP = () => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.name === 'first-contentful-paint') {
            console.log('FCP:', entry.startTime);
            
            if (window.gtag) {
              window.gtag('event', 'FCP', {
                value: Math.round(entry.startTime),
                event_category: 'Web Vitals',
              });
            }
          }
        });
      });
      
      observer.observe({ entryTypes: ['paint'] });
    }
  };

  // Time to Interactive (TTI)
  const observeTTI = () => {
    if ('PerformanceObserver' in window) {
      let startTime = performance.now();
      
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.entryType === 'measure' && entry.name === 'TTI') {
            console.log('TTI:', entry.duration);
            
            if (window.gtag) {
              window.gtag('event', 'TTI', {
                value: Math.round(entry.duration),
                event_category: 'Web Vitals',
              });
            }
          }
        });
      });
      
      // Đo TTI khi trang loaded
      window.addEventListener('load', () => {
        const ttiTime = performance.now() - startTime;
        performance.mark('tti');
        performance.measure('TTI', 'navigationStart', 'tti');
      });
      
      observer.observe({ entryTypes: ['measure'] });
    }
  };

  // Chạy tất cả observers
  observeLCP();
  observeFID();
  observeCLS();
  observeFCP();
  observeTTI();
};

// Bundle Size Monitoring
export const measureBundleSize = () => {
  if (typeof window === 'undefined') return;

  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();
    
    entries.forEach((entry) => {
      if (entry.initiatorType === 'script' && entry.name.includes('_next/static')) {
        console.log('Bundle:', entry.name, 'Size:', entry.transferSize);
      }
    });
  });
  
  observer.observe({ entryTypes: ['resource'] });
};

// Image Loading Performance
export const measureImagePerformance = () => {
  if (typeof window === 'undefined') return;

  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();
    
    entries.forEach((entry) => {
      if (entry.initiatorType === 'img') {
        const loadTime = entry.responseEnd - entry.startTime;
        console.log('Image Load Time:', entry.name, loadTime + 'ms');
        
        // Track slow images
        if (loadTime > 2000) {
          console.warn('Slow image:', entry.name, loadTime + 'ms');
          
          if (window.gtag) {
            window.gtag('event', 'slow_image', {
              image_url: entry.name,
              load_time: Math.round(loadTime),
              event_category: 'Performance',
            });
          }
        }
      }
    });
  });
  
  observer.observe({ entryTypes: ['resource'] });
};

// Navigation Timing
export const measureNavigationTiming = () => {
  if (typeof window === 'undefined') return;
  
  window.addEventListener('load', () => {
    const timing = performance.getEntriesByType('navigation')[0];
    
    const metrics = {
      'DNS Lookup': timing.domainLookupEnd - timing.domainLookupStart,
      'TCP Connection': timing.connectEnd - timing.connectStart,
      'Request': timing.responseStart - timing.requestStart,
      'Response': timing.responseEnd - timing.responseStart,
      'DOM Processing': timing.domInteractive - timing.responseEnd,
      'DOM Complete': timing.domComplete - timing.domInteractive,
    };
    
    console.table(metrics);
    
    // Send to analytics
    if (window.gtag) {
      Object.entries(metrics).forEach(([key, value]) => {
        window.gtag('event', key.replace(' ', '_').toLowerCase(), {
          value: Math.round(value),
          event_category: 'Navigation Timing',
        });
      });
    }
  });
};

// Memory Usage Monitoring
export const measureMemoryUsage = () => {
  if (typeof window === 'undefined' || !performance.memory) return;
  
  const logMemoryUsage = () => {
    const memory = performance.memory;
    console.log('Memory Usage:', {
      'Used': (memory.usedJSHeapSize / 1024 / 1024).toFixed(2) + ' MB',
      'Total': (memory.totalJSHeapSize / 1024 / 1024).toFixed(2) + ' MB',
      'Limit': (memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2) + ' MB',
    });
  };
  
  // Log memory usage every 30 seconds
  setInterval(logMemoryUsage, 30000);
  
  // Log on page load
  window.addEventListener('load', logMemoryUsage);
};

// Initialize all performance monitoring
export const initializePerformanceMonitoring = () => {
  if (typeof window === 'undefined') return;
  
  // Chỉ chạy ở development hoặc khi có flag
  if (process.env.NODE_ENV === 'development' || 
      localStorage.getItem('perf-monitor') === 'true') {
    
    measureWebVitals();
    measureBundleSize();
    measureImagePerformance();
    measureNavigationTiming();
    measureMemoryUsage();
    
    console.log('🚀 Performance monitoring initialized');
  }
};

// Utility để bật/tắt monitoring trong production
export const togglePerformanceMonitoring = (enable = true) => {
  if (typeof window === 'undefined') return;
  
  if (enable) {
    localStorage.setItem('perf-monitor', 'true');
    console.log('Performance monitoring enabled. Refresh page to start.');
  } else {
    localStorage.removeItem('perf-monitor');
    console.log('Performance monitoring disabled. Refresh page to stop.');
  }
};

// Export để sử dụng trong console
if (typeof window !== 'undefined') {
  window.perfMonitor = {
    init: initializePerformanceMonitoring,
    toggle: togglePerformanceMonitoring,
    measure: {
      webVitals: measureWebVitals,
      bundles: measureBundleSize,
      images: measureImagePerformance,
      navigation: measureNavigationTiming,
      memory: measureMemoryUsage,
    }
  };
}