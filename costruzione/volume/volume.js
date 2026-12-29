// ---- volume: rilievo e luce vera sulle figure disegnate, teste di martello e Falena in tre dimensioni ----
const VOLU=__CORPI__,V3D=__TRED__,PARTI=__PARTI__,NGX=16,NGY=14,VIM={};
function volIm(id){const J=VOLU[id];if(!J)return null;let i=VIM[id];if(!i){i=VIM[id]=new Image();i.vol=1;i.src=risorsa('./vol/'+id+'.webp');i.nor=new Image();i.nor.src=risorsa('./vol/'+id+'_n.webp')}return i.complete&&i.naturalWidth&&i.nor.complete&&i.nor.naturalWidth&&(!V3D[id]||tred(id))?i:null}
// luci della scena: soffio dei draghi, esplosioni, Vampe. Si aggiornano a ogni fotogramma
const LUN=4,LUCI={p:{value:Array.from({length:LUN},()=>new T3.Vector4(0,0,0,1))},c:{value:Array.from({length:LUN},()=>new T3.Vector3)},t:{value:0},drago:[null,null]};
const LC=new T3.Color();
function luciVolume(now){const L=[];for(const d of LUCI.drago)if(d&&d.k>.02){L.push(d);if(d.q>.05)L.push({x:d.gx,y:12,z:34,k:d.q*1.3,r:105,c:d.c})}
 for(const w of waves)if(w.l>0&&w.l<1&&w.r>28)L.push({x:X_(w.x),y:w.y+6,z:40,k:1.5*(1-w.l)*Math.min(1,w.l*8),r:w.r*1.5,c:w.c});
 L.sort((a,b)=>b.k*b.r-a.k*a.r);for(let i=0;i<LUN;i++){const l=L[i];if(l){LUCI.p.value[i].set(l.x,l.y,l.z,l.r);LC.set(l.c).convertSRGBToLinear();LUCI.c.value[i].set(LC.r,LC.g,LC.b).multiplyScalar(l.k)}else LUCI.c.value[i].set(0,0,0)}LUCI.t.value=now}
const LUCE=`uniform vec4 lP[${LUN}];uniform vec3 lC[${LUN}],aria;
vec3 fuochi(vec3 N,vec3 P,out vec3 sp,vec3 E,float gl){vec3 s=vec3(0.);sp=vec3(0.);for(int i=0;i<${LUN};i++){vec3 d=lP[i].xyz-P;float q=length(d);d/=q;float a=1./(1.+q*q/(lP[i].w*lP[i].w));a*=a*1.9;s+=lC[i]*a*max(0.,dot(N,d)*.75+.25);sp+=lC[i]*a*pow(max(0.,dot(reflect(-d,N),E)),gl);}return s;}
vec3 cielo(vec3 R){float h=R.y;vec3 c=mix(vec3(.035,.03,.07),vec3(.16,.13,.22),smoothstep(-1.,-.05,h));c=mix(c,vec3(.62,.74,1.05)+aria*.5,smoothstep(-.02,.16,h));c=mix(c,vec3(.24,.30,.52),smoothstep(.2,.85,h));return c+vec3(1.9,1.65,1.2)*pow(max(0.,dot(R,normalize(vec3(-.35,.62,.7)))),26.);}
`;
const uLuce=()=>({lP:LUCI.p,lC:LUCI.c,aria:UNI.aria});
// il disegno si piega su una griglia: gira, respira, i lembi morbidi seguono il vento
const NV=(NGX+1)*(NGY+1),DX=new Float32Array(NV),DY=new Float32Array(NV);
// i conti che non cambiano mai si fanno una volta per disegno
function prepara(p){const g=p.g,z=new Float32Array(NV),w=new Float32Array(NV),co=new Float32Array(NV),si=new Float32Array(NV);let mo=false;for(let q=0;q<NV;q++){z[q]=g[q*3]/255-.5;w[q]=g[q*3+1]/212;const r=g[q*3+2]/255*4.6;co[q]=Math.cos(r);si[q]=Math.sin(r);if(w[q]>.02)mo=true}
 const ce=[];if(p.pi&&!mo)ce.push(0,NGX,NV-1,0,NV-1,NV-1-NGX);else if(p.me)for(let j=0;j<NGY;j+=2)for(let i=0;i<NGX;i+=2){const o=j*NGX+i,m=p.m;if(m[o]==='1'||m[o+1]==='1'||m[o+NGX]==='1'||m[o+NGX+1]==='1'){const a=j*(NGX+1)+i,b=a+2*(NGX+1);ce.push(a,a+2,b+2,a,b+2,b)}}else for(let j=0;j<NGY;j++)for(let i=0;i<NGX;i++)if(p.m[j*NGX+i]==='1'){const a=j*(NGX+1)+i,b=a+NGX+1;ce.push(a,a+1,b+1,a,b+1,b)}
 const us=p.pi&&!mo?[0,NGX,NV-1-NGX,NV-1]:[...new Set(ce)];p.g=1;return p.G={z,w,co,si,ce:new Uint16Array(ce),us:new Uint16Array(us)}}
