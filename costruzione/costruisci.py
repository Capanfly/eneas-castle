# HTML originale -> versione iPhone in cartella sito/
import re,base64,io,os,json,hashlib,pickle,shutil,sys
from PIL import Image
S='/tmp/claude-0/s/005391679232/scratchpad/'; Q=os.path.dirname(os.path.abspath(__file__))+'/'; O=Q+('prova3d/' if os.environ.get('PROVA') else 'sito/')
shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'r')
h=open('/home/user/castelli3d-cpp/src/gioco.html',encoding='utf8').read()
best=pickle.load(open(S+'ip/best.pkl','rb')); s0=re.search(r'id="sorgente">(.*?)</script>',h,re.S)[1]
WR=dict((f,k) for k,f in re.findall(r'(\w+): risorsa\("\./([^"]+)"\)',s0[s0.index('const WR = {'):][:12000]))
n=hd=0
NOME="Enea's Castle"  # nome mostrato: icona, avvio e home
def salva(m):
    global n,hd
    f,b=m[1],base64.b64decode(m[3]); k=WR.get(f,''); 
    if f in best:
        b=best[f][3]; im=Image.open(io.BytesIO(b)); cap=2048 if re.match(r'a\d$|corpo|logo|vampa|masch',k) else 1200 if re.match(r'(pred|arci|giga|zapp|ladr|piro|cura|fale|barr)',k) else 1680
        if im.width>cap: q=io.BytesIO(); im.convert('RGB').resize((cap//2*2,round(im.height*cap/im.width/2)*2),Image.LANCZOS).save(q,'JPEG',quality=88,optimize=True,subsampling=0); b=q.getvalue()
        hd+=1
    p=O+'r/'+f; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'wb').write(b); n+=1; return ''
h=re.sub(r'<script type="application/octet-stream" id="file-([^"]+)" data-mime="([^"]+)">([^<]*)</script>\s*',salva,h)
def cambia(a,b,q=1):
    global h
    if h.count(a)<1: sys.exit('non trovato: '+a[:70])
    h=h.replace(a,b) if q==0 else h.replace(a,b,q)
i=h.index('const archivio = new Map();'); j=h.index('</script>',i); h=h[:i]+"function risorsa(p){return 'r/'+p.slice(2)}\n"+h[j:]
cambia('ROT = tall && coarse.matches && mode === "fight";','ROT = false;')
cambia('let qual = lightStart?1:2;','let qual = 2;')
cambia('antialias: !lightStart','antialias: true')
cambia('if (slow > 30 && qual > 1) {','if (slow > 30 && qual > 1.25) {'); cambia('qual = qual > 1.5 ? 1.5 : 1;','qual = qual > 1.6 ? 1.6 : 1.25;')
# castelli fuori dalla tacca
cambia('Math.min(VW / (WW + 22), VH / 215)','Math.min((VW - 1.7 * Math.max(parent.TACCA||0, 0)) / (WW + 22), VH / 215)')
h=re.sub(r'env\(safe-area-inset-(top|right|bottom|left)\)',lambda m:'var(--s'+m[1][0]+')',h)
cambia('"I duelli funzionano solo aprendo il gioco su claude.ai con il tuo account."','"I duelli con gli amici non sono ancora attivi in questa versione."')
cambia('</head>','<style>'+open(Q+'fonte/iphone.css').read()+open(Q+'fonte/scena.css').read()+open(Q+'fonte/castelli.css').read()+(open(Q+'fonte/due.css').read() if not os.environ.get('VECCHIO') else '')+'</style></head>')
cambia('Avvio troppo lento. Controlla la connessione o apri il gioco in una nuova scheda del browser.','Ci sta mettendo più del solito. Controlla la connessione.')
# il codice sta in un file suo: il telefono lo compila una volta sola e lo tiene in memoria
m=re.search(r'<script type="text/plain" id="sorgente">(.*?)</script>',h,re.S); open(O+'gioco.js','w',encoding='utf8').write(open(Q+'fonte/gioco-premium.js',encoding='utf8').read().replace('<h1>Castelli in Fiamme</h1>','<h1>'+NOME+'</h1>'));import aggiunte;aggiunte.applica(O); h=h[:m.start()]+h[m.end():]
k=h.index('<script>\n const codice='); h=h[:k]+'<script src="gioco.js"></script>\n</body></html>\n'; open(O+'gioco.html','w',encoding='utf8').write(h)
for f in ('index.html','manifest.webmanifest'):
    t=open(Q+'fonte/'+f,encoding='utf8').read()
    for a,b in (('Castelli<br>in Fiamme',NOME.replace(' ','<br> ')),('Castelli in Fiamme',NOME),('content="Castelli"','content="'+NOME+'"'),('"short_name":"Castelli"','"short_name":"'+NOME+'"')): t=t.replace(a,b)
    open(O+f,'w',encoding='utf8').write(t)
shutil.copytree(Q+'fonte/truppe',O+'r/truppe',ignore=shutil.ignore_patterns("actors","*.json")); [shutil.copy(Q+'fonte/truppe/actors/'+f,O+'r/actors/') for f in os.listdir(Q+'fonte/truppe/actors')]; shutil.copytree(Q+'fonte/scene',O+'r/scene'); shutil.copytree(Q+'fonte/strade',O+'r/strade'); shutil.copytree(Q+'fonte/mondi',O+'r/mondi'); import mondi; [os.remove(O+'r/'+f+'.jpeg') for f in mondi.VECCHI]; shutil.copytree(Q+'fonte/eroi',O+'r/eroi'); shutil.copytree(Q+'fonte/storia',O+'r/storia'); shutil.copytree(Q+'fonte/avvio',O+'r/avvio'); shutil.copytree(Q+'fonte/drago',O+'r/drago'); shutil.copytree(Q+'fonte/carte',O+'r/carte'); shutil.copy(Q+'fonte/apertura.js',O+'apertura.js')
for k in ('bruno','vela','cenere','nix','ondina'): os.remove(O+'r/'+k+'.mp4')
L=Image.open('/home/user/castelli-cpp/dati/mondo/logo.png').convert('RGBA')
for z in (180,192,512):
    B=Image.new('RGB',(z,z),(28,18,48)); d=Image.radial_gradient('L').resize((z,z)); B=Image.composite(Image.new('RGB',(z,z),(12,9,24)),Image.new('RGB',(z,z),(122,40,30)),d); l=L.copy(); l.thumbnail((int(z*.8),int(z*.8)),Image.LANCZOS); B.paste(l,((z-l.width)//2,(z-l.height)//2),l); B.save(O+'icona%d.png'%z,optimize=True)
shutil.copy(S+'c3d/font/1.woff2',O+'nero.woff2')
import subprocess; subprocess.run([sys.executable,Q+'volume/monta.py',O],check=True)
F=[]; T=0
for r,_,x in os.walk(O):
    for y in x: p=os.path.relpath(os.path.join(r,y),O); F.append(p); T+=os.path.getsize(O+p)
v=hashlib.sha256(b''.join(open(O+f,'rb').read() for f in sorted(F))).hexdigest()[:10]
prio=lambda f:(f.endswith('.mp4'),(f.startswith(('r/eroi/','r/storia/','r/carte/')) and 1 or f.startswith('r/scene/') and 2) or f.startswith('r/') and 3 or 0,f.startswith('r/') and not f.endswith('.jpeg'),f)
imp={f:hashlib.sha256(open(O+f,'rb').read()).hexdigest()[:10] for f in sorted(F,key=prio)}; ess=['index.html','gioco.html','gioco.js','apertura.js','nero.woff2']+[f for f in imp if f.startswith(('r/avvio/','r/eroi/','r/storia/','r/carte/'))]
open(O+'sw.js','w').write(open(Q+'fonte/sw.js').read().replace('__F__',json.dumps(imp,separators=(',',':'))).replace('__E__',json.dumps(ess)))
print(n,'risorse,',hd,'in alta qualita, totale %.1f MB, %d file, versione %s'%(T/1e6,len(F),v))
