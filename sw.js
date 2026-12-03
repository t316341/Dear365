// Dear365｜日日有你 — service worker (push notifications)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Dear365｜日日有你', {
    body: d.body || '今天的牌已經準備好了 ✦',
    tag: d.tag || 'dear365',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { char: d.char || '' },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL('./?c=' + encodeURIComponent(e.notification.data && e.notification.data.char || ''), self.registration.scope).href;
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if ('navigate' in c) { try { await c.navigate(url); } catch (x) {} }
      if ('focus' in c) return c.focus();
    }
    return self.clients.openWindow(url);
  })());
});
