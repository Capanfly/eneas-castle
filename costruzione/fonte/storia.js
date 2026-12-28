// ---- La Maschera e la Vampa: il filmato della storia, disegnato in diretta ----
const ST_V="attribute vec2 a;uniform vec4 r;uniform vec4 uvr;uniform float asp;varying vec2 v,s;void main(){vec2 p=r.xy+a*r.zw;v=uvr.xy+a*uvr.zw;s=vec2(p.x/asp+.5,p.y);gl_Position=vec4(p.x/asp*2.,1.-p.y*2.,0.,1.);}";
const ST_N="precision highp float;varying vec2 v,s;uniform sampler2D no;uniform float t,asp;vec4 N(vec2 p){return texture2D(no,p);}float F(vec2 p){return N(p).r*.55+N(p*2.13+.31).g*.29+N(p*4.31+.67).b*.16;}\n";
const ST_F={
 cielo:`uniform vec3 su,giu,sole;uniform vec4 so;uniform float raggi,nubi,cam;void main(){vec2 p=vec2((s.x-.5)*asp,s.y);float g=smoothstep(0.,.85,s.y+(F(p*.5)-.5)*.10);vec3 c=mix(su,giu,g);
  vec2 d=p-so.xy;float L=length(d),an=atan(d.y,d.x),n=F(p*.45+vec2(t*.012+cam,t*.004)),n2=F(p*1.1+vec2(-t*.02,n*.6));c+=sole*exp(-L*2.2)*so.w;
  c=mix(c,mix(c,sole,.55),smoothstep(-.10,.10,sin(an*12.+t*.12))*raggi*exp(-L*.7));float bo=L-so.z+(F(p*2.)-.5)*.012;if(so.z>0.){c=mix(c,vec3(.07,.05,.11),smoothstep(.010,.004,bo));c=mix(c,sole*(.92+.14*N(p*vec2(3.,.4)).r),smoothstep(.002,-.004,bo));}
  float n3=F(vec2(p.x*.16+t*.006+cam,p.y*1.5+floor(p.y*22.)*.013))*.75+N(vec2(p.x*.07-t*.004,p.y*.6+.4)).r*.25;float st=smoothstep(.565,.585,n3)*nubi*smoothstep(.0,.03,abs(L-so.z)+step(so.z,0.))*(1.-.8*smoothstep(.01,-.01,L-so.z)*step(.001,so.z));c=mix(c,mix(su,sole,.16),st*.5);c+=sole*.10*st*smoothstep(.60,.57,n3);gl_FragColor=vec4(c,1.);}`,
 foglio:`uniform sampler2D x;uniform vec3 tinta,luce;uniform float al,notte,bordo,onda,lato,crepa,sfuma,taglio;uniform vec4 uvr;void main(){vec2 u=v;u.x+=sin(u.y*9.+t*2.1)*.004*onda;vec4 c=texture2D(x,u);if(c.a>.001)c.rgb/=c.a;
  if(lato!=0.){float j=.5+.055*(abs(fract(u.y*4.6)*2.-1.)-.5)+.03*(abs(fract(u.y*11.3+.3)*2.-1.)-.5),e=(u.x-j)*lato;if(e<0.)discard;c.rgb+=luce*exp(-e*34.)*crepa*1.6;}
  else if(crepa>0.){float j=.5+.055*(abs(fract(u.y*4.6)*2.-1.)-.5)+.03*(abs(fract(u.y*11.3+.3)*2.-1.)-.5);float k=smoothstep(.013,.004,abs(u.x-j))*step(u.y,crepa*1.1);c.rgb=mix(c.rgb,luce,k);}
  float a2=texture2D(x,u+vec2(0.,-.016)).a,a3=texture2D(x,u+vec2(.012,0.)).a,a4=texture2D(x,u-vec2(.012,0.)).a;float ri=c.a*clamp(3.-a2-a3-a4,0.,1.);
  c.rgb=mix(c.rgb*tinta,vec3(.035,.025,.07),notte)+luce*ri*bordo;float A=c.a*al;if(taglio>0.){vec2 l=(v-uvr.xy)/uvr.zw-.5;float an=taglio*2.4,z=9.;for(int i=0;i<3;i++){float q=an+float(i)*2.094+sin(taglio*float(i+2))*.45;z=min(z,.17+.05*sin(taglio*3.+float(i))-dot(l,vec2(cos(q),sin(q))));}A*=smoothstep(0.,.03,z);c.rgb=mix(c.rgb,luce,smoothstep(.07,.02,z)*.8);}if(sfuma>0.)A*=smoothstep(0.,sfuma,u.x+(F(v*.8)-.5)*.10)*smoothstep(0.,sfuma,1.-u.x+(F(v*.8+.4)-.5)*.10);gl_FragColor=vec4(c.rgb*A,A);}`,
 fuoco:`uniform vec3 c0,c1,c2;uniform float al,occhi,furia;void main(){vec2 u=vec2(v.x*2.-1.,1.-v.y);float n=F(vec2(u.x*.34,u.y*.42-t*(.42+.2*furia))),n2=F(vec2(u.x*.9+.3,u.y*.8-t*.75));
  float w=.80*pow(clamp(u.y*2.6+.10,0.,1.),.5)*pow(clamp(1.06-u.y,0.,1.),.85),x=abs(u.x+(n-.5)*.62*u.y)/max(w,.001),f=1.-x+(n2-.5)*(.55+.8*u.y)+(n-.5)*.5;f*=smoothstep(1.,.72,u.y)*smoothstep(-.0,.05,u.y);
  float a=smoothstep(.02,.07,f);vec3 c=c0*.35;c=mix(c,c0,smoothstep(.09,.13,f));c=mix(c,c1,smoothstep(.30,.36,f));c=mix(c,c2,smoothstep(.58,.66,f));
  vec2 e=vec2(abs(u.x),u.y-.40);vec2 g=mat2(.90,-.436,.436,.90)*(e-vec2(.20,.03));float oc=max(length(g-vec2(0.,.17))-.235,length(g+vec2(0.,.12))-.20);oc=max(oc,(e.y-(-.055+e.x*.62))*.85);oc+=(n2-.5)*.03;float o=smoothstep(.012,-.008,oc)*occhi;c=mix(c,vec3(1.,.96,.75),smoothstep(.04,.0,oc)*occhi*.6);c=mix(c,vec3(.06,.01,.03),o);
  float bo=smoothstep(.02,-.02,max(abs(e.y+.24+.05*cos(u.x*16.+t*3.))-.045-.05*furia,abs(u.x)-.24))*occhi*furia;c=mix(c,vec3(.08,.01,.02),bo);
  float A=a*al,alone=exp(-length((u-vec2(0.,.38))*vec2(1.2,1.))*3.)*.55*al*(1.-a)*smoothstep(1.,.6,abs(u.x))*smoothstep(0.,.22,u.y)*smoothstep(1.,.75,u.y);gl_FragColor=vec4(c*A+c1*alone,A);}`,
 velo:`uniform float neve,brace,inch,buio,lampo;uniform vec3 col;float sp(vec2 p,float g,float vy,float vx,float k){p.y+=t*vy;p.x+=t*vx+(F(vec2(p.y*.21,k+t*.02))-.5)*.4;vec2 q=p*g,i=floor(q),f=fract(q)-.5;vec4 h=N((i+.5)/64.+k*.13);vec2 d=f-(h.xy-.5)*.7;return smoothstep(.03+.08*h.z*h.z,0.,length(d))*step(.45,h.w)*(.6+.4*sin(t*(4.+h.x*7.)+h.y*40.));}
  void main(){vec2 p=vec2(s.x*asp,s.y);vec3 c=vec3(0.);float a=0.;if(neve>0.){float n=sp(p,7.,-.09,.03,1.)+sp(p,12.,-.13,.05,2.)*.8+sp(p,4.,-.17,.08,3.);c+=vec3(.95,.94,1.)*n*neve;}
  if(brace>0.){float n=sp(p,6.,.20,.03,4.)+sp(p,11.,.30,-.02,5.)*.8+sp(p,3.4,.42,.04,6.)*.9;c+=col*n*brace*1.3;}
  vec2 z=s-.5;a=dot(z,z)*.95;a=max(a,smoothstep(.70,1.,s.y)*buio);float g=(N(gl_FragCoord.xy/256.).a-.5)*.05;a+=g;
  float I=smoothstep(inch*1.35-.18,inch*1.35-.12,F(p*.75)*.75+s.x*.25);if(inch>0.)a=max(a,1.-I);if(inch>=1.)a=1.;c*=1.-(inch>0.?1.-I:0.);
  c=mix(c,vec3(1.,.93,.78),lampo);a=max(clamp(a,0.,1.),lampo);gl_FragColor=vec4(c,a);}`};