function maglia(c,im,J,p,X,Y,b,h,d){const G=p.G||prepara(p),r=p.r||[0,0,J.w,J.h],D=p.d,D0=D?D[0]:0,D1=D?D[1]:0,D2=D?D[2]:1,D3=D?D[3]:1;if(!c.maglia){c.drawImage(im,...r,X+D0*b,Y+D1*h,D2*b,D3*h);return}
 const t=d.t,run=d.run||0,hit=Math.abs(d.arm??((d.hit||0)-(d.prep||0))),br=Math.sin(t*2.1),n1=NGX+1,{z,w,co,si,us}=G,zx=((d.gir||0)*.6+br*.012)*b,zy=-br*h*.012,A=t*4.1,sA=Math.sin(A),cA=Math.cos(A),sB=Math.sin(A+1.3),cB=Math.cos(A+1.3),
  ax=(.022+.030*run+.03*hit)*b,bx=(-.10*run-.07*hit)*b,ay=(.040+.040*run+.03*hit)*h,by=(-.07*run-.06*hit)*h,x0=X+D0*b,y0=Y+D1*h,ux=D2*b/NGX,uy=D3*h/NGY;
 for(let k=0;k<us.length;k++){const q=us[k],j=q/n1|0,i=q-j*n1,Z=z[q],W=w[q];let x=x0+ux*i+zx*Z,y=y0+uy*j+zy*(Z+.5);if(W>0){const C=co[q],S=si[q];x+=W*(ax*(sA*C-cA*S)+bx);y+=W*(ay*(sB*C-cB*S)+by)}DX[q]=x;DY[q]=y}
 c.maglia(im,r,DX,DY,G)}
// il braccio che regge scudo o lancia dall'altra parte: dalla spalla al gomito, segue il pezzo
function spalla(c,J,q,t,X,Y,b,h,k,st){const[sx,sy,gx,gy,w]=J.br,p=J.p[0],g=((q<0?-q*p.su:q*p.giu)+1.1*Math.sin(t*2.6+1))*GRA,ox=X+p.o[0]/100*b,oy=Y+p.o[1]/100*h,tx=q<0?-q*(p.ax||0):q*(p.x||0),ty=q>0?q*(p.y||0):0,
 dx=(gx-p.o[0])/100*b,dy=(gy-p.o[1])/100*h,ex=ox+tx+dx*Math.cos(g)-dy*Math.sin(g),ey=oy+ty+dx*Math.sin(g)+dy*Math.cos(g),x=X+sx/100*b,y=Y+sy/100*h;
 const L=Math.hypot(ex-x,ey-y),im=bodyOf(k+'thigh',st);c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.lineWidth=w;c.strokeStyle='#17111f';c.stroke();
 if(im){c.save();c.translate(x,y);c.rotate(-Math.atan2(ex-x,ey-y));c.drawImage(im,-w*.62,-w*.5,w*1.24,L+w);c.restore()}}
