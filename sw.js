const C="promoverso-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html"])))});
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate")return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put("index.html",k));return r})
.catch(()=>caches.match("index.html")))});