const C='rihla-v2';const F=['./','index.html','app.css','imgs.js','glue.js','i_lace_sym.js','i_lace.js','i_lace_l.js','i_cover.js','i_back.js','app.js','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
