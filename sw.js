// Cache hors ligne de Séance du jour. Change CACHE à chaque mise à jour des fichiers.
const CACHE = 'seance-du-jour-4';
const ASSETS = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-512.png",
 "fonts/big-shoulders-display-latin-700-normal.woff2",
 "fonts/big-shoulders-display-latin-800-normal.woff2",
 "fonts/big-shoulders-display-latin-900-normal.woff2",
 "fonts/dm-mono-latin-500-normal.woff2",
 "fonts/hanken-grotesk-latin-400-normal.woff2",
 "fonts/hanken-grotesk-latin-500-normal.woff2",
 "fonts/hanken-grotesk-latin-600-normal.woff2",
 "fonts/hanken-grotesk-latin-700-normal.woff2"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(fresh); return hit; }          // réponse immédiate depuis le cache, mise à jour en arrière-plan
    return (await fresh) || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  }));
});
