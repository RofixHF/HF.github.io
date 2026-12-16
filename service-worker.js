// The old React site installed a service worker that cached it.
// This replacement clears those caches and removes itself so visitors get the new site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({type: 'window'})) c.navigate(c.url);
  })());
});
