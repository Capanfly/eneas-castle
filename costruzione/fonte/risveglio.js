// ---- PROVA: il castello si risveglia (Fucina del Drago) ----
const RIS=new WeakMap(),RF=[['#4ac8ff','#1c78ff','#e8fbff'],['#ff5a24','#ff2410','#fff0b0']],liscio=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},molla=x=>{x=Math.max(0,Math.min(1,x))-1;return 1+2.6*x*x*x+1.6*x*x};
let BUIO=0,ZOC=1.15;
const statoR=(g,s)=>{let r=RIS.get(g);if(!r)RIS.set(g,r=[{t:-1},{t:-1}]);return r[s]};
function sveglia(g,s){const r=statoR(g,s);if(r.t<0)r.t=ORA}
// geometrie: lastre sagomate e corpi a sezioni
const lastra=(p,d,b=1)=>{const s=new T3.Shape();p.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));s.closePath();return new T3.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:1})};
function corpoS(S){const P=[],an=S.map(([z,w,a,b,k=.3])=>{const x=w/2,h=b-a;return[[-x*.72,a,z],[x*.72,a,z],[x,a+h*.35,z],[x*.86,b-h*k,z],[x*.42,b,z],[-x*.42,b,z],[-x*.86,b-h*k,z],[-x,a+h*.35,z]]}),q=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);
 for(let i=0;i<an.length-1;i++)for(let j=0;j<8;j++)q(an[i][j],an[i][(j+1)%8],an[i+1][(j+1)%8],an[i+1][j]);const f=an[an.length-1];for(let j=1;j<7;j++)P.push(...f[0],...f[j],...f[j+1]);
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
const LAVA=[0,1].map(()=>new T3.MeshBasicMaterial({color:'#ff6a18',fog:false})),OCCHI=RF.map(c=>new T3.MeshBasicMaterial({color:col(c[0]),fog:false})),NERO=new T3.MeshBasicMaterial({color:0x07040a,fog:false}),BIANCO=RF.map(c=>new T3.MeshBasicMaterial({color:col(c[2]),fog:false}));
const TESTE=[null,null];
function drago(foe,h){const Z=BES[h]||BES[4];
 const G=new T3.Group(),A=[],pezzo=(L,luce,d,o={})=>{const g=new T3.Group();if(L){const m=new T3.Mesh(fuse(L),M);m.castShadow=true;g.add(m)}for(const[q,mt]of luce||[]){g.add(new T3.Mesh(q,mt))}g.userData={d,...o};G.add(g);A.push(g);return g},la=LAVA[foe?1:0],oc_=OCCHI[foe?1:0];
 const{s1,s2,s3,os}=Z,fy=y=>54+(y-54)*(y>54?Z.fr:1),cx_=x=>x*(x>12?1-(1-Z.ci)*(x-12)/29:1),cy_=y=>y>64?64+(y-64)*Z.ci:y,ga=(x,y)=>[20+(x-20)*(x>21?Z.ca:1),y],c1='#a08468',c2='#cdb48c',sb=(w,h,d,x,y,z,r=0,rx=0)=>{const g=bx(w,h,d);g.rotateZ(r);g.rotateX(rx);g.translate(x,y,z);return g};
 // fronte
 pezzo([[lastra([[-24,60],[-20,78],[-8,88],[0,80],[8,88],[20,78],[24,60],[8,52],[0,46],[-8,52]].map(([x,y])=>[x,fy(y)]),7,1.4),s1,0,0,9],[lastra([[-6,54],[-4,84],[0,92],[4,84],[6,54],[0,46]].map(([x,y])=>[x,fy(y)]),5,1),s2,0,0,16],[cn(2.6,9,6),s3,0,fy(86),20,.7],[cn(2.2,7,6),s3,0,fy(76),22,.8]],[[sb(.9,17*Z.fr,1,-12,fy(69),17.4,.35),la],[sb(.9,17*Z.fr,1,12,fy(69),17.4,-.35),la],[sb(.7,9,1,-17.5,67,17.4,-.5),la],[sb(.7,9,1,17.5,67,17.4,.5),la]],1.25);
 for(const s of[-1,1]){const mir=p=>s>0?p:p.map(([x,y])=>[-x,y]).reverse();
  // occhio, e la palpebra di pietra che lo chiude
  const oc=pezzo(null,[[lastra(mir([[7,46],[14,43],[26,47],[35,60],[18,58]]),1.5,.6),oc_],[lastra(mir([[11,48],[15,46],[23,49.5],[29,56.5],[18.5,55]]),1.2,.3).translate(0,0,1.8),BIANCO[foe?1:0]]],1.95,{occhio:1});oc.position.z=22;
  const pu=new T3.Mesh(lastra([[-1.1,0],[0,6],[1.1,0],[0,-6]],.6,.2),NERO);pu.position.set(s*19,51.6,4);pu.rotation.z=-s*.35;pu.scale.set(1.3,1.1,1);oc.add(pu);oc.userData.pu=pu;oc.userData.px=s*19;
  pezzo([[lastra(mir([[2,55],[8,64],[22,71],[41,84],[38,69],[27,62],[12,56]].map(([x,y])=>[cx_(x),cy_(y)])),8,1.6),s2,0,0,15],[lastra(mir([[5,60],[20,70],[37,80],[23,74],[9,66]].map(([x,y])=>[cx_(x),cy_(y)])),2,.8),s3,0,0,25]],[],1.4+(s>0?.08:0));
  // guance e spine
  pezzo([[lastra(mir([[20,44],[34,54],[38,38],[33,18],[24,10],[21,26]].map(([x,y])=>ga(x,y))),9,1.4),s1,0,0,10],[cn(4,19,6),s2,s*41,48,8,0,0,-s*1.05],[cn(3.6,16,6),s2,s*42,34,8,0,0,-s*1.3],[cn(3,13,6),s2,s*39,20,8,0,0,-s*1.6]],[[sb(.9,20,1,s*(20+9*Z.ca),33,20.8,-s*.18),la],[sb(.8,9,1,s*(20+12*Z.ca),24,20.8,s*.7),la]],1.55);
  if(Z.corna){
  // corna grandi, a tratti che si restringono
  const L=[],U=[];let x=s*31,y=68,z=0,a=.95;for(let n=0;n<9;n++){const r=7.4-n*.78,h=9.4-n*.35;L.push([cy(r-.7,r,h,9),n%2?c2:c1,x+s*Math.sin(a)*h/2,y+Math.cos(a)*h/2,z,0,0,-s*a]);if(n&&n<8){const q=cy(r+.15,r+.15,.8,9);q.rotateZ(-s*a);q.translate(x,y,z);U.push([q,la])}x+=s*Math.sin(a)*h*.9;y+=Math.cos(a)*h*.9;z+=n<4?-1.5:3.4;a-=n<2?.05:.3}
  L.push([cn(1.3,8,8),os,x+s*Math.sin(a)*3,y+Math.cos(a)*3,z,0,0,-s*a]);pezzo(L,U,1.65,{cresce:1,bx:s*31,by:68});
  }
 }
 const Px={pezzo,la,barba:null};if(Z.x)Z.x(Px);const mw=Z.mw,ml=z=>10+(z-10)*Z.ml;
 // muso
 const mu=pezzo([[corpoS([[10,30,32,50],[20,25,31.5,48],[31,22,31.5,45.5],[42,20,31.5,45],[50,14,33,43]].map(([z,w,...q])=>[ml(z),w*mw,...q])),s2],...[0,1,2,3].map(n=>[cn(3.2-n*.35,9-n,6),s3,0,51-n*2,ml(18+n*8),.75]),
  ...[-1,1].flatMap(s=>[[cn(2.5,11,7),os,s*7.6*mw,27.5,ml(45),Math.PI],...[0,1,2,3].map(n=>[cn(1.7,6.4-n*.3,6),os,s*(9.6+n*1.2)*mw,29.4,ml(38.5-n*6.4),Math.PI]),[sp(3*mw,8),s1,s*5.2*mw,41.2,ml(48.4)]])],
  [-1,1].flatMap(s=>[[sp(.9,8).translate(s*5.4*mw,41.2,ml(51)),la],[sb(1,1,30*Z.ml,s*11.6*mw,45,ml(27),0,.17),la]]),1.5,{muso:1});mu.userData.py=40;
 // mascella
 const ma=pezzo([[corpoS([[8,34,-3,7],[22,29,-3,5.5],[36,22,-2.5,4.5],[47,13,-1,4]].map(([z,w,...q])=>[ml(z),w*mw,...q])),s1],...[-1,1].flatMap(s=>[[cn(2.1,9,7),os,s*5.4*mw,8.2,ml(43)],...[0,1,2].map(n=>[cn(1.5,5.4,6),os,s*(9+n*1.5)*mw,7.4,ml(35-n*7)])]),[cn(2.4,9,6),s3,0,0,ml(51),1.9],...(Px.barba||[])],[[sb(20*mw,.8,1,0,1,ml(40.5)),la]],1.7,{mascella:1});
 G.matrixAutoUpdate=false;G.visible=false;SC.add(G);G.userData={A,mu,ma,h};return G}
