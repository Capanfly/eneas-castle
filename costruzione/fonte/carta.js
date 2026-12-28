// ---- Carte vere: cartoncino con spessore, finiture per rarita', da girare con le dita ----
const CA_W=756,CA_H=1056,CA_L=CA_W/CA_H,CA_F=new Map();
const caImg=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u});
const caMat=f=>parent!==window&&parent.MATERIALE?parent.MATERIALE(f).then(caImg):caImg('r/'+f+'.webp');
// il disegno riempie la carta come nelle miniature: centrato, un po' verso l'alto
function caCopri(g,i,w,h){const iw=i.naturalWidth||i.width,ih=i.naturalHeight||i.height,z=Math.max(CA_W/iw,CA_H/ih),a=iw*z,b=ih*z;g.drawImage(i,(CA_W-a)*.5,(CA_H-b)*.36,a,b)}
// disegna la faccia: arte, stampa (cornice e testi) e lamina (R metallo, G arcobaleno, B rilievo)
function caFaccia(k,s,foil){
 const key=k+s+(foil?'f':''),v=CA_F.get(key);if(v)return v;
 const p=(async()=>{
  const T=TC[k],K=CARDS[k],C=CMD[k],q=T.q,E=EL[T.e].c,c=me.c[k],m=K?ML((c?c.l:1)+s-1):1,nuova=()=>{const c=mk(1024,1024),g=c.getContext('2d');g.setTransform(1024/CA_W,0,0,1024/CA_H,0,0);return[c,g]};
  const [im,er]=await Promise.all([caImg(art(k,s,true)),C&&s===3?caMat('eroi/'+k).catch(()=>null):null,document.fonts.load('900 60px SX').catch(()=>{})]);
  const [arte,ga]=nuova(),[st,g]=nuova(),[la,l]=nuova();const alto=/^(scudiero|lanciere|tamburino|ronin)$/.test(k),Bo=[34,30,20,0][q];if(alto)ga.drawImage(im,Bo,Bo,CA_W-2*Bo,(CA_W-2*Bo)*(im.naturalHeight||im.height)/(im.naturalWidth||im.width));else caCopri(ga,im);let eroe=null;if(er){const [e,ge]=nuova();caCopri(ge,er);eroe=e}
  l.fillStyle=foil?'#00b000':q>1?'#008c00':'#000';l.fillRect(0,0,CA_W,CA_H);
  const grad=(x,y,u,v,cs)=>{const a=g.createLinearGradient(x,y,u,v);cs.forEach((s,i)=>a.addColorStop(i/(cs.length-1),s));return a},rr=(q,x,y,w,h,r)=>{q.beginPath();q.roundRect(x,y,w,h,r)};
  const MET=[['#efe6d2','#d8ccb2','#f3ecdc'],['#f4fbff','#7fb4e6','#e2f3ff','#4c86c6','#d9efff'],['#ffd9f4','#b48cff','#9fe6ff','#ffc9ee','#a78bff'],['#fff4c4','#d89a2c','#fff0b0','#a8671a','#ffe390','#fff6d0']][q],met=grad(0,0,CA_W,CA_H,MET),B=[34,30,20,0][q];
  // testo in basso: riquadro di carta per comuni e rare, velo scuro per le altre
  if(q<2){const y=752;g.fillStyle=q?grad(0,y,0,CA_H,['#0d1c38','#081226']):grad(0,y,0,CA_H,['#fbf5e6','#ece1c8']);g.fillRect(0,y,CA_W,CA_H-y);l.fillStyle='#000';l.fillRect(0,y,CA_W,CA_H-y);
   g.fillStyle=grad(0,650,0,y,['#0000','#00000070']);g.fillRect(0,650,CA_W,y-650);
   for(const [w,f] of [[g,met],[l,q?'#ff0030':'#000030']]){w.fillStyle=f;w.fillRect(0,y-5,CA_W,9)}}
  else{g.fillStyle=grad(0,560,0,CA_H,['#05060f00','#05060fa8','#05060fee','#05060ff8']);g.fillRect(0,560,CA_W,CA_H-560);const a=l.createLinearGradient(0,560,0,800);a.addColorStop(0,'#0000');a.addColorStop(1,'#001800');l.fillStyle=a;l.fillRect(0,560,CA_W,CA_H-560)}
  // cornice
  if(B){for(const [w,f] of [[g,met],[l,['#000','#ff0020','#d8ff20'][q]]]){w.fillStyle=f;w.beginPath();w.rect(0,0,CA_W,CA_H);w.roundRect(B,B,CA_W-2*B,CA_H-2*B,22);w.fill('evenodd')}
   g.lineWidth=3;g.strokeStyle=q?'#0a1020a0':'#8a7a58a0';rr(g,B,B,CA_W-2*B,CA_H-2*B,22);g.stroke()}
  if(q>1){const i=q>2?22:34;for(const [w,f] of [[g,met],[l,'#ff00ff']]){w.lineWidth=q>2?6:3;w.strokeStyle=f;rr(w,i,i,CA_W-2*i,CA_H-2*i,24);w.stroke();if(q>2){w.lineWidth=2.5;rr(w,i+12,i+12,CA_W-2*i-24,CA_H-2*i-24,15);w.stroke();
    for(const [x,y] of [[1,1],[-1,1]]){w.save();w.translate(x<0?CA_W:0,y<0?CA_H:0);w.scale(x,y);w.lineWidth=5;w.beginPath();w.moveTo(48,150);w.lineTo(48,48);w.lineTo(150,48);w.moveTo(64,112);w.lineTo(64,64);w.lineTo(112,64);w.stroke();w.restore()}}}}
  // costo ed elemento
  const X=B?B+50:84,Y=B?B+50:86;for(const [w,f] of [[g,met],[l,q?'#ff00ff':'#0000ff']]){w.fillStyle=f;w.beginPath();w.arc(X,Y,44,0,7);w.fill()}
  g.fillStyle=grad(X-30,Y-36,X+30,Y+36,[E[1],E[1],E[2]]);g.beginPath();g.arc(X,Y,35,0,7);g.fill();l.fillStyle='#0000c0';l.beginPath();l.arc(X,Y,35,0,7);l.fill();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='#160a30';g.lineWidth=8;g.lineJoin='round';g.font='900 '+(K?56:46)+'px SX';const co=K?String(K.c):'★';g.strokeText(co,X,Y+3);g.fillText(co,X,Y+3);
  const ex=CA_W-X;g.fillStyle=E[2]+'e8';g.beginPath();g.arc(ex,Y,36,0,7);g.fill();for(const [w,f] of [[g,met],[l,q?'#ff00ff':'#0000ff']]){w.lineWidth=5;w.strokeStyle=f;w.beginPath();w.arc(ex,Y,37,0,7);w.stroke()}g.save();g.translate(ex-24,Y-24);g.scale(2,2);g.fillStyle=E[0];g.fill(new Path2D(EL[T.e].p));g.restore();
  // nome, che si stringe per stare nella riga
  const sc=q<1,xa=B?B+26:q>2?80:62,wa=CA_W-2*xa,nome=T.s[s-1].toUpperCase();let f=78;g.textAlign='left';g.textBaseline='alphabetic';do g.font='900 '+(f-=2)+'px SX';while(g.measureText(nome).width>wa&&f>34);const yn=q<2?736:812;
  g.lineWidth=13;g.strokeStyle='#0a0510';g.strokeText(nome,xa,yn);g.fillStyle=q>2?grad(0,yn-f,0,yn,['#fffbe6','#ffe08a','#e09a2c']):q>1?grad(0,yn-f,CA_W,yn,['#fff','#f0d8ff','#c8f2ff']):'#fff';g.fillText(nome,xa,yn);if(q>1){l.font=g.font;l.fillStyle=q>2?'#ff00ff':'#8080ff';l.fillText(nome,xa,yn)}
  // riga del tipo, descrizione, numeri
  const scr=(t,x,y,fo,co,al='left')=>{g.font=fo;g.fillStyle=co;g.textAlign=al;g.fillText(t,x,y)},ink=sc?'#2a1f14':'#f2ecff',ac=sc?'#8c4a10':q>2?'#ffdc82':q>1?'#e4c4ff':'#9fd8ff';let y=q<2?800:854;
  scr((C?'Comandante':K.shot?'Tiro':K.self?'Riparazione':'Truppa')+' · '+EL[T.e].n,xa,y,'700 30px system-ui',ac);scr(['Base','Stadio 2','Stadio 3'][s-1],CA_W-xa,y,'700 30px system-ui',ac,'right');
  g.font='500 31px system-ui';g.textAlign='left';g.fillStyle=ink;const tx=(C?C.z+'. '+C.d:K.d)+'.';let r='';y+=46;for(const w of tx.split(' ')){if(g.measureText(r+w).width>wa&&r){g.fillText(r,xa,y);y+=37;r=''}r+=w+' '}g.fillText(r,xa,y);const yt=y;
  const nu=K?[K.hp&&['Vita',nf(K.hp*m)+(K.num>1?' ×'+K.num:'')],K.dmg&&['Danno',nf(K.dmg*m)],K.heal&&['Cura',nf(K.heal*m)]].filter(Boolean):[];let xn=xa;const yf=CA_H-(B?B+22:q>2?66:58);for(const [a,b] of nu){scr(a,xn,yf-44,'600 27px system-ui',ac);xn+=g.measureText(a).width+10;scr(b,xn,yf-43,'900 42px SX',ink);xn+=g.measureText(b).width+34}
  if(!nu.length&&yt<910){g.font='italic 27px Georgia,serif';let t='«'+T.f+'»';while(g.measureText(t).width>wa&&t.length>8)t=t.slice(0,-3)+'…»';scr(t,xa,yf-42,g.font,sc?'#6a5638':'#d9cfe6')}
  scr(String(AK.indexOf(k)*3+s).padStart(3,'0')+'/'+String(AK.length*3).padStart(3,'0')+'   '+'◆'.repeat(q+1)+' '+RAR[q]+(foil?' olografica':''),xa,yf,'600 23px system-ui',ac);scr('Enea Design',CA_W-xa,yf,'italic 600 24px Georgia,serif',sc?'#6a5638':'#e8dcc0','right');
  return{arte,st,la,eroe,q,foil:foil?1:0,E,k,s}
 })();CA_F.set(key,p);p.catch(()=>CA_F.delete(key));if(CA_F.size>4)CA_F.delete(CA_F.keys().next().value);return p
}
const CA_V='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}',CA_S=`precision highp float;varying vec2 v;uniform sampler2D ar,sta,la,re,rl,er,no;uniform mat3 R;uniform vec2 asp,pos;uniform float zo,t,q,foil,ce,buio,alone,lampo,px;uniform vec3 e1,e2;
const float L=${CA_L.toFixed(5)},SP=.0085,RA=.036;
float sd(vec2 p){vec2 d=abs(p)-vec2(L*.5,.5)+RA;return length(max(d,0.))+min(max(d.x,d.y),0.)-RA;}
vec3 iri(float x){return .5+.5*cos(6.28318*(x+vec3(0.,.33,.67)));}
// studio fotografico: due luci lunghe e un cielo morbido
float luci(vec3 r){float a=r.x*.80+r.y*.60,b=r.x*.62-r.y*.78;return smoothstep(.10,.0,abs(a-.42)-.05)*.95+smoothstep(.05,.0,abs(a-.66)-.01)*.6+smoothstep(.20,.0,abs(b+.55)-.03)*.40+.16*smoothstep(-.4,.9,r.y);}
vec2 U(vec2 p){return vec2(p.x/L+.5,.5-p.y);}
void main(){vec3 cam=vec3(0.,0.,3.2),d=normalize(vec3(v*asp*.5/zo,0.)-vec3(0.,0.,3.2));cam.xy-=pos;
 vec3 o=cam*R,w=d*R;vec4 C=vec4(0.);float P=px*3.2/max(abs(w.z),.10);float lato=o.z>0.?1.:-1.;
 // alone dietro
 vec2 g=v*asp*.5/zo-pos;float al=length(g*vec2(1.25,1.));float bo=smoothstep(1.,.45,abs(v.x))*smoothstep(1.,.5,abs(v.y));C.rgb+=e2*alone*exp(-al*3.2)*.75*bo;C.a=alone*exp(-al*3.6)*.45*bo;
 // bordo: si cammina fino al contorno, dentro lo spessore
 {float a=(SP-o.z)/w.z,b=(-SP-o.z)/w.z,t0=min(a,b),t1=max(a,b),lw=max(length(w.xy),1e-4),T=t0;float c=9.;for(int i=0;i<18;i++){c=sd(o.xy+w.xy*T);if(c<.0004||T>=t1)break;T=min(T+c/lw,t1);}
  float ab=1.-smoothstep(P*.1,P*1.1,c);if(ab>0.){vec3 h=o+w*T;float z=h.z/SP;vec2 n=normalize(vec2(sd(h.xy+vec2(.001,0.))-c,sd(h.xy+vec2(0.,.001))-c)+1e-6);vec3 N=R*vec3(n,0.);float li=.42+.55*max(dot(N,normalize(vec3(-.4,.8,.6))),0.);vec3 k=mix(vec3(.93,.90,.84),vec3(.16,.17,.24),smoothstep(.22,.08,abs(z)));k*=.93+.14*texture2D(no,vec2(h.x+h.y,h.z*9.)*3.).a;if(q>2.5)k=mix(vec3(.55,.34,.10),vec3(1.,.87,.50),luci(reflect(d,N))+li*.4);C=vec4(k*li*1.15,1.)*ab+C*(1.-ab);}}
 // faccia che guarda chi gioca
 float T=(lato*SP-o.z)/w.z;vec3 h=o+w*T;float s=sd(h.xy),A=smoothstep(P*.6,-P*.6,s);
 if(A>0.){vec3 V=-d,n0=vec3(0.,0.,lato);vec2 p=h.xy,u=U(p);vec4 gr=texture2D(no,p*7.);vec2 gn=(vec2(gr.a,texture2D(no,p*7.+.37).a)-.5);vec3 k;
  if(lato>0.){vec4 m=texture2D(la,u);float eps=.0022,hh=m.b,hx=texture2D(la,u+vec2(eps,0.)).b-hh,hy=texture2D(la,u+vec2(0.,eps)).b-hh;vec2 ri=vec2(-hx,hy)*(.55+.25*step(1.5,q));
   vec3 N=normalize(R*vec3(ri+gn*(q<.5?.050:.014),1.)),r=reflect(d,N);vec3 r0=reflect(d,R*n0);float dif=.60+.46*max(dot(N,normalize(vec3(-.35,.55,.85))),0.),lu=luci(r),fr=pow(1.-max(dot(N,V),0.),3.);
   // il disegno sta un poco sotto la superficie: girando la carta si vede la profondita'
   vec2 off=-w.xy/w.z*(.010+.022*step(1.5,q)+.014*step(2.5,q));vec2 ua=(U(p+off)-.5)*(.965-.035*step(1.5,q))+.5;vec4 S=texture2D(sta,u);
   vec3 a;float so=0.;if(ce>.5){so=texture2D(er,ua,1.5).a;}a=texture2D(ar,ua,ce>.5?so*1.3-.5:-.5).rgb;a*=1.-.28*so;
   k=mix(a,S.rgb/max(S.a,.01),S.a);float me=m.r,ho=max(m.g,0.)*(1.-.75*S.a*(1.-me)),lm=dot(k,vec3(.3,.55,.15));
   k*=dif*(1.+.05*(gr.r-.5));
   // metallo
   vec3 mt=S.rgb/max(S.a,.01);k=mix(k,mt*(.60+1.05*lu)+vec3(1.)*pow(lu,3.)*.45,me);
   // lucido o cartoncino opaco
   k+=vec3(1.,.98,.94)*(q<.5?lu*.045:q<1.5?lu*.20:lu*.17)*(1.-me)+fr*vec3(.7,.8,1.)*(q<.5?.03:.12);
   // arcobaleno
   if(ho>.0){float ph=dot(p,vec2(1.5,.9))+dot(r0.xy,vec2(1.55,1.15))*1.25;float mo;vec3 co;
    if(q>2.5){float an=atan(p.y-.08,p.x),ra=length(p-vec2(0.,.08));mo=.30+.70*smoothstep(.25,.9,.5+.5*sin(an*22.+r0.x*9.+ra*4.));co=mix(iri(ph+ra*.8),vec3(1.,.80,.36),.45);}
    else{float ba=.5+.5*sin(dot(p,vec2(26.,15.))+texture2D(no,p*.8).r*5.+r0.x*7.);mo=.35+.65*ba;co=iri(ph*1.25);}
    vec4 ce2=texture2D(no,(floor(p*62.)+.5)/64.);float sc=smoothstep(.34,.0,length(fract(p*62.)-.5-(ce2.xy-.5)*.4))*smoothstep(.72,.98,.5+.5*sin(ce2.a*60.+r0.x*17.+r0.y*13.))*step(.42,ce2.b);
    float ban=.22+.95*smoothstep(.55,.0,abs(r0.x*.8+r0.y*.6-.30+dot(p,vec2(.5,.35))))+.35*lu;k+=co*mo*ho*ban*(.22+.62*lm)*(foil>.5?1.25:.85);k+=(co*.5+.6)*sc*ho*(foil>.5?1.5:.8);}
   k=mix(k,vec3(dot(k,vec3(.33)))*vec3(.10,.10,.16),buio);k+=e1*lampo;
  }else{vec2 b=vec2(1.-u.x,u.y);float m=texture2D(rl,b).r;vec3 N=normalize(R*vec3(gn*.03,-1.)),r=reflect(d,N);float lu=luci(r);k=texture2D(re,b).rgb;float dif=.62+.46*max(dot(N,normalize(vec3(-.35,.55,.85))),0.);k*=dif;k=mix(k,k*(.35+1.7*lu)+vec3(1.,.85,.5)*pow(lu,3.)*.6,m);k+=lu*.10*(1.-m);k+=e1*lampo*.5;}
  // cartoncino chiaro sul taglio
  k=mix(k,vec3(.95,.92,.86),smoothstep(-.0030,-.0008,s)*.7);C=vec4(k*A+C.rgb*(1.-A),A+C.a*(1.-A));}
 // il personaggio esce dalla carta
 if(ce>.5&&lato>0.&&buio<.5){float Z=.052;vec2 p2=o.xy+w.xy*(SP-o.z)/w.z;float T2=(Z-o.z)/w.z;vec3 h2=o+w*T2;vec2 u=(U(h2.xy)-.5)*.93+.5;float s2=sd(h2.xy);vec4 e=texture2D(er,u,-.4);float vu=smoothstep(.0,-.05,s2)*(1.-smoothstep(.50,.66,u.y));vec2 bd=vec2(L*.5-abs(p2.x),.5-p2.y);vu*=smoothstep(.0,-.035,sd(p2))*smoothstep(.066,.095,length(bd-vec2(.0795,.0815)));e*=vu;if(w.z<-.25){vec3 r=reflect(d,R*vec3(0.,0.,1.));vec3 k=e.rgb*(.98+.30*luci(r));C=vec4(k+C.rgb*(1.-e.a),e.a+C.a*(1.-e.a));}}
 gl_FragColor=C;}`;
