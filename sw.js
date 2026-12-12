const C='sbc-v53';
const assets=['./','./index.html','./ephemeris.js','./hourly.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./icon-180.png','./recover.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^sbc-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL(self.registration.scope);if(r.method!=='GET'||!r.url.startsWith(base.href)||u.pathname.endsWith('/release.json'))return;const asset=assets.find(a=>new URL(a,base).pathname===u.pathname);if(!asset)return;e.respondWith((async()=>{const c=await caches.open(C);const hit=await c.match(asset);if(hit)return hit;return fetch(r);})());});
