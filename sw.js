const CACHE_NAME = 'rmotion-v2';
const CACHE_PREFIX = 'rmotion-';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/404.html',
  '/dist/styles.css',
  '/dist/inline-icons.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME
            )
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const isHtml = request.headers.get('accept')?.includes('text/html');
  const isStaticAsset =
    url.pathname.startsWith('/dist/') ||
    /\.(?:css|js|xml|txt)$/.test(url.pathname);

  if (!isHtml && !isStaticAsset) return;

  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then((response) => {
        if (response.ok && response.type === 'basic') {
          const responseToCache = response.clone();
          return caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, responseToCache))
            .then(() => response)
            .catch((error) => {
              console.warn('Could not update cached asset:', error);
              return response;
            });
        }
        return response;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(request);
        if (cached) return cached;

        if (isHtml) {
          const appShell = await cache.match('/index.html');
          if (appShell) return appShell;
        }

        return Response.error();
      })
  );
});
