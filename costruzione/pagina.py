# sito/ -> pagina/ : stessa cosa in pochi file, per la pagina privata
import base64,os,json,shutil,re
Q=os.path.dirname(os.path.abspath(__file__))+'/';O=Q+'sito/';D=Q+'pagina/';shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
M={'.webp':'image/webp','.jpeg':'image/jpeg','.mp3':'audio/mpeg','.mp4':'video/mp4'};B=lambda f:base64.b64encode(open(O+f,'rb').read()).decode()
def r(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:60]);return s.replace(a,b)
F=sorted(os.path.relpath(os.path.join(d,y),O+'r') for d,_,x in os.walk(O+'r') for y in x)
P=[[]];z=0
for f in F:
    q=B('r/'+f)
    if z+len(q)>8e6:P.append([]);z=0
    P[-1].append('METTI(%s,%s,"%s");'%(json.dumps(f),json.dumps(M[os.path.splitext(f)[1]]),q));z+=len(q)
for i,p in enumerate(P):open(D+'risorse%d.js'%(i+1),'w').write('// immagini, suoni e video del gioco\n'+'\n'.join(p)+'\n')
g=open(O+'gioco.html',encoding='utf8').read();g=r(g,"function risorsa(p){return 'r/'+p.slice(2)}","function risorsa(p){return parent.RIS(p.slice(2))}");open(D+'gioco.html','w',encoding='utf8').write(g)
c=open(O+'gioco.js',encoding='utf8').read();c=r(c,'fetch(SUONI[k].url)','parent.PRENDI(SUONI[k].url)');open(D+'gioco.js','w',encoding='utf8').write(c)
h=open(O+'index.html',encoding='utf8').read()
h=r(h,'<title>Castelli in Fiamme</title>','<title>Castelli in Fiamme</title>\n<meta name="claude:search" content="Castelli in Fiamme, gioco di carte e castelli per telefono e computer, sempre in orizzontale. Si gioca un duello in tempo reale contro il computer: si schierano truppe, si tirano colpi e si abbatte il castello rosso. Carte illustrate in stile anime, cinque comandanti con mosse speciali, buste da aprire, album e arene.">')
h=r(h,'<link rel="manifest" href="manifest.webmanifest">','')
h=re.sub(r'<p id="come" hidden>.*?</p>','<p id="come" hidden></p>',h,flags=re.S)
h=r(h,'$(\'come\').hidden=!ios','$(\'come\').hidden=true')
h=r(h,"if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});",'')
h=r(h,"if(navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>setTimeout(()=>r.active&&r.active.postMessage('tutto'),4000))",'')
h,n=re.subn(r'try\{for\(const f of primi\).*?partito=false;return\}',"try{for(let i=1;i<=%d;i++){await pacco(i);q=4+i*%.1f;bar.style.width=q+'%%'}}catch{$('n').textContent='Connessione assente. Controlla internet e tocca Gioca.';$('gioca').hidden=false;$('b').hidden=true;partito=false;return}"%(len(P),76/len(P)),h,flags=re.S);assert n==1
h=r(h,'<script>\n(()=>{',"""<script>
const DATI={},fatti={},grezzi={},presi={};
function METTI(f,m,d){DATI[f]=[m,d]}
function RIS(f){if(fatti[f])return fatti[f];const e=DATI[f];if(!e)return '';const b=atob(e[1]),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);delete DATI[f];const o=new Blob([a],{type:e[0]}),u=fatti[f]=URL.createObjectURL(o);grezzi[u]=o;return u}
function PRENDI(u){return Promise.resolve(new Response(grezzi[u]))}
function pacco(i){return presi[i]||(presi[i]=new Promise((si,no)=>{const s=document.createElement('script');s.src='risorse'+i+'.js';s.onload=()=>{s.remove();si()};s.onerror=()=>{delete presi[i];s.remove();no()};document.head.append(s)}))}
</script>
<script>
(()=>{""")
open(D+'index.html','w',encoding='utf8').write(h)
for f in('icona180.png','icona192.png','nero.woff2'):shutil.copy(O+f,D)
