/* ABYSS VOID v3.2 — Firebase Cloud Messaging Background Service Worker */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyApyMGavwxDkAusArdpCxTm5gpSI6Utu4w",
  authDomain: "nnnnnn-91740.firebaseapp.com",
  projectId: "nnnnnn-91740",
  storageBucket: "nnnnnn-91740.firebasestorage.app",
  messagingSenderId: "871635991291",
  appId: "1:871635991291:web:00dbcbc4ce3086be43ce5e",
  measurementId: "G-XR3ESC8BC6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const notif = payload.notification || {};
  const title = notif.title || data.title || 'ABYSS VOID';
  const body = notif.body || data.body || 'لديك رسالة جديدة';
  const icon = notif.icon || data.icon || './icon-192.png';
  const roomCode = data.roomCode || '';

  return self.registration.showNotification(title, {
    body,
    icon,
    badge: icon,
    tag: roomCode ? `abyss-fcm-${roomCode}` : `abyss-fcm-${Date.now()}`,
    renotify: true,
    vibrate: [200, 100, 200],
    data: { roomCode, url: data.url || './index.html' }
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetUrl = data.url || './index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.focus();
          if (data.roomCode) {
            client.postMessage({ type: 'OPEN_ROOM', roomCode: data.roomCode });
          }
          return;
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
