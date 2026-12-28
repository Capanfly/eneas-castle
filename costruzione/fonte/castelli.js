// ---- Un castello per ogni mondo: cambia solo l'aspetto, mai la forza ----
// s pietra, j fughe, l bordo chiaro, w legno, wl bordo legno, b travi, f ferro, fl finiture, v finestre, r tetto, r2 bordo tetto, q muratura, t forma del tetto, tt tinta della torre del comandante
const CASE=[
 {n:'Rocca dei Prati',s:'#b9b6a4',j:'#5e5a4c',l:'#e6e0c4',w:'#a9784a',wl:'#d9ae6c',b:'#6a4526',f:'#7d8a86',fl:'#c9a45a',v:'#ffc65a',r:'#dcae48',r2:'#a87828',t:'cono',tt:[1.02,1.04,.94]},
 {n:'Pagoda d\'Autunno',s:'#ecdcc0',j:'#a8885e',l:'#fff2d8',w:'#a83a26',wl:'#d8683c',b:'#5e1c14',f:'#5c3a34',fl:'#e8a848',v:'#ffe0a0',r:'#4a3a44',r2:'#c8842c',t:'pagoda',tt:[1.14,.96,.82]},
 {n:'Fortezza di Ghiaccio',s:'#a9bed6',j:'#5a7698',l:'#eef7ff',w:'#7f9cc0',wl:'#d2e8fa',b:'#4c6a92',f:'#7ec4ee',fl:'#dcf6ff',v:'#ffd890',r:'#eaf4ff',r2:'#8cb4dc',t:'guglia',tt:[.86,1.0,1.2]},
 {n:'Radice Antica',s:'#5e7468',j:'#26382e',l:'#7ea070',w:'#6a4c34',wl:'#94704a',b:'#38261a',f:'#3e6a60',fl:'#5ed8c0',v:'#7dffe0',r:'#3c8a5c',r2:'#22583c',t:'foglia',tt:[.72,.94,.82]},
 {n:'Fucina del Drago',s:'#4c4248',j:'#1c1418',l:'#6e5c5e',w:'#5c3630',wl:'#84483a',b:'#241416',f:'#38343e',fl:'#b0683c',v:'#ff8a2c',r:'#33262c',r2:'#d8501c',t:'corna',tt:[.66,.52,.54]},
 {n:'Palazzo dei Ciliegi',s:'#f2e4e4',j:'#c8a4a8',l:'#ffffff',w:'#eab8c4',wl:'#ffe0e6',b:'#c0808c',f:'#e8d4b4',fl:'#eebc50',v:'#ffe9a0',r:'#f08cac',r2:'#eebc50',t:'pagoda',tt:[1.22,1.08,1.1]},
 {n:'Casa delle Lanterne',s:'#c43a28',j:'#5a120e',l:'#ec6a44',w:'#2e2226',wl:'#5e4640',b:'#e0a040',f:'#241c26',fl:'#f0b850',v:'#ffc050',r:'#221c28',r2:'#f0b850',t:'pagoda',tt:[1.16,.72,.62]},
 {n:'Corte dei Coralli',s:'#6cb4a8',j:'#28645f',l:'#c0f0dc',w:'#4a9490',wl:'#94dccc',b:'#2a6a6c',f:'#3a7c8c',fl:'#fff0dc',v:'#fff2b0',r:'#ff8c94',r2:'#fff0dc',t:'conchiglia',tt:[.74,1.1,1.02]},
 {n:'Guglia di Cristallo',s:'#a888d0',j:'#583c8c',l:'#e4d0ff',w:'#8460b8',wl:'#c8a4f0',b:'#5c3c94',f:'#c4dcff',fl:'#ffffff',v:'#ffd0fa',r:'#dcc4ff',r2:'#8ce0ff',t:'cristallo',tt:[1.0,.86,1.24]},
 {n:'Trono d\'Ossa',s:'#5a6080',j:'#242840',l:'#8890b0',w:'#4a4c68',wl:'#747a9c',b:'#e4dcc8',f:'#3c4460',fl:'#e4dcc8',v:'#78e4ff',r:'#e4dcc8',r2:'#54607c',t:'corna',tt:[.78,.84,1.08]},
 {n:'Torre delle Ore',s:'#eeeaf0',j:'#b4a88c',l:'#ffffff',w:'#d8b45c',wl:'#ffe49c',b:'#9c742c',f:'#e0a838',fl:'#fff0b0',v:'#fff0b0',r:'#f0b83c',r2:'#fff2c4',t:'cupola',tt:[1.2,1.12,.98]},
 {n:'Rocca della Vampa',s:'#2e2840',j:'#0c0814',l:'#5c4c84',w:'#3a2038',wl:'#80406c',b:'#eab444',f:'#1e2440',fl:'#ffd060',v:'#ffd870',r:'#eab444',r2:'#fff0a0',t:'fiamma',tt:[.66,.58,.86]}];
