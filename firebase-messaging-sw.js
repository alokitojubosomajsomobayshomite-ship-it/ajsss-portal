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
const LOGO_URL = new URL("./logo.png", self.location.href).toString();
const DEFAULT_URL = new URL("./", self.location.href).toString();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || "AJSSS আপডেট";
  const body = payload.notification?.body || payload.data?.body || "নতুন নোটিফিকেশন এসেছে।";
  const icon = payload.data?.icon || payload.notification?.icon || LOGO_URL;
  const badge = payload.data?.badge || icon;
  const url = payload.data?.url || payload.fcmOptions?.link || DEFAULT_URL;

  const options = {
    body,
    icon,
    badge,
    data: { url },
    tag: payload.data?.tag || "ajsss-alert",
    renotify: true
  };

  if (payload.data?.image) {
    options.image = payload.data.image;
  }

  return self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || DEFAULT_URL;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          try {
            await client.navigate(targetUrl);
          } catch (_) {}
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
