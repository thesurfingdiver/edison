const CACHE_NAME = 'doyler-bass-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json'
];

// Install the service worker and cache the files
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Serve the cached files when offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return the cached version if it exists, otherwise fetch from the network
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});