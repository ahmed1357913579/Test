self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('alrushaydan-store').then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json'
    ]))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
