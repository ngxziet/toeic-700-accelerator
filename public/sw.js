/* TOEIC VIBE service worker — makes the app work offline after the first visit. */
const CACHE_PREFIX = 'toeic-vibe-';
const CACHE = `${CACHE_PREFIX}v4`;
const APP_ASSETS = [
  '/manifest.webmanifest',
  '/icon.svg',
  '/icons/app-192.png',
  '/icons/app-512.png',
  '/icons/app-maskable-512.png',
];

const cacheAppShell = async () => {
  const home = await fetch('/', { cache: 'reload' });
  if (!home.ok) throw new Error('Could not download the app shell');

  const html = await home.clone().text();
  const buildAssets = Array.from(
    html.matchAll(/(?:src|href)="(\/_next\/static\/[^"\s]+)"/g),
    match => match[1]
  );
  const cache = await caches.open(CACHE);
  await cache.addAll([...new Set([...APP_ASSETS, ...buildAssets])]);
  await cache.put('/', home);
};

self.addEventListener('install', (event) => {
  event.waitUntil(cacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

const putInCache = async (request, response) => {
  if (response && response.ok && response.type === 'basic') {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/downloads/')) return;

  // Page navigations: network first (always get the latest version), fall back to cache offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => url.search ? res : putInCache(request, res))
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  // Hashed build assets never change: cache first.
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((res) => putInCache(request, res)))
    );
    return;
  }

  // Everything else: stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => putInCache(request, res))
        .catch(() => cached);
      return cached || network;
    })
  );
});
