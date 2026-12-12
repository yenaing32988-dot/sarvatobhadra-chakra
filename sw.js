const C='sbc-v24';
const assets=['./','./index.html','./ephemeris.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^sbc-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const u=new URL(r.url);if(!u.href.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(C);if(r.mode==='navigate'){return await c.match('./index.html')||fetch(r);}return await c.match(r)||fetch(r);})());});
