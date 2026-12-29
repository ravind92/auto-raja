const C='auto-raja-f3ff322aa244eefa30',F=['./','g3.js?v=a244eefa30','three.min.js','baloo-2-latin-wght-normal.woff2','baloo-2-latin-ext-wght-normal.woff2','baloo-2-devanagari-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('auto-raja')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* newest version when online, saved copy when offline */
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!u.startsWith(self.registration.scope))return;e.respondWith(fetch(u,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(u.split('?c=')[0],k))}return r}).catch(()=>caches.match(u).then(r=>r||caches.match(u,{ignoreSearch:true}))))});