const VRa=new T3.Vector3(),VRb=new T3.Vector3();
function testa(g,S,foe,V,now,t,ruin,CR,kR){
 const hh=g.pl[S.s].ct||0,Z=BES[hh]||BES[4];if(TESTE[foe?1:0]?.userData.h!==hh){const v=TESTE[foe?1:0];if(v){SC.remove(v);v.traverse(o=>{if(o.geometry)o.geometry.dispose()})}TESTE[foe?1:0]=drago(foe,hh)}
 const G=TESTE[foe?1:0],u=G.userData;if(t<1){G.visible=false;return}G.visible=ruin<.95;
 const dt=V.dt,ruggito=liscio(2.3,2.55,t)*(1-liscio(3.5,3.9,t)),bo=S.bo||0,bocca=bo?Math.min(1,(46-bo)/4+.2)*Math.min(1,bo/7):0,occhi=S.fi>0&&S.fi<=22&&!bo?1:0,resp=Math.sin(now*1.9+(foe?1:0)),x0=foe?WW-49:49;
 // guarda la truppa nemica piu' vicina
 let best=400,tx=0;for(const q of g.u)if(q.s!==S.s&&q.hp>0){const e=Math.abs(X_(q.x)-x0);if(e<best){best=e;tx=(X_(q.x)-x0)/190}}tx=Math.max(-.2,Math.min(1,(foe?-tx:tx)));u.tx=(u.tx||0)+(tx-(u.tx||0))*Math.min(1,dt*5);
 u.bl=(u.bl??3)-dt;if(u.bl<-.16)u.bl=2+caso(now*7|0,3,1)*3;const palp=u.bl<0&&t>4?.12:1;
 const tr=ruggito*Math.sin(now*70)*.5;
 for(const p of u.A){const d=p.userData,k=molla((t-d.d)/.5);p.visible=t>d.d;
  p.scale.setScalar(Math.max(.01,k));p.position.set(0,(1-k)*(d.cresce?68:42),(d.occhio?22:0)-(1-k)*26);
  if(d.cresce){p.position.x=(1-k)*d.bx}
  if(d.gira){p.rotation.z=now*d.gira*(.8+2.4*Math.max(ruggito,bocca));p.position.x=d.ox*k+(1-k)*(d.bx||0);p.position.y+=d.oy*k-(1-k)*0;p.position.z+=d.oz}
  if(d.occhio){const ap=liscio(1.95,2.3,t)*palp;p.scale.y=Math.max(.02,k*ap);p.position.y=51*(1-p.scale.y);d.pu.position.x=d.px+u.tx*4.4;d.pu.scale.set(ruggito>.3?.55:1,1,1)}
  if(d.muso){const a=-.20-.17*Math.max(ruggito,bocca)-.012*resp;p.rotation.x=a;p.position.y+=40-40*Math.cos(a)+tr+2;p.position.z+=-40*Math.sin(a)*-1*0}
  if(d.mascella){const a=.02+.13*Math.max(ruggito,bocca)+.015*resp;p.rotation.x=a;p.position.y+=1.5-2*Math.max(ruggito,bocca)}}
 G.position.set(0,0,0);G.rotation.set(0,u.tx*.16*liscio(3.4,4.2,t),tr*.012);G.scale.setScalar(1+.012*resp+.05*ruggito);
 if(kR>0){G.scale.multiplyScalar(Math.max(.02,1-kR));G.position.set((42-49)*kR,18*kR,4*kR);G.rotation.z+=kR*1.6}
 G.updateMatrix();TM4.makeTranslation(x0,0,0);if(foe)TM4.multiply(new T3.Matrix4().makeScale(-1,1,1));
 G.matrix.premultiply(TM4).premultiply(KM[foe?1:0]);G.matrixWorldNeedsUpdate=true;
 const lum=.72+.28*Math.sin(now*3.4)+ruggito*.9+(ruin>=0?1:0);LAVA[foe?1:0].color.copy(col(Z.la)).multiplyScalar(lum*1.5);OCCHI[foe?1:0].color.copy(col(RF[foe?1:0][0])).multiplyScalar(1.2+ruggito+occhi*(1+Math.sin(now*40)*.6)+bocca*.5);
 if(t>2&&ruin<.6)for(const s of[-1,1]){VRa.set(s*20,51.5,27).applyMatrix4(G.matrix);const e=liscio(2,2.2,t)*palp;put3(GLO,VRa.x,VRa.y,VRa.z,(44+40*occhi)*e,(30+24*occhi)*e,1,tmpC.copy(col(RF[foe?1:0][1])).multiplyScalar(.6+ruggito*.5));if(t<3.2)put3(GLO,VRa.x+(foe?-1:1)*s*3,VRa.y,VRa.z+2,95*(1-liscio(2,3.2,t)),5,1,tmpC.copy(col(RF[foe?1:0][0])))}
 // fiamma dalla gola
 VRa.set(-7,20,34).applyMatrix4(G.matrix);if(t>2&&kR<=0)put3(GLO,VRa.x,VRa.y,VRa.z,46+34*ruggito,34+26*ruggito,1,tmpC.copy(col(RF[foe?1:0][1])).multiplyScalar(.16+ruggito*.35));
 // la fiammata, e poi la Vampa scoperta
 if(bo>18&&ruin<0)for(let i=0;i<Math.ceil(dt*125);i++){const D=foe?-1:1,v=130+Math.random()*170,a=(Math.random()-.5)*.34;P.push({x:X_(VRa.x),y:VRa.y+(Math.random()-.5)*8,z:VRa.z,vx:(V.me?-1:1)*D*v*Math.cos(a),vy:v*Math.sin(a)-6,vz:12,g:Z.g,l:.7,m:.7,c:Math.random()<.62?Z.f[Math.random()*3|0]:RF[foe?1:0][Math.random()<.65?1:0],s:9+Math.random()*12,r:Math.random()*6})}
 if(bo>0&&ruin<0){const q=.5+.5*Math.sin(now*14);put3(GLO,VRa.x,VRa.y,VRa.z+4,30+12*q,30+12*q,1,tmpC.copy(col('#ffd24a')).multiplyScalar(.5));sym(SYF,'anello',VRa.x,VRa.y,VRa.z+6,30-6*q,'#ffe27a',0,30-6*q)}
 if(bo&&!u.bo){snd('fiamma');snd('incendio');shake=Math.max(shake,6);if(foe&&!g._sc){g._sc=1;say('La Vampa è scoperta: colpisci!')}}if(occhi&&!u.oc)snd('allarme',{v:.35});u.bo=bo;u.oc=occhi;
 if(ruggito>.4&&ruin<0)for(let i=0;i<Math.ceil(dt*80);i++){const D=foe?-1:1,v=70+Math.random()*120,a=(Math.random()-.5)*.8;P.push({x:X_(VRa.x+(Math.random()-.5)*10),y:VRa.y+(Math.random()-.5)*8,z:VRa.z,vx:(V.me?-1:1)*D*v*Math.cos(a),vy:v*Math.sin(a)*.7+14,vz:24,g:-22,l:.75,m:.75,c:Math.random()<.62?Z.f[Math.random()*3|0]:RF[foe?1:0][Math.random()<.65?1:0],s:8+Math.random()*9,r:Math.random()*6})}
}
function keep3(g,S,foe,V,now,L){
 let kC=1;const f=foe?1:0,lato=foe?-1:1,ruin=WINT>=0&&g.win===1-S.s&&!g.quit?now-WINT:-1,h=g.pl[S.s].ct||0,Mx=KM[f],C=CASE[h]||CASE[0],Z=BES[h]||BES[4],R=statoR(g,S.s),t=(S.dr&&R.c===undefined&&(R.c=now,R.t=now+.9),R.c===undefined?-1:now-R.t),tau=R.c===undefined?-1:now-R.c,xc=foe?WW-42:42;
 const aw=t<0?0:liscio(.45,1.3,t),scossa=t<0?0:liscio(0,.3,t)*(1-liscio(1.6,2.2,t)),ris=!!S.dr,hf=Math.max(0,S.h/S.hm),beat=.72+.55*Math.pow(Math.max(0,Math.sin(now*(2.2+5*(1-hf)+(ris?1.5:0)))),4)+(t>=0?.5*aw:0)+(g.caldo&&!ris?.45+.25*Math.sin(now*9):0);
 const giu=ris?liscio(0,.4,tau)*(1-liscio(.95,2,tau)):0,up=R.up=1-giu;R.hs=ris?1-.94*liscio(.05,.45,tau)*(1-liscio(1.1,1.9,tau)):1;
 if(ris&&!R.z){R.z=1;shake=Math.max(shake,20);snd('crolla');snd('q_spezza');snd('tonfo',{d:.3});ZOC=1.75;zoomTo(foe?WW-62:62,-6,.36);
  for(const S_ of S.col.keys())for(const m of'si')pezzi(cx(S.s,S_),20+S_*9,m,9,1.3);for(let i=0;i<46;i++)P.push({x:cx(S.s,2)+(Math.random()-.5)*86,y:3+Math.random()*56,z:20,vx:(Math.random()-.5)*46,vy:6+Math.random()*22,vz:0,g:-2,l:1.5,m:1.7,c:i%4?'#5a4a4c':RF[f][1],s:14+Math.random()*16,d:1,r:Math.random()*6})}
 const kR=ris&&ruin>=0?Math.pow(Math.min(1,ruin/.85),3):0;
 // la notte cala mentre si sveglia
 if(ris)BUIO=Math.max(BUIO,.6*liscio(.05,.5,tau)*(1-liscio(3.6,4.4,t)));if(ruin>=0&&ris)BUIO=Math.max(BUIO,liscio(.2,.8,ruin)*(1-liscio(1.2,1.6,ruin)));
 if(t>=0&&!R.a){R.a=1;shake=Math.max(shake,7);zoomTo(foe?WW-62:62,-6,.33);snd('allarme',{v:.6})}
 if(t>1&&!R.b){R.b=1;snd('incendio');snd('mura',{d:.2});snd('mura',{d:.45})}
 if(t>2.3&&!R.c){R.c=1;shake=Math.max(shake,22);snd('boom2');snd('z_cenere');say(foe?Z.n+' si risveglia!':'Il tuo '+Z.n+'!',!foe);waves.push({x:X_(foe?WW-55:55),y:34,r:40,c:RF[f][1],l:0},{x:X_(foe?WW-55:55),y:34,r:62,c:'#c04a10',l:-.25})}
 if(scossa>.1)for(let i=0;i<2;i++)if(Math.random()<V.dt*30)P.push({x:X_(xc+(Math.random()-.5)*84),y:2+Math.random()*50,z:20,vx:(Math.random()-.5)*20,vy:20+Math.random()*30,vz:0,g:-10,l:.9,m:.9,c:Math.random()<.5?Z.la:RF[f][0],s:5+Math.random()*6,r:0});
 if(ris&&ruin<.8&&Math.random()<V.dt*16)P.push({x:X_(xc+(Math.random()-.5)*80),y:10+Math.random()*80,z:16,vx:(Math.random()-.5)*12,vy:26,vz:0,g:-14,l:1.1,m:1.1,c:Math.random()<.4?RF[f][0]:Z.la,s:4+Math.random()*4,r:0});
 if(ris&&ruin>=0)kC=Math.max(.001,1-ruin/.3);
 for(let i=0;i<5;i++){const list=S.col[i],x=X_(cx(S.s,i));
  // il fuoco che si vede tra un blocco e l'altro
  if(aw>0&&ruin<.8&&list.length)metti(Mx,x+lato*(i-2)*1.3*aw,list.length*CELL*.5*(1+.07*aw)*up,2-kR*10,14.6*kC,list.length*CELL*(1+.075*aw)*kC*up,6,tmpC.copy(col(Z.la)).lerp(col(RF[f][0]),.45).multiplyScalar(.9+beat*.7));
  for(let j=0;j<list.length;j++){
   const b=list[j],core=b.t==='H',loss=core?0:1-b.hp/b.max,r=b._renderY??b.y,n1=caso(i,j,4)-.5,n2=caso(i,j,6)-.5;
   const cum=caso(i,j,8);let bxx=x+lato*(i-2)*1.3*aw+n1*34*giu,byy=(r+.5)*CELL+(r*.95+.5)*aw+Math.sin(now*2.1+i*1.7+j*2.3)*.55*aw,dz=n2*30*giu+n1*3.4*aw,giro=(n2*.05+Math.sin(now*1.6+i+j*2)*.012)*aw+n2*2.6*giu,k=1;byy=byy*up+(3+cum*15*(1-Math.abs(i-2)*.28))*giu;
   if(scossa){bxx+=(Math.random()-.5)*1.5*scossa;byy+=(Math.random()-.5)*1*scossa}
   if(ruin>=0){
    if(ris){if(ruin>.9)continue;const q=Math.pow(Math.min(1,ruin/(.62+.05*((i*3+j)%5))),2.6),a=q*(2.2+n1*2),ex=bxx-xc,ey=byy-18;k=1-q*.92;bxx=xc+(ex*Math.cos(a)-ey*Math.sin(a))*(1-q);byy=18+(ex*Math.sin(a)+ey*Math.cos(a))*(1-q);giro+=a*2+q*n2*5;dz+=q*12}
    else{const fa=Math.max(0,ruin-.07*i-.024*j);byy-=118*fa*fa;bxx+=lato*fa*fa*(i-2)*7;giro+=fa*(i-2)*.24}}
   if(byy<-8)continue;
   if(core){metti(Mx,bxx,byy,-28,13.94*k,13.98*k,40*k,ris?viva(RF[f][1],.25):'#1c1426',giro);continue}
   const cima=j===list.length-1,ky=(cima?1:0)+(b.f>0?2:0)+(loss>.72?12:loss>.6?8:loss>.27?4:0)+(foe?16:0)+Math.round(r*4)*32;
   if(b._k!==ky||b._h!==h){b._k=ky;b._h=h;b._p=mattoni(h,b.t,i,Math.round(r),0,cima,foe,loss,b.f>0);const z=i===0||i===4?10:8,q=b._p[0];q[2]=z-FONDO/2;q[5]=FONDO-2;q[6]=viva(b.t==='w'?C.w:b.t==='i'?C.f:C.s,.5);
    if(cima)b._p.push([0,7.1,z-FONDO/2,13.9,.5,FONDO-3,viva(C.s,.86),0]);if(i===4)b._p=b._p.concat(fianco(h,b.t,i,Math.round(r),cima,foe,loss,b.f>0));
    // le ferite mostrano il fuoco che c'e' dentro
    if(loss>.27){for(const w of b._p)if(w[6]==='#17111f')w[6]=viva(RF[f][0],1.7);b._p.push([3,-2.5,z+4,.8,5.6,.4,viva(RF[f][0],1.7),.9],[2.6,3.6,z+4,.7,4.4,.4,viva(RF[f][2],1.4),-.5])}}
   const co=Math.cos(giro),se=Math.sin(giro);
   for(const q of b._p){const px=(foe?-q[0]:q[0])*k,py=q[1]*k;metti(Mx,bxx+px*co-py*se,byy+px*se+py*co,q[2]*k+dz,q[3]*k,q[4]*k,q[5]*k,LUX.has(q[6])?tmpC.copy(q[6]).multiplyScalar(beat):q[6],(foe?-1:1)*(q[7]||0)+giro)}
  }}
 if(ris)testa(g,S,foe,V,now,t,ruin,C,kR);else if(TESTE[f])TESTE[f].visible=false;
 // fine: tutto nella Vampa, silenzio, scoppio, la maschera a terra
 const mk_=MASC[f]||=(()=>{const m=obj('maschera',foe,24,24,0,8);m.rotation.x=-PIT;SC.add(m);return m})();mk_.visible=false;
 if(ruin>=0&&ris){
  if(ruin<1.25){const q=liscio(.3,.85,ruin),z=1-liscio(.95,1.22,ruin);put3(GLO,xc,18,30,(40+80*q)*z,(40+80*q)*z,1,tmpC.copy(col(RF[f][0])).multiplyScalar(1.4));put3(GLO,xc,18,31,(14+44*q)*z,(14+44*q)*z,1,'#ffffff')
   if(ruin<.8)for(let i=0;i<26;i++){const v=(now*1.7+i/26)%1,a=i*2.4+now;put3(GLO,xc+Math.cos(a)*(1-v)*100,18+Math.abs(Math.sin(a))*(1-v)*95,32,4+7*v,4+7*v,1,i%3?RF[f][0]:Z.la)}}
  if(!R.d){R.d=1;ZOC=1.75;zoomTo(foe?WW-80:80,-6,.34);snd('z_nix',{v:.5});snd('battito',{d:.95})}
  if(ruin>1.25&&!R.e){R.e=1;shake=30;snd('boom2');snd('boom1',{d:.08});snd('crolla',{d:.2});for(const[r,c,l]of[[52,RF[f][1],0],[76,'#b0501a',-.15],[100,RF[f][1],-.34]])waves.push({x:X_(xc),y:20,r,c,l});for(const m of'sisiw')pezzi(X_(xc),26,m,18,1.5);
   for(let i=0;i<110;i++){const a=Math.random()*6.28,v=50+Math.random()*190;P.push({x:X_(xc),y:20,z:24+Math.random()*20,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v+20,vz:0,g:70,l:1+Math.random()*.9,m:1.6,c:[RF[f][0],'#e07020',RF[f][1]][i%3],s:5+Math.random()*9,r:a})}
   for(let i=0;i<26;i++)P.push({x:X_(xc)+(Math.random()-.5)*70,y:4+Math.random()*24,z:22,vx:(Math.random()-.5)*50,vy:10+Math.random()*18,vz:0,g:-3,l:2.2,m:2.4,c:'#3a2c30',s:22+Math.random()*20,d:1,r:Math.random()*6})}
  if(ruin>1.25){const q=ruin-1.25,y0=Math.abs(Math.cos(Math.min(1,q/1.15)*7.85))*46*Math.pow(1-Math.min(1,q/1.15),1.4);setO(mk_);if(mk_.visible){cella4(mk_,3,2,2);mk_.material.color.setRGB(.5,.44,.5);const p=VRb.set(xc,1+y0,26).applyMatrix4(Mx);mk_.position.copy(p);mk_.rotation.z=(foe?1:-1)*(.42+Math.max(0,1.15-q)*3.4)}if(q>1&&Math.random()<V.dt*7)P.push({x:X_(xc)+(Math.random()-.5)*8,y:18,z:30,vx:4,vy:13,vz:0,g:-3,l:1.6,m:1.8,c:'#8a8090',s:7,d:1,r:0})}
 }
 if(foe&&g.ot&&g.t>=g.ot)BUIO=Math.max(BUIO,.3);if(foe&&g.caldo&&!g._ca){g._ca=1;say('Le Vampe si surriscaldano!');snd('allarme')}
 if(foe&&BUIO>0){const d=bgM.uniforms.dusk.value;d.multiplyScalar(1-BUIO*.72);suoM.color.multiplyScalar(1-BUIO*.62);strP.material.color.setScalar(1-BUIO*.5);sun.intensity*=1-BUIO*.35}else if(foe)strP.material.color.setScalar(1);
 if(foe)BUIO=0
}
const MASC=[null,null];
