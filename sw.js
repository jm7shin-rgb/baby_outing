// 오프라인에서도 열리도록 페이지와 사진을 저장해 둔다. 내용을 바꾸면 VERSION을 올린다.
const VERSION = "v6";
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","img/g01.jpg","img/g02.jpg","img/g03.jpg","img/g04.jpg","img/g05.jpg","img/g07.jpg","img/g08.jpg","img/g09.jpg","img/g10.jpg","img/g11.jpg","img/g12.jpg","img/g13.jpg","img/g15.jpg","img/g19.jpg","img/g22.jpg","img/g24.jpg","img/g26.jpg","img/g27.jpg","img/g28.jpg","img/g30.jpg","img/g31.jpg","img/g35.jpg","img/i01.jpg","img/i02.jpg","img/i03.jpg","img/i07.jpg","img/i08.jpg","img/i09.jpg","img/i12.jpg","img/i13.jpg","img/i16.jpg","img/i17.jpg","img/i20.jpg","img/i22.jpg","img/s01.jpg","img/s02.jpg","img/s04.jpg","img/s05.jpg","img/s06.jpg","img/s07.jpg","img/s08.jpg","img/s09.jpg","img/s10.jpg","img/s11.jpg","img/s13.jpg","img/s14.jpg","img/s15.jpg","img/s18.jpg","img/s19.jpg","img/s20.jpg","img/s21.jpg","img/t01.jpg","img/t02.jpg","img/t03.jpg","img/t04.jpg","img/t05.jpg","img/t06.jpg","img/t07.jpg","img/t08.jpg","img/t10.jpg","img/t11.jpg","img/t15.jpg","img/t20.jpg","img/t21.jpg","img/t22.jpg","img/t24.jpg","img/t26.jpg","img/t27.jpg","img/t28.jpg","img/t29.jpg","img/n01.jpg","img/n04.jpg","img/n05.jpg","img/n07.jpg","img/n08.jpg","img/n10.jpg","img/n11.jpg","img/n20.jpg","img/n22.jpg","img/n23.jpg","img/n31.jpg","img/n32.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // 온라인이면 새 내용을 받고, 안 되면 저장해 둔 것을 쓴다
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, {ignoreSearch:true})));
});
