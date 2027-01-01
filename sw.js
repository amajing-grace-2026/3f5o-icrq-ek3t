// Ganti CACHE_NAME setiap rilis. Network-first: selalu ambil versi terbaru bila online.
const CACHE_NAME = 'peta-v10';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png', 'favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES))); self.skipWaiting(); });
// Cache Storage dipakai bersama semua aplikasi di origin ini: hapus hanya cache lama milik sendiri
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^peta-v\d+$/.test(n) && n !== CACHE_NAME).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE_NAME).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { cacheName: CACHE_NAME }).then(r => r || caches.match('index.html', { cacheName: CACHE_NAME }))));
});