// ---- figure 3D vere ----
const TRED={};
function tred(id){let G=TRED[id];if(G)return G.ok?G:null;const J=V3D[id];if(!J)return null;const fa=id.startsWith('falena');G=TRED[id]={};
 const F=TRED['_'+(fa?'f':'m')]||(TRED['_'+(fa?'f':'m')]=fetch(risorsa('./vol/'+(fa?'falena':'martelli')+'.bin')).then(r=>r.arrayBuffer()));
 F.then(b=>{const S=fa?16:14,a=new T3.InterleavedBuffer(new Int16Array(b,J.o,J.v*S),S),g=new T3.BufferGeometry(),A=(n,k,o)=>g.setAttribute(n,new T3.InterleavedBufferAttribute(a,k,o));A('position',3,0);A('normal',3,3);if(fa){A('co',3,6);A('uv_',2,9);A('pz',4,11)}else{A('nl',3,6);A('co',3,9);A('mt',2,12)}
  g.setIndex(new T3.BufferAttribute(new Uint16Array(b,J.o+J.v*S*2,J.i),1));G.g=g;const t=new T3.TextureLoader().load(risorsa('./vol/'+id+(fa?'':'_p')+'.webp'),()=>{G.ok=1});t.anisotropy=8;G.t=t;if(fa){t.premultiplyAlpha=true;t.flipY=false}});return null}
const FRAG3=`precision highp float;uniform vec3 sq;uniform float op,ink,gelo,eroe;uniform sampler2D pe;varying vec3 vN,vP,vC_;varying vec2 vM;`+LUCE+`
void main(){if(ink>.5){gl_FragColor=vec4(sq,1.)*op;return;}
 vec3 N=normalize(vN),E=normalize(cameraPosition-vP),R=reflect(-E,N),K=normalize(vec3(-.35,.62,.7)),sp;float me=vM.x;
 vec3 vC=vC_;if(vC.z<0.)vC=pow(texture2D(pe,vC.xy,-.5).rgb,vec3(2.2));float d=dot(N,K);d=mix(.34,1.18,smoothstep(-.35,.62,d));float f=pow(1.-max(0.,dot(N,E)),3.);
 vec3 b=vC*mix(vec3(.62,.56,.95),vec3(1.06,1.,.94),smoothstep(.3,1.,d))*d*mix(1.,.62,me)+cielo(R)*mix(vec3(.05),vC*1.4,me);
 vec3 fu=fuochi(N,vP,sp,E,22.);b+=vC*fu*1.5+sp*mix(.1,1.1,me)+(aria*.9+.1)*f*max(0.,N.y*.7+.45);
 b+=vC*vM.y*(1.5)*1.2;b=mix(b,vec3(.35,.65,1.)*(dot(b,vec3(.33))+.2),gelo);b=b*(1.-.12*eroe)+vec3(.30,.15,.04)*.42*eroe;
 b=b/(1.+max(vec3(0.),b-.75)*.55);gl_FragColor=vec4(pow(b,vec3(1./2.2)),1.)*op;}`;
