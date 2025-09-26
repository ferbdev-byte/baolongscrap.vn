'use client';
import { useEffect } from 'react';

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (
      typeof window !== 'undefined' && 
      'serviceWorker' in navigator && 
      process.env.NODE_ENV === 'production'
    ) {
      window.addEventListener('load', async () => {
        try {
          const registration = await navigator.serviceWorker.register('/sw-ultra.js', {
            scope: '/',
            updateViaCache: 'none', // Always check for updates
          });

          console.log('SW registered: ', registration);

          // Update available
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker?.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content is available, show update notification
                if (window.confirm('Phiên bản mới đã sẵn sàng. Tải lại trang?')) {
                  window.location.reload();
                }
              }
            });
          });

        } catch (error) {
          console.log('SW registration failed: ', error);
        }
      });
    }
  }, []);

  return null;
}