self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: "AJSSS আপডেট", body: event.data ? event.data.text() : "নতুন নোটিফিকেশন এসেছে।" };
  }

  const notif = data.notification || data;
  const title = notif.title || data.title || "AJSSS আপডেট";
  const body = notif.body || data.body || "নতুন নোটিফিকেশন এসেছে।";
  const url = (data.data && data.data.url) || data.url || "./";
  const icon = notif.icon || "./logo.png";

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon,
      badge: icon,
      data: { url },
      tag: (data.data && data.data.tag) || "ajsss-alert",
      renotify: true
    })
  );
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
