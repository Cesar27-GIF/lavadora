// Recibe los avisos que ntfy.sh envía por Web Push y los muestra como notificación emergente del propio PWA.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  const m = d.message && typeof d.message == 'object' ? d.message : d;  // ntfy envía el mensaje dentro de "message"
  e.waitUntil(self.registration.showNotification(m.title || 'Lavadora', {
    body: typeof m.message == 'string' && m.message ? m.message : 'La lavadora tiene un aviso',
    icon: 'icono512.png', badge: 'icono.png', tag: 'lavadora', renotify: true, requireInteraction: true, vibrate: [300, 150, 300, 150, 300]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
