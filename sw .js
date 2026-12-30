// Ambil dari internet dulu; pakai simpanan hanya saat offline.
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || r.headers.has("range") || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open("hal-kecil").then(c => fetch(r).then(res => {
    if (res.status === 200) c.put(r, res.clone());
    return res;
  }).catch(() => c.match(r))));
});
