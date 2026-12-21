/* BGY Pasfoto Studio — Service Worker */
const CACHE_NAME = 'bgy-pasfoto-v1';
// Model AI disimpan halaman sendiri di cache 'bgy-pasfoto-model-*' (jangan dihapus di sini).
const CORE = ['/pasfoto/', '/pasfoto/manifest.json', '/img/logo-bgy.webp?v=3', '/bgy-info.js', '/kontak.js', '/fonts/bgy-font.css?v=2', '/bgy-tema.css', '/lib/rayakan.js', '/pdf/lib/jszip.min.js'];
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('bgy-pasfoto-') && !k.startsWith('bgy-pasfoto-model-') && k !== CACHE_NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Pustaka AI (versi terkunci): cache dulu supaya bisa dipakai offline.
  if (req.url.startsWith(MP) && !req.url.endsWith('.wasm')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname === '/bgy-info.js') return;
  if (url.pathname === '/kontak.js' || req.mode === 'navigate') {
    const key = req.mode === 'navigate' ? '/pasfoto/' : url.pathname;
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok && (url.pathname.startsWith('/pasfoto/') || url.pathname.startsWith('/pdf/lib/'))) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); }
    return res;
  })));
});