const ST_COL={rosso:['#8f1408','#ff5a14','#ffd45a'],blu:['#0b2f8f','#2f86ff','#c4efff'],oro:['#a4460c','#ff9d2e','#fff0a8'],bruno:['#7a1c04','#ff7a1c','#ffe48a'],vela:['#1c58b8','#78ccff','#ffffff'],cenere:['#a01404','#ff5a10','#ffd650'],nix:['#2c0a66','#8a3cf0','#e0b0ff'],ondina:['#065070','#18b0c4','#c8fff6']};
const ST_DONI=[['bruno','La forza del monte'],['vela','Il gelo che non sbaglia mira'],['ondina','La voce del mare'],['nix','L’ombra che non si vede arrivare'],['cenere','Il fuoco, pagato con i suoi anni']];
// inizio, fine, testo
const ST_TESTI=[[.7,3.9,'Tanto tempo fa, ai piedi di un vulcano,<br>c’era il villaggio di <b>Hinomori</b>.'],[4.2,7.7,'Lo scaldava un’unica fiamma viva: la <b>Vampa</b>.'],[8.6,11.2,'Poi, una notte, il vulcano si svegliò.'],[11.5,15.3,'La Vampa bevve la sua rabbia. <b>Ed ebbe fame.</b>'],[16.3,19.6,'Tutti scapparono. Tranne <b>Enea</b>,<br>l’intagliatore di maschere.'],[21,24.4,'Entrò nel fuoco, e le diede un volto.'],[25.3,28.2,'Attorno a lei costruì un castello,'],[28.4,31.2,'per proteggerla. E per proteggere il mondo <b>da lei</b>.'],[32,34.2,'Cinque orfani crebbero alla sua luce.'],[44,46.6,'Poi Enea sparì.'],[46.9,49.4,'<b>E la maschera si spezzò.</b>'],[49.7,52.8,'Due fiamme. Mille schegge. Un castello per ognuna.'],[53.7,56.4,'Cinque si sono svegliati.'],[56.6,59.4,'<b>Gli altri stanno per farlo.</b>'],[60.3,63.4,'Spegni la loro Vampa. Proteggi la tua.']];
const ST_TAGLI=[0,8,15.6,24.8,31.6,34.4,43.4,53.2,59.8],ST_FINE=64;
const ST_SUONI=[[7.6,()=>musica('furia')],[8.7,()=>snd('mura')],[9.4,()=>sndB('incendio')],[11.6,()=>sndB('z_cenere',{v:.7})],[15.8,()=>sndB('incendio',{v:.6})],[22.4,()=>{sndB('evolve');musica('menu')}],...[25.2,25.9,26.6,27.3,28].map(t=>[t,()=>sndB('posa',{v:.9})]),[28.7,()=>sndB('stadio')],[34.2,()=>musica('lotta')],...ST_DONI.map((d,i)=>[34.45+i*1.8,()=>{sndB('stacco');sndB('z_'+d[0],{v:.45,d:.1})}]),[43.4,()=>musica('menu')],[46.9,()=>snd('q_crepa')],[48.2,()=>{snd('q_spezza');sndB('evolve',{v:.7})}],[56.5,()=>sndB('stadio')],[59.8,()=>musica('lotta')],[63.6,()=>sndB('trionfo')]];
function storiaFilm(tela){
 const gl=tela.getContext('webgl',{alpha:false,antialias:false,premultipliedAlpha:false});if(!gl)return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},PR={};
 try{for(const k in ST_F){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,ST_V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,ST_N+ST_F[k]));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));PR[k]={p,l:{}}}}catch(e){console.warn(e);return null}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);
 const tex=(s,rip)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);const w=rip?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rip);if(rip)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,s);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);return x};
 const nd=new Uint8Array(262144);{let z=9137;const R=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const S=new Float32Array(65536);let am=1;for(let g=c===3?256:8;g<=256;g*=2){const l=Array.from({length:g*g},R),s=256/g;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,a=X-i,b=Y-j,f=a*a*(3-2*a),h=b*b*(3-2*b),A=l[j*g+i],B=l[j*g+(i+1)%g],C=l[(j+1)%g*g+i],D=l[(j+1)%g*g+(i+1)%g];S[y*256+x]+=am*(A+(B-A)*f+(C-A)*h+(A-B-C+D)*f*h)}am*=.5}let lo=9,hi=-9;for(const q of S){lo=Math.min(lo,q);hi=Math.max(hi,q)}for(let i=0;i<65536;i++)nd[i*4+c]=255*(S[i]-lo)/(hi-lo)}}
 const rum=tex(nd,true),T={};let q=me.lq?.8:Math.min(1.5,devicePixelRatio||1),lenti=0,prima=0,vivo=true,asp=2,t=0,cam={x:0,y:0,z:1};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),E=(x,d=1)=>easeTime(x/d),mix=(a,b,k)=>a+(b-a)*k,calma=quietFilm();
 async function carica(){const n=['monte','borgo','davanti','enea','castello','altri','nebbia','maschera'].map(k=>[k,'./storia/'+k+'.webp']).concat(MK.map(k=>[k,'./eroi/'+k+'.webp']));
  const l=await Promise.all(n.map(([k,u])=>new Promise(s=>{const i=new Image();i.onload=()=>s([k,i]);i.onerror=()=>s(null);const M=window.parent!==window&&parent.MATERIALE;if(M)M(u.slice(2,-5)).then(x=>i.src=x,()=>s(null));else i.src=risorsa(u)})));if(!vivo||l.some(x=>!x))return false;for(const [k,i] of l)T[k]={x:tex(i),r:i.naturalWidth/i.naturalHeight};return true}
 const usa=(k,u,r,uv)=>{const P=PR[k];gl.useProgram(P.p);const L=n=>P.l[n]===undefined?P.l[n]=gl.getUniformLocation(P.p,n):P.l[n];gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rum);gl.uniform1i(L('no'),1);gl.uniform1f(L('t'),t+5);gl.uniform1f(L('asp'),asp);gl.uniform4fv(L('r'),r);gl.uniform4fv(L('uvr'),uv||[0,0,1,1]);for(const n in u){const x=u[n];Array.isArray(x)?gl['uniform'+x.length+'fv'](L(n),x):gl.uniform1f(L(n),x)}return L};
 const via=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 // posizione con telecamera: x dal centro, y dall'alto, d = vicinanza
 const pos=(x,y,w,h,d)=>{const z=1+(cam.z-1)*d;return[(x-cam.x*d)*z,(y-.5-cam.y*d)*z+.5,w*z,h*z]};
 function cielo(o){gl.blendFunc(gl.ONE,gl.ZERO);usa('cielo',{su:rgb(o.su),giu:rgb(o.giu),sole:rgb(o.sole),so:[(o.x||0)-cam.x*.15,(o.y??.3)-cam.y*.15,o.r??0,o.al??.5],raggi:o.raggi||0,nubi:o.nubi??.6,cam:cam.x*.1},[-asp/2,0,asp,1]);via();gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
 // o: x centro, y alto, h altezza (o w larghezza)
 function foglio(k,o){const X=T[k];if(!X)return;const h=o.h??o.w/X.r,uv=o.uv||[0,0,1,1],w=h*uv[3]*0+(o.w??h*X.r),R=pos((o.x||0)-w*uv[2]/2,o.y,w*uv[2],h*uv[3],o.d??1),U=o.sp?[uv[0]+uv[2],uv[1],-uv[2],uv[3]]:uv;const L=usa('foglio',{tinta:o.tinta||[1,1,1],luce:rgb(o.luce||'#ffffff'),al:o.al??1,notte:o.notte||0,bordo:o.bordo||0,onda:calma?0:o.onda||0,lato:o.lato||0,sfuma:o.sfuma||0,taglio:o.taglio||0,crepa:o.crepa||0},R,U);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,X.x);gl.uniform1i(L('x'),0);via()}
 function fuoco(x,y,h,c,o={}){const w=h*(o.l||.95),[a,b,e]=ST_COL[c].map(rgb);usa('fuoco',{c0:a,c1:b,c2:e,al:o.al??1,occhi:o.occhi||0,furia:o.furia||0},pos(x-w/2,y-h,w,h,o.d??1));via()}
 function velo(o){usa('velo',{neve:o.neve||0,brace:o.brace||0,col:rgb(o.col||'#ffb03c'),inch:o.inch||0,buio:.62,lampo:Math.min(1,(o.lampo||0)*(calma?.25:1))},[-asp/2,0,asp,1]);via()}
 const largo=k=>Math.max(k,asp*k/2.2),scossa=a=>calma?0:a*Math.sin(t*61);
 function paese(rosso,o={}){const ti=[mix(1,1.25,rosso),mix(1,.62,rosso),mix(1,.58,rosso)];if(o.primaMonte)o.primaMonte();foglio('monte',{y:.02,w:largo(2.1),d:.25,tinta:ti,luce:'#ff7a2c',bordo:rosso*.5});foglio('nebbia',{sfuma:.12,x:.3*Math.sin(t*.05),y:.40,w:largo(2.2),d:.4,al:.24+.1*rosso,tinta:ti});if(o.dietro)o.dietro();foglio('borgo',{y:.78-largo(2.5)*.337,w:largo(2.5),d:.6,tinta:ti,luce:'#ff8a3c',bordo:rosso*.4});if(o.mezzo)o.mezzo();foglio('davanti',{y:.75-largo(2.5)*.3539,w:largo(2.5),d:1,tinta:ti,luce:'#ff8a3c',bordo:.05+rosso*.4})}
 const CIMA=[[0,0,1,.24],[0,.24,1,.14],[0,.38,1,.17],[0,.55,1,.215],[0,.765,1,.235]];
 function castello(x,y,h,o={}){const n=o.su??9;CIMA.slice().reverse().forEach((uv,i)=>{const k=Math.max(0,Math.min(1,(n-i)));if(k<=0)return;const e=k*k;foglio('castello',{...o,x,y:y-h+uv[1]*h-(1-e)*.9,h,uv})})}
 const SC=[
 // 1 villaggio
 u=>{const k=E(u,8);cam={x:mix(-.16,0,k),y:mix(-.05,.10,k),z:mix(1,1.42,k)};cielo({su:'#0d1233',giu:'#3a3f7a',sole:'#f3e6c6',x:.52,y:.20,r:.105,al:.35,nubi:.7});paese(0,{});fuoco(0,.765,.24+.02*Math.sin(t*3),'oro',{al:1});return{neve:.8,brace:.25}},
 // 2 eruzione
 u=>{const b=E(u-1.1,.5),g=E(u-3.1,2.4),r=E(u-.8,1);cam={x:scossa(.004*b+.004*g),y:mix(.10,-.02,E(u,3))+scossa(.004*b),z:mix(1.25,1,E(u,3))};cielo({su:'#190818',giu:u<1.1?'#4a2440':'#a02a14',sole:'#ff6a20',x:0,y:.12,al:.3+b*1.1,raggi:b*.8,nubi:1});
  paese(r,{primaMonte(){if(b>0){for(const s of[-1,1])fuoco(s*.13,.40,.62*b,'rosso',{d:.25,l:.7,furia:1});fuoco(0,.42,1.0*b,'rosso',{d:.25,l:.62,furia:1})}},dietro(){if(g>0)fuoco(0,1.02,1.28*g,'rosso',{d:.5,l:1.05,occhi:E(u-4.4,.5),furia:E(u-4.4,.6)})}});if(g<1)fuoco(0,.765,.24+g*.3,'rosso',{al:1-g*.9});
  return{brace:.4+b*1.2,col:'#ff8a2c',lampo:Math.exp(-Math.max(0,u-1.1)*4)*(u>1.1?.8:0)}},
 // 3 Enea e la maschera
 u=>{const v=E(u-5.4,1.3),p=u>6.75,q=E(u-6.75,.6);cam={x:0,y:mix(.12,0,E(u,3)),z:mix(1.16,1.02,E(u,4))+.05*q};cielo({su:p?'#2a1428':'#2a0a14',giu:p?'#c2601c':'#b0300f',sole:p?'#ffd27a':'#ff6a20',x:0,y:.40,al:.7,raggi:.35+.5*q,nubi:.8});
  fuoco(-.62,1.05,.75,'rosso',{l:.8,d:.7,furia:.4*(1-q),al:1-q*.7});fuoco(.62,1.05,.8,'rosso',{l:.8,d:.7,furia:.4*(1-q),al:1-q*.7});fuoco(0,1.0,1.02-.12*q,p?'oro':'rosso',{l:1.02,d:.8,occhi:1-v,furia:1-v});
  const my=mix(.47,.36,v),mh=mix(.16,.36,v);foglio('maschera',{x:0,y:my-mh/2-(u<5.4?E(u-3.2,1.6)*.0:0),h:mh,d:.95,al:1,luce:'#ffcf6a',bordo:.5+q*.4,crepa:0});
  const e=E(u-.2,2.2),w=E(u-6.9,1.2);foglio('enea',{x:0,y:mix(.66,.50,e)+w*.75,h:.78,d:1.15,onda:1.6,notte:.35,luce:p?'#ffd27a':'#ff7a2c',bordo:.95});
  return{brace:1.1,col:'#ffb040',lampo:p?Math.exp(-(u-6.75)*3):0}},
 // 4 il castello
 u=>{const n=(u-.3)/.7,b=Math.max(0,1-Math.abs((u-.42)%.7)*7)*(u<3.8?1:0),k=E(u-3.6,1);cam={x:0,y:mix(.12,-.02,E(u,4))+scossa(b*.004),z:mix(1.22,1,E(u,4.5))};cielo({su:'#141a44',giu:'#d88a4a',sole:'#ffe2a0',x:0,y:.36,r:.30,al:.5,raggi:.35+.4*k,nubi:.7});
  foglio('monte',{x:-.55,y:.18,w:largo(1.9),d:.25,tinta:[.8,.75,.95]});foglio('nebbia',{sfuma:.12,x:.2,y:.52,w:largo(2.3),d:.4,al:.5});castello(0,.95,.92,{su:n,d:.7,luce:'#ffd27a',bordo:.25});
  if(k>0){fuoco(0,.93,.34*k,'oro',{d:.72});foglio('maschera',{x:0,y:.70-.02*Math.sin(t*2),h:.15*k,d:.74,luce:'#ffe9a8',bordo:.6})}foglio('borgo',{y:.92-largo(2.7)*.337,w:largo(2.7),d:1,tinta:[.85,.75,.9]});return{brace:.5,neve:.15}},
 // 5 gli orfani: cinque lumi
 u=>{cam={x:0,y:0,z:1+.05*E(u,3)};cielo({su:'#0b0d24',giu:'#3a2350',sole:'#ffb860',x:0,y:.55,al:.6,raggi:.2,nubi:.7});MK.forEach((k,i)=>{const a=E(u-.25-i*.22,.5),x=(i-2)*Math.min(.36,asp*.17);if(a>0)fuoco(x,.70,.30*a+.02*Math.sin(t*4+i),k,{})});return{brace:.6}},
 // 6 i Primi Cinque
 u=>{const i=Math.min(4,Math.floor(u/1.8)),w=u-i*1.8,k=ST_DONI[i][0],s=i%2?-1:1,C=ST_COL[k];cam={x:0,y:0,z:1.0+.10*Math.exp(-w*7)+.035*w};cielo({su:'#0a0716',giu:C[0],sole:C[1],x:s*.36,y:.42,al:.8,raggi:.8,nubi:.5});fuoco(s*.40,1.08,1.25,k,{l:1.1,d:.6,al:.85});
  const h=1.12,sp=k==='bruno'?0:k==='ondina'?s<0:k==='cenere'?s>0:s<0;foglio(k,{x:s*Math.min(.42,asp*.2)+s*.35*Math.exp(-w*9),y:-.03,h,d:1,sp,luce:C[2],bordo:.30,sfuma:.16});return{brace:1.2,col:C[1],lampo:.75*Math.exp(-w*6.5)}},
 // 7 la maschera si spezza
 u=>{const c=E(u-3.4,.9),o=E(u-4.8,2.2),r=u>4.8;cam={x:scossa(r?.006*Math.exp(-(u-4.8)*3):c*.0025),y:0,z:mix(1,1.10,E(u,4.6))-.08*o};cielo({su:'#07060f',giu:mix(0,1,o)>.02?'#241236':'#1a1330',sole:'#ffcf80',x:0,y:.42,al:.25+.4*c,raggi:.15+.5*o,nubi:.8});
  const e=E(u-.4,1.6),x=o*Math.min(.52,asp*.25);if(!r){fuoco(0,.88,.85,'oro',{al:.9-.25*e});foglio('maschera',{x:0,y:.16,h:.56,luce:'#fff0b8',bordo:.35,crepa:c})}
  else{fuoco(-x,.93,.95,'blu',{al:E(u-4.8,.5)});fuoco(x,.93,.95,'rosso',{al:E(u-4.8,.5)});for(const s of[-1,1])foglio('maschera',{x:s*x*.92,y:.17+.015*Math.sin(t*2+s),h:.56,lato:s,crepa:1,luce:s<0?'#8fd0ff':'#ff8a4a',bordo:.5,tinta:s<0?[.72,.88,1.15]:[1.15,.80,.74]});
   for(let i=0;i<16;i++){const a=i*2.4,g=E(u-4.8,2.6),X=Math.cos(a)*g*(.5+.045*i),Y=.42+Math.sin(a)*g*(.22+.02*i)+g*g*.10;foglio('maschera',{x:X,y:Y,h:.40+.05*(i%4),uv:[.14+.11*(i%5),.16+.14*(i%4),.22,.22],taglio:i+1+t*.25,al:1-E(u-7.6,1.6),luce:i%2?'#ff9a5a':'#9fd4ff',bordo:1})}}
  return{brace:.4+o,col:'#ffd08a',lampo:r?Math.exp(-(u-4.8)*3.6):0}},
 // 8 i Risvegliati
 u=>{const k=E(u-2.9,1.2);cam={x:mix(-.05,.05,E(u,6.6)),y:0,z:mix(1.02,1.12,E(u,6.6))};cielo({su:'#07060f',giu:mix(0,1,k)>.3?'#3b1d52':'#231538',sole:'#b48aff',x:0,y:.45,al:.35+.5*k,raggi:.25+.4*k,nubi:1});
  foglio('altri',{x:0,y:.13,w:largo(1.9),d:.8,notte:.93-.50*k,luce:'#c8a0ff',bordo:.25+.5*k,onda:.6});foglio('nebbia',{sfuma:.12,x:.25*Math.sin(t*.2),y:.60,w:largo(2.5),d:1,al:.35,tinta:[.7,.6,.95]});foglio('nebbia',{sfuma:.12,x:-.3+.2*Math.sin(t*.17),y:.74,w:largo(2.7),d:1.2,al:.4,tinta:[.55,.45,.8]});return{brace:.5,col:'#c79bff',lampo:.35*Math.exp(-Math.max(0,u-2.9)*4)*(u>2.9?1:0)}},
 // 9 tocca a te
 u=>{const k=E(u,3.4);cam={x:mix(.16,0,k),y:mix(.05,0,k),z:mix(1.24,1,k)};cielo({su:'#141a44',giu:'#e07a3c',sole:'#ffd27a',x:0,y:.40,r:.22,al:.6,raggi:.7,nubi:.7});foglio('monte',{y:.14,w:largo(2),d:.25,tinta:[.75,.65,.9]});
  for(const [x,c,h] of[[-.62,'blu',.20],[-.28,'rosso',.15],[.05,'blu',.13],[.33,'rosso',.16],[.66,'blu',.19]]){castello(x*asp/2.1,.80,h*1.25,{d:.45,notte:.45,luce:'#ffd27a',bordo:.3});fuoco(x*asp/2.1,.76,h*.6,c,{d:.45})}foglio('nebbia',{sfuma:.12,y:.60,w:largo(2.4),d:.5,al:.4});foglio('borgo',{y:.93-largo(2.5)*.337,w:largo(2.5),d:.75,tinta:[.8,.7,.85]});
  for(const s of[-1,1]){const x=s*asp*.335;castello(x,.97,.72,{d:1,tinta:s<0?[.9,1,1.15]:[1.5,.62,.5],luce:s<0?'#8fd0ff':'#ff9a5a',bordo:.35});fuoco(x,.96,.30,s<0?'blu':'rosso',{});foglio('maschera',{x,y:.755+.008*Math.sin(t*2+s),h:.13,tinta:s<0?[.8,.92,1.1]:[1.15,.85,.8],luce:s<0?'#8fd0ff':'#ff9a5a',bordo:.6})}
  return{brace:.9}}];
 function disegna(T0,vero){if(!vivo||gl.isContextLost())return;t=T0;if(prima&&vero){const d=vero-prima;lenti=d>26&&d<200?lenti+1:Math.max(0,lenti-.5);if(lenti>14&&q>.62){q*=.8;lenti=0}}prima=vero;
  const w=Math.round(tela.clientWidth*q),h=Math.round(tela.clientHeight*q);if(tela.width!==w||tela.height!==h){tela.width=w;tela.height=h}gl.viewport(0,0,w,h);asp=w/h;let i=ST_TAGLI.length-1;while(i&&t<ST_TAGLI[i])i--;const u=t-ST_TAGLI[i],z=(ST_TAGLI[i+1]??1e9)-t,o=SC[i](u);
  const secco=i===5||i===4&&z<1;o.inch=secco?0:Math.max(1-u/.55,z<.55?1-z/.55:0,0);if(i===5&&u<.02)o.inch=0;velo(o)}
 return{carica,disegna,chiudi(){vivo=false;gl.getExtension('WEBGL_lose_context')?.loseContext()}}
}
// parte da sola appena si entra; un tocco ovunque la salta
function storia(prima){
 if($('storia'))return;const el=document.createElement('section');el.id='storia';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','La storia');
 el.innerHTML='<canvas></canvas><div class="attesa"><p>Preparo la storia…</p><div><button class="go" data-t="ancora" hidden>Riprova</button><button data-t="no">'+(prima?'Salta':'Chiudi')+'</button></div></div><div class="dono"><b></b><span></span></div><p class="detto" aria-live="polite"></p><div class="titolo9"><h2>Enea’s Castle</h2><button class="go" data-t="no">'+(prima?'Tocca a te':'Chiudi')+'</button></div><span class="salta">Tocca per saltare</span><i class="filo"></i>';
 $('app').append(el);const Q=s=>el.querySelector(s),motore=()=>{const c=document.createElement('canvas');Q('canvas').replaceWith(c);F=storiaFilm(c);if(F)c.addEventListener('webglcontextlost',rotto);return F};let F=null,tent=0,via=false,parte=false,ora0=0,da=0,t=0,suono=0,testo=-1,dono=-1;
 function fine(rotta){if(via)return;via=true;if(rotta!==true&&!me.sto){me.sto=1;save()}el.classList.add('via');if(mode==='home')musica('menu');setTimeout(()=>{F?.chiudi();el.remove()},380)}
 el.onclick=e=>{const c=e.target.closest('[data-t]')?.dataset.t;if(c==='no'){snd('tap');fine(!el.classList.contains('pronta'))}if(c==='ancora')prova();if(!c&&parte&&performance.now()-da>2200){snd('tap');fine()}};
 // se manca memoria grafica si riprova appena la schermata iniziale ha liberato la sua; il film riprende da dov'era
 function rotto(){if(via)return;F=null;el.classList.add('senza');const r=()=>{if(via)return;if(copre()||document.hidden)return setTimeout(r,200);if(++tent>3)return fine(true);setTimeout(()=>{if(via)return;if(motore())prova();else r()},450)};r()}
 const copre=()=>{try{const p=parent.document.getElementById('p');return parent!==window&&p&&!p.classList.contains('via')}catch{return false}};
 const no=()=>{if(via)return;Q('.attesa p').textContent='La storia non si è caricata. Controlla la connessione.';Q('[data-t=ancora]').hidden=false};
 const prova=()=>{Q('.attesa p').textContent='Preparo la storia…';Q('[data-t=ancora]').hidden=true;const mio=F;F.carica().then(ok=>{if(via||F!==mio)return;if(!ok)return no();el.classList.add('pronta');
  const io=F;requestAnimationFrame(function passo(ora){if(via||F!==io)return;requestAnimationFrame(passo);const d=Math.min(.06,(ora-ora0)/1e3||0);ora0=ora;if(document.hidden||copre())return;t+=d;if(!parte){parte=true;da=performance.now();t=0;suono=0;el.classList.add('corre')}
   while(suono<ST_SUONI.length&&t>=ST_SUONI[suono][0]){try{ST_SUONI[suono][1]()}catch{}suono++}
   const i=ST_TESTI.findIndex(x=>t>=x[0]&&t<x[1]);if(i!==testo){testo=i;const p=Q('.detto');p.classList.remove('su');if(i>=0){p.innerHTML=ST_TESTI[i][2];p.offsetWidth;p.classList.add('su')}}
   const j=t>=ST_TAGLI[5]&&t<ST_TAGLI[6]?Math.min(4,Math.floor((t-ST_TAGLI[5])/1.8)):-1;if(j!==dono){dono=j;const p=Q('.dono');p.className='dono';if(j>=0){const [k,x]=ST_DONI[j];p.children[0].textContent=CMD[k].n;p.children[1].textContent=x;p.style.setProperty('--l',ST_COL[k][2]);p.style.setProperty('--m',ST_COL[k][1]);p.offsetWidth;p.className='dono su'+(j%2?'':' sx')}}
   if(t>=ST_FINE-.6)el.classList.add('fine');Q('.filo').style.width=Math.min(100,t/ST_FINE*100)+'%';if(performance.now()-da>2200)el.classList.add('saltabile');F.disegna(t,ora)})}).catch(no)};if(motore())prova();else rotto()
}
