const CACHE_NAME = 'jammin-vibez-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html'
];

// Étape 1: Installation du Service Worker et mise en cache des ressources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache ouvert');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Étape 2: Interception des requêtes et stratégie "Cache d'abord"
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si la ressource est dans le cache, on la retourne
        if (response) {
          return response;
        }
        // Sinon, on effectue une requête réseau
        return fetch(event.request);
      })
  );
});

// Étape 3: Nettoyage des anciens caches lors de l'activation d'un nouveau SW
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});