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
  const title = (payload && payload.notification && payload.notification.title) || (payload && payload.data && payload.data.title) || "AJSSS আপডেট";
  const body = (payload && payload.notification && payload.notification.body) || (payload && payload.data && payload.data.body) || "নতুন নোটিফিকেশন এসেছে।";
  const url = (payload && payload.data && payload.data.url) || "./";

  return self.registration.showNotification(title, {
    body,
    icon: "./logo.png",
    badge: "./logo.png",
    data: { url },
    tag: (payload && payload.data && payload.data.tag) || "ajsss-alert",
    renotify: true
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.focus();
          if ("navigate" in client) client.navigate(targetUrl).catch(() => {});
          return;
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
