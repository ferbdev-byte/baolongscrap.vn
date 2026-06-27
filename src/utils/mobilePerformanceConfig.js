/**
 * Mobile Performance Optimization Configuration
 * Giải quyết các vấn đề từ PageSpeed Insights
 */

// Critical CSS extraction for above-the-fold content
export const extractCriticalCSS = () => {
  return `
    /* Critical mobile styles - Inline để giảm render blocking */
    :root {
      --primary-color: #0ea5e9;
      --secondary-color: #10b981;
      --text-color: #1f2937;
      --bg-color: #ffffff;
    }
    
    body {
      font-family: var(--font-in), system-ui, sans-serif;
      color: var(--text-color);
      background: var(--bg-color);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    
    .hero-section {
      min-height: 100vh;
      background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%);
      display: flex;
      align-items: center;
      will-change: auto;
    }
    
    .hero-title {
      font-size: clamp(2rem, 8vw, 4.5rem);
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 1rem 0;
    }
    
    @media (max-width: 768px) {
      .hero-section {
        min-height: 80vh;
        padding: 1rem;
      }
    }
  `;
};

// Image optimization configurations
export const mobileImageConfig = {
  // Prioritize LCP images
  lcpImages: [
    {
      src: '/hero-mobile.webp',
      width: 800,
      height: 600,
      priority: true,
      placeholder: 'blur',
    },
  ],

  // Lazy load configurations
  lazyLoadConfig: {
    rootMargin: '50px',
    threshold: 0.1,
    loading: 'lazy',
  },

  // Responsive image sizes
  mobileSizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',

  // Blur placeholder for better perceived performance
  blurDataURL:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==',
};

// Performance monitoring utilities
export const mobilePerformanceMonitor = {
  // Track Core Web Vitals
  measureWebVitals: () => {
    if (typeof window !== 'undefined') {
      import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
        getCLS(console.log);
        getFID(console.log);
        getFCP(console.log);
        getLCP(console.log);
        getTTFB(console.log);
      });
    }
  },

  // Resource timing
  measureResourceTiming: () => {
    if (typeof window !== 'undefined' && 'performance' in window) {
      const resources = performance.getEntriesByType('resource');
      const slowResources = resources.filter(resource => resource.duration > 100);
      console.log('Slow resources:', slowResources);
    }
  },

  // LCP element detection
  detectLCPElement: () => {
    if (typeof window !== 'undefined') {
      new PerformanceObserver(entryList => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP element:', lastEntry.element);
        console.log('LCP time:', lastEntry.startTime);
      }).observe({ entryTypes: ['largest-contentful-paint'] });
    }
  },
};

// Font loading optimization
export const optimizedFontLoading = {
  preloadFonts: [
    'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2',
    'https://fonts.gstatic.com/s/manrope/v15/xn7gYHE41ni1AdIRggexSuXd.woff2',
  ],

  fontDisplay: 'swap',
  fallbackFonts: ['system-ui', '-apple-system', 'sans-serif'],
};

// Bundle optimization settings
export const bundleOptimization = {
  // Remove unused polyfills
  excludePolyfills: ['core-js', 'regenerator-runtime'],

  // Code splitting strategy
  splitChunks: {
    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: 'vendors',
        priority: 10,
        chunks: 'all',
        enforce: true,
        maxSize: 200000, // 200KB max
      },
      critical: {
        name: 'critical',
        priority: 20,
        chunks: 'initial',
        minSize: 0,
        test: /\.(css|scss)$/,
      },
    },
  },

  // Tree shaking configuration
  treeShaking: {
    usedExports: true,
    sideEffects: false,
  },
};

const mobilePerformanceConfig = {
  extractCriticalCSS,
  mobileImageConfig,
  mobilePerformanceMonitor,
  optimizedFontLoading,
  bundleOptimization,
};

export default mobilePerformanceConfig;
