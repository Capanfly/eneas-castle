# personaggi in volume: luce, rilievo, griglia, martelli e Falena 3D. Si applica alla cartella appena costruita
import os,json,shutil,sys
Q=os.path.dirname(os.path.abspath(__file__))+'/';A=B=sys.argv[1]
s=open(A+'gioco.js',encoding='utf8').read()
def cambia(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
from PIL import Image;import numpy as np
C=json.load(open(Q+'dati/corpi.json'))
import re
ANC={k:float(v) for k,v in re.findall(r'(\w+):(-?[\d.]+)',re.search(r'bodyAnchor=\{([^}]*)\}',s).group(1))};GIU=re.search(r'bodyGiu=\{([^}]*)\}',s).group(1)
os.makedirs(B+'r/vol/parti',exist_ok=True)
def orlo(k,J,im): # il fondo del busto sparisce dietro la cintura: ritaglio messo nel disegno
    from PIL import ImageDraw
    W,H=J['w'],J['h'];w=W/H;h=min(57 if k[:-1] in('gigante','predone') else 55,84/w);b=h*w;an=ANC.get(k,.5);q=4;m=Image.new('L',(W*q,H*q),0)
    P=[(-an*b-1,-99),(b,-99),(b,-5),(b*.32,-3),(b*.22,1)]+[((1-t)**2*b*.22-t*t*b*.21,(1-t)**2+8*t*(1-t)+t*t) for t in np.linspace(0,1,12)]+[(-b*.3,-4),(-an*b-1,-1)]
    ImageDraw.Draw(m).polygon([((x+an*b)/b*W*q,(y-4+h)/h*H*q) for x,y in P],fill=255);m=np.array(m.resize((W,H),Image.LANCZOS));a=np.array(im);a[:H,:W,3]=np.minimum(a[:H,:W,3],m);return Image.fromarray(a)
FATTI=set()
# braccio dietro il busto: spalla (sul corpo), gomito (sul pezzo), spessore, colori
BRACCI={'lanciere1':[58,44,82,60,8.5],'lanciere2':[60,48,74,62,8],'lanciere3':[56,50,76,64,8.5],
'scudiero1':[57,42,74,29,7.5],'scudiero2':[56,44,68,36,8],'scudiero3':[54,40,74,22,8]}
for k,J in C.items(): # celle vuote della griglia: non si disegnano
    im=Image.open(Q+'dati/'+k+'.webp').convert('RGBA')
    if k[:-1] not in('bruno','gigante','vela','cenere') and k+':' not in GIU: im=orlo(k,J,im);im.save(B+'r/vol/'+k+'.webp',quality=91);FATTI.add(k+'.webp')
    a=np.array(im)[...,3]
    def masc(r): x,y,w,h=r;return ''.join('1' if a[y+h*j//14:y+h*(j+1)//14+1,x+w*i//16:x+w*(i+1)//16+1].max(initial=0)>6 else '0' for j in range(14) for i in range(16))
    J['m']=masc([0,0,J['w'],J['h']])
    if k[:-1] not in('bruno','gigante','vela','cenere','nix','ondina'):
        J['me']=1
        for p in J['p']: p['me']=1
    for p in J['p']:
        if p['r']: p['m']=masc(p['r'])
        if p['r'] and k[:-1] not in('bruno','gigante'): # l'arma resta dritta: la profondita' del pezzo diventa un piano
            x,y,w,h=p['r'];g=np.array(p['g'],float).reshape(-1,3);P=[(i/16,j/14,1) for j in range(15) for i in range(17)]
            o=np.array([a[min(y+h-1,int(y+h*j)),min(x+w-1,int(x+w*i))]>128 for i,j,_ in P]);q,*_=np.linalg.lstsq(np.array(P)[o],g[o,0],rcond=None);g[:,0]=(np.array(P)@q).clip(0,255);p['g']=[int(v) for v in g.ravel()];p['pi']=1
    if k in BRACCI: J['br']=BRACCI[k]
    if k[:-1]=='lanciere': J['p'][0]['x']=11
T={**json.load(open(Q+'dati/martelli.json')),**json.load(open(Q+'dati/falena.json'))}
js=open(Q+'volume.js',encoding='utf8').read().replace('__CORPI__',json.dumps(C,separators=(',',':'))).replace('__TRED__',json.dumps(T)).replace('__PARTI__',open(Q+'dati/parti.json').read())
cambia('// ---- le armi si muovono: braccio',js+'// ---- le armi si muovono: braccio')
# corpo a griglia
cambia('const J=MOSSE[id],t=d.t,run=d.run||0,arm=','const J=im.vol?VOLU[id]:MOSSE[id],t=d.t,run=d.run||0,arm=')
cambia("const[r0,r1,r2,r3]=p.r,D=p.d;c.drawImage(im,r0,r1,r2,r3,X+D[0]*b,Y+D[1]*h,D[2]*b,D[3]*h);c.restore()","""if(im.vol){if(J.at&&p===J.p[0]&&c.maglia){const x=X+J.at[0]/100*b+(d.gir||0)*b*.1,y=Y+J.at[1]/100*h,vx=(J.at[0]-J.gi[0])*b,vy=(J.at[1]-J.gi[1])*h,n=c.n;d.mz=[((c.a*x+c.c*y+c.e)/n-.5)*1.7,(.8-(c.b*x+c.d*y+c.f)/n)*1.7,Math.atan2(-(c.b*vx+c.d*vy),c.a*vx+c.c*vy)-Math.PI/2,b*Math.sqrt(Math.abs(c.a*c.d-c.b*c.c))/n*1.7,q];d.mzD=dietro}if(p.g)maglia(c,im,J,p,X,Y,b,h,d);c.restore();continue}
  const[r0,r1,r2,r3]=p.r,D=p.d;c.drawImage(im,r0,r1,r2,r3,X+D[0]*b,Y+D[1]*h,D[2]*b,D[3]*h);c.restore()""")
cambia("if(k==='bruno'||k==='vela'||k==='cenere'&&st>1){","const vo=c.maglia||!V3D[k+st]?volIm(k+st):null;if(vo){const A=d.arm??((d.hit||0)-(d.prep||0));d.gir=(k==='bruno'||k==='gigante'?1:.62)*(.13*Math.sin(t*1.15)+.05*Math.sin(t*2.7)+.34*A)-.06*run;if(d.arm===undefined)d.age=(d.hit||0)>.35&&(d.hitV||0)>-.5?.1:1}\n if(!vo&&(k==='bruno'||k==='vela'||k==='cenere'&&st>1)){")
cambia('const mo=armaIm(k+st);if(mo)','const mo=vo||(c.maglia&&V3D[k+st]?null:armaIm(k+st));if(mo)')
cambia(' if(giu===undefined){c.beginPath()',' if(giu===undefined&&!vo){c.beginPath()')
cambia('if(mo){const J=MOSSE[k+st];c.drawImage(mo,0,0,J.w,J.h,X,Y,b,h);','if(mo){const J=vo?VOLU[k+st]:MOSSE[k+st];if(vo)maglia(c,mo,J,J,X,Y,b,h,d);else c.drawImage(mo,0,0,J.w,J.h,X,Y,b,h);')
cambia("const J=im.vol?VOLU[id]:MOSSE[id],t=d.t,run=d.run||0,arm=d.arm??((d.hit||0)-(d.prep||0));","const J=im.vol?VOLU[id]:MOSSE[id],t=d.t,run=d.run||0,arm=d.arm??((d.hit||0)-(d.prep||0));if(dietro&&im.vol&&J.br)spalla(c,J,arm,t,X,Y,b,h,k,+id.slice(-1));")
cambia("vent(p,r,g,b,a){const V=this.V,n=this.n;for(let i=8;i<p.length;i+=4)for(const j of[0,i-4,i])V.push(p[j]/n,1-p[j+1]/n,p[j+2],p[j+3],r,g,b,a)}","vent(p,r,g,b,a){const V=this.V,n=1/this.n;let o=V.length;for(let i=8;i<p.length;i+=4)for(let k=0;k<3;k++){const j=k===0?0:k===1?i-4:i;V[o++]=p[j]*n;V[o++]=1-p[j+1]*n;V[o++]=p[j+2];V[o++]=p[j+3];V[o++]=r;V[o++]=g;V[o++]=b;V[o++]=a}}")
# seconda scheda: le normali
cambia('cam=new T3.OrthographicCamera(-1,1,1,-1,0,1);\n // il foglio','cam=new T3.OrthographicCamera(-1,1,1,-1,0,1),fogliN=new T3.WebGLRenderTarget(AW/2,AH/2,{...op,generateMipmaps:true,minFilter:T3.LinearMipmapLinearFilter}),posaN=new T3.WebGLRenderTarget(RW,RH,{...op,minFilter:T3.LinearFilter,generateMipmaps:false});\n // il foglio')
cambia("'uniform sampler2D m;varying vec2 q;void main(){gl_FragColor=texture2D(m,q);}'","'uniform sampler2D m;uniform float pi;varying vec2 q;void main(){gl_FragColor=texture2D(m,q);if(pi>.5){float a=gl_FragColor.a;gl_FragColor=vec4(.5*a,.5*a,0.,a);}}'")
cambia('uniforms:{m:{value:null},r:{value:new T3.Vector4}}','uniforms:{m:{value:null},pi:{value:0},r:{value:new T3.Vector4}}')
# l'alone stava davanti ai comandanti e ne cancellava i colori: davanti ne resta un velo, la forza passa dietro
cambia("multiplyScalar(.09+.04*S.st+.24*power))","multiplyScalar(.012+.004*S.st+.03*power))")
cambia("const e=.24+st*.11+q*.4+hit*.3;","const e=Math.min(1,.36+st*.13+q*.42+hit*.3);")
cambia('/bruno|vela|cenere|nix|ondina/.test','/bruno|vela|cenere|nix|ondina|vol\\/(bruno|gigante)/.test')
cambia("/mosse/.test(im.src||'')?.5","/vol\\//.test(im.src||'')?.64:/mosse/.test(im.src||'')?.5")
cambia("function armaIm(id){const J=MOSSE[id];","function armaIm(id){if(VOLU[id]&&!V3D[id])return volIm(id);const J=MOSSE[id];")
cambia("p.src=risorsa('./actors/'+id+'.webp');p.decoding='async'}","p.src=risorsa('./actors/'+id+'.webp');p.decoding='async';if(PARTI[id]){const n=p.nor=new Image();n.onerror=()=>{p.nor=null};n.src=risorsa('./vol/parti/'+PARTI[id]+'.webp')}}")
cambia("return p.complete&&p.naturalWidth?p:null\n}\nfunction castWarm","return p.complete&&p.naturalWidth&&(!p.nor||p.nor.complete)?p:null\n}\nfunction castWarm")
cambia(" drawImage(im,...q){const p=posto(im)","""maglia(im,r,DX,DY,G){const p=posto(im);if(!p)return;const al=Math.max(0,Math.min(1,this.globalAlpha));if(al<=.003)return;const V=this.V,N=this.n,a=this.a/N,b=this.b/N,c=this.c/N,d=this.d/N,e=this.e/N,f=1-this.f/N,kx=p.w/p.iw/AW,ky=p.h/p.ih/AH,u0=p.x/AW+r[0]*kx,uk=r[2]*kx/NGX,v0=(p.y+p.h)/AH-r[1]*ky,vk=-r[3]*ky/NGY,ce=G.ce,n1=NGX+1;let o=V.length;
   for(let k=0;k<ce.length;k++){const q=ce[k],j=q/n1|0,x=DX[q],y=DY[q];V[o++]=a*x+c*y+e;V[o++]=f-b*x-d*y;V[o++]=u0+uk*(q-j*n1);V[o++]=v0+vk*j;V[o++]=al;V[o++]=al;V[o++]=al;V[o++]=al}},
  drawImage(im,...q){const p=posto(im)""".replace('drawImage(im,...q){const p=posto(im)','drawImage(im,...q){const p=posto(im)'))
cambia("mP.frustumCulled=false;sP.add(mP);","""mP.frustumCulled=false;sP.add(mP);
 const mA=mP.material,mN=mA.clone();mN.uniforms={m:{value:fogliN.texture}};mN.fragmentShader=`uniform sampler2D m;varying vec2 q,w;varying vec4 c;void main(){if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)discard;vec4 s=texture2D(m,q,-.8);vec2 g=s.xy/max(s.a,.01)*2.-1.,k=vec2(${AW}.,${AH}.),a=dFdx(q)*k,b=dFdy(q)*k;float D=sqrt(abs(a.x*b.y-a.y*b.x))+1e-6;g=vec2(dot(g,a),dot(g,b))/D;float al=s.a*c.a;gl_FragColor=vec4((g*.5+.5)*al,s.b*c.g,al);}`;""")
cambia("sq:{value:new T3.Color(sq||'#000')},bo:","...uLuce(),mN:{value:posaN.texture},sq:{value:new T3.Color(sq||'#000')},bo:")
cambia("vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n   fragmentShader:`uniform sampler2D m;uniform vec4 r;","vertexShader:'varying vec2 q;varying vec3 vP,mX,mY,mZ;void main(){q=uv;vP=(modelMatrix*vec4(position,1.)).xyz;mX=normalize(modelMatrix[0].xyz);mY=normalize(modelMatrix[1].xyz);mZ=normalize(modelMatrix[2].xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n   fragmentShader:LUCE+`uniform sampler2D m,mN;varying vec3 vP,mX,mY,mZ;uniform vec4 r;")
cambia("void main(){vec4 c=P(q);if(bo>.5){float a0=c.a","""vec3 volume(vec3 a,float A){vec4 s=texture2D(mN,r.xy+clamp(q,.004,.996)*r.zw);vec2 g=s.xy/max(s.a,.02)*2.-1.;float l=length(g),me=s.b/max(s.a,.02);if(l>.97)g*=.97/l;float z=sqrt(1.-dot(g,g)),v=smoothstep(.02,.12,l);
 vec3 N=normalize(mX*g.x+mY*g.y+mZ*z),E=normalize(cameraPosition-vP),K=normalize(vec3(-.35,.62,.7)),R=reflect(-E,N),sp;vec3 b=pow(a,vec3(2.2));
 float d=dot(N,K);vec3 o=mix(vec3(.50,.44,.68),vec3(1.13,1.08,1.),smoothstep(-.05,.78,d));b*=mix(vec3(1.),o,v);
 b+=v*me*(b*1.5+.03)*cielo(R)*.75;float f=pow(1.-z,2.2);b+=v*(aria*.75+vec3(.12,.10,.08))*(b*1.3+.12)*f*max(0.,N.y*.8+.5)*2.2;
 vec3 fu=fuochi(mix(vec3(0.,.2,.98),N,v),vP+N*4.,sp,E,18.);b+=b*fu*1.6+fu*.035+sp*me*.55;b=b/(1.+max(vec3(0.),b-.8)*.5);return pow(b,vec3(1./2.2));}
void main(){vec4 c=P(q);if(c.a>.01)c.rgb=volume(min(c.rgb/c.a,1.),c.a)*c.a;if(bo>.5){float a0=c.a""")
cambia("mF.uniforms.m.value=t;mF.uniforms.r.value.set(p.x/AW*2-1,p.y/AH*2-1,p.w/AW*2,p.h/AH*2);R3.render(sF,cam);t.dispose()}coda=[]}","""mF.uniforms.m.value=t;mF.uniforms.r.value.set(p.x/AW*2-1,p.y/AH*2-1,p.w/AW*2,p.h/AH*2);R3.render(sF,cam);
    R3.setRenderTarget(fogliN);if(nuovoN){R3.clear(true,false,false);nuovoN=false}if(im.nor){const n=new T3.Texture(im.nor);n.premultiplyAlpha=true;n.minFilter=T3.LinearMipmapLinearFilter;n.needsUpdate=true;mF.uniforms.m.value=n;R3.render(sF,cam);n.dispose()}else{mF.uniforms.pi.value=1;R3.render(sF,cam);mF.uniforms.pi.value=0}R3.setRenderTarget(fogli);t.dispose()}coda=[]}""")
cambia("if(pulisci){R3.clear(true,false,false);pulisci=false}","let nuovoN=pulisci;if(pulisci){R3.clear(true,false,false);pulisci=false}")
cambia("R3.setRenderTarget(posa_);R3.render(sP,cam);","R3.setRenderTarget(posa_);R3.render(sP,cam);mP.material=mN;R3.setRenderTarget(posaN);R3.render(sP,cam);mP.material=mA;")
# figure 3D
cambia("function castMesh(m,k,st,H,d,foe,ice=false,sh=false){\n const u=m.userData;","function castMesh(m,k,st,H,d,foe,ice=false,sh=false){\n const u=m.userData;if(k==='falena'&&ATT){const f=falena3(m,st,H,d,foe,ice,sh);if(f)return f}")
cambia("skin.renderOrder=CMD[k]?4.6:5+(u.z||17)*.0098;return skin","skin.renderOrder=CMD[k]?4.6:5+(u.z||17)*.0098;if(V3D[k+st]&&ATT)martello(skin,k+st,H,d,foe,ice);return skin")
# il soffio del drago illumina
cambia("if(bo>14&&ruin<0){fiam(","{const k=(sof*3.2+ruggito*1.5+car*1.1)*(.88+.12*Math.sin(now*41));LUCI.drago[f]=kR>0||ruin>.3?null:{x:VRa.x,y:VRa.y,z:VRa.z+26,r:190,k:k*1.25,c:Z.la,q:bo>0?sof*3*(.85+.15*Math.sin(now*37)):0,gx:x0+D*Math.min(238,(VRa.x-x0)*D+VRa.y/Math.max(.35,Math.tan(-ang)))}}\n if(bo>14&&ruin<0){fiam(")
cambia("if(ATT){ATT.scalda(g);ATT.consegna()}","luciVolume(now);if(ATT){ATT.scalda(g);ATT.consegna()}")
cambia("for(let n=1;n<=3;n++)bodyOf(p.cmd,n);for(let k of p.deck)if(castInfo[k]){bodyOf(k,stOf(g,s,k));for(let n=1;n<4;n++)armaIm(k+n)}","for(let n=1;n<=3;n++){bodyOf(p.cmd,n);volIm(p.cmd+n)}for(let k of p.deck)if(castInfo[k]){bodyOf(k,stOf(g,s,k));for(let n=1;n<4;n++){volIm(k+n);if(k==='falena')tred(k+n)}}")
# il foglio dei pezzi si prepara coi disegni nuovi, e i materiali 3D si compilano prima dell'inizio
cambia("const A=[MOSSE[k+n]?null:im,armaIm(k+n),","const vq=VOLU[k+n],vi=vq&&volIm(k+n);const A=[vq||MOSSE[k+n]?null:im,vq?vi:armaIm(k+n),")
cambia("if(MOSSE[k+n]&&!A[1]){","if((vq||MOSSE[k+n])&&!A[1]){")
cambia("pg._pr=1;R3.compile(SC,CAM)}","pg._pr=1;const tw=provini();SC.add(tw);R3.compile(SC,CAM);SC.remove(tw)}")
# un errore in un fotogramma non spegne il 3D: si salta quel fotogramma. Ai disegni piatti si passa solo se non si riesce piu' a disegnare
cambia("}catch(err){if(!R3)throw err;console.warn(err);simpleMode()}","if(R3)CADUTA.n=0}catch(err){if(!R3)throw err;if(!CADUTA.n)console.error(err);try{R3.setRenderTarget(null);R3.autoClear=true}catch{}if(++CADUTA.n>150)simpleMode()}")
cambia("  if (!R3){regiaPasso(g,V,V.dt);return liteDraw(g,V)}\n","  if (!R3){regiaPasso(g,V,V.dt);return liteDraw(g,V)}\n  if (CADUTA.persa) return regiaPasso(g,V,V.dt);\n")
# l'iPhone puo' togliere la scheda grafica (memoria, app in secondo piano): si aspetta che la ridia e si rifa' il foglio dei pezzi
cambia('cv.addEventListener("webglcontextlost",e=>{e.preventDefault();simpleMode()});','cv.addEventListener("webglcontextlost",e=>{e.preventDefault();CADUTA.persa=1;const v=()=>{if(!CADUTA.persa)return;if(document.hidden)return setTimeout(v,3000);simpleMode();CADUTA.persa=0};setTimeout(v,6000)});cv.addEventListener("webglcontextrestored",()=>{CADUTA.persa=0;CADUTA.n=0;if(ATT)ATT.rinasci()});')
cambia("const ATT=(()=>{","const CADUTA={n:0,persa:0};\nconst ATT=(()=>{")
cambia("return{p_:posa_,","return{rinasci(){posti=new Map();coda=[];px=py=2;alto=0;pulisci=true;epoca++},p_:posa_,")
os.remove(B+'gioco.js');open(B+'gioco.js','w',encoding='utf8').write(s)
os.makedirs(B+'r/vol',exist_ok=True)
for f in os.listdir(Q+'dati'):
    if f.endswith(('.webp','.bin')) and f not in FATTI: shutil.copy(Q+'dati/'+f,B+'r/vol/'+f)
for f in os.listdir(Q+'dati/parti'): shutil.copy(Q+'dati/parti/'+f,B+'r/vol/parti/'+f)
for f in os.listdir(B+'r/truppe/mosse'):
    if f[:-5] in C and f[:-5] not in T: os.remove(B+'r/truppe/mosse/'+f)
print('volume',len(C),'figure')
