const CACHE = "estrada-livre-v10-radinho";
const ASSETS = ["./", "index.html", "manifest.webmanifest",
  "assets/icon-192.png", "assets/icon-512.png", "assets/icon-maskable-512.png",
  "assets/apple-touch-icon.png", "assets/favicon-32.png", "assets/patrocinador-exemplo.jpg",
  "assets/radinho-chega-v10.mp3", "assets/radinho-aperta-v10.mp3", "assets/radinho-solta-v10.mp3"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match("index.html")))
  );
});

/* Web Push: aviso com app fechado. Honesto: no Android o som da notificação
   fechada é o padrão do celular + vibração; o som walkie-talkie customizado
   toca com o app aberto ou em segundo plano (realtime). */
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { corpo: e.data ? e.data.text() : "" }; }
  const tipo = d.tipo || "alerta";
  const title = d.titulo || d.title || "🚛 Estrada Livre";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.corpo || d.body || "Novidade na estrada. Abre o Estrada Livre!",
    icon: "assets/icon-512.png",
    badge: "assets/icon-192.png",
    tag: "estrada-" + tipo,
    renotify: true,
    requireInteraction: tipo === "sos",
    vibrate: tipo === "sos" ? [500,150,500,150,800] : [350,120,350],
    data: { url: d.url || "./?v=10" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./?v=10";
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) return c.focus();
    return clients.openWindow(url);
  }));
});