const caso=(i,j,n)=>{const v=Math.sin(i*127.1+j*311.7+n*74.7)*43758.5453;return v-Math.floor(v)},viva=(c,k)=>LU[c+k]||=(()=>{const x=col(c).clone();x.multiplyScalar(k);if(k>1.3)LUX.add(x);return x})(),LU={},LUX=new Set();
// i pezzi di un blocco: x, y, z, larghezza, altezza, spessore, colore, giro
function mattoni(h,t,i,j,dt,cima,foe,rotto,fuoco){
 const C=CASE[h]||CASE[0],P=[],p=(...a)=>P.push(a),wood=t==='w',iron=t==='i',end=i===0||i===4,z=end?10:8,a=caso(i,j,1),b=caso(i,j,2),d=caso(i,j,3);
 const face=fuoco?'#693631':rotto>.72?'#5c5260':iron?C.f:wood?C.w:C.s,luce=wood?C.wl:iron?C.fl:C.l;
 p(0,0,z-11,13.94,13.98,21,C.j);
 if(h===1&&!wood&&!iron){ // pannelli di carta con telaio
  p(0,0,z,13.5,13.6,1.3,face);for(const q of[-6.3,6.3])p(q,0,z+.8,1.1,14,.5,C.w);for(const q of[-6.4,0,6.4])p(0,q,z+.8,13.6,.8,.5,C.w)
 }else if(iron&&(h===2||h===8)){ // ghiaccio e cristallo: lastre sfaccettate
  p(0,0,z,13.55,13.6,1.3,face);p(-2.4,1,z+.8,3.4,15,.4,luce,.5);p(3.6,-1,z+.8,1.2,13,.4,'#ffffff',.5);p(0,6.6,z+.9,13.5,.6,.4,'#ffffff')
 }else for(let n=0;n<3;n++){
  const dy=n*4.55-4.55,k=wood?0:(j+n)%2?3:-3;
  p(0,dy,z,13.55,4.23,1.3,face);if(!wood)p(k,dy,z+.75,.44,4.2,.3,C.j);p(0,dy+1.85,z+.76,13.4,.42,.3,luce)
 }
 if(wood&&h!==10){p(0,0,z+1,1.75,16,1.4,C.b,i%2?.74:-.74);p(0,0,z+1.8,.7,16,.25,h===6||h===11||h===9?'#fff4d0':C.wl,i%2?.74:-.74)}
 if(iron)for(const q of[-1,1])p(q*5.2,0,z+1,1.2,14,1,C.fl);
 const fin=j%2===1&&end||j===3&&!end;
 if(fin){p(0,.1,z+2,4.6,8.2,2,C.b);p(0,.3,z+3.1,2.8,6.4,1,viva(C.v,1.55));p(0,.3,z+4,.5,6.4,.45,C.b);p(0,-4.3,z+3,5.6,.9,2,C.l)}
 // il segno di ogni mondo
 const R=!fin&&rotto<.6;
 if(h===0){if(a>.5)for(let n=0;n<4;n++)p(-5+caso(i,j,n+5)*10,-5+n*3.2,z+1.6,3.4,2.6,.8,n%2?'#4f8f3c':'#6cae48',n);if(a>.72)p(-3+b*6,2,z+2.4,1.3,1.3,.5,'#ffffff',.78)}
 if(h===1&&R&&a>.55)for(let n=0;n<3;n++)p(-4+caso(i,j,n+5)*8,-4+n*3.6,z+1.8,1.9,1.9,.5,n%2?'#e8641c':'#d02c1c',n+.4);
 if(h===2){if(a>.35)p(0,6.6,z+1.6,13.9,1.5+b*1.6,1.8,'#f8fcff');if(a>.5)for(let n=0;n<4;n++)p(-5+n*3.4,4.6-caso(i,j,n+5)*1.4,z+1.7,.8,3.4,.8,'#d4f0ff')}
 if(h===3){if(a>.3)p(0,6.4,z+1.5,13.9,1.8+b,1.4,'#6a9c48');if(R&&d>.55)for(let n=0;n<2;n++){const x=-3+n*5.4*b,y=-4+n*3;p(x,y,z+2,.8,2.6,.8,'#cfeee0');p(x,y+1.6,z+2.5,3.2,1.2,1,viva('#4ff0d4',1.5))}}
 if(h===4&&R&&a>.45){p(-1,1,z+1.7,.9,8,.4,viva('#ff6a18',1.7),.5);p(1.6,-3.4,z+1.7,.8,5,.4,viva('#ff9a30',1.7),-.7);p(2.6,3.4,z+1.7,.6,4,.4,viva('#ff6a18',1.7),-1.1)}
 if(h===5){if(R&&a>.5){p(-1,0,z+1.7,.5,11,.3,'#eebc50',.6);p(2.4,1.4,z+1.7,.4,6,.3,'#eebc50',-.5)}if(b>.55)for(let n=0;n<4;n++)p(-5+caso(i,j,n+5)*10,3+caso(i,j,n+9)*4,z+2.2,2,2,.5,n%2?'#ff9cc0':'#ffd4e2',n)}
 if(h===6){p(0,6.6,z+1.4,13.9,.9,1,C.fl);if(R&&a>.42){p(0,4.4,z+2,.4,3,.4,'#2a1a18');p(0,-.4,z+2.4,5,6.4,1.6,viva('#ff9a34',1.55));for(const q of[-3.6,2.8])p(0,q,z+3.2,5.6,.9,.6,'#2a1a18');p(0,-.4,z+3.4,1.6,5.4,.3,viva('#ffe08a',1.5))}}
 if(h===7&&R){if(a>.45){const x=-2+b*4;p(x,-2,z+2,1.3,8,1,'#ff7c8c');p(x-1.9,.6,z+2,1,5,1,'#ff9caa',.7);p(x+1.9,1,z+2,1,5,1,'#ff9caa',-.7)}else if(d>.5)p(0,0,z+2.2,2.8,2.8,1.4,'#fff6ea',.78)}
 if(h===8&&R&&a>.4){p(-2,-1,z+2,2.2,9,1.4,'#f0dcff',.35);p(1.8,-2.6,z+2.4,1.7,7,1.2,'#a8e6ff',-.4);p(-2.4,-.6,z+3,.6,7,.3,'#ffffff',.35)}
 if(h===9&&R){if(a>.4)for(let n=0;n<3;n++){p(-2.6,4-n*4,z+2,5.6,1.2,1,'#ece4d0',.35);p(2.6,4-n*4,z+2,5.6,1.2,1,'#ece4d0',-.35)}else if(d>.6)p(0,0,z+1.7,.8,9,.4,viva('#4ac8ff',1.5),.6)}
 if(h===10&&R&&(a>.45||wood)){const r=wood?5:3.6;for(let n=0;n<4;n++)p(0,0,z+1.8,r*2.2,1.5,.8,'#b07c20',n*.785+.2);for(let n=0;n<4;n++)p(0,0,z+2.4,r*1.36,r*.56,.6,'#f0bc44',n*.785);p(0,0,z+3,2.2,2.2,.5,'#fff4c8',.78)}
 if(h===11){p(0,6.7,z+1.2,13.9,.6,.8,'#eab444');if(R&&a>.3){const k=viva(i<2||i===2&&j%2?'#3f9cff':'#ff4a24',1.8);p(-1.6,1.4,z+1.7,.8,8,.4,k,.55);p(1.6,-2,z+1.7,.7,7,.4,k,-.6);p(3.4,3.6,z+1.7,.5,4,.4,viva('#ffc040',1.6),-1)}}
 if(rotto>.27){p(-1,3,z+4,.86,6,.4,'#17111f',.55);p(-1,-1.7,z+4,1.05,5,.4,'#17111f',-.54)}
 if(cima){
  const band=foe?'#d43450':'#2468d8',cap=foe?'#ff8a68':'#74d0ff';
  p(0,5,z+1,14.2,3.8,5,band);p(0,6.6,z+3.6,14.2,.8,.5,'#ffca73');for(const q of[-1,1]){p(q*4.6,8.2,z+1,4.4,4.6,5,C.s);p(q*4.6,10.3,z+1.2,4.7,.8,5,h===2?'#ffffff':C.l)}
  if(!end){p(0,-1,z+4.6,6.4,10,1,band);p(0,-1,z+5.4,3.2,3.2,.65,'#ffdf89',.785);p(0,3,z+5.4,6.4,.6,.7,cap)}
 }
 return P
}
function keep3(g,S,foe,V,now,L){
 const lato=foe?-1:1,ruin=WINT>=0&&g.win===1-S.s&&!g.quit?now-WINT:-1,h=g.pl[S.s].ct||0;
 for(let i=0;i<5;i++){const list=S.col[i];for(let j=0;j<list.length;j++){
  const b=list[j],x=X_(cx(S.s,i)),core=b.t==='H',loss=core?0:1-b.hp/b.max,fall=ruin<0?0:Math.max(0,ruin-.07*i-.024*j),y=((b._renderY??b.y)+.5)*CELL-118*fall*fall;
  if(y<-8)continue;const ox=lato*fall*fall*(i-2)*7,giro=fall*(i-2)*.24;
  if(core){put3(brickBatch,x+ox,y,-10,13.94,13.98,21,'#1c1426',giro,0);continue}
  // i pezzi si rifanno solo quando il blocco cambia
  const r=b.y,k=(j===list.length-1?1:0)+(b.f>0?2:0)+(loss>.72?12:loss>.6?8:loss>.27?4:0)+(foe?16:0)+r*32;
  if(b._k!==k||b._h!==h){b._k=k;b._h=h;b._p=mattoni(h,b.t,i,Math.round(r),0,j===list.length-1,foe,loss,b.f>0)}
  for(const q of b._p)put3(brickBatch,x+ox+(foe?-q[0]:q[0]),y+q[1],q[2],q[3],q[4],q[5],q[6],(foe?-1:1)*(q[7]||0)+giro,0)
 }}
}
// la torre: stesso corpo, tetto del suo mondo, bandiera della squadra
function guglie(h,foe){
 const C=CASE[h]||CASE[0],[a,b]=TEAM[foe?1:0],L=[[cy(6.4,7.2,13,16),C.s,0,6.5,0],[cy(7.9,7.2,2.6,16),C.l,0,13.6,0],[cy(7.4,7.7,1.3,16),b,0,.7,0],[cy(7.5,7.5,.8,16),a,0,12,0],[bx(3.8,5.6,1.4),C.b,0,7.2,6.3],[bx(2.5,4.4,1.6),C.v,0,7.1,6.6],[bx(.4,4.4,1.8),C.b,0,7.1,6.7]];let top=26;
 for(let n=0;n<10;n++){const q=n*Math.PI/5;L.push([bx(1.8,2.2,1.6),C.l,7.1*Math.sin(q),15.4,7.1*Math.cos(q),0,q])}
 const T=C.t,q4=Math.PI/4;
 if(T==='cono'){L.push([cn(8.8,11,16),C.r,0,20.6,0],[cy(9,9,.9,16),C.r2,0,15.3,0],[cy(6.2,6.2,.5,16),C.r2,0,18.6,0],[cy(3.6,3.6,.5,16),C.r2,0,22,0]);for(let n=0;n<5;n++)L.push([sp(.9,6),n%2?'#fff':'#ffe9a0',7.4*Math.sin(n*1.3),15.9,7.4*Math.cos(n*1.3)])}
 if(T==='pagoda'){for(const[y,r]of[[16.6,11.5],[21.4,8.6]]){L.push([cn(r,4.4,4),C.r,0,y+1,0,0,q4],[cy(r*1.02,r*1.02,.7,4),C.r2,0,y-1.3,0,0,q4]);for(const s of[-1,1])L.push([bx(2.8,.8,1),C.r2,s*r*.76,y-.6,r*.7,0,0,s*.6])}L.push([bx(6,3,6),C.s,0,19.3,0],[cy(.5,.5,5,6),C.r2,0,25,0]);top=27}
 if(T==='guglia'){L.push([cn(8.4,15,8),C.r2,0,22.4,0],[cn(8.7,7,8),C.r,0,19,0],[cn(3.4,5,8),C.r,0,27.4,0]);for(let n=0;n<9;n++)L.push([cn(.7,3.4,5),'#d4f0ff',8.2*Math.sin(n*.7),13.6,8.2*Math.cos(n*.7),Math.PI]);top=30}
 if(T==='foglia'){for(const[y,r,c]of[[17.4,10.4,C.r2],[20,8.2,C.r],[22.8,5.6,'#58b878']])L.push([cn(r,5.4,7),c,0,y,0,0,y]);for(const s of[-1,1])L.push([cy(.5,.5,3,6),'#dff6ea',s*6.4,16.4,5],[cn(2.2,1.7,9),'#5ff4d8',s*6.4,18.4,5]);top=26}
 if(T==='corna'){L.push([cn(7.6,12,8),C.r2===undefined?C.r:h===9?'#54607c':C.r,0,21,0],[cy(8.4,8.4,1.1,8),h===9?C.r:C.r2,0,15.4,0]);for(let n=0;n<6;n++){const q=n*Math.PI/3;L.push([cn(1.6,9,6),h===9?C.r:n%2?C.r2:'#5a4048',8.2*Math.sin(q),19,8.2*Math.cos(q),.24*Math.cos(q),0,-.24*Math.sin(q)])}top=27}
 if(T==='conchiglia'){L.push([sp(7.6,14),C.r,0,16.8,0,0,0,0,[1,1.05,1]]);for(let n=0;n<8;n++)L.push([cn(1.2,9,5),C.r2,5.6*Math.sin(n*.785),19.4,5.6*Math.cos(n*.785),-.55*Math.cos(n*.785),0,.55*Math.sin(n*.785)]);L.push([sp(1.9,10),'#ffffff',0,25.6,0]);top=27}
 if(T==='cristallo'){L.push([oc(6.6),C.r,0,21,0,0,.4,0,[.86,1.6,.86]]);for(const[x,z,k,c]of[[-5,3,.5,'#a8e6ff'],[5,3,.55,'#ffc4f4'],[0,-5,.5,'#a8e6ff'],[2,6,.34,'#ffffff']])L.push([oc(6.6*k),c,x,17.6,z,0,k*4,-x*.05,[.8,1.7,.8]]);top=31}
 if(T==='cupola'){L.push([sp(7.6,16),C.r,0,16.4,0],[cy(8.4,8.4,1.2,16),C.r2,0,15.6,0],[cy(1.9,2.3,2.6,10),C.r2,0,24.6,0],[cn(2.2,3,10),C.r,0,27.2,0],[cy(3.4,3.4,.7,16),'#fffdf4',0,19.6,6.6,1.1],[bx(.5,2.6,.5),'#50381c',0,20.4,7.2,-.4]);for(let n=0;n<8;n++)L.push([bx(.7,7,.7),C.r2,6.6*Math.sin(n*.785),19.4,6.6*Math.cos(n*.785),-.6*Math.cos(n*.785),0,.6*Math.sin(n*.785)]);top=28}
 if(T==='fiamma'){L.push([sp(6.4,12),C.r,0,18.4,0],[cn(5.6,13,9),C.r,0,24.6,0],[cy(8.4,8.4,1,16),C.r2,0,15.4,0],[cn(2.6,9,7),'#fff0a0',0,23,4]);for(let n=0;n<6;n++){const q=n*Math.PI/3+.5;L.push([cn(1.9,8.4,6),n%2?'#3f9cff':'#ff4a24',6.6*Math.sin(q),19.4,6.6*Math.cos(q),.2*Math.cos(q),0,-.2*Math.sin(q)])}top=31}
 L.push([cy(.3,.3,7,6),'#6c4a30',0,top+2,0],[bx(5.6,3.2,.4),a,2.9,top+4,0],[sp(.7,6),'#ffd86a',0,top+5.7,0]);
 return L
}
function spire(foe,cs,h){const m=new T3.Mesh(fuse(guglie(h||0,foe)),M);m.scale.setScalar(1.48+(cs||0)*.07);m.castShadow=true;m.userData.tower=true;return m}
// ritratto del castello per la pagina e per la strada delle arene
function ritratto(h,cs=0){
 const k='casa'+h+'_'+cs;if(IC[k])return IC[k];if(!R3)return IC[k]=ritratto2(h,cs);
 const fu=cutC('vampa_blu'),ma=cutC('maschera');if(!fu||!ma){later();return mk(480,520)}
 const G=new T3.Group(),m=CASTLE[cs].m,n=m.length,N=[];
 m.forEach((l,r)=>[...l].forEach((ch,x)=>{const y=n-1-r,X=(x-2)*CELL,Y=(y+.5)*CELL;
  if(ch==='T'){const t=spire(0,cs,h);t.castShadow=false;t.position.set(X,y*CELL,7);G.add(t)}
  else if(ch==='H')N.push([X,Y,-10,13.94,13.98,21,'#1c1426',0]);
  else if(MAT[ch])for(const q of mattoni(h,ch,x,y,0,!r||!MAT[m[r-1][x]],0,0,0))N.push([X+q[0],Y+q[1],...q.slice(2)])}));
 const B=new T3.InstancedMesh(bx(1,1,1),brickBatch.material,N.length);B.frustumCulled=false;N.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.scale.set(q[3],q[4],q[5]);O.rotation.set(0,0,q[7]||0);O.updateMatrix();B.setMatrixAt(i,O.matrix);B.setColorAt(i,typeof q[6]==='string'?col(q[6]):q[6])});
 const sag=new T3.Mesh(bx(72,(n+(m[0].includes('T')?2.6:1))*CELL,20),new T3.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));sag.position.set(0,(n+(m[0].includes('T')?2.6:1))*CELL/2,0);G.add(sag,B);
 // si inquadra sulla sagoma: i mattoni a gruppi non hanno misure proprie
 const W0=480,H0=520,c=shoot(G,W0,H0,0,.1);SW=0;B.dispose();G.traverse(o=>{if(o.userData.tower)o.geometry.dispose()});
 const g=c.getContext('2d'),alt=(n+(m[0].includes('T')?2.6:1))*CELL,u=H0/(2*Math.max(alt,72*H0/W0)*.54),x0=W0/2-.5*CELL*u,y0=H0/2+alt/2*u;
 g.drawImage(fu,0,0,fu.width/4,fu.height/4,x0-19*u,y0-37*u,38*u,38*u);g.drawImage(ma,0,0,ma.width/2,ma.height/2,x0-10.5*u,y0-24*u,21*u,21*u);
 return IC[k]=c
}
function piatto(c,q){c.save();c.translate(q[0],-q[1]);if(q[7])c.rotate(-q[7]);c.fillStyle=typeof q[6]==='string'?q[6]:'#'+q[6].clone().convertLinearToSRGB().getHexString();c.fillRect(-q[3]/2,-q[4]/2,q[3],q[4]);c.restore()}
function tetto2(c,h,foe){const C=CASE[h]||CASE[0],T=TEAM[foe?1:0],k=1.5;c.save();c.scale(k,-k);const r=(x,y,w,z,f)=>{c.fillStyle=f;c.fillRect(x-w/2,y,w,z)},t=(w,y,z,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(-w,y);c.lineTo(w,y);c.lineTo(0,y+z);c.fill()};
 r(0,0,13.4,13,C.s);r(3.6,0,5,13,C.j+'55');r(0,12.4,15.6,2.6,C.l);r(0,11.4,14.4,1,T[0]);r(0,4,3.8,6,C.b);r(0,4.6,2.4,4.6,C.v);
 if(C.t==='pagoda'){t(11.5,15,5,C.r);t(8.6,19.6,5,C.r);r(0,15,23,.8,C.r2);r(0,19.6,17,.8,C.r2)}else if(C.t==='cupola'||C.t==='conchiglia'){c.fillStyle=C.r;c.beginPath();c.arc(0,15,7.8,0,Math.PI);c.fill();t(2,22,5,C.r2)}else{t(8.8,15,C.t==='cono'||C.t==='foglia'?11:15,C.r);r(0,15,17.6,.9,C.r2)}
 r(0,26,.6,7,'#6c4a30');r(3,30,5.6,3.2,T[0]);c.restore()}
