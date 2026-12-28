// ---- Schermata iniziale: i cinque comandanti evoluti si accendono mentre il gioco carica ----
// Gira in un processo a parte, cosi' resta fluida anche mentre il telefono prepara il gioco.
const EROI=['bruno','vela','cenere','nix','ondina'],ORDINE=[1,4,3,2,0];
const TINTE=[[[1,.38,.08],[1,.87,.5]],[[.42,.74,1],[.86,.95,1]],[[1,.30,.03],[1,.80,.28]],[[.52,.18,.95],[.88,.70,1]],[[.06,.70,.78],[.74,1,.95]]];
// eroe, grandezza, ancora orizzontale, spostamento, alto, specchio, centro del viso nel disegno
const LARGO=[[0,1.16,.5,-.06,-.04,0],[2,.80,1,.03,.30,1],[3,.92,1,.02,-.25,1],[1,.86,0,-.02,-.07,1],[4,.74,0,-.02,.34,0]];
const ALTO=[[0,.62,.5,-.03,.13,0],[2,.41,1,.05,.37,1],[3,.45,1,.03,-.05,1],[1,.45,0,-.03,-.03,1],[4,.38,0,-.05,.36,0]];
const VISI=[[.55,.36],[.66,.30],[.54,.52],[.36,.66],[.64,.18]];
const VS="attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D q,o1,o2,b1,b2,no;uniform float t,asp,forza,lampo,entra,calma,riga;uniform vec2 c[5];uniform float l[5],f[5];uniform vec3 cm[5],cl[5];
vec4 N(vec2 p){return texture2D(no,p);}
float F(vec2 p){return N(p).r*.55+N(p*2.13+.31).g*.29+N(p*4.31+.67).b*.16;}
float spark(vec2 p,float g,float sp,float k){p.y+=t*sp;p.x+=(F(vec2(p.y*.21,k+t*.02))-.5)*.5;vec2 z=p*g,i=floor(z),r=fract(z)-.5;vec4 h=N((i+.5)/64.+k*.13);vec2 d=r-(h.xy-.5)*.7;float s=.028+.085*h.z*h.z;d.y*=.45+.4*h.w;return smoothstep(s,0.,length(d))*step(.50,h.w)*(.55+.45*sin(t*(5.+h.x*9.)+h.y*40.));}
void main(){
 vec2 u=vec2(v.x,1.-v.y),p=vec2(u.x*asp,u.y);
 vec3 anello=vec3(0.);vec2 spinta=vec2(0.);
 for(int i=0;i<5;i++){float e=f[i];if(e>=0.&&e<1.3){vec2 d=p-c[i];float L=length(d)+1e-4,w=exp(-pow((L-e*1.15)*9.,2.))*(1.-e/1.3);spinta+=d/L*w*.028*calma;anello+=cl[i]*(w*.85+exp(-L*5.)*exp(-e*5.)*1.5)*mix(.3,1.,calma);}}
 float zo=1.02+calma*.018*sin(t*.35)+.05*forza*calma+.10*(1.-entra);
 vec2 sw=(vec2(F(p*.35+vec2(t*.05,-t*.11)),F(p*.35+vec2(t*.07,.4)))-.5)*.012*calma;
 vec2 z=(u-spinta/vec2(asp,1.)-vec2(.5,.45))/zo+vec2(.5,.45);
 vec3 g1=texture2D(b1,z).rgb;vec2 g2=texture2D(b2,z).rg;float gg=clamp(dot(g1,vec3(1.))+dot(g2,vec2(1.)),0.,1.);
 z+=sw*(1.-gg*.6);
 vec4 I=texture2D(q,z);vec3 a=texture2D(o1,z).rgb;vec2 b=texture2D(o2,z).rg;
 float fa=asp<1.?1.-smoothstep(.54,.68,z.y+(F(p*1.3)-.5)*.10):1.;I.a*=fa;
 vec3 l1=vec3(l[0],l[1],l[2]);vec2 l2=vec2(l[3],l[4]);
 float tot=(l[0]+l[1]+l[2]+l[3]+l[4])*.2;
 // cielo: sole nascente a raggi, nuvole di tempesta
 vec2 s=p-vec2(asp*.5,.34);float R=length(s),an=atan(s.y,s.x),n1=F(p*.45+vec2(t*.012,t*.02)),n2=F(p*1.1+vec2(-t*.03,n1*.6));
 float ra=smoothstep(-.12,.12,sin(an*11.+t*.10));
 vec3 sky=mix(vec3(.035,.025,.10),vec3(.30,.05,.12),smoothstep(.9,.0,abs(u.y-.42))*(.35+.65*tot));
 sky+=mix(vec3(.30,.05,.04),vec3(.62,.20,.05),n2)*ra*exp(-R*1.15)*(.12+.88*tot);
 sky+=vec3(1.,.42,.12)*exp(-R*2.7)*(.10+.95*tot+forza*.7);
 sky=mix(sky,vec3(.05,.03,.12),smoothstep(.42,.72,n2)*.72);
 // aure
 vec3 A=vec3(0.);vec2 B=vec2(0.);float f1=F(p*vec2(1.25,.6)+vec2(0.,t*.30)),f2=F(p*vec2(2.5,1.1)+vec2(.4,t*.42));
 for(int i=0;i<4;i++){float h=float(i)*.05;vec2 o=z+vec2((f1-.5)*.12*(.4+float(i)*.4)/asp,h);A=max(A,texture2D(b1,o).rgb*(1.-float(i)*.14));B=max(B,texture2D(b2,o).rg*(1.-float(i)*.14));}
 A*=l1*fa;B*=l2*fa;float W=dot(A,vec3(1.))+dot(B,vec2(1.))+1e-3,bo=clamp(max(max(A.r,A.g),max(A.b,max(B.r,B.g)))*1.25,0.,1.);
 vec3 M=(cm[0]*A.r+cm[1]*A.g+cm[2]*A.b+cm[3]*B.r+cm[4]*B.g)/W,C=(cl[0]*A.r+cl[1]*A.g+cl[2]*A.b+cl[3]*B.r+cl[4]*B.g)/W;
 float rg=1.-abs(F(p*1.5+vec2(.7,t*.14))*2.-1.),fl=smoothstep(.02,.6,bo*(1.+.25*forza)-(1.-f1)*.72+.1*f2),co=smoothstep(.30,1.,bo*(.5+.7*rg*rg)-(1.-f2)*.55);
 vec3 au=mix(M*.55,M,fl);au=mix(au,C,co*.8)*(.6+.7*rg*rg);
 vec3 bg=mix(sky,au,fl*.85)+M*bo*.22;
 float bl=pow(1.-abs(F(p*.62+vec2(t*.21,-t*.17))*2.-1.),42.)*smoothstep(.5,.75,N(vec2(t*.31,.5)).r)*(1.-I.a);
 bg+=(C+.3)*bl*2.2*tot*calma;
 // figure: ombra blu finche' non si accendono
 float li=clamp((dot(a,l1)+dot(b,l2))/(dot(a,vec3(1.))+dot(b,vec2(1.))+1e-3),0.,1.);
 vec3 Mo=cm[0]*a.r+cm[1]*a.g+cm[2]*a.b+cm[3]*b.r+cm[4]*b.g,Co=cl[0]*a.r+cl[1]*a.g+cl[2]*a.b+cl[3]*b.r+cl[4]*b.g;
 float lum=dot(I.rgb,vec3(.3,.55,.15)),mia=dot(a,g1)+dot(b,g2),bordo=clamp(I.a*(1.-mia)*1.7-.25,0.,1.);
 vec3 fg=mix(vec3(.05,.045,.13)*(.35+lum*1.5)+Mo*bordo*.10,I.rgb*(1.04+.10*forza),li);
 fg+=(Co*.45+Mo*.5)*bordo*li*(.35+.45*f2+.5*forza);
 vec3 k=mix(bg,fg,I.a);
 // fiamme basse e faville davanti
 float lo=smoothstep(.72,1.12,u.y+(f1-.5)*.35)*tot,ff=smoothstep(.42,.95,f2*.6+f1*.5+lo*.4)*lo;
 k=mix(k,mix(vec3(1.,.32,.06),vec3(1.,.80,.36),ff*.7),ff*.42);
 float sp=spark(p,6.,.15,1.)+spark(p*1.07+.3,11.,.24,2.)*.8+spark(p+.7,3.2,.34,3.)*.9;
 k+=mix(vec3(1.,.62,.22),C,.45)*sp*(.25+.9*tot+forza);
 k+=anello;
 vec2 e=v-.5;k*=1.-dot(e,e)*.85;
 // zona scura sotto le scritte
 float me=asp>1.?1.-.85*smoothstep(.17,.40,abs(v.x-.5)):1.;k*=1.-mix(.12,.80,me)*smoothstep(riga-.14,min(1.,riga+.22),u.y+(n1-.5)*.12);
 k=k/(1.+.16*max(max(k.r,k.g),k.b)*max(max(k.r,k.g),k.b));k=mix(k,vec3(1.,.88,.62),lampo);k+=(N(gl_FragCoord.xy/256.+fract(t*7.)).a-.5)*.022;
 gl_FragColor=vec4(k*entra,1.);}`;
function Apertura(tela,dire,calma,base){
 const mk=(w,h)=>{let c;if(typeof document==='undefined')c=new OffscreenCanvas(w,h);else{c=document.createElement('canvas');c.width=w;c.height=h}return c};
 const gl=tela.getContext('webgl',{alpha:false,antialias:false});if(!gl)return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 const L={},u=n=>L[n]===undefined?L[n]=gl.getUniformLocation(P,n):L[n];
 const T=['q','o1','o2','b1','b2','no'].map((n,i)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);const w=i===5?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.uniform1i(u(n),i);return x});
 const su=(i,c)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)};
 {const nd=new Uint8Array(262144);let z=9137;const R=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const S=new Float32Array(65536);let am=1;for(let g=c===3?256:8;g<=256;g*=2){const l=new Float32Array(g*g);for(let i=0;i<g*g;i++)l[i]=R();const s=256/g;for(let y=0;y<256;y++){const Y=y/s,j=Y|0,b=Y-j,h=b*b*(3-2*b),J=j*g,K=(j+1)%g*g;for(let x=0;x<256;x++){const X=x/s,i=X|0,a=X-i,f=a*a*(3-2*a),i2=(i+1)%g,A=l[J+i],B=l[J+i2],C=l[K+i],D=l[K+i2];S[y*256+x]+=am*(A+(B-A)*f+(C-A)*h+(A-B-C+D)*f*h)}}am*=.5}let lo=9,hi=-9;for(const q of S){if(q<lo)lo=q;if(q>hi)hi=q}for(let i=0;i<65536;i++)nd[i*4+c]=255*(S[i]-lo)/(hi-lo)}gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,T[5]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,nd)}
 gl.uniform3fv(u('cm'),TINTE.flatMap(x=>x[0]));gl.uniform3fv(u('cl'),TINTE.flatMap(x=>x[1]));gl.uniform1f(u('calma'),calma?0:1);
 const im=[],acceso=[-1,-1,-1,-1,-1];let visti=false,W=0,H=0,dpr=1,q=1,riga=.7,sporca=true,permessi=0,ultima=-9,detto=false,forza=0,verso=0,fine=0,vivo=true,t0=0,prima=0,lenti=0,visi=[0,0,0,0,0,0,0,0,0,0];
 EROI.forEach((k,i)=>fetch(base+'r/eroi/'+k+'.webp').then(r=>r.blob()).then(b=>typeof createImageBitmap==='function'?createImageBitmap(b):new Promise((s,n)=>{const m=new Image();m.onload=()=>s(m);m.onerror=n;m.src=URL.createObjectURL(b)})).then(m=>{im[i]=m;sporca=true}).catch(()=>{im[i]=0}));
 function componi(){
  sporca=false;const k=Math.min(1,1500/(Math.max(W,H)*q)),w=Math.max(2,Math.round(W*q*k)),h=Math.max(2,Math.round(H*q*k)),asp=w/h,F=asp>1?LARGO:ALTO;
  const C=mk(w,h),x=C.getContext('2d'),mw=w>>1,mh=h>>1,o=[mk(mw,mh),mk(mw,mh)],ox=o.map(c=>{const y=c.getContext('2d');y.fillStyle='#000';y.fillRect(0,0,mw,mh);return y});
  // su schermi molto larghi o stretti il gruppo si allarga quanto basta
  const G=asp>1?Math.max(1,asp/2.35):Math.max(1,asp/.62);
  for(const [e,z,an,dx,y0,sp] of F){const m=im[e];if(!m)continue;const s=z*G*h,X=an*w+(dx-an*z)*G*h,Y=y0*h-(G-1)*h*.12;
   const d=(c,f,src)=>{c.save();c.translate((X+(sp?s:0))*f,Y*f);c.scale(sp?-f:f,f);c.drawImage(src,0,0,s,s);c.restore()};d(x,1,m);
   for(const j of [0,1]){const n=mk(256,256),y=n.getContext('2d');y.drawImage(m,0,0,256,256);y.globalCompositeOperation='source-in';y.fillStyle=['#f00','#0f0','#00f'][j?e-3:e]||'#000';if(j===0&&e>2||j===1&&e<3)y.fillStyle='#000';y.fillRect(0,0,256,256);d(ox[j],.5,n)}
   visi[e*2]=(X+s*(sp?1-VISI[e][0]:VISI[e][0]))/h;visi[e*2+1]=(Y+s*VISI[e][1])/h}
  su(0,C);su(1,o[0]);su(2,o[1]);
  o.forEach((c,j)=>{let a=c,w1=mw,h1=mh;while(Math.max(w1,h1)>52){w1=Math.max(2,w1>>1);h1=Math.max(2,h1>>1);const n=mk(w1,h1);n.getContext('2d').drawImage(a,0,0,w1,h1);a=n}const n=mk(w1*4,h1*4),y=n.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(a,0,0,w1*4,h1*4);su(3+j,n)});
  gl.uniform2fv(u('c'),visi)
  if(!visti&&[0,1,2,3,4].every(i=>im[i]!==undefined)){visti=true;dire({pronti:1})}
 }
 function passo(ora){
  if(!vivo)return;prossimo(passo);if(!W||gl.isContextLost())return;if(!t0)t0=ora;const t=(ora-t0)/1e3;
  if(prima){const d=ora-prima;lenti=d>26&&d<200?lenti+1:Math.max(0,lenti-.5);if(lenti>16&&q>.6){q*=.8;lenti=0}}prima=ora;
  const w=Math.round(W*q),h=Math.round(H*q);if(tela.width!==w||tela.height!==h){tela.width=w;tela.height=h}if(sporca)componi();
  const n=acceso.filter(a=>a>=0).length;if(n<5&&n<permessi&&t-ultima>.36&&t>.35){const e=ORDINE[n];if(im[e]!==undefined){acceso[e]=t;ultima=t;dire({acceso:n+1})}}
  if(n===5&&!detto&&t-ultima>.9){detto=true;dire({tutti:1})}
  forza+=(verso-forza)*.05;
  gl.viewport(0,0,w,h);gl.uniform1f(u('t'),t+3);gl.uniform1f(u('asp'),w/h);gl.uniform1f(u('riga'),riga);gl.uniform1f(u('forza'),forza);gl.uniform1f(u('entra'),Math.min(1,t/.5));gl.uniform1f(u('lampo'),fine?Math.min(1,(ora-fine)/330)*(calma?.25:.9):0);
  const f=acceso.map(a=>a<0?-1:t-a);gl.uniform1fv(u('f'),f);gl.uniform1fv(u('l'),f.map(x=>{x=Math.max(0,Math.min(1,x/.45));return x*x*(3-2*x)}));gl.drawArrays(gl.TRIANGLES,0,3)
 }
 const prossimo=f=>typeof requestAnimationFrame==='function'?requestAnimationFrame(f):setTimeout(()=>f(performance.now()),16);prossimo(passo);
 return m=>{if(m.w){W=m.w;H=m.h;dpr=m.dpr;q=Math.min(q===1?9:q,Math.min(1.6,dpr));riga=m.riga;sporca=true}if(m.permessi!==undefined)permessi=m.permessi;if(m.verso!==undefined)verso=m.verso;if(m.fine)fine=performance.now();if(m.chiudi){vivo=false;gl.getExtension('WEBGL_lose_context')?.loseContext()}}
}
if(typeof document==='undefined'){let A=null;onmessage=e=>{const m=e.data;if(m.tela){try{A=Apertura(m.tela,x=>postMessage(x),m.calma,'./')}catch(x){A=null}if(!A)postMessage({no:1})}A&&A(m)}}
