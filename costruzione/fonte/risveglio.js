// ---- PROVA: il castello si risveglia (Fucina del Drago) ----
const RIS=new WeakMap(),RF=[['#4ac8ff','#1c78ff','#e8fbff'],['#ff5a24','#ff2410','#fff0b0']],liscio=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},molla=x=>{x=Math.max(0,Math.min(1,x))-1;return 1+2.6*x*x*x+1.6*x*x};
let BUIO=0,ZOC=1.15;
const statoR=(g,s)=>{let r=RIS.get(g);if(!r)RIS.set(g,r=[{t:-1},{t:-1}]);return r[s]};
function sveglia(g,s){const r=statoR(g,s);if(r.t<0)r.t=ORA}
const TESTE=[null,null];
const VRa=new T3.Vector3(),VRb=new T3.Vector3();
function keep3(g,S,foe,V,now,L){
 let kC=1;const f=foe?1:0,lato=foe?-1:1,ruin=WINT>=0&&g.win===1-S.s&&!g.quit?now-WINT:-1,h=g.pl[S.s].ct||0,Mx=KM[f],C=CASE[h]||CASE[0],Z=BES[h]||BES[4],R=statoR(g,S.s),t=(S.dr&&R.c===undefined&&(R.c=now,R.t=now+.9),R.c===undefined?-1:now-R.t),tau=R.c===undefined?-1:now-R.c,xc=foe?WW-42:42;
 const aw=t<0?0:liscio(.45,1.3,t),scossa=t<0?0:liscio(0,.3,t)*(1-liscio(1.6,2.2,t)),ris=!!S.dr,hf=Math.max(0,S.h/S.hm),beat=.72+.55*Math.pow(Math.max(0,Math.sin(now*(2.2+5*(1-hf)+(ris?1.5:0)))),4)+(t>=0?.5*aw:0)+(g.caldo&&!ris?.45+.25*Math.sin(now*9):0);
 const giu=ris?liscio(0,.4,tau)*(1-liscio(.95,2,tau)):0,up=R.up=1-giu;R.hs=ris?1-.94*liscio(.05,.45,tau)*(1-liscio(1.1,1.9,tau)):1;
 if(ris&&!R.z){R.z=1;shake=Math.max(shake,20);snd('crolla');snd('q_spezza');snd('tonfo',{d:.3});ZOC=1.75;zoomTo(foe?WW-62:62,-6,.36);
  for(const S_ of S.col.keys())for(const m of'si')pezzi(cx(S.s,S_),20+S_*9,m,9,1.3);for(let i=0;i<46;i++)P.push({x:cx(S.s,2)+(Math.random()-.5)*86,y:3+Math.random()*56,z:20,vx:(Math.random()-.5)*46,vy:6+Math.random()*22,vz:0,g:-2,l:1.5,m:1.7,c:i%4?'#5a4a4c':RF[f][1],s:14+Math.random()*16,d:1,r:Math.random()*6})}
 R.sf=ris&&t>.7;const kR=ris&&ruin>=0?Math.pow(Math.min(1,ruin/.85),3):0;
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
  if(aw>0&&ruin<.8&&list.length)metti(Mx,x+lato*(i-2)*1.3*aw,Math.min(ris&&t>.7?RESTA[i]-.4:9,list.length)*CELL*.5*(1+.07*aw)*up,2-kR*10,14.6*kC,Math.min(ris&&t>.7?RESTA[i]-.4:9,list.length)*CELL*(1+.075*aw)*kC*up,6,tmpC.copy(col(Z.la)).lerp(col(RF[f][0]),.45).multiplyScalar(.9+beat*.7));
  const cap=ris&&t>.7?RESTA[i]:99;for(let j=0;j<Math.min(cap,list.length);j++){
   const b=list[j],core=b.t==='H',loss=core?0:1-b.hp/b.max,r=b._renderY??b.y,n1=caso(i,j,4)-.5,n2=caso(i,j,6)-.5;
   const cum=caso(i,j,8);let bxx=x+lato*(i-2)*1.3*aw+n1*34*giu,byy=(r+.5)*CELL+(r*.95+.5)*aw+Math.sin(now*2.1+i*1.7+j*2.3)*.55*aw,dz=n2*30*giu+n1*3.4*aw,giro=(n2*.05+Math.sin(now*1.6+i+j*2)*.012)*aw+n2*2.6*giu,k=1;byy=byy*up+(3+cum*15*(1-Math.abs(i-2)*.28))*giu;
   if(scossa){bxx+=(Math.random()-.5)*1.5*scossa;byy+=(Math.random()-.5)*1*scossa}
   if(ruin>=0){
    if(ris){if(ruin>.9)continue;const q=Math.pow(Math.min(1,ruin/(.62+.05*((i*3+j)%5))),2.6),a=q*(2.2+n1*2),ex=bxx-xc,ey=byy-18;k=1-q*.92;bxx=xc+(ex*Math.cos(a)-ey*Math.sin(a))*(1-q);byy=18+(ex*Math.sin(a)+ey*Math.cos(a))*(1-q);giro+=a*2+q*n2*5;dz+=q*12}
    else{const fa=Math.max(0,ruin-.07*i-.024*j);byy-=118*fa*fa;bxx+=lato*fa*fa*(i-2)*7;giro+=fa*(i-2)*.24}}
   if(byy<-8)continue;
   if(core){metti(Mx,bxx,byy,-28,13.94*k,13.98*k,40*k,ris?viva(RF[f][1],.25):'#1c1426',giro);continue}
   const cima=j===list.length-1&&!ris,ky=(cima?1:0)+(b.f>0?2:0)+(loss>.72?12:loss>.6?8:loss>.27?4:0)+(foe?16:0)+Math.round(r*4)*32;
   if(b._k!==ky||b._h!==h){b._k=ky;b._h=h;b._p=mattoni(h,b.t,i,Math.round(r),0,cima,foe,loss,b.f>0);const z=i===0||i===4?10:8,q=b._p[0];q[2]=z-FONDO/2;q[5]=FONDO-2;q[6]=viva(b.t==='w'?C.w:b.t==='i'?C.f:C.s,.5);
    if(cima)b._p.push([0,7.1,z-FONDO/2,13.9,.5,FONDO-3,viva(C.s,.86),0]);if(i===4)b._p=b._p.concat(fianco(h,b.t,i,Math.round(r),cima,foe,loss,b.f>0));
    // le ferite mostrano il fuoco che c'e' dentro
    if(loss>.27){for(const w of b._p)if(w[6]==='#17111f')w[6]=viva(RF[f][0],1.7);b._p.push([3,-2.5,z+4,.8,5.6,.4,viva(RF[f][0],1.7),.9],[2.6,3.6,z+4,.7,4.4,.4,viva(RF[f][2],1.4),-.5])}}
   const co=Math.cos(giro),se=Math.sin(giro);
   for(const q of b._p){const px=(foe?-q[0]:q[0])*k,py=q[1]*k;metti(Mx,bxx+px*co-py*se,byy+px*se+py*co,q[2]*k+dz,q[3]*k,q[4]*k,q[5]*k,LUX.has(q[6])?tmpC.copy(q[6]).multiplyScalar(beat):q[6],(foe?-1:1)*(q[7]||0)+giro)}
  }}
 if(ris&&t>.7&&ruin<.3)for(let i=0;i<5;i++)for(let k=0;k<3;k++){const a=caso(i,k,2),b=caso(i,k,5),c=caso(i,k,9);metti(Mx,X_(cx(S.s,i))+(a-.5)*13,(RESTA[i]+.12+.2*b)*CELL+3*aw,8-k*20-b*8,5+7*a,4+6*b,6+7*c,viva(k%2?C.l:C.s,.7+.3*c),(a-.5)*1.5)}
 if(ris)testa(g,S,foe,V,now,t,ruin,C,kR);else if(TESTE[f]){const G=TESTE[f];if(G.visible=(G.userData.prova-->0)){G.matrix.makeTranslation(240,-900,0);G.matrixWorldNeedsUpdate=true}}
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
