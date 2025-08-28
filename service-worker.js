// Service Worker for PWA functionality
const CACHE_NAME = 'couturier-creative-v1';

// Files to cache for offline use
const CACHE_ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/header.css',
  '/css/catalog.css',
  '/css/contact.css',
  '/css/modal.css',
  '/css/footer.css',
  '/js/app.js',
  '/js/theme.js',
  '/js/catalog.js',
  '/js/modal.js',
  '/js/forms.js',
  '/js/language.js',
  '/js/admin.js',
  '/js/cart.js',
  '/js/service-worker-registration.js',
  '/manifest.json',
  // Add the fonts, images etc.
];

// Install event - cache assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching files');
        return cache.addAll(CACHE_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: Clearing old cache');
            return caches.delete(cache);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      // Return cached response if found
      if (cachedResponse) {
        return cachedResponse;
      }
      
      // Otherwise try to fetch from network
      return fetch(e.request)
        .then((response) => {
          // Skip caching if not a valid response or it's not a GET request
          if (!response || response.status !== 200 || response.type !== 'basic' || e.request.method !== 'GET') {
            return response;
          }
          
          // Clone the response to cache it and return it
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(e.request, responseToCache);
            });
          
          return response;
        })
        .catch(() => {
          // If both cache and network fail, serve fallback page for navigation requests
          if (e.request.mode === 'navigate') {
            return caches.match('/');
          }
          
          // Return error for other resources
          return new Response('Network error happened', {
            status: 408,
            headers: { 'Content-Type': 'text/plain' }
          });
        });
    })
  );
});

// Handle push notifications (for future implementation)
self.addEventListener('push', (e) => {
  const data = e.data.json();
  
  const options = {
    body: data.body,
    icon: '/images/icon-192x192.png',
    badge: '/images/badge-96x96.png',
    data: {
      url: data.url || '/'
    }
  };
  
  e.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Handle notification click
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  
  e.waitUntil(
    clients.openWindow(e.notification.data.url)
  );
});