function ritratto2(h,cs){const c=mk(480,520),g=c.getContext('2d'),m=CASTLE[cs].m,n=m.length,u=520/((n+2.8)*CELL);g.translate(240,518);g.scale(u,u);
 m.forEach((l,r)=>[...l].forEach((ch,x)=>{if(ch!=='T')return;g.save();g.translate((x-2)*CELL,-(n-1-r)*CELL);tetto2(g,h,0);g.restore()}));
 m.forEach((l,r)=>[...l].forEach((ch,x)=>{const y=n-1-r;g.save();g.translate((x-2)*CELL,-(y+.5)*CELL);if(ch==='H')piatto(g,[0,0,0,14,14,1,'#1c1426']);else if(MAT[ch])mattoni(h,ch,x,y,0,!r||!MAT[m[r-1][x]],0,0,0).sort((a,b)=>a[2]+a[5]/2-b[2]-b[5]/2).forEach(q=>piatto(g,q));g.restore()}));
 const f=cutC('vampa_blu'),k=cutC('maschera');if(f&&k){g.drawImage(f,0,0,f.width/4,f.height/4,-26,-37,38,38);g.drawImage(k,0,0,k.width/2,k.height/2,-17.5,-24,21,21)}return c}
function liteFort(c,g,S,blue,t){
 const h=g.pl[S.s].ct||0,post=cutC('torretta'+(g.pl[S.s].cs||0),!blue),fire=cutC(blue?'vampa_blu':'vampa_fuoco');if(!post||!fire)return false;
 c.save();if(!blue){c.translate(WW,0);c.scale(-1,1)}castShadow(c,44,0,59,.86);
 for(const a of S.tw)if(a.hp>0){c.save();c.translate(X0+(a.c+.5)*14,-14*a.y);tetto2(c,h,!blue);c.restore()}
 for(let i=0;i<5;i++)S.col[i].forEach((b,j,l)=>{c.save();c.translate(X0+14*(i+.5),-14*(b.y+.5));if(b.t==='H')piatto(c,[0,0,0,14,14,1,'#1c1426']);else{const r=1-b.hp/b.max,k=(j===l.length-1?1:0)+(b.f>0?2:0)+(r>.72?12:r>.6?8:r>.27?4:0);if(b._k2!==k){b._k2=k;b._p2=mattoni(h,b.t,i,Math.round(b.y),0,j===l.length-1,!blue,r,b.f>0).sort((x,y)=>x[2]+x[5]/2-y[2]-y[5]/2)}b._p2.forEach(q=>piatto(c,q))}c.restore()});
 const f=Math.floor(t*13)%16,w=fire.width/4,z=fire.height/4;c.drawImage(fire,f%4*w,(f>>2)*z,w,z,X0+7.7,-38.5,40.6,40.6);c.drawImage(post,75.2,-61.4,57.6,66.8);c.restore();return true
}
// ---- progressione: il mondo regala il castello e alza il tetto delle mura, le monete le rinforzano ----
const MURA=14,muraMax=(a=top_())=>Math.min(MURA,3+a),ctMio=()=>me.ct<0||me.ct===undefined?top_():Math.min(me.ct,top_());
const MLc=l=>l<=10?ML(l):ML(10)*(1+.03*(l-10)); // dopo il livello 10 si cresce piano: nessuno diventa imbattibile
let vetrina=-1;
function castle(){
 const a=top_(),mio=ctMio(),v=vetrina<0?mio:vetrina,L=me.cl+1,cap=muraMax(),C=CASE[v],A=ARENAS[v],ok=v<=a,pieno=me.cl>=MURA,fermo=!pieno&&me.cl>=cap,n=pieno?0:MLc(L)/MLc(me.cl)*100-100;
 page('castle','Il tuo castello',`<div class="cas"><div class="casv ${ok?'':'ch'}" style="background-image:linear-gradient(#0000 55%,#06070de0),url(${img('t'+v).src})"><canvas data-casa="${v}"></canvas><div><small>Mondo ${v+1} · ${A.n}</small><h3>${C.n}</h3></div></div>
 <div class="casd"><div class="casm box"><h3>Mura di livello ${me.cl}</h3><div class="tacche" aria-label="Livello ${me.cl} su ${MURA}">${Array(MURA).fill(0).map((_,i)=>`<i class="${i<me.cl?'si':i<cap?'':'no'}"></i>`).join('')}</div><p class="dim">${pieno?'Hai le mura più forti del gioco.':fermo?`Per salire ancora conquista <b class="y">${ARENAS[me.cl-2]?.n||''}</b>.`:`Il prossimo livello dà il ${Math.round(n)}% in più a blocchi, torri, Vampa e comandante.`}</p>${pieno?'':fermo?'<button disabled>Mura bloccate</button>':`<button class="ok" data-a="wup" ${me.g>=CGOLD[L]?'':'disabled'}>Rinforza: ${nf(CGOLD[L])} monete</button>`}</div>
 ${ok?v===mio?'<p class="casu">È il castello che usi adesso</p>':`<button class="go" data-a="casa" data-i="${v}">Usa questo castello</button>`:`<p class="casu no">Lo vinci arrivando a ${nf(A.t)} trofei. Te ne mancano ${nf(Math.max(0,A.t-me.tr))}.</p>`}</div></div>
 <div class="casr" id="casr">${CASE.map((c,i)=>`<button data-a="vetrina" data-i="${i}" aria-pressed="${i===v}" class="${i>a?'ch':''}" aria-label="${esc(c.n)}${i>a?', da conquistare':''}" style="background-image:url(${img('t'+i).src})"><canvas data-casa="${i}"></canvas><small>${i===mio?'In uso':i>a?nf(ARENAS[i].t)+' trofei':c.n}</small></button>`).join('')}</div>
 <h3>Forma delle mura</h3><p class="dim">Cambia dove stanno i blocchi e le torri. Va bene con qualsiasi castello.</p><div class="cg">${CASTLE.map((c,i)=>`<button class="cs" data-a="shape" data-i="${i}" aria-pressed="${me.cs===i}" ${c.a>a?'disabled':''}><canvas data-casa="${mio}" data-f="${i}"></canvas><span>${c.n}</span>${c.a>a?`<small>Arena ${c.a+1}</small>`:''}</button>`).join('')}</div>
 <h3>Comandante</h3><div class="cgd">${MK.map(thumbC).join('')}</div>`);
 const r=$('casr'),b=r?.children[v];if(b)r.scrollLeft=b.offsetLeft-r.clientWidth/2+b.clientWidth/2
}
// i ritratti si preparano uno per volta: la pagina si apre subito
let codaR=[];
function ritratti(root){root.querySelectorAll('canvas[data-casa]').forEach(c=>{const h=+c.dataset.casa,f=c.dataset.f===undefined?me.cs:+c.dataset.f,i=IC['casa'+h+'_'+f];c.width=480;c.height=520;if(i)c.getContext('2d').drawImage(i,0,0);else codaR.push([c,h,f])});if(codaR.length&&!codaR.t)codaR.t=setTimeout(giraR,30)}
function giraR(){const q=codaR.shift();if(q&&q[0].isConnected){const i=ritratto(q[1],q[2]),k='casa'+q[1]+'_'+q[2];if(IC[k])q[0].getContext('2d').drawImage(i,0,0);else codaR.push(q)}codaR=codaR.filter(q=>q[0].isConnected);codaR.t=codaR.length?setTimeout(giraR,IC.maschera?40:90):0}
