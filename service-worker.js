self.addEventListener('install', (event) => {
  console.log('Service Worker instalado');
});

self.addEventListener('fetch', (event) => {
  // Mantém o app funcionando offline (simples)
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
