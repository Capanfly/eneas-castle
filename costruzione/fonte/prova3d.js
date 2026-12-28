// ---- PROVA: campo di battaglia in 3D di tre quarti ----
const GIRO=.24,FONDO=56,KM=[0,1].map(()=>new T3.Matrix4()),TM4=new T3.Matrix4();
for(const q of[0,1]){const px=q?WW-49:49;KM[q].makeTranslation(px,0,-6).multiply(TM4.makeRotationY(q?GIRO:-GIRO)).multiply(new T3.Matrix4().makeTranslation(-px,0,6))}
function metti(M,x,y,z,a,b,c,h,rz=0){const m=brickBatch;if(m.count>=m.instanceMatrix.count)return;O.position.set(x,y,z);O.scale.set(a,b,c);O.rotation.set(0,0,rz);O.updateMatrix();m.setMatrixAt(m.count,TM4.multiplyMatrices(M,O.matrix));m.setColorAt(m.count++,typeof h==='string'?col(h):h)}
// il fianco: stessa muratura della facciata, lungo tutta la profondita'
function fianco(h,t,i,j,cima,foe,rotto,fuoco){
 const C=CASE[h]||CASE[0],P=[],p=(z,y,w,al,sp,c)=>P.push([6.97+sp/2,y,z,sp,al,w,c,0]),wood=t==='w',iron=t==='i',face=fuoco?'#693631':rotto>.72?'#5c5260':iron?C.f:wood?C.w:C.s,luce=wood?C.wl:iron?C.fl:C.l,M=(10+10-FONDO)/2,W=FONDO;
 for(let n=0;n<3;n++){const y=n*4.55-4.55;p(M,y,W-.3,4.23,.9,face);p(M,y+1.85,W-.4,.42,1.3,luce);if(!wood)for(let k=0;k<5;k++)p(4-k*11+((j+n)%2?3:-3),y,.45,4.2,1.1,C.j)}
 if(wood)for(let k=0;k<5;k++)p(8.6-k*13.4,0,1.7,14,1.7,C.b);if(iron)for(let k=0;k<5;k++)p(8.6-k*13.4,0,1.3,14,1.5,C.fl);
 if(j%2===1)for(const z of[-6,-26]){p(z,0,5,8.2,1.8,C.b);p(z,.2,3,6.4,2.4,viva(C.v,1.5));p(z,.2,.5,6.4,2.7,C.b)}
 if(h===2)p(M,6.6,W,2,2,'#f8fcff');if(h===3)p(M,6.4,W,2.2,1.9,'#6a9c48');if(h===6||h===11)p(M,6.7,W,.8,1.8,C.fl);
 if(h===6&&j%2===0)for(const z of[2,-14,-30]){p(z,-.6,4.6,6,3.4,viva('#ff9a34',1.55));p(z,2.8,5,.9,3.6,'#2a1a18');p(z,-3.8,5,.9,3.6,'#2a1a18')}
 if(cima){p(M,5,W+.6,3.8,1.6,foe?'#d43450':'#2468d8');p(M,6.6,W+.6,.8,2,'#ffca73');for(let k=0;k<5;k++)P.push([4.6,8.2,7-k*11,4.6,4.6,5.4,C.s,0],[4.6,10.4,7-k*11,4.9,.8,5.7,h===2?'#ffffff':C.l,0])}
 return P}