function mat3(u,vs,fs,ink){const m=new T3.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,transparent:true,premultipliedAlpha:true,side:ink?T3.BackSide:T3.FrontSide,depthWrite:!ink});m.map={dispose(){}};return m}
const VSM=`attribute vec3 nl,co;attribute vec2 mt;uniform float ink;varying vec3 vN,vP,vC_;varying vec2 vM;void main(){vec3 p=position/20000.;vec4 w=modelMatrix*vec4(p,1.);mat3 m=mat3(modelMatrix);vN=m*(normal/32000.);vC_=vec3(co.xy/32000.,-1.);vM=mt/32000.;if(ink>.5)w.xyz+=normalize(m*nl)*ink*.42;vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const GIROM={bruno1:[.46,.44,.16,.045,-.01],bruno2:[-.95,.45,.10,.035,.01],bruno3:[-.38,.47,.05,-.02,-.075],gigante1:[.55,.50,.1,0,0],gigante2:[-.70,.43,.30,.01,0],gigante3:[-.50,.39,.22,.075,.03]};
// la testa del martello, in punta al manico
function martello(skin,id,H,d,foe,ice){const u=skin.userData,G=tred(id);let M=u.mar;if(!d.mz||!G){if(M)M.visible=false;return}
 if(!M||M.userData.id!==id){if(M)skin.remove(M);M=u.mar=new T3.Object3D();M.userData.id=id;const U=u.mU={...uLuce(),sq:{value:new T3.Color(CMD[id.slice(0,-1)]?'#160d1c':foe?'#c0120c':'#0a4ce0')},op:{value:1},gelo:{value:0},pe:{value:G.t},eroe:{value:CMD[id.slice(0,-1)]?1:0}};
  M.rotation.order='ZYX';for(const k of[0,1]){const m=new T3.Mesh(G.g,mat3({...U,ink:{value:k}},VSM,FRAG3,k));m.userData.castOwned=true;m.frustumCulled=false;M.add(m)}M.children[0].geometry=G.g;skin.add(M)}
 M.visible=true;const[x,y,a,s,arm]=d.mz,g=GIROM[id];M.position.set(x+g[3]*s,y+g[4]*s,.10);M.rotation.set(g[2],g[0]+.10*Math.sin(d.t*1.7)+(d.gir||0)*1.4+arm*.55,a);M.scale.setScalar(s*g[1]);
 for(const m of M.children){m.renderOrder=skin.renderOrder+(d.mzD?-.0004:.0004)-(m===M.children[1]?.0001:0);m.material.uniforms.op.value=skin.material.opacity}u.mU.gelo.value=ice?.5:0}
const VSF=`attribute vec3 co;attribute vec2 uv_;attribute vec4 pz;uniform float ink,ph,run,colpo,tt;uniform vec3 nic;varying vec3 vN,vP,vC_;varying vec2 vM,vU;varying float vA;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){vec3 p=position/20000.,n=normal/32000.;float P=pz.x,t=pz.y/32000.;vA=0.;vU=uv_/32000.;vC_=co/32000.;vM=vec2(pz.z,pz.w)/32000.;
 if(P>4.5){float post=step(6.5,P),lato=mod(P-5.,2.)<.5?1.:-1.,s=p.z,f=ph-s*2.1-post*.42;
  float on=sin(f)+.22*sin(2.*f+.6),a=.42+on*(.78-.12*post)+colpo*.55;a-=s*.35*cos(f);
  float y=s*sin(a),z=s*cos(a);y-=p.x*.38*cos(f)*(.4+s*1.6);p=vec3(p.x*(1.-.10*abs(cos(f)))-s*(.10+.45*colpo),.04-post*.008+y,lato*(.034+z));vA=1.;n=vec3(0.,cos(a),-lato*sin(a));}
 else if(P>3.5){p.x-=t*.05*(1.+2.*run+2.*colpo)+t*.012*sin(tt*5.+p.x*60.);p.y+=t*.03*run;}
 else if(P>2.5){float q=t*t;p.x-=q*(.03*run+.05*colpo)+q*.014*sin(tt*4.3+p.z*20.);p.z+=q*.012*sin(tt*3.1);p.y-=q*.01*sin(tt*5.2);}
 else if(P>1.5){float a=.55*t*t*(sin(ph-1.1)*.32+.12-.5*colpo-.35*run);vec2 o=vec2(-.06,-.01);p.xy=r2(a)*(p.xy-o)+o;n.xy=r2(a)*n.xy;}
 if((P>.5&&P<1.5)||(P>2.5&&P<3.5)){float a=.10*sin(tt*1.9)-.25*colpo;vec2 o=vec2(.05,.01);p.xy=r2(a)*(p.xy-o)+o;n.xy=r2(a)*n.xy;}
 vec4 w=modelMatrix*vec4(p,1.);mat3 m=mat3(modelMatrix);vN=normalize(m*n);if(ink>.5){if(P>2.5)w.xyz+=vec3(0.,-999.,0.);else w.xyz+=vN*.42;}vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAGF=FRAG3.replace('void main(){',`uniform sampler2D al;varying vec2 vU;varying float vA;
void main(){if(vA>.5){vec4 c=texture2D(al,vU,-.6);float a=smoothstep(.35,.62,c.a),o=0.;vec2 e=vec2(.0045,.009);for(int i=0;i<8;i++){float t=float(i)*.7854;o=max(o,texture2D(al,vU+vec2(cos(t),sin(t))*e).a);}o=smoothstep(.4,.7,o);if(o<.05)discard;
 vec3 b=pow(c.rgb/max(c.a,.02),vec3(2.2)),N=normalize(cross(dFdx(vP),dFdy(vP))),E=normalize(cameraPosition-vP),K=normalize(vec3(-.35,.62,.7)),sp;if(dot(N,E)<0.)N=-N;
 float k=dot(N,K),lum=dot(b,vec3(.3,.6,.1)),f=pow(1.-abs(dot(N,E)),2.);
 vec3 q=b*(.62+.62*max(0.,k)+.55*max(0.,-k))+b*pow(max(0.,dot(reflect(-K,N),E)),14.)*1.6;
 q+=b*mix(vec3(.2,.5,1.2),vec3(1.1,.35,1.),.5+.5*sin(vU.y*9.+f*7.))*f*.9;q+=b*b*lum*1.5;q+=b*fuochi(N,vP,sp,E,8.)*1.6+b*fuochi(-N,vP,sp,E,8.)*.8;
 q=mix(q,vec3(.35,.65,1.)*(dot(q,vec3(.33))+.2),gelo);q=q/(1.+max(vec3(0.),q-.75)*.55);float an=o*(1.-a)*.9;gl_FragColor=vec4(pow(q,vec3(1./2.2))*a+sq*an,a+an)*op;return;}`);
function falena3(m,st,H,d,foe,ice,sh){const u=m.userData,G=tred('falena'+st);if(!G)return null;if(u.skin&&!u.fal){u.skin.visible=false;u.skin.material.dispose();u.skin=null}
 if(u.fal!==st){if(u.skin)m.remove(u.skin);u.fal=st;const U=u.fU={...uLuce(),sq:{value:new T3.Color(foe?'#e0140c':'#0a5cff')},op:{value:1},gelo:{value:0},ph:{value:0},run:{value:0},colpo:{value:0},tt:{value:0},al:{value:G.t}};
  const s=u.skin=new T3.Mesh(G.g,mat3({...U,ink:{value:0}},VSF,FRAGF,0)),i=new T3.Mesh(G.g,mat3({...U,ink:{value:1}},VSF,FRAGF,1));s.material.side=T3.DoubleSide;s.rotation.order='YZX';for(const o of[s,i]){o.userData.castOwned=true;o.frustumCulled=false}s.add(i);m.add(s);
  Object.defineProperty(U.op,'value',{get:()=>s.material.opacity,set(){}})}
 const s=u.skin,U=u.fU,p=(d.ph=(d.ph??d.t*9)+Math.min(.05,Math.max(0,d.t-(d.t1??d.t)))*(10.5+3*(d.run||0)+5*(d.hit||0)));d.t1=d.t;U.ph.value=p;U.run.value=d.run||0;U.colpo.value=d.hit||0;U.tt.value=d.t;U.gelo.value=ice?.5:0;
 s.material.opacity=sh?.62:1;const h=d.hit||0;s.position.set(.02+.30*h,.34-.045*Math.sin(p+.5)-.12*h,0);s.rotation.set(.10*Math.sin(d.t*1.3),-.62+.12*Math.sin(d.t*.9),.30+.08*Math.sin(d.t*2.2)-.12*(d.run||0)-.75*h);s.scale.setScalar(H*1.12);s.renderOrder=5+(u.z||17)*.0098;s.children[0].renderOrder=s.renderOrder-.0002;return s}

// un triangolo invisibile per ogni materiale 3D: il telefono li prepara prima che la partita cominci
let PROV=null;function provini(){if(PROV)return PROV;PROV=new T3.Object3D();PROV.visible=false;const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(new Float32Array(9),3));const U={...uLuce(),sq:{value:new T3.Color},op:{value:1},gelo:{value:0},eroe:{value:0},pe:{value:null},al:{value:null},ink:{value:0},ph:{value:0},run:{value:0},colpo:{value:0},tt:{value:0}};
 for(const[a,b]of[[VSM,FRAG3],[VSF,FRAGF]])for(const k of[0,1]){const m=mat3({...U,ink:{value:k}},a,b,k);if(b===FRAGF&&!k)m.side=T3.DoubleSide;PROV.add(new T3.Mesh(g,m))}return PROV}
