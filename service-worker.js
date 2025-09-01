const cacheName = 'krolivnyctvo-course-auto-cache';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

// Інсталяція SW
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(cacheName).then(cache => cache.addAll(urlsToCache))
    );
    self.skipWaiting();
});

// Активація SW
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});

// Fetch (Network First + автоматичне оновлення кешу)
self.addEventListener('fetch', event => {
    const request = event.request;

    // Пропускаємо зовнішні домени
    if (!request.url.startsWith(self.location.origin)) {
        event.respondWith(
            fetch(request).catch(() => caches.match(request))
        );
        return;
    }

    event.respondWith(
        fetch(request)
            .then(networkResponse => {
                if (networkResponse && networkResponse.status === 200) {
                    const responseClone = networkResponse.clone();
                    caches.open(cacheName).then(cache => cache.put(request, responseClone));
                }
                return networkResponse;
            })
            .catch(() => caches.match(request))
    );
});
