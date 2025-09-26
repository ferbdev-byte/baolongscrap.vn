'use client';

import { useEffect } from 'react';

const DeferredResources = () => {
  useEffect(() => {
    // Defer loading of non-critical resources after initial paint
    const timer = setTimeout(() => {
      // Load analytics after main content
      if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
        import('../../utils/gtag').then(({ gtag, GA_TRACKING_ID }) => {
          if (GA_TRACKING_ID) {
            // Load Google Analytics script
            const script = document.createElement('script');
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
            document.head.appendChild(script);

            script.onload = () => {
              window.dataLayer = window.dataLayer || [];
              window.gtag = gtag;
              gtag('config', GA_TRACKING_ID);
            };
          }
        });
      }

      // Preload next likely pages
      if ('IntersectionObserver' in window) {
        const links = document.querySelectorAll('a[href^="/"]');
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const href = entry.target.getAttribute('href');
              if (href && !document.querySelector(`link[rel="prefetch"][href="${href}"]`)) {
                const prefetchLink = document.createElement('link');
                prefetchLink.rel = 'prefetch';
                prefetchLink.href = href;
                document.head.appendChild(prefetchLink);
              }
              observer.unobserve(entry.target);
            }
          });
        });

        links.forEach((link) => observer.observe(link));
      }

      // Preload critical images after initial load
      const criticalImages = [
        '/hero-baolongscrap.jpg',
        '/7.jpg',
        '/bang-bao-gia-tieu-huy-giay-tai-lieu-bao-long-scrap.jpg'
      ];

      criticalImages.forEach((src) => {
        const img = new Image();
        img.src = src;
      });

    }, 1000); // Wait 1 second after initial load

    return () => clearTimeout(timer);
  }, []);

  return null;
};

export default DeferredResources;