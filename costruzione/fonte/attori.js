// ---- truppe e comandanti composti dalla scheda grafica ----
// castDraw disegna come su una tela, ma qui ogni pezzo diventa triangoli: una sola consegna per tutti, niente immagini ricaricate a ogni fotogramma
const ATT=(()=>{if(!R3||!R3.capabilities.isWebGL2)return null;
 const AW=4096,AH=2048,op={depthBuffer:false,stencilBuffer:false,encoding:T3.LinearEncoding};
 const fogli=new T3.WebGLRenderTarget(AW,AH,{...op,generateMipmaps:true,minFilter:T3.LinearMipmapLinearFilter}),RW=2048,RH=lightStart?1024:2048,posa_=new T3.WebGLRenderTarget(RW,RH,{...op,samples:4,minFilter:T3.LinearFilter,generateMipmaps:false});
 const cam=new T3.OrthographicCamera(-1,1,1,-1,0,1);
 // il foglio con tutti i pezzi
 const sF=new T3.Scene(),mF=new T3.ShaderMaterial({uniforms:{m:{value:null},r:{value:new T3.Vector4}},vertexShader:'uniform vec4 r;varying vec2 q;void main(){q=uv;gl_Position=vec4(r.xy+uv*r.zw,0.,1.);}',fragmentShader:'uniform sampler2D m;varying vec2 q;void main(){gl_FragColor=texture2D(m,q);}',depthTest:false,depthWrite:false,blending:T3.NoBlending}),qF=new T3.Mesh(new T3.PlaneGeometry(1,1),mF);qF.frustumCulled=false;sF.add(qF);
 let posti=new Map(),coda=[],px=2,py=2,alto=0,pulisci=true,epoca=0;
 const bianco=mk(8,8);{const c=bianco.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,8,8)}
 function posto(im){let p=posti.get(im);if(p)return p;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih)return null;
  const s=im===bianco||iw<=96?1:Math.min(1,/bruno|vela|cenere|nix|ondina/.test(im.src||'')?.8:/mosse/.test(im.src||'')?.5:.55),w=Math.ceil(iw*s),h=Math.ceil(ih*s);if(px+w+6>AW){px=2;py+=alto+6;alto=0}
  if(py+h+6>AH){posti=new Map();coda=[];px=py=2;alto=0;pulisci=true;epoca++;return posto(im)}
  p={x:px,y:py,w,h,iw,ih};px+=w+6;alto=Math.max(alto,h);posti.set(im,p);coda.push([im,p]);return p}
 // la tela finta
 const cache={},RGB={},pr=document.createElement('canvas').getContext('2d');
 const rgba=s=>{let c=RGB[s];if(!c){pr.fillStyle='#000';pr.fillStyle=s;const v=pr.fillStyle;if(v[0]==='#')c=[parseInt(v.slice(1,3),16)/255,parseInt(v.slice(3,5),16)/255,parseInt(v.slice(5,7),16)/255,1];else{const q=v.match(/[\d.]+/g).map(Number);c=[q[0]/255,q[1]/255,q[2]/255,q[3]??1]}RGB[s]=c}return c};
 const T={n:1,a:1,b:0,c:0,d:1,e:0,f:0,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',globalCompositeOperation:'source-over',cl:null,st:[],P:[],S:null,V:null,ux:0,uy:0,
  inizio(n,V){this.n=n;this.V=V;this.a=this.d=1;this.b=this.c=this.e=this.f=0;this.globalAlpha=1;this.globalCompositeOperation='source-over';this.lineCap='butt';this.cl=null;this.st.length=0;this.P=[];this.S=null},
  save(){this.st.push([this.a,this.b,this.c,this.d,this.e,this.f,this.globalAlpha,this.fillStyle,this.strokeStyle,this.lineWidth,this.lineCap,this.globalCompositeOperation,this.cl])},
  restore(){const s=this.st.pop();if(s)[this.a,this.b,this.c,this.d,this.e,this.f,this.globalAlpha,this.fillStyle,this.strokeStyle,this.lineWidth,this.lineCap,this.globalCompositeOperation,this.cl]=s},
  translate(x,y){this.e+=this.a*x+this.c*y;this.f+=this.b*x+this.d*y},scale(x,y){this.a*=x;this.b*=x;this.c*=y;this.d*=y},
  rotate(r){this.transform(Math.cos(r),Math.sin(r),-Math.sin(r),Math.cos(r),0,0)},
  transform(a,b,c,d,e,f){const A=this.a,B=this.b,C=this.c,D=this.d;this.e+=A*e+C*f;this.f+=B*e+D*f;this.a=A*a+C*b;this.b=B*a+D*b;this.c=A*c+C*d;this.d=B*c+D*d},
  beginPath(){this.P=[];this.S=null},
  pt(x,y){this.ux=x;this.uy=y;if(!this.S){this.S=[];this.P.push(this.S)}this.S.push(this.a*x+this.c*y+this.e,this.b*x+this.d*y+this.f)},
  moveTo(x,y){this.S=null;this.pt(x,y)},lineTo(x,y){this.pt(x,y)},closePath(){if(this.S&&this.S.length>4){this.S.push(this.S[0],this.S[1])}},
  quadraticCurveTo(a,b,x,y){const X=this.ux,Y=this.uy;for(let i=1;i<=7;i++){const t=i/7,u=1-t;this.pt(u*u*X+2*u*t*a+t*t*x,u*u*Y+2*u*t*b+t*t*y)}},
  bezierCurveTo(a,b,c,d,x,y){const X=this.ux,Y=this.uy;for(let i=1;i<=9;i++){const t=i/9,u=1-t;this.pt(u*u*u*X+3*u*u*t*a+3*u*t*t*c+t*t*t*x,u*u*u*Y+3*u*u*t*b+3*u*t*t*d+t*t*t*y)}},
  ellipse(x,y,rx,ry,r,s,e){const k=Math.max(4,Math.ceil(Math.min(Math.abs(e-s),6.2832)*(rx+ry>8?3.6:1.6))),co=Math.cos(r),si=Math.sin(r);if(Math.abs(e-s)>6.2832)e=s+6.2832;for(let i=0;i<=k;i++){const a=s+(e-s)*i/k,p=rx*Math.cos(a),q=ry*Math.sin(a);this.pt(x+p*co-q*si,y+p*si+q*co)}},
  arc(x,y,r,s,e){this.ellipse(x,y,r,r,0,s,e)},
  // un poligono convesso [x,y,u,v,...] con il ritaglio
  poli(p,r,g,b,a){if(this.cl){for(const t of this.cl){const q=taglia(p,t,4);if(q.length>=12)this.vent(q,r,g,b,a)}}else this.vent(p,r,g,b,a)},
  vent(p,r,g,b,a){const V=this.V,n=this.n;for(let i=8;i<p.length;i+=4)for(const j of[0,i-4,i])V.push(p[j]/n,1-p[j+1]/n,p[j+2],p[j+3],r,g,b,a)},
  colore(s){const c=rgba(s),a=c[3]*Math.max(0,Math.min(1,this.globalAlpha));return[c[0]*a,c[1]*a,c[2]*a,this.globalCompositeOperation==='lighter'?a*.35:a]},
  fill(){if(this.fillStyle.sf)return this.sfuma();if(this.globalAlpha<=.003)return;const w=posto(bianco),u=(w.x+4)/AW,v=(w.y+4)/AH,[r,g,b,a]=this.colore(this.fillStyle);
   for(const s of this.P){for(const t of triang(s))this.poli([t[0],t[1],u,v,t[2],t[3],u,v,t[4],t[5],u,v],r,g,b,a)}},
  stroke(){const w=posto(bianco),u=(w.x+4)/AW,v=(w.y+4)/AH,[r,g,b,a]=this.colore(this.strokeStyle),h=this.lineWidth*Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))/2;if(h<=0||a<=.003)return;
   const disco=(x,y)=>{const p=[];for(let i=0;i<10;i++)p.push(x+h*Math.cos(i*.6283),y+h*Math.sin(i*.6283),u,v);this.poli(p,r,g,b,a)};
   for(const s of this.P){for(let i=2;i<s.length;i+=2){const x=s[i-2],y=s[i-1],X=s[i],Y=s[i+1],l=Math.hypot(X-x,Y-y);if(l<1e-4)continue;const nx=-(Y-y)/l*h,ny=(X-x)/l*h;this.poli([x+nx,y+ny,u,v,X+nx,Y+ny,u,v,X-nx,Y-ny,u,v,x-nx,y-ny,u,v],r,g,b,a);if(h>1.2&&(i>2||this.lineCap==='round'))disco(x,y)}if(h>1.2&&this.lineCap==='round'&&s.length>2)disco(s[s.length-2],s[s.length-1])}},
  clip(){let t=[];for(const s of this.P)t.push(...triang(s).map(orario));if(this.cl){const o=[];for(const a of t)for(const b of this.cl){const q=taglia(a,b,2);for(let i=4;i<q.length;i+=2)o.push(orario([q[0],q[1],q[i-2],q[i-1],q[i],q[i+1]]))}t=o}this.cl=t},
  fillRect(x,y,w,h){const P=this.P,S=this.S;this.beginPath();this.moveTo(x,y);this.lineTo(x+w,y);this.lineTo(x+w,y+h);this.lineTo(x,y+h);this.fill();this.P=P;this.S=S},
  createRadialGradient(...q){const s={sf:q,c:[],addColorStop(t,c){s.c.push([t,c])}};return s},
  sfuma(){const g=this.fillStyle,D=this.a*this.d-this.b*this.c,p=[];if(Math.abs(D)<1e-9||!this.P[0])return;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<this.P[0].length;i+=2){const X=this.P[0][i]-this.e,Y=this.P[0][i+1]-this.f,x=(this.d*X-this.c*Y)/D,y=(this.a*Y-this.b*X)/D;p.push(x,y);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   const k=g.sf.join()+g.c.join()+[x0,y0,x1,y1].map(x=>x.toFixed(2));let c=cache[k];if(!c){c=cache[k]=mk(96,96);const q=c.getContext('2d');q.scale(96/(x1-x0),96/(y1-y0));q.translate(-x0,-y0);const G=q.createRadialGradient(...g.sf);for(const s of g.c)G.addColorStop(...s);q.beginPath();for(let i=0;i<p.length;i+=2)q.lineTo(p[i],p[i+1]);q.fillStyle=G;q.fill()}
   this.drawImage(c,x0,y0,x1-x0,y1-y0)},
  drawImage(im,...q){const p=posto(im);if(!p)return;let sx=0,sy=0,sw=p.iw,sh=p.ih,x,y,w,h;if(q.length>4)[sx,sy,sw,sh,x,y,w,h]=q;else[x,y,w=sw,h=sh]=q;const al=Math.max(0,Math.min(1,this.globalAlpha));if(al<=.003)return;
   const kx=p.w/p.iw/AW,ky=p.h/p.ih/AH,u0=p.x/AW+sx*kx,u1=u0+sw*kx,v0=(p.y+p.h)/AH-sy*ky,v1=v0-sh*ky,{a,b,c,d,e,f}=this,X=x+w,Y=y+h;
   this.poli([a*x+c*y+e,b*x+d*y+f,u0,v0,a*X+c*y+e,b*X+d*y+f,u1,v0,a*X+c*Y+e,b*X+d*Y+f,u1,v1,a*x+c*Y+e,b*x+d*Y+f,u0,v1],al,al,al,this.globalCompositeOperation==='lighter'?al*.35:al)}};
 const orario=t=>(t[2]-t[0])*(t[5]-t[1])-(t[3]-t[1])*(t[4]-t[0])<0?[t[0],t[1],t[4],t[5],t[2],t[3]]:t;
 function triang(s){const n=s.length;if(n<6)return[];const v=[];for(let i=0;i<n;i+=2)if(!i||Math.abs(s[i]-s[i-2])+Math.abs(s[i+1]-s[i-1])>1e-3)v.push(new T3.Vector2(s[i],s[i+1]));if(v.length>3&&v[0].distanceTo(v[v.length-1])<1e-3)v.pop();if(v.length<3)return[];
  if(v.length===3)return[[v[0].x,v[0].y,v[1].x,v[1].y,v[2].x,v[2].y]];return T3.ShapeUtils.triangulateShape(v,[]).map(([a,b,c])=>[v[a].x,v[a].y,v[b].x,v[b].y,v[c].x,v[c].y])}
 // ritaglio di un poligono convesso (passo k) dentro un triangolo
 function taglia(p,t,k){let q=p;for(let l=0;l<3&&q.length;l++){const ax=t[l*2],ay=t[l*2+1],bx=t[(l*2+2)%6],by=t[(l*2+3)%6],o=[],n=q.length,D=i=>(bx-ax)*(q[i+1]-ay)-(by-ay)*(q[i]-ax);let i=n-k,di=D(i);for(let j=0;j<n;j+=k){const dj=D(j);if(di>=0!==dj>=0){const s=di/(di-dj);for(let m=0;m<k;m++)o.push(q[i+m]+(q[j+m]-q[i+m])*s)}if(dj>=0)for(let m=0;m<k;m++)o.push(q[j+m]);i=j;di=dj}q=o}return q}
 // la posa: tutte le figure vive in una tela sola
 const ge=new T3.BufferGeometry();let arr=new Float32Array(10*24000),ib=new T3.InterleavedBuffer(arr,10);const lega=()=>{ib=new T3.InterleavedBuffer(arr,10);ib.setUsage(T3.DynamicDrawUsage);ge.setAttribute('position',new T3.InterleavedBufferAttribute(ib,2,0));ge.setAttribute('l',new T3.InterleavedBufferAttribute(ib,2,2));ge.setAttribute('t',new T3.InterleavedBufferAttribute(ib,2,4));ge.setAttribute('k',new T3.InterleavedBufferAttribute(ib,4,6))};lega();
 const sP=new T3.Scene(),mP=new T3.Mesh(ge,new T3.ShaderMaterial({uniforms:{m:{value:fogli.texture}},vertexShader:'attribute vec2 l,t;attribute vec4 k;varying vec2 q,w;varying vec4 c;void main(){q=t;w=l;c=k;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D m;varying vec2 q,w;varying vec4 c;void main(){if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)discard;gl_FragColor=texture2D(m,q,-.8)*c;}',transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false,side:T3.DoubleSide,forceSinglePass:true}));mP.frustumCulled=false;sP.add(mP);
 const vivi=new Set();
 function materiale(sq){const u={m:{value:posa_.texture},r:{value:new T3.Vector4(0,0,1,1)},sq:{value:new T3.Color(sq||'#000')},bo:{value:sq?1:0},tin:{value:new T3.Vector3(1,1,1)},op:{value:1}},m=new T3.ShaderMaterial({uniforms:u,transparent:true,premultipliedAlpha:true,depthWrite:false,side:T3.DoubleSide,forceSinglePass:true,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform sampler2D m;uniform vec4 r;uniform vec3 sq,tin;uniform float bo,op;varying vec2 q;
vec4 P(vec2 p){return texture2D(m,r.xy+clamp(p,.004,.996)*r.zw);}
void main(){vec4 c=P(q);if(bo>.5){float a0=c.a,oa=0.;for(int i=0;i<8;i++){float t=float(i)*.7854;oa=max(oa,P(q+vec2(cos(t),sin(t))*.0085).a);}
 float lu=a0*(1.-P(q+vec2(-.005,.011)).a);vec3 b=pow(c.rgb/max(a0,.004),vec3(2.2));b+=(b*1.1+.018)*vec3(1.,.90,.68)*lu;b=pow(b,vec3(1./2.2));
 float an=smoothstep(.55,.95,oa)*.92;c.rgb=min(b,1.)*a0+sq*an*(1.-a0);c.a=a0+an*(1.-a0);}
 c.rgb*=tin;gl_FragColor=c*op;}`});
  Object.defineProperty(u.op,'value',{get:()=>m.opacity,set(){}});m.map={dispose(){}};return m}
 function disegna(skin,k,st,H,d,foe){const n=nitido(H,k);let V,e0;for(let i=0;i<2;i++){e0=epoca;V=[];T.inizio(n,V);T.translate(n*.5,n*.8);castDraw(T,k,st,n/1.7,d,foe);if(e0===epoca)break}skin.userData.att={V,n,ep:epoca};if(!vivi.has(skin)){vivi.add(skin);skin.material.addEventListener('dispose',()=>vivi.delete(skin))}}
 const rC=new T3.Color();
 function consegna(){
  const sh=R3.shadowMap.autoUpdate,al=R3.getClearAlpha();R3.getClearColor(rC);R3.setClearColor(0,0);R3.shadowMap.autoUpdate=false;const ac=R3.autoClear;
  if(coda.length){R3.autoClear=false;R3.setRenderTarget(fogli);if(pulisci){R3.clear(true,false,false);pulisci=false}
   for(const[im,p]of coda){const t=new T3.Texture(im);t.premultiplyAlpha=true;t.minFilter=T3.LinearMipmapLinearFilter;t.needsUpdate=true;mF.uniforms.m.value=t;mF.uniforms.r.value.set(p.x/AW*2-1,p.y/AH*2-1,p.w/AW*2,p.h/AH*2);R3.render(sF,cam);t.dispose()}coda=[]}
  // ognuno al suo posto nella tela: se non ci stanno, si stringono tutti insieme
  const L=[...vivi].filter(s=>{let o=s;while(o.parent)o=o.parent;if(o!==SC){vivi.delete(s);return false}return s.userData.att&&s.userData.att.ep===epoca}).sort((a,b)=>b.userData.att.n-a.userData.att.n);
  let k=1;for(let g=0;g<12;g++,k*=.88){let x=0,y=0,h=0,ok=true;for(const s of L){const A=s.userData.att,m=Math.floor(A.n*k);if(x+m+2>RW){x=0;y+=h+2;h=0}if(y+m>RH){ok=false;break}A.x=x;A.y=y;A.m=m;x+=m+2;h=Math.max(h,m)}if(ok)break}
  let tot=0;for(const s of L)tot+=s.userData.att.V.length/8;if(tot*10>arr.length){arr=new Float32Array(Math.ceil(tot*1.5)*10);ib.array=arr;ge.dispose();lega()}
  let i=0;for(const s of L){const{V,x,y,m}=s.userData.att;for(let j=0;j<V.length;j+=8){arr[i]=(x+V[j]*m)/RW*2-1;arr[i+1]=(y+V[j+1]*m)/RH*2-1;arr[i+2]=V[j];arr[i+3]=V[j+1];arr[i+4]=V[j+2];arr[i+5]=V[j+3];arr[i+6]=V[j+4];arr[i+7]=V[j+5];arr[i+8]=V[j+6];arr[i+9]=V[j+7];i+=10}s.material.uniforms.r.value.set(x/RW,y/RH,m/RW,m/RH)}
  ib.updateRange.offset=0;ib.updateRange.count=i;ib.needsUpdate=true;ge.setDrawRange(0,i/10);R3.autoClear=true;R3.setRenderTarget(posa_);R3.render(sP,cam);
  R3.setRenderTarget(null);R3.autoClear=ac;R3.shadowMap.autoUpdate=sh;R3.setClearColor(rC,al)}
 // prima dell'inizio si preparano i pezzi di chi e' nel mazzo, uno per fotogramma
 let pg=null,lista=[];
 function scalda(g){if(pg!==g){pg=g;lista=[];g.pl.forEach((p,s)=>{for(let n=1;n<4;n++)lista.push([p.cmd,n]);for(const k of p.deck)if(castInfo[k])lista.push([k,stOf(g,s,k)])})}
  const q=lista[0];if(!q){if(pg&&!pg._pr&&g.d2){const m=W?W.me:0;for(const s of[0,1])if(testaPronta(s!==m,g.pl[s].ct||0))return;pg._pr=1;R3.compile(SC,CAM)}return}const[k,n]=q,im=bodyOf(k,n);if(!im){lista.push(lista.shift());return}const A=[MOSSE[k+n]?null:im,armaIm(k+n),...(k==='falena'||k==='barricata'?[]:['boot','thigh','Coat'].map(x=>bodyOf(k+x,n)))];if(MOSSE[k+n]&&!A[1]){lista.push(lista.shift());return}A.forEach(x=>x&&posto(x));lista.shift()}
 return{p_:posa_,f_:fogli,T_:T,materiale,disegna,consegna,scalda,vivi,stato:()=>({vivi:vivi.size,pezzi:posti.size,py,epoca,vert:ge.drawRange.count})}})();
