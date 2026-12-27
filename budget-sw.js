// AND budget : fonctionnement hors ligne (réseau d'abord, cache en secours)
const C='budget-pro-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',()=>{});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||!(own||font))return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request,{ignoreSearch:true})||Response.error()}
  })());
});
