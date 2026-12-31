const CACHE="goodiys-v3",ZIP="jszip.min.js";
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE),open=await clients.matchAll({includeUncontrolled:true,type:"window"});
await Promise.allSettled([...open.map(w=>w.url),"manifest.json","icon-192.png","icon-512.png",ZIP].map(u=>c.add(u)));await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}catch(x){const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;throw x}})())});
