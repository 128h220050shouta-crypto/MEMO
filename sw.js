self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // 通常のネットワークリクエストを通す
  event.respondWith(fetch(event.request));
});
