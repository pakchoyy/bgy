// BGY root Service Worker (scope /) — melayani Beranda & tool tanpa SW sendiri.
// Cache: aset statis saja. API/generate tetap butuh internet.

const CACHE = 'bgy-root-v38';

// Aset yang di-cache saat install (disesuaikan dengan jalur modul-ajar)
const PRECACHE = [
  '/modul-ajar/',
  '/modul-ajar/index.html',
  '../guru-cibisd2.png',
  '/modul-ajar/manifest.json'
];

// ── Install: pre-cache aset utama ──
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => {
      return Promise.allSettled(
        PRECACHE.map(url => cache.add(url).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

// ── Activate: hapus cache lama ──
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => (k.startsWith('bgy-root-') || k === 'bgy-modul-ajar-v7') && k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function halamanOffline(){
  return new Response('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Koneksi bermasalah</title>'
    +'<body style="margin:0;font-family:system-ui,sans-serif;background:#f0f4f8;color:#1e293b;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:16px;text-align:center">'
    +'<div><h1 style="font-size:20px;margin:0 0 8px">Koneksi sedang bermasalah</h1><p style="margin:0 0 16px;color:#475569;font-size:15px">Halaman belum bisa dimuat. Cek internet, lalu coba lagi.</p>'
    +'<button onclick="location.reload()" style="min-height:44px;padding:0 22px;border:0;border-radius:10px;background:#0d7a8a;color:#fff;font-weight:700;font-size:15px;cursor:pointer">Coba lagi</button></div></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}

// ── Fetch: Cache First / Network Fallback untuk aset statis ──
self.addEventListener('fetch', e => {
  // Hanya tangani request HTTP/HTTPS (hindari chrome-extension dll)
  if (!e.request.url.startsWith('http')) return;
  if (/^\/(bgy-info|kontak)\.js$/.test(new URL(e.request.url).pathname)) return; // bar Info selalu versi terbaru
  if (new URL(e.request.url).pathname.startsWith('/sandi/')) return;
  if (new URL(e.request.url).pathname.startsWith('/admin/')) return;

  const wantsFreshPage=e.request.mode==='navigate'||e.request.destination==='document';
  if(wantsFreshPage){
    // Gagal koneksi: pakai halaman dari cache (semua cache tool, juga versi berakhiran "/"),
    // kalau tidak ada tampilkan halaman "Koneksi bermasalah" (bukan layar ERR_FAILED Chrome).
    e.respondWith(fetch(e.request).then(response=>{
      const copy=response.clone();
      if(response.ok)caches.open(CACHE).then(cache=>cache.put(e.request,copy));
      return response;
    }).catch(()=>{
      const path=new URL(e.request.url).pathname;
      return caches.match(e.request,{ignoreSearch:true})
        .then(r=>r||(path.endsWith('/')?null:caches.match(path+'/',{ignoreSearch:true})))
        .then(r=>r||halamanOffline());
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(cachedResponse=>cachedResponse||fetch(e.request)));
});
