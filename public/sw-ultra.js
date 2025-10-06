// Ultra Performance Service Worker - v3.0
const CACHE_NAME = 'baolongscrap-ultra-v3';
const STATIC_CACHE = 'baolongscrap-static-v3';
const RUNTIME_CACHE = 'baolongscrap-runtime-v3';

// Critical resources to cache immediately
const CRITICAL_ASSETS = [
  '/',
  '/manifest.json',
  '/_next/static/css/app.css',
  '/logo.png',
  '/favicon.ico',
];

// Static assets patterns
const STATIC_PATTERNS = [
  /\/_next\/static\/.*/,
  /\.(?:png|jpg|jpeg|svg|gif|webp|avif)$/,
  /\.(?:css|js)$/,
  /\.(?:woff|woff2|ttf|otf)$/,
];

// Network-first patterns (always fresh content)
const NETWORK_FIRST = [/\/api\/.*/, /\/blogs\/.*/, /\/contact/];

self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then(cache => {
        return cache.addAll(CRITICAL_ASSETS);
      }),
      self.skipWaiting(),
    ])
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(
              cacheName =>
                ![
                  'baolongscrap-ultra-v3',
                  'baolongscrap-static-v3',
                  'baolongscrap-runtime-v3',
                ].includes(cacheName)
            )
            .map(cacheName => caches.delete(cacheName))
        );
      }),
      self.clients.claim(),
    ])
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests (except fonts and images)
  if (
    url.origin !== location.origin &&
    !request.url.match(/\.(woff|woff2|ttf|otf|png|jpg|jpeg|svg|gif|webp|avif)$/)
  ) {
    return;
  }

  // Network-first strategy for dynamic content
  if (NETWORK_FIRST.some(pattern => pattern.test(url.pathname))) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(RUNTIME_CACHE).then(cache => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(request);
        })
    );
    return;
  }

  // Cache-first strategy for static assets
  if (STATIC_PATTERNS.some(pattern => pattern.test(request.url))) {
    event.respondWith(
      caches.match(request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(request).then(response => {
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(STATIC_CACHE).then(cache => {
              cache.put(request, responseClone);
            });
          }
          return response;
        });
      })
    );
    return;
  }

  // Stale-while-revalidate for HTML pages
  event.respondWith(
    caches.match(request).then(cachedResponse => {
      const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(RUNTIME_CACHE).then(cache => {
            cache.put(request, responseClone);
          });
        }
        return networkResponse;
      });

      return cachedResponse || fetchPromise;
    })
  );
});

// Background sync for performance metrics
self.addEventListener('sync', event => {
  if (event.tag === 'performance-metrics') {
    event.waitUntil(sendPerformanceMetrics());
  }
});

function sendPerformanceMetrics() {
  // Send performance data when network is available
  return fetch('/api/analytics/performance', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      timestamp: Date.now(),
      cacheStats: getCacheStats(),
    }),
  }).catch(() => {
    // Fail silently if analytics endpoint is not available
  });
}

function getCacheStats() {
  // Return cache performance stats
  return {
    caches: [CACHE_NAME, STATIC_CACHE, RUNTIME_CACHE],
    timestamp: Date.now(),
  };
}
