/* eslint-disable no-undef */
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let title = "AJSSS আপডেট";
  let body = "নতুন পেমেন্ট আপডেট এসেছে।";
  let url = "./";

  if (event.data) {
    try {
      const data = event.data.json();
      title = data?.notification?.title || data?.data?.title || data?.title || title;
      body = data?.notification?.body || data?.data?.body || data?.body || body;
      url = data?.fcmOptions?.link || data?.data?.url || data?.url || url;
    } catch (_) {
      body = event.data.text() || body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "./logo.png",
      badge: "./logo.png",
      data: { url },
      tag: "ajsss-push"
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || "./";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.navigate?.(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
