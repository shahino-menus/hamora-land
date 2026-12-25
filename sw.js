const CACHE="hamora-land-v23";const ASSETS=["./","./index.html","./admin.html","./landing.html","./links.html","./links-manifest.json","./manifest.json","./admin-manifest.json","./assets/logo.png","./assets/icon-512.png","./assets/icon-192.png","./assets/icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  const isDoc=e.request.mode==="navigate"||e.request.destination==="document";
  e.respondWith(fetch(e.request,isDoc?{cache:"no-cache"}:undefined).then(r=>{
    if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{})}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:isDoc}).then(r=>r||Response.error())));
});
