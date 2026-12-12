const C='sbc-v25';
const assets=['./','./index.html','./ephemeris.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^sbc-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(C);if(r.mode==='navigate'){try{const res=await fetch(r,{cache:'no-store'});if(res.ok){await c.put('./index.html',res.clone());return res;}}catch{}return await c.match('./index.html')||Response.error();}return await c.match(r)||fetch(r);})());});
