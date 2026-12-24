const CACHE = "lich-su-viet-nam-v112";
const CORE_FILES = ["./", "index.html", "style.css?v=112", "data72-core.js?v=112", "data81-app.js?v=112", "data81-supp.js?v=112", "v83-upgrade.js?v=112", "v112-upgrade.js?v=112", "manifest.json", "hero.webp", "icon-192.png", "icon-512.png", "icon-180.png", "icon-maskable-512.png"];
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
  /* Runtime cache: du lieu nap luoi (data63/data71-fig/stories/rulers-1..3/data51) chi tai va luu offline khi mo dung phan do. */
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok && (res.type === "basic" || res.type === "cors")) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
  })));
});
