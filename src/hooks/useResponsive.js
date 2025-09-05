"use client";
import { useState, useEffect } from 'react';

// Breakpoints matching Tailwind config
const breakpoints = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
};

/**
 * Custom hook for responsive design
 * Returns current breakpoint and utility functions
 */
export const useResponsive = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  });

  const [currentBreakpoint, setCurrentBreakpoint] = useState('lg');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId = null;
    
    const handleResize = () => {
      // Debounce resize events for better performance
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        setWindowSize({ width, height });
        
        // Determine current breakpoint
        if (width >= breakpoints['3xl']) setCurrentBreakpoint('3xl');
        else if (width >= breakpoints['2xl']) setCurrentBreakpoint('2xl');
        else if (width >= breakpoints.xl) setCurrentBreakpoint('xl');
        else if (width >= breakpoints.lg) setCurrentBreakpoint('lg');
        else if (width >= breakpoints.md) setCurrentBreakpoint('md');
        else if (width >= breakpoints.sm) setCurrentBreakpoint('sm');
        else setCurrentBreakpoint('xs');
      }, 150); // 150ms debounce
    };

    // Set initial values
    handleResize();

    // Add event listener with passive option for better performance
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Utility functions
  const isMobile = currentBreakpoint === 'xs' || currentBreakpoint === 'sm';
  const isTablet = currentBreakpoint === 'md';
  const isDesktop = currentBreakpoint === 'lg' || currentBreakpoint === 'xl' || currentBreakpoint === '2xl' || currentBreakpoint === '3xl';
  
  const isAtLeast = (breakpoint) => {
    const currentWidth = windowSize.width;
    return currentWidth >= breakpoints[breakpoint];
  };

  const isAtMost = (breakpoint) => {
    const currentWidth = windowSize.width;
    return currentWidth <= breakpoints[breakpoint];
  };

  const isBetween = (minBreakpoint, maxBreakpoint) => {
    const currentWidth = windowSize.width;
    return currentWidth >= breakpoints[minBreakpoint] && currentWidth <= breakpoints[maxBreakpoint];
  };

  // Get responsive value based on current breakpoint
  const getResponsiveValue = (values) => {
    const sortedBreakpoints = Object.keys(breakpoints).sort((a, b) => breakpoints[a] - breakpoints[b]);
    
    for (let i = sortedBreakpoints.length - 1; i >= 0; i--) {
      const bp = sortedBreakpoints[i];
      if (values[bp] !== undefined && isAtLeast(bp)) {
        return values[bp];
      }
    }
    
    // Return default value or first available value
    return values.default || values[sortedBreakpoints[0]];
  };

  return {
    windowSize,
    currentBreakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isAtLeast,
    isAtMost,
    isBetween,
    getResponsiveValue,
    breakpoints,
  };
};

/**
 * Hook for responsive columns in grid layouts
 */
export const useResponsiveColumns = (defaultColumns = { xs: 1, sm: 2, md: 3, lg: 4, xl: 5, '2xl': 6 }) => {
  const { getResponsiveValue } = useResponsive();
  return getResponsiveValue(defaultColumns);
};

/**
 * Hook for responsive spacing
 */
export const useResponsiveSpacing = (spacingConfig = { xs: 'p-4', sm: 'p-6', lg: 'p-8' }) => {
  const { getResponsiveValue } = useResponsive();
  return getResponsiveValue(spacingConfig);
};

/**
 * Hook for responsive font sizes
 */
export const useResponsiveFontSize = (fontConfig = { xs: 'text-sm', sm: 'text-base', lg: 'text-lg' }) => {
  const { getResponsiveValue } = useResponsive();
  return getResponsiveValue(fontConfig);
};

/**
 * Hook for detecting mobile devices (including touch capability)
 */
export const useMobileDetection = () => {
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const { isMobile } = useResponsive();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check for touch capability and user agent
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const userAgent = navigator.userAgent.toLowerCase();
    const mobileKeywords = ['mobile', 'android', 'iphone', 'ipad', 'tablet', 'phone'];
    const isMobileUA = mobileKeywords.some(keyword => userAgent.includes(keyword));
    
    setIsMobileDevice(hasTouch && (isMobile || isMobileUA));
  }, [isMobile]);

  return isMobileDevice;
};

/**
 * Hook for intersection observer with responsive thresholds
 */
export const useResponsiveIntersection = (
  ref,
  thresholds = { xs: 0.1, sm: 0.2, lg: 0.3 },
  rootMargin = '0px'
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const { getResponsiveValue } = useResponsive();

  useEffect(() => {
    if (!ref.current) return;

    const threshold = getResponsiveValue(thresholds);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, getResponsiveValue, thresholds, rootMargin, hasIntersected]);

  return { isIntersecting, hasIntersected };
};

export default useResponsive;