// ---- le armi si muovono: braccio e arma sono pezzi staccati che ruotano sul gomito ----
const MOSSE=__MOSSE__,MIM={},GRA=Math.PI/180;
function armaIm(id){const J=MOSSE[id];if(!J)return null;let i=MIM[id];if(!i){i=MIM[id]=new Image();i.src=risorsa('./truppe/mosse/'+id+'.webp');i.decoding='async'}return i.complete&&i.naturalWidth?i:null}
// -1 = arma caricata, 0 = riposo, 1 = colpo a segno
function braccio(d,g,u,r,age,dt){
 const pe=u.k==='gigante'?1.65:1;if(u.at>=0&&d.at0!==u.at){d.at0=u.at;d.a0=Math.min(d.arm||0,-.45);d.at1=0}
 const a=u.at>=0?age/pe:9;let x=0;
 if(a<.13)x=d.a0+(1-d.a0)*easeTime(a/.13);else if(a<.22)x=1;else if(a<.55)x=1-easeTime((a-.22)/.33);
 const c=!r&&u.cd>0&&u.cd<.32*pe&&u.at>=0?easeTime(1-u.cd/(.32*pe)):0;if(a>.3)x=x*(1-c)-c;
 d.arm=a<.22?x:(d.arm||0)+(x-(d.arm||0))*Math.min(1,dt*30);d.age=a
}
function pezziM(c,id,im,k,d,X,Y,b,h,dietro){
 const J=MOSSE[id],t=d.t,run=d.run||0,arm=d.arm??((d.hit||0)-(d.prep||0));
 for(const p of J.p){
  let q=arm;if(p.batte){const x=(t*(1.5+run*.5)+(p.batte<0?.5:0))%1;q=x<.14?-.4+1.4*easeTime(x/.14):x<.24?1:1-1.4*easeTime(Math.min(1,(x-.24)/.45))}
  else q+=run*(1-Math.min(1,Math.abs(arm)*2))*Math.sin((d.p||0)*tauR)*(k==='zappatore'?.45:.13);
  let g=q<0?-q*p.su:q*p.giu;g+=1.1*Math.sin(t*2.6+1);const sotto=p.dietro&&g<p.dietro;if(!!sotto!==dietro)continue;
  if(p.freccia&&d.age<.6)continue;
  const ox=X+p.o[0]/100*b,oy=Y+p.o[1]/100*h,tx=(q<0?-q*(p.ax||0):q*(p.x||0)),ty=q>0?q*(p.y||0):0;
  // scia della lama
  if(p.t&&arm>.05&&d.age<.34){const a0=p.su*.55,rx=(p.t[0]-p.o[0])/100*b,ry=(p.t[1]-p.o[1])/100*h,R=Math.hypot(rx,ry),th=Math.atan2(ry,rx),da=Math.max(a0,g-105),n=16,v=d.age<.2?1:1-(d.age-.2)/.14;
   c.save();c.translate(ox+tx,oy+ty);for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n+.002,A=th+(da+(g-da)*u0)*GRA,B=th+(da+(g-da)*u1)*GRA,w0=R*(1-.42*u0),w1=R*(1-.42*u1);c.beginPath();c.arc(0,0,R,A,B);c.lineTo(Math.cos(B)*w1,Math.sin(B)*w1);c.lineTo(Math.cos(A)*w0,Math.sin(A)*w0);c.closePath();c.globalAlpha=.8*u1*u1*v;c.fillStyle=k==='gigante'?'#ffd98a':'#eaf6ff';c.fill()}c.restore()}
  c.save();c.translate(ox+tx,oy+ty);c.rotate(g*GRA);c.translate(-ox,-oy);
  if(p.lama&&Math.abs(g)>5){const[x0,y0,x1,y1]=p.lama,ax=X+x0/100*b,ay=Y+y0/100*h,bx_=X+x1/100*b,by_=Y+y1/100*h,nx=-(by_-ay),ny=bx_-ax,l=Math.hypot(nx,ny),sx=nx/l,sy=ny/l,mx=(ax+bx_)/2+sx*3,my=(ay+by_)/2+sy*3;
   c.beginPath();c.moveTo(ax-sx*1.1,ay-sy*1.1);c.quadraticCurveTo(mx-sx*1.2,my-sy*1.2,bx_,by_);c.quadraticCurveTo(mx+sx*1.2,my+sy*1.2,ax+sx*1.3,ay+sy*1.3);c.closePath();c.fillStyle='#e8eef8';c.fill();c.strokeStyle='#141322';c.lineWidth=.7;c.stroke()}
  if(p.manico){const[x0,y0,x1,y1]=p.manico;c.lineCap='butt';for(const[w,f]of[[6.2,'#17111f'],[4.6,'#6b4630'],[1.4,'#96684a']]){c.beginPath();c.moveTo(X+x0/100*b,Y+y0/100*h);c.lineTo(X+x1/100*b,Y+y1/100*h);c.lineWidth=w;c.strokeStyle=f;c.stroke()}}
  const[r0,r1,r2,r3]=p.r,D=p.d;c.drawImage(im,r0,r1,r2,r3,X+D[0]*b,Y+D[1]*h,D[2]*b,D[3]*h);c.restore()
 }
}
