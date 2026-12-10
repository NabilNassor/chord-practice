const C='chords-v12',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
const put=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 /* pages: newest from the network, cached copy when offline */
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match('index.html'))));return}
 e.respondWith(caches.match(q).then(hit=>{const net=fetch(q).then(r=>put(q,r)).catch(()=>hit);return hit||net}))});
