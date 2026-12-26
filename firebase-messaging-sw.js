importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDxZU7dKw__Xv_Ts0JDMXGtlwBbYuCS2Ws",
  authDomain: "ajsss-portal.firebaseapp.com",
  projectId: "ajsss-portal",
  storageBucket: "ajsss-portal.firebasestorage.app",
  messagingSenderId: "613165143254",
  appId: "1:613165143254:web:4d99670144960c61e1a577"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "AJSSS আপডেট";
  const options = {
    body: payload.notification?.body || "নতুন পেমেন্ট বা নোটিশ আপডেট এসেছে।",
    icon: "logo.png",
    badge: "logo.png",
    data: { url: payload.data?.url || "./" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || "./";
  event.waitUntil(clients.openWindow(targetUrl));
});
