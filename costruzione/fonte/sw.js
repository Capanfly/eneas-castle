// tiene il gioco sul telefono: dopo la prima volta parte anche senza internet
const V='castelli-__V__',F=__F__;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','gioco.html','gioco.js','apertura.js','nero.woff2'].map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('castelli-')&&k!==V)await caches.delete(k);await clients.claim()})()));
self.addEventListener('message',e=>{if(e.data!=='tutto')return;e.waitUntil((async()=>{const c=await caches.open(V);let n=0;const giu=async f=>{try{if(!await c.match(f)){const r=await fetch(f,{cache:'no-cache'});if(r.ok)await c.put(f,r)}n++}catch{}if(n%20===0||n===F.length)e.source.postMessage({n,di:F.length})};const q=F.slice();await Promise.all([0,1,2,3].map(async()=>{while(q.length)await giu(q.shift())}))})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith((async()=>{
 const c=await caches.open(V),g=e.request.headers.get('range');let r=await c.match(u.origin+u.pathname);
 if(!r){r=await fetch(g?u.href:e.request);if(r.status===200)await c.put(u.origin+u.pathname,r.clone())}
 if(!g||r.status!==200)return r;
 const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(g);if(!m)return new Response(b,{headers:r.headers});const a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1; // Safari chiede i video a pezzi
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})})())});
