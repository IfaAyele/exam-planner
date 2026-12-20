// Entrance: the page and its files load network first, so a new upload shows up at once.
// When offline the saved copy is used. Fonts are saved after the first online visit.
const C="entrance-v3",F=["./","index.html","bg.jpg","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png","icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(FONT.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))))});