function keep3(g,S,foe,V,now,L){
 const lato=foe?-1:1,ruin=WINT>=0&&g.win===1-S.s&&!g.quit?now-WINT:-1,h=g.pl[S.s].ct||0,M=KM[foe?1:0],C=CASE[h]||CASE[0];
 for(let i=0;i<5;i++){const list=S.col[i];for(let j=0;j<list.length;j++){
  const b=list[j],x=X_(cx(S.s,i)),core=b.t==='H',loss=core?0:1-b.hp/b.max,fall=ruin<0?0:Math.max(0,ruin-.07*i-.024*j),y=((b._renderY??b.y)+.5)*CELL-118*fall*fall;
  if(y<-8)continue;const ox=lato*fall*fall*(i-2)*7,giro=fall*(i-2)*.24;
  if(core){metti(M,x+ox,y,-28,13.94,13.98,40,'#1c1426',giro);continue}
  const r=b.y,k=(j===list.length-1?1:0)+(b.f>0?2:0)+(loss>.72?12:loss>.6?8:loss>.27?4:0)+(foe?16:0)+r*32;
  if(b._k!==k||b._h!==h){b._k=k;b._h=h;const cima=j===list.length-1;b._p=mattoni(h,b.t,i,Math.round(r),0,cima,foe,loss,b.f>0);const z=i===0||i===4?10:8,q=b._p[0];q[2]=z-FONDO/2;q[5]=FONDO-2;q[6]=viva(b.t==='w'?C.w:b.t==='i'?C.f:C.s,.5);
   if(cima)b._p.push([0,7.1,z-FONDO/2,13.9,.5,FONDO-3,viva(C.s,.86),0]);if(i===4)b._p=b._p.concat(fianco(h,b.t,i,Math.round(r),cima,foe,loss,b.f>0))}
  for(const q of b._p)metti(M,x+ox+(foe?-q[0]:q[0]),y+q[1],q[2],q[3],q[4],q[5],q[6],(foe?-1:1)*(q[7]||0)+giro)
 }}
}
// la torre del comandante, tutta a volume
function torreC(h,foe){
 const C=CASE[h]||CASE[0],[a,b]=TEAM[foe?1:0],L=[[cy(12.4,14.6,40,22),C.s,0,20,0],[cy(15.4,16.4,3.4,22),viva2(C.j),0,1.7,0],[cy(15.6,12.6,5,22),C.l,0,41,0],[cy(15.8,15.8,2.6,22),C.s,0,44.4,0],[cy(15.2,15.2,.7,22),C.l,0,45.9,0],[cy(15.95,15.95,.9,22),b,0,43.2,0]];
 for(let y=6;y<38;y+=5.4)L.push([cy(13.05+(40-y)*.05,13.1+(40-y)*.05,.45,22),C.j,0,y,0]);
 for(let y=0;y<6;y++)for(let n=0;n<11;n++){const q=(n+(y%2)*.5)*Math.PI/5.5,r=12.9+(40-(8.7+y*5.4))*.053;L.push([bx(.4,4.8,.5),C.j,r*Math.sin(q),8.7+y*5.4,r*Math.cos(q),0,q])}
 for(let n=0;n<12;n++){const q=(n+.5)*Math.PI/6;L.push([bx(4.6,3.2,2.4),n%2?C.s:C.l,14.6*Math.sin(q),47.4,14.6*Math.cos(q),0,q])}
 L.push([bx(9,1,1.2),'#ffca73',0,36.4,14.2],[bx(8,17,.7),a,0,27.6,14.7],[bx(8,1,.9),'#ffca73',0,20.4,14.9],[bx(4.2,4.2,.8),'#ffdf89',0,28.6,15.1,0,0,.785],[bx(2.2,2.2,.9),b,0,28.6,15.3,0,0,.785]);
 return L}
const viva2=c=>c;
// il terreno vero, steso davanti al paesaggio
const suoM=new T3.MeshBasicMaterial({fog:false}),suoP=(()=>{const m=new T3.Mesh(new T3.PlaneGeometry(2430,700),suoM);m.rotation.x=-Math.PI/2;m.position.set(240,-.3,-LONT+350);m.renderOrder=-9.5;m.visible=false;SC.add(m);return m})();
function suolo(a){if(suoP.userData.a===a){suoM.color.setRGB(bgM.uniforms.dusk.value.x,bgM.uniforms.dusk.value.y,bgM.uniforms.dusk.value.z);return}const i=img('a'+a);if(!i.ok)return;const M=MONDI[a],y=Math.ceil((M.g+.012)*i.naturalHeight),h=i.naturalHeight-y,c=mk(1024,512),x=c.getContext('2d');x.drawImage(i,0,y,i.naturalWidth,h,0,0,1024,512);
 // piu' chiaro e fuso col paesaggio in fondo
 suoM.map?.dispose();const t=suoM.map=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.wrapS=t.wrapT=T3.MirroredRepeatWrapping;t.repeat.set(6,2);t.anisotropy=8;suoM.needsUpdate=true;suoP.userData.a=a;suoP.visible=true}
