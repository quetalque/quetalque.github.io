/* Guarda la página para que abra sin internet. Con señal, trae la versión nueva para la próxima vez. */
const C='mi-compra-1',F=['./','index.html','manifest.webmanifest','icono.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi-compra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
const clave=e.request.mode==='navigate'?new URL('./',self.registration.scope).href:e.request;
e.respondWith(caches.open(C).then(async c=>{const g=await c.match(clave,{ignoreSearch:true}),r=fetch(e.request).then(x=>{if(x.ok)c.put(clave,x.clone());return x});if(g){e.waitUntil(r.catch(()=>{}));return g}return r}))});
