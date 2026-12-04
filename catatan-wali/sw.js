/* Catatan Wali pindah ke /catatan-walas/. SW lama membersihkan diri lalu mengarahkan halaman yang terbuka. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('bgy-catatan-wali-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const list = await self.clients.matchAll({ type: 'window' });
    list.forEach(c => { try { c.navigate('/catatan-walas/'); } catch (_) {} });
  })());
});
