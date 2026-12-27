importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDxZU70w_Xv_TSoDXNO1leBDYUC5ZWs",
  authDomain: "ajsss-portal.firebaseapp.com",
  projectId: "ajsss-portal",
  storageBucket: "ajsss-portal.firebasestorage.app",
  messagingSenderId: "613163143254",
  appId: "1:613163143254:web:4d99670144960c61e1a377",
  measurementId: "G-1L3TXN3NQQ"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const n = payload?.notification || {};
  const d = payload?.data || {};
  const title = n.title || d.title || "AJSSS নতুন বার্তা";
  const body = n.body || d.body || "নতুন পেমেন্ট রিকোয়েস্ট এসেছে।";
  const url = d.url || "/ajsss-portal/";

  self.registration.showNotification(title, {
    body,
    icon: "./logo.png",
    badge: "./logo.png",
    data: { url }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || "/ajsss-portal/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
