/* Keyfever – Offline-Speicher. Bei jeder Änderung am Spiel VERSION erhöhen. */
const VERSION = 'keyfever-1.2.0';
const FILES = ['./', 'index.html', 'i18n.js', 'manifest.webmanifest', 'privacy.html',
  'icons/icon-48.png', 'icons/icon-96.png', 'icons/icon-144.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/maskable-192.png', 'icons/maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Erst aus dem Speicher (schnell, offline), im Hintergrund aktualisieren */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r && r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (e.request.mode === 'navigate' ? cache.match('index.html') : Response.error());
  }));
});
