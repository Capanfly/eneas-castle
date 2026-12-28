// ---- Scena dei comandanti: ingresso in battaglia e filmati, disegnati in diretta ----
const SCENA_VS="attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
const SCENA_FS=`precision highp float;varying vec2 v;
uniform sampler2D fa,ba,ma,fb,bb,mb,no;
uniform vec4 ra,rb,ka,kb;   // posizione di figura e sfondo: centro x, alto y, larghezza, altezza (unita' schermo)
uniform vec3 cd,cm,cl;      // scuro, medio, luce
uniform float t,mixv,aura,flash,ring,el,side,asp,fade,split,solo,charge;
uniform vec2 cen;
vec4 N(vec2 p){return texture2D(no,p);}
float F(vec2 p){return N(p).r*.55+N(p*2.13+.31).g*.29+N(p*4.31+.67).b*.16;}
vec3 M(sampler2D s,vec2 u){vec2 q=clamp(u,.002,.998);vec3 m=texture2D(s,q).rgb;vec2 o=max(abs(u-.5)-.5,0.);return m*exp(-dot(o,o)*60.);}
vec2 U(vec4 r,vec2 p){return vec2((p.x-r.x)/r.z+.5,(p.y-r.y)/r.w);}
float edge(vec2 u){float s=mix(.004,.16,solo);return smoothstep(0.,s,u.x)*smoothstep(0.,s,1.-u.x)*smoothstep(0.,mix(.004,.05,solo),u.y)*smoothstep(-.001,.004,1.-u.y);}
float spark(vec2 p,float g,float sp,float k){
 p.y+=t*sp;p.x+=(F(vec2(p.y*.21,k+t*.02))-.5)*.5;vec2 q=p*g,i=floor(q),f=fract(q)-.5;vec4 h=N((i+.5)/64.+k*.13);
 vec2 o=(h.xy-.5)*.7;float r=.028+.085*h.z*h.z;vec2 d=f-o;d.y*=.45+.4*h.w;
 return smoothstep(r,0.,length(d))*step(.52,h.w)*(.55+.45*sin(t*(5.+h.x*9.)+h.y*40.));}
void main(){
 vec2 p=vec2(v.x*asp,1.-v.y);
 float cut=(p.x/asp-.5)*asp+(p.y-.5)*.30, dcut=split>.5?(side<0.?-cut:cut):1.;
 if(dcut<-.02)discard;
 // onda d'urto che piega l'immagine
 vec2 d=p-cen;float L=length(d)+1e-4,w=0.;
 if(ring>0.&&ring<1.){float R=ring*1.5;w=exp(-pow((L-R)*11.,2.))*(1.-ring);p+=d/L*w*.075;}
 vec2 ua=U(ra,p),ub=U(rb,p);
 // capelli e stoffa si muovono appena, come nell'aria calda
 vec2 sw=(vec2(F(p*.35+vec2(t*.05,t*-.11)),F(p*.35+vec2(t*.07,.4)))-.5)*(.012+.022*aura);
 vec3 Ma=M(ma,ua),Mb=M(mb,ub);
 ua+=sw*(1.-Ma.g*.75);ub+=sw*(1.-Mb.g*.75);Ma=M(ma,ua);Mb=M(mb,ub);
 // passaggio di stadio: il vecchio brucia via dal centro
 float n0=F(p*.8+vec2(0.,t*.06));float br=smoothstep(0.,1.,mixv)*1.55-(L*.55+n0*.55);
 float k=smoothstep(-.02,.03,br),rim=exp(-abs(br)*16.)*step(.001,mixv)*step(mixv,.999);
 vec3 bg=mix(texture2D(ba,clamp(U(ka,p),.003,.997)).rgb,texture2D(bb,clamp(U(kb,p),.003,.997)).rgb,k);
 bg=mix(bg,(cd*1.1+cm*.18)*(.25+1.5*dot(bg,vec3(.3,.55,.15))),.62*clamp(aura-.35,0.,1.));
 vec3 fg=mix(texture2D(fa,clamp(ua,.002,.998)).rgb,texture2D(fb,clamp(ub,.002,.998)).rgb,k);
 float m=mix(Ma.r*edge(ua),Mb.r*edge(ub),k),g=mix(Ma.g,Mb.g,k),b=mix(Ma.b,Mb.b,k);
 // aura: fiamma, vento, ombra o acqua che sale dalla sagoma
 vec2 fl=el<.5?vec2(.25,1.):el<1.5?vec2(1.1,.35):el<2.5?vec2(.1,1.45):el<3.5?vec2(-.5,.75):vec2(.55,.6);
 vec2 fr=el<1.5&&el>.5?vec2(.35,1.25):el>3.5?vec2(.85,.8):vec2(1.35,.55);
 vec2 q=p*fr+vec2(-fl.x,fl.y)*t*.30;float wr=F(q*.55+vec2(.2,t*.05));q+=(wr-.5)*.55;
 float f1=F(q*.9),f2=F(q*1.9+vec2(.4,t*.12));
 float A=0.;for(int i=0;i<5;i++){float s=float(i)*.052*(1.+.9*aura);vec2 o=vec2((f1-.5)*.13*(.4+float(i)*.35)-fl.x*s*.35,s*(.35+fl.y));
  vec3 c=mix(M(ma,ua+o*vec2(1./ra.z,1./ra.w)*.9),M(mb,ub+o*vec2(1./rb.z,1./rb.w)*.9),k);A=max(A,(c.g*.8+c.b*.62)*(1.-float(i)*.115));}
 float body=clamp(A*(.45+.62*min(aura,1.25)),0.,1.12);
 float flame=smoothstep(.0,.62,body-(1.-f1)*.88+.10*f2);
 float rg=1.-abs(F(q*1.35+vec2(.7,t*.09))*2.-1.);float core=smoothstep(.30,1.05,body*(.55+.75*rg*rg)-(1.-f2)*.62);
 float smoke=smoothstep(.25,.9,b*1.15+f1*.55-.35)*(.35+.4*aura);
 // raggi e bagliore dietro
 float an=atan(d.y,d.x),rays=pow(N(vec2(an*.16+t*.008,.13+t*.013)).r*.6+N(vec2(an*.41-t*.014,.57)).g*.55,3.2)*exp(-L*1.5)*aura;
 bg*=mix(.80,.36,clamp(aura,0.,1.));bg=mix(bg,cd*.55,smoke*.75);
 float op0=1.;vec3 aur=mix(cd,cm,smoothstep(0.,.55,flame));aur=mix(aur,cl,smoothstep(.30,1.,core)*.85);aur*=.55+.75*rg*rg+.25*f2;if(el>.5&&el<1.5)op0=.62;if(el>3.5)op0=.74;
 bg+=cm*(exp(-L*2.6)*.75*aura+rays*2.1)+cl*rays*1.1+cm*b*b*.55*(aura+charge);
 float op=flame*clamp(.35+aura*.8,0.,1.)*op0;
 if(el>2.5&&el<3.5){bg*=1.-op*.72;bg+=aur*op*.62+cl*core*op*.35;}
 else if(el>3.5){float ca=pow(1.-abs(F(p*1.7+vec2(t*.05,-t*.09))*2.-1.),5.);bg=mix(bg,aur*.85,op*.72);bg+=cl*ca*op*.75;}
 else bg=mix(bg,aur*1.05,op*.80)+aur*op*.30+cl*core*op*.30;
 // fulmini
 float ar=1.-abs(F(p*.62+vec2(t*.21,-t*.17))*2.-1.),gate=smoothstep(.55,.8,N(vec2(t*.37,.5)).r);
 float bolt=pow(ar,46.)*smoothstep(.06,.5,b)*(1.-m*.8)*max(0.,aura-.55)*2.6*(.45+gate);
 bg+=(cl+.25)*bolt*1.5;
 // figura: luce di taglio colorata sui bordi
 float ri=clamp(m*(1.-g)*2.3,0.,1.);
 float hot=.55+.45*f2;
 fg*=1.+.10*aura*(f1-.4);
 fg+=(cl*.75+cm*.5)*ri*hot*(.25+.95*aura)+cm*(1.-g)*m*.10*aura;
 vec3 c=mix(bg,fg,m);
 // lingue davanti ai piedi, mai sul viso
 float lo=smoothstep(.60,1.08,p.y+(f1-.5)*.35)*aura;float ff=smoothstep(.42,.95,f2*.65+f1*.55+lo*.35)*lo;
 if(el>2.5&&el<3.5)c=mix(c,cd*.35+cm*.35*f2,ff*.75);else c=mix(c,mix(cm,cl,ff*.8),ff*.62);
 // faville, neve, bolle
 vec2 sp=el<1.5&&el>.5?vec2(p.x*.92+p.y*.35-t*.13,p.y):p;float up=el<1.5&&el>.5?-.18:el>3.5?.10:.17;
 float s=spark(sp,7.,up,1.)+spark(sp*1.07+.3,12.,up*1.5,2.)*.8+spark(sp+.7,3.6,up*2.1,3.)*.9;
 c+=mix(cm,cl,.65)*s*(.35+1.15*aura+charge);
 c+=(cl*1.2+cm)*rim*1.5+cl*w*1.35;
 // energia raccolta prima dell'evoluzione
 c+=cm*charge*exp(-L*3.4)*(.55+.45*sin(t*31.));
 if(split>.5){float e=dcut+(f1-.5)*.028;c+=(cl*exp(-abs(e)*120.)*1.5+cm*exp(-abs(e)*26.)*.7);c*=smoothstep(-.02,-.006,dcut);}
 vec2 z=v-.5;c*=1.-dot(z,z)*.72;
 c=c*(1.+.10*c)/(1.+.30*max(max(c.r,c.g),c.b)*max(max(c.r,c.g),c.b)*.55);c=pow(max(c,0.),vec3(.95));
 c=mix(c,cl*.55+.5,flash);c+=(N(gl_FragCoord.xy/256.+fract(t*7.)).a-.5)*.028;
 gl_FragColor=vec4(c*fade,1.);
}`;
// punto del viso in ogni disegno (x,y da 0 a 1) e altezza/larghezza
const SCENA_V={bruno:[[.50,.25],[.33,.29],[.50,.36]],vela:[[.66,.16],[.62,.22],[.60,.40]],cenere:[[.46,.33],[.62,.28],[.52,.60]],nix:[[.50,.25],[.52,.29],[.34,.66]],ondina:[[.52,.17],[.57,.29],[.62,.24]]};
const SCENA_Z={nix3:1.34,vela3:1.16,cenere3:1.12,cenere1:.94};
const SCENA_IMG={};
function scenaImg(n){
 if(SCENA_IMG[n])return SCENA_IMG[n];
 const i=new Image();i.src=risorsa('./scene/'+n);
 return SCENA_IMG[n]=new Promise(si=>{i.onload=()=>si(i);i.onerror=()=>{delete SCENA_IMG[n];si(null)}})
}
// dal menu si scaricano in anticipo i disegni: prima il tuo comandante, poi i possibili avversari
async function scenaPrima(){
 const ks=[me.cmd,...MK.filter(k=>k!==me.cmd)];
 for(const k of ks)for(const s of [1,2,3])await Promise.all(['f_'+k+s+'.webp','b_'+k+s+'.webp','m_'+k+s+'.png'].map(n=>fetch(risorsa('./scene/'+n)).then(r=>r.blob()).catch(()=>{})))
}
// riserva senza motore grafico: stessa regia, disegnata in modo piu' semplice
function scenaPiana(tela,lati,tempi,solo){
 const t2=tela.cloneNode();tela.replaceWith(t2);const x=t2.getContext('2d');if(!x)return null;const I={},E=easeTime;
 return {async carica(){for(const {k} of lati)for(const s of [1,2,3])if(!(I[k+s]=await scenaImg('f_'+k+s+'.webp')))return false;return true},
 disegna(t){const q=Math.min(1.5,devicePixelRatio||1),w=t2.width=Math.round(t2.clientWidth*q),h=t2.height=Math.round(t2.clientHeight*q),[t1,t2_,fine]=tempi;
  for(const {k,lato} of lati){x.save();if(!solo){x.beginPath();const a=w/2+h*.15,b=w/2-h*.15,e=lato<0?0:w;x.moveTo(e,0);x.lineTo(a,0);x.lineTo(b,h);x.lineTo(e,h);x.clip()}
   const n=t<t1?1:t<t2_?2:3,da=n===1?0:n===2?t1:t2_,cx=solo?w*.66:w*(.5+lato*.25);
   const figura=(s,al)=>{const i=I[k+s];if(!i||al<=0)return;const V=SCENA_V[k][s-1],r=i.naturalHeight/i.naturalWidth,L=(solo?Math.max(w*.75,h/r):Math.max(w*.62,h*1.05/r))*(1+.06*E((t-da)/3)),H=L*r,y=Math.min(0,Math.max(h-H,h*.42-V[1]*H)),sp=lato<0&&!solo;x.globalAlpha=al;x.save();x.translate(cx,0);if(sp)x.scale(-1,1);const lx=solo?-L*.5:Math.max(w*.27-L,Math.min(-w*.27,-V[0]*L));x.drawImage(i,lx,y,L,H);x.restore();x.globalAlpha=1};
   figura(n-1,1);figura(n,n===1?1:E((t-da)/.5));
   const [,D,M,C]=AST[k],R=h*(.5+.25*n),g=x.createRadialGradient(cx,h*.5,R*.25,cx,h*.5,R);g.addColorStop(0,M+'00');g.addColorStop(.7,M+'55');g.addColorStop(1,D+'00');x.globalCompositeOperation='screen';x.globalAlpha=.25*n*(.85+.15*Math.sin(t*5));x.fillStyle=g;x.fillRect(0,0,w,h);
   x.fillStyle=C;for(let i=0;i<14*n;i++){const u=(i*.618+t*(.10+.05*(i%4)))%1;x.globalAlpha=(1-u)*.8;x.beginPath();x.arc(cx+Math.sin(i*7.3+t)*w*.26,h*(1.02-u),(1+i%3)*q,0,7);x.fill()}
   x.globalCompositeOperation='source-over';const f=n>1?Math.exp(-(t-da)*6)*(quietFilm()?.2:.8):0;if(f>.01){x.globalAlpha=f;x.fillStyle=C;x.fillRect(0,0,w,h)}x.restore()}
  if(!solo){x.lineWidth=5*q;x.strokeStyle='#fff3cf';x.beginPath();x.moveTo(w/2+h*.15,0);x.lineTo(w/2-h*.15,h);x.stroke()}
 },chiudi(){}}
}
// Un solo motore per due usi: lati=[{k,lato}] ; tempi=[primo cambio, secondo cambio, fine]
function scena(tela,lati,tempi,solo){
 const gl=tela.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return scenaPiana(tela,lati,tempi,solo);let riserva=null;const calma=quietFilm();
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,SCENA_VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,SCENA_FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P))}catch(e){console.warn(e);return scenaPiana(tela,lati,tempi,solo)}
 gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 const loc={},u=n=>loc[n]??=gl.getUniformLocation(P,n);
 const tex=(src,rip)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,rip?gl.REPEAT:gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,rip?gl.REPEAT:gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  if(rip)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);return x};
 // rumore morbido che si ripete, un disegno diverso per canale
 const nd=new Uint8Array(262144);{let z=9137;const R=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const sum=new Float32Array(65536);let amp=1,tot=0;for(let g=c===3?256:8;g<=256;g*=2){const l=Array.from({length:g*g},R),s=256/g;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,a=X-i,b=Y-j,f=a*a*(3-2*a),h=b*b*(3-2*b),A=l[j*g+i],B=l[j*g+(i+1)%g],C=l[(j+1)%g*g+i],D=l[(j+1)%g*g+(i+1)%g];sum[y*256+x]+=amp*(A+(B-A)*f+(C-A)*h+(A-B-C+D)*f*h)}tot+=amp;amp*=.5}let lo=9,hi=-9;for(const q of sum){lo=Math.min(lo,q);hi=Math.max(hi,q)}for(let i=0;i<65536;i++)nd[i*4+c]=255*(sum[i]-lo)/(hi-lo)}}
 const rumore=tex(nd,true),T={};let q=me.lq?.75:Math.min(1.6,devicePixelRatio||1),lenti=0,prima=0,vivo=true;
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 async function carica(){for(const {k} of lati)for(const s of [1,2,3]){if(T[k+s])continue;const l=await Promise.all(['f','b','m'].map(c=>scenaImg(c+'_'+k+s+(c==='m'?'.png':'.webp'))));if(!vivo||l.some(i=>!i))return false;T[k+s]=[...l.map(i=>tex(i)),l[0].naturalHeight/l[0].naturalWidth]}return true}
 const E=easeTime,U=unitTime;
 function disegna(t,vero){
  if(!vivo)return;if(gl.isContextLost()&&!riserva){riserva=scenaPiana(tela,lati,tempi,solo);riserva?.carica()}if(riserva)return riserva.disegna(t);
  if(prima&&vero){const d=vero-prima;lenti=d>24&&d<200?lenti+1:Math.max(0,lenti-.5);if(lenti>14&&q>.62){q*=.8;lenti=0}}prima=vero;
  const r=tela.getBoundingClientRect(),W0=tela.clientWidth||r.width,H0=tela.clientHeight||r.height,w=Math.round(W0*q),h=Math.round(H0*q);if(tela.width!==w||tela.height!==h){tela.width=w;tela.height=h}
  gl.viewport(0,0,w,h);const asp=w/h,[t1,t2,fine]=tempi;
  gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,rumore);gl.uniform1i(u('no'),6);
  lati.forEach(({k,lato},i)=>{
   const st=t<t1?1:2,A=T[k+st],B=T[k+(st+1)];if(!A||!B)return;const cambio=st===1?t1:t2,z=U((t-cambio+(st===1?.0:0))/.62),mix=t<t1?0:t<t2?z:U((t-t2)/.7);
   // fra t1 e t2 si vede gia' lo stadio 2: A=1,B=2 finche' brucia, poi A=2,B=3
   const a=t<t1+.7?1:2,TA=T[k+a],TB=T[k+(a+1)],mx=a===1?U((t-t1)/.62):U((t-t2)/.75);
   const car=E((t-(t1-.75))/.7)*(1-E((t-t1)/.15))+E((t-(t2-.95))/.9)*(1-E((t-t2)/.15));
   const au=.16+.10*Math.sin(t*2.1+i)+.32*E((t-t1)/.4)+.85*E((t-t2)/.35)+.35*Math.exp(-Math.max(0,t-t2)*1.6)*(t>t2?1:0)+.25*car;
   const fl=Math.max(t>t1?Math.exp(-(t-t1)*7)*.85:0,t>t2?Math.exp(-(t-t2)*4.6):0,t<.4?.6*Math.exp(-t*9):0)*(calma?.22:1);
   const ring=calma?0:t>t2?U((t-t2)/1.15):t>t1?U((t-t1)/.85):0;
   const scossa=calma?0:(t>t2?Math.exp(-(t-t2)*3.2)*.020:t>t1?Math.exp(-(t-t1)*5)*.011:0)+car*.0035,sx=scossa*Math.sin(t*71+i),sy=scossa*Math.cos(t*83);
   const entra=solo?0:(1-E(t/.42))*lato*.9;
   const cx=solo?asp*(solo.x??.62):asp*(.5+lato*.262),cy=solo?.42:.43;
   const posa=(s,t0)=>{const T0=T[k+s],V=SCENA_V[k][s-1],ar=T0[3],lar=(solo?Math.min(asp*.62,(s===3?1.42:1.28)/ar*1.28):asp*.60)*(1.10+.045*E((t-t0)/3))*(SCENA_Z[k+s]||1);const spec=lato<0&&!solo?-1:1;
     return {f:[cx+(.5-V[0])*lar*spec*.72+sx+entra,cy-V[1]*lar*ar+sy,lar*spec,lar*ar],b:(()=>{const lb=Math.max(solo?asp*1.12:lar*1.16,1.1/ar);let y=cy-V[1]*lb*ar;y=Math.min(-.02,Math.max(1.02-lb*ar,y));return[(solo?asp*.5:cx+(.5-V[0])*lar*spec*.4)+sx*.5+entra-.02*Math.sin(t*.5),y+sy*.5,lb*spec,lb*ar]})()}};
   const pa=posa(a,a===1?0:t1),pb=posa(a+1,a===1?t1:t2);
   [TA[0],TA[1],TA[2],TB[0],TB[1],TB[2]].forEach((x,j)=>{gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(u(['fa','ba','ma','fb','bb','mb'][j]),j)});
   gl.uniform4fv(u('ra'),pa.f);gl.uniform4fv(u('rb'),pb.f);gl.uniform4fv(u('ka'),pa.b);gl.uniform4fv(u('kb'),pb.b);
   const [e,D,Md,Lu]=AST[k];gl.uniform3fv(u('cd'),rgb(D));gl.uniform3fv(u('cm'),rgb(Md));gl.uniform3fv(u('cl'),rgb(Lu));
   for(const [n,x] of Object.entries({t:t+i*3.7+2,mixv:mx,aura:au,flash:fl,ring,el:e,side:lato,asp,fade:E(t/.18)*(1-E((t-fine+.3)/.3)),split:solo?0:1,solo:solo?1:0,charge:car}))gl.uniform1f(u(n),x);
   gl.uniform2f(u('cen'),cx+entra,cy+.1);gl.drawArrays(gl.TRIANGLES,0,3)
  })
 }
 return {carica,disegna,chiudi(){vivo=false;gl.getExtension('WEBGL_lose_context')?.loseContext()}}
}
const ROMANI=['','I','II','III'];
function scenaTarga(k,n){return '<small>Stadio '+ROMANI[n]+'</small><b>'+esc(nmOf(k,n))+'</b><span class="tacche">'+[1,2,3].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</span>'}
const INGRESSO=[1.65,3.35,6.5];
function showdown(){
 const w=W,ks=[w.me,1-w.me].map(s=>w.g.pl[s].cmd),el=document.createElement('div');
 el.id='ingresso';
 el.innerHTML='<canvas></canvas>'+ks.map((k,i)=>'<div class="targa '+(i?'foe':'')+'" style="--l:'+AST[k][3]+';--m:'+AST[k][2]+'"><em>'+esc(i?w.foe:me.name||'Tu')+'</em><div></div><span class="kl">'+(w.g.pl[i?1-w.me:w.me].kl||[]).map(q=>kIco(q.i)).join('')+'</span></div>').join('')+'<strong class="vs">VS</strong><div class="luogo">'+esc(ARENAS[w.a].n)+'</div><div class="carico">I comandanti stanno arrivando…</div><button class="salta">Salta</button>';
 $('app').append(el);
 const s=scena(el.firstChild,ks.map((k,i)=>({k,lato:i?1:-1})),INGRESSO);
 let via=false,t0=0,st=0;
 const base=3.3;if(!w.net)w.cd=base+30; // il conto alla rovescia aspetta la scena
 function fine(){if(via)return;via=true;w.buio=false;if(!w.net&&W===w&&w.cd>base)w.cd=base;el.classList.add('via');setTimeout(()=>{s?.chiudi();el.remove()},320)}
 if(!s)return fine();
 el.querySelector('.salta').onclick=el.onclick=e=>{e.stopPropagation();snd('tap');fine()};
 const attesa=performance.now();let pronto=null;s.carica().then(ok=>{pronto=ok});
 const T=[...el.querySelectorAll('.targa>div')];
 function stadio(n){st=n;T.forEach((d,i)=>{d.innerHTML=scenaTarga(ks[i],n);d.parentNode.classList.toggle('re',n===3)});if(n>1){sndB(n===3?'evolve':'stadio',{});if(n===3){sndB('z_'+ks[0],{v:.55,d:.05});el.classList.add('scontro')}}}
 function passo(ora){
  if(via)return;if(W!==w||!live()||w.net&&w.cd<3.32)return fine();
  if(pronto===false||pronto===null&&ora-attesa>15000)return fine();
  if(!pronto&&ora-attesa>700)el.classList.add('attesa');
  if(pronto){if(!t0){t0=ora;el.classList.remove('attesa');sndB('stacco');voce(ks[0],0,{s:0,su:1,d:.25})}
   const t=(ora-t0)/1e3;w.buio=t>.3;
   const n=t<INGRESSO[0]?1:t<INGRESSO[1]?2:3;if(n!==st)stadio(n);
   s.disegna(t,ora);if(t>4.05&&!el.classList.contains('vs3')){el.classList.add('vs3');sndB('stacco')}
   if(t>=INGRESSO[2]-.25)return fine()}
  requestAnimationFrame(passo)
 }
 requestAnimationFrame(passo)
}
const FILM=[3.1,6.6,14];
function showRoyalFilm(k){
 if(!MK.includes(k)||$('cinema'))return;
 const focus=document.activeElement,root=document.createElement('section');
 root.id='cinema';root.className='diretta';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Film dei comandanti');
 root.innerHTML='<canvas></canvas><div class="titolo"><div></div><p></p></div><header><span></span><button data-c="x">Chiudi</button></header><footer><button data-c="p" aria-label="Comandante precedente">‹</button><button data-c="r">Pausa</button><div class="timeline"><i></i></div><button data-c="n" aria-label="Comandante successivo">›</button></footer>';
 document.body.append(root);
 const Q=q=>root.querySelector(q),bar=Q('.timeline i'),tit=Q('.titolo>div'),riga=Q('.titolo p');let s=null,t=0,prec=0,ferma=false,st=0,giro=0,pronto=false;
 function apri(d){k=MK[(MK.indexOf(k)+d+MK.length)%MK.length];const g=++giro;s?.chiudi();const c=document.createElement('canvas');Q('canvas').replaceWith(c);s=scena(c,[{k,lato:1}],FILM,{x:.66});t=0;prec=0;st=0;pronto=false;ferma=false;Q('[data-c=r]').textContent='Pausa';root.style.setProperty('--l',AST[k][3]);root.style.setProperty('--m',AST[k][2]);root.classList.remove('re');Q('header span').textContent='Film dei Cinque';tit.innerHTML='';riga.textContent='Carico…';
  if(!s){riga.textContent='Questo telefono non riesce a mostrare il film.';return}
  s.carica().then(ok=>{if(g!==giro)return;if(!ok){riga.textContent='Film non disponibile. Controlla internet e riprova.';return}pronto=true;riga.textContent='';sndB('stacco');voce(k,0,{s:0,su:1,d:.3})});abbassa(.35,FILM[2])}
 function stadio(n){st=n;tit.innerHTML=scenaTarga(k,n);tit.style.animation='none';tit.offsetWidth;tit.style.animation='';root.classList.toggle('re',n===3);riga.textContent=n===3?CMD[k].z+': '+CMD[k].d.charAt(0).toLowerCase()+CMD[k].d.slice(1)+'.':'';if(n>1)sndB(n===3?'evolve':'stadio');if(n===3)sndB('z_'+k,{v:.8,d:.1})}
 function chiudi(){giro++;s?.chiudi();s=null;root.remove();removeEventListener('keydown',tasti,true);abbassa(1,0);focus?.focus?.({preventScroll:true})}
 function tasti(e){e.stopImmediatePropagation();if(e.key==='Escape')chiudi();if(e.key==='ArrowRight')apri(1);if(e.key==='ArrowLeft')apri(-1)}
 function pausa(){if(t>=FILM[2]-.35)return apri(0);ferma=!ferma;Q('[data-c=r]').textContent=ferma?'Riprendi':'Pausa'}
 addEventListener('keydown',tasti,true);root.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c==='x')chiudi();else if(c==='p')apri(-1);else if(c==='n')apri(1);else if(c==='r'||e.target.tagName==='CANVAS')pausa()};
 (function passo(ora){if(!root.isConnected)return;requestAnimationFrame(passo);const d=Math.min(.06,(ora-prec)/1e3||0);prec=ora;if(!pronto||!s)return;
  const ultimo=FILM[2]-.35;if(!ferma&&!document.hidden){t=t+d}const v=Math.min(t,ultimo);if(t>=ultimo&&!root.dataset.fine){root.dataset.fine=1;Q('[data-c=r]').textContent='Rivedi'}else if(t<ultimo)delete root.dataset.fine;
  const n=v<FILM[0]?1:v<FILM[1]?2:3;if(n!==st)stadio(n);s.disegna(t<ultimo?v:Math.min(t,ultimo),ferma?0:ora);bar.style.width=100*v/ultimo+'%'})(performance.now());
 apri(0);Q('[data-c=x]').focus({preventScroll:true})
}
