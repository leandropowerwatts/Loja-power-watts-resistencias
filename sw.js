const CACHE_NAME = 'power-watts-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/produtos.html',
  '/sobre.html',
  '/contato.html',
  '/carrinho.html',
  '/css/style.css',
  '/js/main.js',
  '/js/sync-v2.js',
  '/js/produtos-v2.js',
  '/manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Ativação e limpeza de caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
});

// Estratégia de Fetch: Network First, falling back to cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
