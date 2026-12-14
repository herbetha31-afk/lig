const CACHE_NAME = "life-planner-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.js",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.url.includes("/api/")) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: "LIFE PLANNER", body: event.data ? event.data.text() : "" };
  }

  const isAr = data.language === "ar";
  const actions = data.type === "task"
    ? [
        { action: "complete", title: isAr ? "تم الإنجاز" : "Выполнено" },
        { action: "snooze", title: isAr ? "تأجيل ١٠ د" : "Отложить 10 мин" },
      ]
    : [];

  event.waitUntil(
    self.registration.showNotification(data.title || "LIFE PLANNER", {
      body: data.body || "",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: data.taskId ? `task-${data.taskId}` : `lp-${Date.now()}`,
      data,
      actions,
      requireInteraction: data.type === "alarm",
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};

  if (event.action === "complete" && data.taskId && data.clientId) {
    event.waitUntil(
      fetch(`/api/tasks/${data.taskId}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId: data.clientId }),
      })
    );
    return;
  }

  if (event.action === "snooze" && data.taskId && data.clientId) {
    event.waitUntil(
      fetch(`/api/tasks/${data.taskId}/snooze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId: data.clientId, minutes: 10 }),
      })
    );
    return;
  }

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      if (clients.length > 0) {
        return clients[0].focus();
      }
      return self.clients.openWindow("/");
    })
  );
});
