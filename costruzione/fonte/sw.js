// tiene il gioco sul telefono. Ogni file ha la sua impronta: con una versione nuova si riscarica solo cio' che e' cambiato
const F=__F__,N='castelli-file',ESS=__E__,SC=self.registration.scope,volo=new Map();let A;const cas=()=>A||(A=caches.open(N)),chi=f=>SC+f+'?h='+F[f];
const impronta=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].slice(0,5).map(x=>x.toString(16).padStart(2,'0')).join('');
async function cerca(f){const c=await cas(),r=await c.match(chi(f));if(r)return r;
 for(const k of await caches.keys())if(k!==N&&k.startsWith('castelli-')){const v=await(await caches.open(k)).match(SC+f);if(v&&await impronta(await v.clone().arrayBuffer())===F[f]){await c.put(chi(f),v.clone()).catch(()=>{});return v}}}
// scarica una volta sola anche se lo chiedono in due; si conserva soltanto se e' davvero il file di questa versione
function giu(f){let p=volo.get(f);if(!p){p=(async()=>{const r=await fetch(chi(f),{cache:'no-cache'});if(!r.ok)throw Error(f+' '+r.status);const b=await r.arrayBuffer(),h={'Content-Type':r.headers.get('Content-Type')||'application/octet-stream'},ok=await impronta(b)===F[f];if(ok)cas().then(c=>c.put(chi(f),new Response(b.slice(0),{headers:h}))).catch(()=>{});return{b,h,ok}})();volo.set(f,p);p.finally(()=>volo.delete(f)).catch(()=>{})}return p}
const fila=async(l,n,fa)=>{const q=l.slice();await Promise.all(Array.from({length:n},async()=>{while(q.length)await fa(q.shift())}))};
// la versione nuova subentra solo quando ha gia' in casa gioco, schermata iniziale e storia
self.addEventListener('install',e=>e.waitUntil(fila(ESS,3,async f=>{if(await cerca(f))return;const x=await giu(f);if(!x.ok)throw Error('vecchio '+f);await(await cas()).put(chi(f),new Response(x.b.slice(0),{headers:x.h}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('message',e=>{if(e.data!=='tutto')return;e.waitUntil((async()=>{let n=0,tutti=true;const l=Object.keys(F);await fila(l,2,async f=>{if(self.registration.waiting){tutti=false;return}try{if(!await cerca(f))tutti=(await giu(f)).ok&&tutti;n++}catch{tutti=false}if(n%20===0||n===l.length)e.source.postMessage({n,di:l.length})});
 if(tutti){for(const k of await caches.keys())if(k!==N&&k.startsWith('castelli-'))await caches.delete(k);const c=await cas(),buone=new Set(l.map(chi));for(const r of await c.keys())if(!buone.has(r.url))await c.delete(r)}})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(SC))return;const f=decodeURI(e.request.url.slice(SC.length).split(/[?#]/)[0])||'index.html';if(!F[f])return;e.respondWith((async()=>{
 const g=e.request.headers.get('range');let r=await cerca(f).catch(()=>null);if(!r){const x=await giu(f);r=new Response(x.b.slice(0),{headers:x.h})}
 if(!g)return r;
 const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(g);if(!m)return new Response(b,{headers:r.headers});const a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1; // Safari chiede i video a pezzi
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})})())});
