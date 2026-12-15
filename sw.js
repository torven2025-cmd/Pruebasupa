// Service worker: permite instalar el juego y guarda en el teléfono las imágenes del juego (carpeta a/, nombres por contenido = inmutables).
// El HTML NO se guarda: así las actualizaciones llegan siempre.
const C='br-a-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('br-a-'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!/\/a\/[0-9a-f]{12}\.(webp|jpg|png|gif|svg)$/.test(u.pathname))return;
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}));
});
