// FlussSim ist umgezogen: dieser Service Worker räumt den alten Offline-Speicher ab und meldet sich ab.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('flusssim-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://becherarbeit-svg.github.io/flusssim/');
})()));
