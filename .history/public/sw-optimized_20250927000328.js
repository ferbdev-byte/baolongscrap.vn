// Service Worker for caching and performance optimization
const CACHE_NAME = 'baolongscrap-v1';
const STATIC_CACHE_URLS = [
  '/',
  '/blog',
  '/contact',
  '/about',
  '/manifest.json',
  '/offline.html'
];

const CACHE_STRATEGIES = {
  // Cache images and fonts for 1 year
  CACHE_FIRST: ['image', 'font'],
  // Always get fresh HTML but fallback to cache
  NETWORK_FIRST: ['document'],
  // Cache API responses for 5 minutes
  STALE_WHILE_REVALIDATE: ['script', 'style']
};

// Install event - cache static resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static resources');
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip cross-origin requests
  if (url.origin !== self.location.origin) return;
  
  // Determine cache strategy based on request type
  const destination = request.destination;
  
  if (CACHE_STRATEGIES.CACHE_FIRST.includes(destination)) {
    // Cache First Strategy (images, fonts)
    event.respondWith(cacheFirst(request));
  } else if (CACHE_STRATEGIES.NETWORK_FIRST.includes(destination)) {
    // Network First Strategy (HTML)
    event.respondWith(networkFirst(request));
  } else {
    // Stale While Revalidate Strategy (CSS, JS)
    event.respondWith(staleWhileRevalidate(request));
  }
});

// Cache First Strategy
async function cacheFirst(request) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, networkResponse.clone());
    return networkResponse;
  } catch (error) {
    console.log('Cache first failed:', error);
    return new Response('Offline', { status: 503 });
  }
}

// Network First Strategy
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, networkResponse.clone());
    return networkResponse;
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
      return caches.match('/offline.html');
    }
    return new Response('Network error', { status: 503 });
  }
}

// Stale While Revalidate Strategy
async function staleWhileRevalidate(request) {
  const cachedResponse = await caches.match(request);
  
  // Always try to fetch fresh content in background
  const fetchPromise = fetch(request)
    .then((networkResponse) => {
      const cache = caches.open(CACHE_NAME);
      cache.then((c) => c.put(request, networkResponse.clone()));
      return networkResponse;
    })
    .catch(() => cachedResponse);
  
  // Return cached version immediately if available
  return cachedResponse || fetchPromise;
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  // Handle any offline actions here
  console.log('Background sync executed');
}