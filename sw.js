const V="styletoys-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(["/","/index.html"])));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/admin"))return;
  if(u.pathname.startsWith("/images/")){
    e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n;}))));return;}
  e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put(r,cp));return n;}).catch(()=>caches.match(r).then(m=>m||caches.match("/"))));
});
