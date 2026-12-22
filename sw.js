const CACHE = "lich-su-viet-nam-v51";
const CORE_FILES = ["./", "index.html", "manifest.json"];
const OPTIONAL_ASSETS = ["data51-ev-tien-su.js", "data51-ev-van-lang.js", "data51-ev-bac-thuoc-1.js", "data51-ev-van-xuan.js", "data51-ev-tu-chu.js", "data51-ev-dinh-tien-le.js", "data51-ev-ly.js", "data51-ev-tran.js", "data51-ev-ho-minh.js", "data51-ev-le-so.js", "data51-ev-phan-tranh.js", "data51-ev-tay-son.js", "data51-ev-nguyen.js", "data51-ev-phap-thuoc.js", "data51-ev-cach-mang-45.js", "data51-ev-khang-phap.js", "data51-ev-chia-cat.js", "data51-ev-khang-my.js", "data51-ev-bien-gioi.js", "data51-fig.js", "data51-bat.js", "hero.webp", "icon-192.png", "icon-512.png", "icon-180.png", "icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(async cache => {
      await cache.addAll(CORE_FILES);
      await Promise.allSettled(OPTIONAL_ASSETS.map(url => cache.add(url)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const isNav = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isNav) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match("index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && (res.type === "basic" || res.type === "cors")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