let C3=null;
function caMotore(){
 if(C3&&(C3.dom||!C3.gl.isContextLost()))return C3;C3?.tela?.remove();const tela=document.createElement('canvas');tela.className='c3d';
 const gl=tela.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});let M={tela,gl,q:me.lq?1:Math.min(2,devicePixelRatio||1),lenti:0};
 try{if(!gl)throw 0;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram(),fs=sh(gl.FRAGMENT_SHADER,CA_S);gl.attachShader(p,sh(gl.VERTEX_SHADER,CA_V));gl.attachShader(p,fs);gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(fs)||'link');gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const an=gl.getExtension('EXT_texture_filter_anisotropic'),L={};M.u=n=>L[n]===undefined?L[n]=gl.getUniformLocation(p,n):L[n];M.X={};
  M.metti=(n,i,s,rip)=>{const v=M.X[n];if(v&&v.s===s)return;if(v)gl.deleteTexture(v.x);gl.activeTexture(gl.TEXTURE0+i);const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rip);if(rip)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,s);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);const w=rip?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.uniform1i(M.u(n),i);M.X[n]={x,s}};
  const nd=new Uint8Array(262144);{let z=7331;const Rn=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const S=new Float32Array(65536);let am=1;for(let g=c===3?256:8;g<=256;g*=2){const l=Array.from({length:g*g},Rn),s=256/g;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,a=X-i,b=Y-j,f=a*a*(3-2*a),h=b*b*(3-2*b),p=l[j*g+i],q=l[j*g+(i+1)%g],r=l[(j+1)%g*g+i],u=l[(j+1)%g*g+(i+1)%g];S[y*256+x]+=am*(p+(q-p)*f+(r-p)*h+(p-q-r+u)*f*h)}am*=.5}let lo=9,hi=-9;for(const q of S){lo=Math.min(lo,q);hi=Math.max(hi,q)}for(let i=0;i<65536;i++)nd[i*4+c]=255*(S[i]-lo)/(hi-lo)}}
  M.metti('no',0,nd,true);const vuoto=mk(4,4);M.vuoto=vuoto;M.metti('er',5,vuoto);
  const quad=i=>{const c=mk(1024,1024);c.getContext('2d').drawImage(i,0,0,1024,1024);return c};M.retro=Promise.all([caMat('carte/retro'),caMat('carte/lamina')]).then(([a,b])=>{M.metti('re',3,quad(a));M.metti('rl',4,quad(b))})
 }catch(e){if(e)console.warn('carta',e);tela.remove();M={dom:document.createElement('div')};M.dom.className='c3d c3dom'}
 return C3=M
}
const qMul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],qAx=(x,y,z,a)=>{const l=Math.hypot(x,y,z)||1,s=Math.sin(a/2)/l;return[x*s,y*s,z*s,Math.cos(a/2)]},qN=q=>{const l=Math.hypot(...q);return q.map(v=>v/l)};
const qMix=(a,b,k)=>{const d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];return qN(a.map((v,i)=>v+((d<0?-b[i]:b[i])-v)*k))},qM=([x,y,z,w])=>[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)];
const CA_DR=[0,0,0,1],CA_RE=[0,1,0,0];
/* mette la carta in un riquadro. o: k,s,foil,buio, dorso (parte di spalle), alza (frazione dell'altezza), max (ingrandimento), tocco(), vista() alla prima volta che si vede il davanti */
let CA_ON=null;
function cartaIn(host,o){
 const M=caMotore(),el=M.dom||M.tela,calma=quietFilm();if(CA_ON)CA_ON.via=true;
 const S=CA_ON={o,host,M,q:o.dorso?[...CA_RE]:[...CA_DR],v:[0,0,0],zo:1,px:0,py:0,meta:null,fermo:performance.now(),dita:new Map(),t:0,pronta:false,lampo:0,entra:calma?1:0,visto:false,alone:0};
 host.append(el);el.style.opacity=0;el.setAttribute('role','img');el.setAttribute('aria-label',o.dorso?'Carta coperta':nmOf(o.k,o.s));
 if(M.dom)M.dom.innerHTML='<div class="g3">'+cardH(o.k,{big:1,s:o.s,foil:o.foil,dark:o.buio})+'<div class="back"></div></div>',paint(M.dom),S.pronta=true,el.style.opacity=1;
 else Promise.all([caFaccia(o.k,o.s,o.foil),M.retro]).then(([F])=>{if(S.via)return;S.F=F;M.metti('ar',1,F.arte);M.metti('sta',2,F.st);M.metti('la',6,F.la);M.metti('er',5,F.eroe||M.vuoto);S.pronta=true;S.fermo=performance.now();el.style.opacity=1}).catch(e=>{console.warn('carta',e);if(!S.via){C3={dom:document.createElement('div')};C3.dom.className='c3d c3dom';cartaIn(host,o)}});
 const lato=()=>el.clientHeight*(o.alza||.8)*S.zo,pt=e=>[e.offsetX,e.offsetY];let mosso=0,giu=0,ultimo=0,sto=[];
 const gira=(dx,dy)=>{const a=Math.hypot(dx,dy)/lato()*3.6;if(a)S.q=qN(qMul(qAx(dy,dx,0,a),S.q));return a};
 el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch{}S.dita.set(e.pointerId,pt(e));S.meta=null;S.v=[0,0,0];if(S.dita.size===1){mosso=0;giu=e.timeStamp;sto=[]}e.stopPropagation()};
 el.onpointermove=e=>{const a=S.dita.get(e.pointerId);if(!a)return;const b=pt(e);S.fermo=performance.now();
  if(S.dita.size===1){const dx=b[0]-a[0],dy=b[1]-a[1];mosso+=Math.hypot(dx,dy);gira(dx,dy);sto.push([e.timeStamp,dx,dy]);while(sto.length&&e.timeStamp-sto[0][0]>90)sto.shift()}
  else{const c=[...S.dita].find(x=>x[0]!==e.pointerId)[1],l0=Math.hypot(a[0]-c[0],a[1]-c[1])||1,l1=Math.hypot(b[0]-c[0],b[1]-c[1]);mosso=99;S.zo=Math.max(.7,Math.min(o.max||1.5,S.zo*l1/l0));S.px+=(b[0]-a[0])/2/el.clientHeight;S.py-=(b[1]-a[1])/2/el.clientHeight;let an=Math.atan2(b[1]-c[1],b[0]-c[0])-Math.atan2(a[1]-c[1],a[0]-c[0]);an=Math.atan2(Math.sin(an),Math.cos(an));S.q=qN(qMul(qAx(0,0,1,-an),S.q))}
  S.dita.set(e.pointerId,b)};
 const su=e=>{if(!S.dita.delete(e.pointerId))return;S.fermo=performance.now();if(S.dita.size)return;if(S.zo<1)S.zo=1;if(S.zo>1.12&&o.grande&&(S.visto||!o.dorso)){o.grande();return}
  if(mosso<9&&e.type==='pointerup'&&e.timeStamp-giu<400){if(e.timeStamp-ultimo<330){ultimo=0;S.dritta();return}ultimo=e.timeStamp;o.tocco&&o.tocco(S);return}
  const T=sto.length>1?Math.max(16,e.timeStamp-sto[0][0]):0;if(T&&T<160&&!calma){let x=0,y=0;for(const a of sto){x+=a[1];y+=a[2]}const k=3.6/lato()*1e3/T,m=Math.hypot(x,y)*k,z=Math.min(1,16/(m||1));S.v=[y*k*z,x*k*z,0];if(m>5)snd('carta_gira',{v:Math.min(.6,m*.05)})}};
 el.onpointerup=el.onpointercancel=su;el.onclick=e=>e.stopPropagation();el.ontouchstart=el.ontouchmove=e=>{if(e.cancelable)e.preventDefault()};el.onwheel=e=>{e.preventDefault();if(o.grande&&e.deltaY<0&&(S.visto||!o.dorso)){o.grande();return}S.zo=Math.max(.7,Math.min(o.max||1.5,S.zo*Math.exp(-e.deltaY*.0015)))};
 S.dritta=()=>{S.v=[0,0,0];S.meta=CA_DR;S.zm=1};S.volta=()=>{const m=qM(S.q);S.v=[0,0,0];S.meta=m[8]>0?CA_RE:CA_DR;S.fermo=performance.now();if(calma){S.q=[...S.meta];S.meta=null}snd('carta_gira',{v:.6})};
 if(M.tela)M.tela.addEventListener('webglcontextlost',()=>{if(S.via)return;setTimeout(()=>{if(!S.via&&host.isConnected){CA_F.clear();cartaIn(host,{...o,dorso:o.dorso&&!S.visto,vista:S.visto?null:o.vista})}},500)},{once:true});
 let u0=0;requestAnimationFrame(function giro(ora){if(S.via)return;if(!host.isConnected){S.via=true;el.remove();if(CA_ON===S)CA_ON=null;return}requestAnimationFrame(giro);const dt=Math.min(.05,(ora-u0)/1e3||0);
  if(M.gl&&u0){const d=ora-u0;M.lenti=d>25&&d<200?M.lenti+1:Math.max(0,M.lenti-.5);if(M.lenti>14&&M.q>.9){M.q*=.82;M.lenti=0}}u0=ora;if(!S.pronta||document.hidden||M.gl&&M.gl.isContextLost())return;S.t+=dt;S.entra=Math.min(1,S.entra+dt*2.4);
  const w=Math.hypot(...S.v);if(w>.02&&!S.dita.size){S.q=qN(qMul(qAx(S.v[0],S.v[1],0,w*dt),S.q));const f=Math.exp(-dt*(1.15+.5/(w+.3)));S.v=S.v.map(x=>x*f);S.fermo=ora}
  if(S.meta){S.q=qMix(S.q,S.meta,1-Math.exp(-dt*7));S.px*=Math.exp(-dt*8);S.py*=Math.exp(-dt*8);if(S.zm)S.zo+=(1-S.zo)*(1-Math.exp(-dt*8));const m=qMul(S.q,[-S.meta[0],-S.meta[1],-S.meta[2],S.meta[3]]);if(Math.abs(m[3])>.99995){S.meta=null;S.zm=0}}
  else if(!S.dita.size&&ora-S.fermo>4500&&S.zo<1.15){S.meta=qM(S.q)[8]>0?CA_DR:CA_RE;S.fermo=ora}
  let q=S.q;const rip=Math.min(1,Math.max(0,(ora-S.fermo-300)/1500));if(!calma&&!S.dita.size&&rip>0){const a=S.t*1.05;q=qMul(qAx(Math.cos(a*.8),Math.sin(a)*1.3,0,.20*rip*(S.zo<1.15?1:.25)),q)}const en=1-Math.pow(1-S.entra,3);if(en<1)q=qMul(qAx(.25,1,0,(1-en)*(o.dorso?-1.3:1.5)),q);
  const m=qM(q);if(!S.visto&&S.entra>=1&&m[8]>.35){S.visto=true;el.setAttribute('aria-label',nmOf(o.k,o.s));if(o.vista){S.lampo=.9;S.alone=TC[o.k].q*.35;o.vista(S)}}S.lampo*=Math.exp(-dt*3.2);
  if(M.dom){M.dom.firstChild.style.transform='translate('+S.px*100+'%,'+-S.py*100+'%) scale('+S.zo+') matrix3d('+[m[0],-m[1],m[2],0,-m[3],m[4],-m[5],0,m[6],-m[7],m[8],0,0,0,0,1]+')';return}
  const gl=M.gl,W=Math.max(2,Math.round(el.clientWidth*M.q)),H=Math.max(2,Math.round(el.clientHeight*M.q));if(el.width!==W||el.height!==H){el.width=W;el.height=H}gl.viewport(0,0,W,H);const f=(n,x)=>gl.uniform1f(M.u(n),x),F=S.F,z=(o.alza||.8)*S.zo*(.86+.14*en),rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
  gl.uniformMatrix3fv(M.u('R'),false,m);gl.uniform2f(M.u('asp'),W/H,1);gl.uniform2f(M.u('pos'),S.px/z,(S.py-(1-en)*.12)/z);f('zo',z);f('px',1/(H*z)/3.2);f('t',S.t);f('q',F.q);f('foil',F.foil);f('ce',F.eroe?1:0);f('buio',o.buio?.8:0);f('alone',(.25+.2*F.q)*(S.visto||!o.dorso?1:.35)+S.lampo*.6);f('lampo',S.lampo*S.lampo*.55);gl.uniform3fv(M.u('e1'),rgb(F.E[0]));gl.uniform3fv(M.u('e2'),rgb(F.E[1]));gl.drawArrays(gl.TRIANGLES,0,3)
 });return S
}
// a tutto schermo: la carta in mano
function cartaPiena(k,s,foil,buio){
 if($('girala'))return;const h=CA_ON&&{host:CA_ON.host,o:{...CA_ON.o,dorso:CA_ON.o.dorso&&!CA_ON.visto,vista:CA_ON.visto?null:CA_ON.o.vista}},el=document.createElement('section'),fuoco=document.activeElement;el.id='girala';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',nmOf(k,s));
 el.innerHTML='<div class="cg3"></div><b>'+esc(nmOf(k,s))+'</b><p>Trascina per girarla. Due dita per ingrandirla, due tocchi per raddrizzarla.</p><div class="row"><button data-g="v">Gira</button><button data-g="x">Chiudi</button></div>';$('app').append(el);
 const S=cartaIn(el.firstChild,{k,s,foil,buio,alza:.86,max:3.2});el.style.setProperty('--h',EL[TC[k].e].c[2]);const via=()=>{removeEventListener('keydown',tasto,true);el.remove();if(h&&h.host.isConnected)cartaIn(h.host,h.o);fuoco?.focus?.({preventScroll:true})},tasto=e=>{if(e.key==='Escape'){e.stopPropagation();via()}};addEventListener('keydown',tasto,true);
 el.onclick=e=>{const g=e.target.dataset.g;if(g==='x'){snd('tap');via()}if(g==='v')CA_ON?.volta()};el.querySelector('[data-g=x]').focus({preventScroll:true})
}
// ---- la busta: si strappa col dito, poi le carte si girano una a una ----
const caDorsi=(n,c)=>'<div class="'+c+'" aria-hidden="true">'+Array.from({length:Math.min(6,n)},(_,i)=>'<i class="back" style="--i:'+i+'"></i>').join('')+'</div>';
function wrapBox(t){
 const o=OP;dlg('<div class="busta"><h2 class="y">'+(o.sample?'Busta di prova · '+CMD[MK[lead]].n:BOX[t].n)+'</h2><div class="pacco" role="button" tabindex="0" aria-label="Apri la busta">'+caDorsi(o.out.length,'mazzetto')+'<canvas class="corpo" data-ch="'+t+'" data-o="0"></canvas><canvas class="sig" data-ch="'+t+'" data-o="0"></canvas><canvas class="sig via" data-ch="'+t+'" data-o="0"></canvas><i class="luce"></i></div><p>Trascina il dito lungo il bordo in alto per strapparla</p></div>');
 $('ov').className='vo op t'+t;snd('cassa_su');const P=$('dlg').querySelector('.pacco'),[resto,via]=P.querySelectorAll('.sig'),luce=P.querySelector('.luce');let x0=null,p=0,verso=1,fatto=false,suono=0;const punta=[0,1.3,-.6,1,-1.2,.7,-.4,1.1,-.9,.5,0];
 caFaccia(o.out[0].k,o.out[0].stage||stg(o.out[0].k)||1,caFoil(o.out[0])).catch(()=>{});try{caMotore()}catch{}
 const bordo=(a,b)=>{const l=[];for(let i=0;i<=10;i++){const x=a+(b-a)*i/10;l.push(x.toFixed(1)+'% '+(11.4+punta[Math.round(x/10)%11]*.8).toFixed(1)+'%')}return l};
 const mostra=()=>{const c=p*100,[a,b,u,v]=verso>0?[0,c,c,100]:[100-c,100,0,100-c];via.style.clipPath='polygon('+a+'% 0,'+b+'% 0,'+bordo(a,b).reverse().join(',')+')';resto.style.clipPath='polygon('+u+'% 0,'+v+'% 0,'+bordo(u,v).reverse().join(',')+')';via.style.transformOrigin=(verso>0?c:100-c)+'% 11%';via.style.transform='rotate('+-verso*p*-26+'deg) translateY('+-p*5+'%)';luce.style.opacity=p>.02?1:0;luce.style.left=a+'%';luce.style.width=(b-a)+'%'};
 const apri=()=>{if(fatto)return;fatto=true;p=1;mostra();nextCard()};P.apri=()=>{if(fatto)return;if(quietFilm())return apri();x0=null;const t0=performance.now()-p*420;requestAnimationFrame(function s(n){if(fatto||!P.isConnected)return;p=Math.min(1,(n-t0)/420);mostra();p<1?requestAnimationFrame(s):apri()})};
 mostra();P.onpointerdown=e=>{if(fatto)return;const r=P.getBoundingClientRect();x0=e.offsetX;try{P.setPointerCapture(e.pointerId)}catch{}P.w=P.clientWidth;verso=0};P.onpointermove=e=>{if(x0==null||fatto)return;const d=e.offsetX-x0;if(!verso){if(Math.abs(d)<6)return;verso=d>0?1:-1}p=Math.max(p,Math.min(1,verso*d/(P.w*.72)));if(p-suono>.12){suono=p;snd('carta_gira',{v:.35})}mostra();if(p>=1)apri()};
 P.onpointerup=P.onpointercancel=e=>{if(x0==null||fatto)return;x0=null;if(!verso){verso=1;if(e.type==='pointerup')P.apri();return}if(p>.55)return P.apri();p=0;suono=0;mostra()};P.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();verso=1;P.apri()}}
}
const caFoil=c=>!!(c.h||me.c[c.k]?.h&&!c.nw);
function nextCard(){
 const o=OP;if(!o)return closeD();
 if(o.i<0){if(o.st)return;o.st=1;snd('cassa_apri');abbassa(.35,2);const P=$('dlg').querySelector('.busta');P.classList.add('aperta');P.querySelector('p').textContent='';motes(P.querySelector('.pacco'),28);setTimeout(()=>{if(OP===o&&o.i<0)showCard()},quietFilm()?80:1050);return}
 if(!o.fl)return flip();showCard()
}
function showCard(){
 const o=OP;o.i++;o.fl=0;const c=o.out[o.i];if(!c)return sumBox();const n=o.out[o.i+1],s=c.stage||stg(c.k)||1,re=o.out.length-o.i-1;
 $('dlg').innerHTML='<div class="scopri"><div class="lat"><p class="dim">'+(o.i+1)+' di '+o.out.length+'</p>'+(re?caDorsi(re,'pila'):'')+'</div><div class="stage c3" id="stg"></div><div class="dati" aria-live="polite"><h2 id="ocn">&nbsp;</h2><p id="ocp">Trascinala per girarla</p><div class="row"><button class="go" data-a="nextc">Gira</button><button data-a="skipc">Salta</button></div></div></div>';
 cartaIn($('stg'),{k:c.k,s,foil:caFoil(c),dorso:true,alza:.8,max:1.2,grande:()=>cartaPiena(c.k,s,caFoil(c)),tocco:S=>{if(!o.fl)S.volta()},vista:()=>{if(OP===o)scoperta()}});snd('carta_giu');if(n)setTimeout(()=>caFaccia(n.k,n.stage||stg(n.k)||1,caFoil(n)).catch(()=>{}),350)
}
function flip(){CA_ON&&CA_ON.pronta&&!CA_ON.visto&&CA_ON.volta()}
function scoperta(){
 const o=OP,c=o.out[o.i],q=TC[c.k].q;if(o.fl)return;o.fl=1;const D=$('dlg').querySelector('.scopri');D.classList.add('r'+q);
 if(CMD[c.k]&&c.stage===3)D.querySelector('[data-a="skipc"]').insertAdjacentHTML('beforebegin','<button class="watch3" data-a="film3" data-k="'+c.k+'">▶ Film III</button>');
 $('ocn').innerHTML=esc(nmOf(c.k,c.stage))+' <span class="y">x'+nf(c.n)+'</span>';$('ocp').innerHTML=[c.nw?'<b class="gr">Nuova carta!</b>':'',c.h?'<b class="y">Versione olografica!</b>':'','<b class="ra">'+RAR[q]+'</b>'].filter(Boolean).join('<br>');D.querySelector('[data-a=nextc]').textContent=o.out[o.i+1]?'Avanti':'Finito';
 snd('rar'+q,{d:.16});if(q>1)abbassa(.3,q>2?3:2);voce(c.k,0,{su:1,d:.45+q*.25});if(c.h)snd('olo',{d:.5+q*.15});if(c.nw)snd('stadio',{d:.35+q*.2,v:.5});motes($('stg'),8+q*12)
}
