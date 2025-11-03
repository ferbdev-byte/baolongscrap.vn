'use client';
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

/**
 * Hook for performance monitoring and optimization
 */
export const usePerformance = () => {
  const [metrics, setMetrics] = useState({
    fcp: null, // First Contentful Paint
    lcp: null, // Largest Contentful Paint
    fid: null, // First Input Delay
    cls: null, // Cumulative Layout Shift
    ttfb: null, // Time to First Byte
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('performance' in window)) return;

    // Web Vitals measurement
    const observer = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        switch (entry.entryType) {
          case 'paint':
            if (entry.name === 'first-contentful-paint') {
              setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
            }
            break;
          case 'largest-contentful-paint':
            setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
            break;
          case 'first-input':
            setMetrics(prev => ({ ...prev, fid: entry.processingStart - entry.startTime }));
            break;
          case 'layout-shift':
            if (!entry.hadRecentInput) {
              setMetrics(prev => ({ ...prev, cls: (prev.cls || 0) + entry.value }));
            }
            break;
          case 'navigation':
            setMetrics(prev => ({ ...prev, ttfb: entry.responseStart - entry.requestStart }));
            break;
        }
      }
    });

    // Observe performance entries
    try {
      observer.observe({
        entryTypes: [
          'paint',
          'largest-contentful-paint',
          'first-input',
          'layout-shift',
          'navigation',
        ],
      });
    } catch (e) {
      // // console.warn('Performance Observer not fully supported');
    }

    return () => observer.disconnect();
  }, []);

  return metrics;
};

/**
 * Hook for lazy loading with Intersection Observer
 */
export const useLazyLoad = (threshold = 0.1, rootMargin = '50px') => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setIsLoaded(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return { ref, isLoaded, isInView };
};

/**
 * Hook for debouncing values to improve performance
 */
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

/**
 * Hook for throttling function calls
 * Fixed: Added defensive checks for undefined callback
 */
export const useThrottle = (callback, delay) => {
  const lastCall = useRef(0);
  const callbackRef = useRef(callback);

  // Update ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(
    (...args) => {
      // Defensive check: ensure callback exists and is a function
      if (typeof callbackRef.current !== 'function') {
        console.warn('[useThrottle] Callback is not a function');
        return;
      }

      const now = Date.now();
      if (now - lastCall.current >= delay) {
        lastCall.current = now;
        callbackRef.current(...args);
      }
    },
    [delay]
  );
};

/**
 * Hook for image optimization and lazy loading
 */
export const useOptimizedImage = (src, options = {}) => {
  const {
    quality = 75,
    format = 'webp',
    sizes = '100vw',
    priority = false,
    placeholder = 'blur',
    blurDataURL = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R/TQBXyxX1nkDkgkgFwPgYfxbtXFVBLd40M9Vr5pybqbPDayPzrFR+kYs/C1mQtJAiuJHDqoDLsdvoJBJvEQAehIJFKfQ4Y8gbLcX2TY6iRJWIRSBsugRrS6r6T8ADLr79AZi/2tTgAQUjdCMjOW1BDqXFDKhRdRSNGCVMNqVJrJR7BrHnNbQoV1/ZG/hDCbNQmhx2dF3kCJtJDJhA7eoSSZ1o/9k=',
  } = options;

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [optimizedSrc, setOptimizedSrc] = useState('');

  useEffect(() => {
    if (!src) return;

    // Generate optimized image URL (this would typically be handled by your image service)
    const optimized = `${src}?q=${quality}&fm=${format}&w=auto&h=auto`;
    setOptimizedSrc(optimized);

    // Preload image for better UX
    const img = new Image();
    img.onload = () => setIsLoading(false);
    img.onerror = () => {
      setHasError(true);
      setIsLoading(false);
    };
    img.src = optimized;
  }, [src, quality, format]);

  return {
    src: optimizedSrc,
    isLoading,
    hasError,
    imageProps: {
      src: optimizedSrc,
      sizes,
      priority,
      placeholder,
      blurDataURL,
      loading: priority ? 'eager' : 'lazy',
      onLoad: () => setIsLoading(false),
      onError: () => setHasError(true),
    },
  };
};

/**
 * Hook for memory-efficient list virtualization
 */
export const useVirtualization = (items, itemHeight, containerHeight) => {
  const [scrollTop, setScrollTop] = useState(0);

  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length - 1
    );

    return {
      startIndex,
      endIndex,
      items: items.slice(startIndex, endIndex + 1),
      totalHeight: items.length * itemHeight,
      offsetY: startIndex * itemHeight,
    };
  }, [items, itemHeight, containerHeight, scrollTop]);

  const handleScroll = useThrottle(e => {
    setScrollTop(e.target.scrollTop);
  }, 16); // ~60fps

  return {
    visibleItems,
    handleScroll,
    totalHeight: visibleItems.totalHeight,
    offsetY: visibleItems.offsetY,
  };
};

/**
 * Hook for connection quality detection
 */
export const useConnectionQuality = () => {
  const [connection, setConnection] = useState({
    effectiveType: '4g',
    downlink: 10,
    rtt: 100,
    saveData: false,
  });

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('connection' in navigator)) return;

    const updateConnection = () => {
      const conn = navigator.connection;
      setConnection({
        effectiveType: conn.effectiveType || '4g',
        downlink: conn.downlink || 10,
        rtt: conn.rtt || 100,
        saveData: conn.saveData || false,
      });
    };

    updateConnection();
    navigator.connection.addEventListener('change', updateConnection);

    return () => {
      navigator.connection.removeEventListener('change', updateConnection);
    };
  }, []);

  const isSlowConnection =
    connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
  const shouldOptimize = isSlowConnection || connection.saveData;

  return {
    ...connection,
    isSlowConnection,
    shouldOptimize,
  };
};

/**
 * Hook for resource preloading
 */
export const usePreload = () => {
  const preloadResource = useCallback((href, as, type = null) => {
    if (typeof document === 'undefined') return;

    // Check if already preloaded
    const existingLink = document.querySelector(`link[href="${href}"]`);
    if (existingLink) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.as = as;
    if (type) link.type = type;

    document.head.appendChild(link);
  }, []);

  const preloadImage = useCallback(src => {
    if (typeof window === 'undefined') return;

    const img = new Image();
    img.src = src;
  }, []);

  const preloadFont = useCallback(
    href => {
      preloadResource(href, 'font', 'font/woff2');
    },
    [preloadResource]
  );

  return {
    preloadResource,
    preloadImage,
    preloadFont,
  };
};
