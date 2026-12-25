/* 한 번 열면 인터넷이 끊겨도 열리게 해 둔다. 새 판이 올라오면 다음에 열 때 바뀐다. */
var V = "si-7628703e", FILES = ["./", "q.js?v=7628703e", "sign.woff2", "text.woff2", "pen.woff2", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return k.indexOf("si-") === 0 && k !== V ? caches.delete(k) : null; })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(new Promise(function (ok) {
      var done = false, t = setTimeout(back, 2500);
      function back() { if (done) return; caches.match("./").then(function (m) { if (m && !done) { done = true; ok(m); } }); }
      fetch(r).then(function (x) { clearTimeout(t); if (!done) { done = true; ok(x); } }, function () { clearTimeout(t); if (!done) caches.match("./").then(function (m) { done = true; ok(m || Response.error()); }); });
    }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: false }).then(function (m) { return m || fetch(r); }));
});
