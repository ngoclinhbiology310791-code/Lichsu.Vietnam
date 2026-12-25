const CACHE = "lich-su-viet-nam-v123";
const CORE_FILES = ["./", "index.html", "style.css?v=123", "data72-core.js?v=123", "data81-app.js?v=123", "data81-supp.js?v=123", "v83-upgrade.js?v=123", "v123-upgrade.js?v=123", "manifest.json", "hero.webp", "ban-do-lich-su.webp", "icon-192.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const isNav = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isNav) {
    e.respondWith(fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match("index.html"))));
    return;
  }
  /* Runtime cache: du lieu nap luoi chi tai va luu offline khi mo dung phan do.
     Offline + chua tung tai: tra 504 sach de UI bao can mang, khong unhandled rejection. */
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok && (res.type === "basic" || res.type === "cors")) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
  }).catch(() => new Response("Offline: muc nay chua duoc tai, can ket noi mang lan dau.", {status: 504, headers: {"Content-Type": "text/plain; charset=utf-8"}}))));
});
