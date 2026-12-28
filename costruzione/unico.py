# cartella sito/ -> un solo file HTML con tutto dentro
import base64,os,mimetypes,re
Q=os.path.dirname(os.path.abspath(__file__))+'/';O=Q+'sito/';B=lambda f:base64.b64encode(open(O+f,'rb').read()).decode()
M={'.webp':'image/webp','.jpeg':'image/jpeg','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg','.mp4':'video/mp4','.woff2':'font/woff2'}
h=open(O+'index.html',encoding='utf8').read();g=open(O+'gioco.html',encoding='utf8').read();c=open(O+'gioco.js',encoding='utf8').read()
def r(s,a,b):
    assert s.count(a)>=1,a[:60]; return s.replace(a,b)
g=r(g,"function risorsa(p){return 'r/'+p.slice(2)}","function risorsa(p){return parent.RIS(p.slice(2))}")
g=r(g,'<script src="gioco.js"></script>',"<script>{const s=document.createElement('script');s.textContent=parent.CODICE();document.body.appendChild(s)}</script>")
h=r(h,'<link rel="manifest" href="manifest.webmanifest">','');h=r(h,'href="icona180.png"','href="data:image/png;base64,'+B('icona180.png')+'"');h=r(h,'<link rel="icon" href="icona192.png">','')
h=r(h,'src="icona180.png"','src="data:image/png;base64,'+B('icona180.png')+'"');h=r(h,'url(nero.woff2)','url(data:font/woff2;base64,'+B('nero.woff2')+')')
h,n=re.subn(r'try\{for\(const f of primi\).*?partito=false;return\}','await new Promise(r=>setTimeout(r,60));',h,flags=re.S);assert n==1
h=r(h,"if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});",'');h=r(h,"if(navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>setTimeout(()=>r.active&&r.active.postMessage('tutto'),4000))",'')
h=r(h,"G.src='gioco.html';",'');h=r(h,'document.body.appendChild(G);',"document.body.appendChild(G);{const d=G.contentDocument;d.open();d.write(testo('html-gioco'));d.close()}")
h=r(h,"$('come').hidden=!ios",'$(\'come\').hidden=true')
h=r(h,'<script>\n(()=>{',"""<script>
const testo=i=>{const e=document.getElementById(i),b=atob(e.textContent.trim()),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);e.remove();return new TextDecoder().decode(a)};
window.CODICE=()=>testo('codice');const fatti={};
function RIS(f){if(fatti[f])return fatti[f];const e=document.getElementById('f-'+f);if(!e)return'';const b=atob(e.textContent),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);const u=fatti[f]=URL.createObjectURL(new Blob([a],{type:e.dataset.m}));e.remove();return u}
</script>
<script>
(()=>{""")
D=[];b6=lambda s:base64.b64encode(s.encode()).decode()
for d,_,x in os.walk(O+'r'):
    for y in sorted(x): f=os.path.relpath(os.path.join(d,y),O);D.append('<script type="application/octet-stream" id="f-%s" data-m="%s">%s</script>'%(f[2:],M[os.path.splitext(f)[1]],B(f)))
D+=['<script type="text/plain" id="html-gioco">%s</script>'%b6(g),'<script type="text/plain" id="codice">%s</script>'%b6(c)]
k=h.index('<script>\nconst testo');h=h[:k]+'\n'.join(D)+'\n'+h[k:]
open(Q+'pacchetto/Castelli-in-Fiamme.html','w',encoding='utf8').write(h);print(len(D),'pezzi, %.1f MB'%(len(h)/1e6))
