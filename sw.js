/* ARK Events PWA service worker | v1.03.0 */
const CACHE = 'ark-events-pwa-shell-1.03.0';
const LEGACY_CACHE = 'ark-events-1.01.0';
const SCOPE = new URL(self.registration.scope);
const SHELL = [
  './index.html', './offline.html', './manifest.webmanifest', './config.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-48.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(path => new Request(new URL(path, SCOPE).href, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key !== CACHE && (key === LEGACY_CACHE || key.startsWith('ark-events-pwa-shell-')))
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  const config = new URL('config.json', SCOPE);
  const shell = new URL('index.html', SCOPE);
  const offline = new URL('offline.html', SCOPE);
  if (url.pathname === config.pathname) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req, {cache:'no-store'});
        if (!res.ok) throw new Error('Config unavailable');
        await cache.put(config.href, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        return (await cache.match(config.href)) || new Response('{}', {status:503, headers:{'Content-Type':'application/json'}});
      }
    })());
    return;
  }
  if (req.mode === 'navigate' && (url.pathname === SCOPE.pathname || url.pathname === shell.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (!res.ok) throw new Error('Page unavailable');
        await cache.put(shell.href, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        return (await cache.match(shell.href)) || (await cache.match(offline.href)) || new Response('Offline', {status:503});
      }
    })());
    return;
  }
  if (!SHELL.some(path => url.pathname === new URL(path, SCOPE).pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = url.origin + url.pathname;
    const cached = await cache.match(key);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res.ok) await cache.put(key, res.clone()).catch(() => {});
      return res;
    } catch (e) { return new Response('Offline', {status:503}); }
  })());
});
