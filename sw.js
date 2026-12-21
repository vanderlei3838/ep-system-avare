const CACHE='ep-system-v1-atualiza-sempre';
const ASSETS=['./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png','./assets/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);try{const r=await fetch('./index.html',{cache:'no-store'});if(r.ok)await c.put('./index.html',r);}catch(_){}await c.addAll(ASSETS).catch(()=>{});await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin)return;
const ehPagina=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html');
if(ehPagina){e.respondWith((async()=>{try{const r=await fetch(e.request.url,{cache:'no-store'});if(r.ok){const c=await caches.open(CACHE);c.put('./index.html',r.clone());}return r;}catch(_){return (await caches.match('./index.html'))||Response.error();}})());return;}
e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request,{ignoreSearch:true});const rede=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>hit);return hit||rede;})());});
