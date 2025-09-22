// sw.js
'use strict';

const CACHE_NAME = 'pwa-demo-v1';
const urlsToCache = [
  './',
  './index.html',
  './lib1.js',
  './lib2.js',
  './hola.png',
  './iconos/homescreen144.png',
  './iconos/homescreen192.png',
  './manifest.json'
];

// Install event - cache essential app resources
self.addEventListener('install', function(event) {
  console.log('Service Worker: Install event');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Service Worker: Caching app resources');
        return cache.addAll(urlsToCache);
      })
      .catch(function(error) {
        console.error('Service Worker: Error caching resources', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
  console.log('Service Worker: Activate event');
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event - cache-first strategy for app resources
self.addEventListener('fetch', function(event) {
  const requestUrl = new URL(event.request.url);
  
  // Only handle requests from the same origin (app resources)
  if (requestUrl.origin === location.origin) {
    event.respondWith(
      caches.match(event.request)
        .then(function(response) {
          // Return cached version if available
          if (response) {
            console.log('Service Worker: Serving from cache', event.request.url);
            return response;
          }
          
          // Otherwise fetch from network and cache it
          return fetch(event.request)
            .then(function(response) {
              // Check if we received a valid response
              if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
              }
              
              // Clone the response for caching
              const responseToCache = response.clone();
              
              caches.open(CACHE_NAME)
                .then(function(cache) {
                  cache.put(event.request, responseToCache);
                });
              
              return response;
            })
            .catch(function(error) {
              console.error('Service Worker: Fetch failed', error);
              throw error;
            });
        })
    );
  }
  // Let external requests (like QuickChart) pass through without interception
});
