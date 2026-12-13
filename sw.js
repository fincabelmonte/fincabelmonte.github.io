// Belmonte · funciona sin internet. Cambiar VERSION en cada publicación.
const VERSION = 'belmonte-v01-5';
const ARCHIVOS = ['./', 'index.html', 'manifest.json', 'fonts/atkinson-400.woff2', 'fonts/atkinson-700.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'planillas/planilla-finca.xlsx', 'planillas/planilla-casa.xlsx'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(c => c || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(resp => {
    if (resp.ok) { const cp = resp.clone(); caches.open(VERSION).then(ch => ch.put(r, cp)); }
    return resp;
  })));
});
