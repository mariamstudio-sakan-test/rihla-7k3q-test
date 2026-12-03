const C='rihla-v1';const F=['./','index.html','app.css','app.js','manifest.json','lace_sym.jpg','lace.jpg','lace_l.jpg','frame.jpg','cover.jpg','back.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
