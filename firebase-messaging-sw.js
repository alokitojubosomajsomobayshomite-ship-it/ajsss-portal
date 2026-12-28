importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDxZU7dKw__Xv_Ts0JDMXGtlwBbYuCS2Ws",
  authDomain: "ajsss-portal.firebaseapp.com",
  projectId: "ajsss-portal",
  storageBucket: "ajsss-portal.firebasestorage.app",
  messagingSenderId: "613165143254",
  appId: "1:613165143254:web:4d99670144960c61e1a577",
  measurementId: "G-1L3TXN5N0Q"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const n = payload.notification || {};
  const d = payload.data || {};
  const title = n.title || d.title || "AJSSS আপডেট";
  const options = {
    body: n.body || d.body || "নতুন নোটিফিকেশন এসেছে।",
    icon: n.icon || d.icon || "./logo.png",
    badge: "./logo.png",
    data: { url: d.url || n.click_action || "./" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("push", (event) => {
  if (!event.data) return;
  let payload = {};
  try { payload = event.data.json(); } catch (e) { payload = { notification: { body: event.data.text() } }; }
  if (payload.fcmMessageId) return;
  const n = payload.notification || payload;
  const d = payload.data || {};
  const title = n.title || d.title || "AJSSS আপডেট";
  const options = {
    body: n.body || d.body || "নতুন নোটিফিকেশন এসেছে।",
    icon: n.icon || d.icon || "./logo.png",
    badge: "./logo.png",
    data: { url: d.url || n.url || "./" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});
