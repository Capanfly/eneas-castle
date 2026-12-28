// ---- Classi: progressi e schermate ----
const kAperte=s=>KPUNTI.filter(p=>me.kx[s]>=p).length,kLiv=id=>KLIV.filter(p=>(me.kl[id]||0)>=p).length;
const kMie=()=>me.ke.filter(Boolean).map(i=>({i,l:kLiv(i)}));
// l'avversario gioca con le stesse possibilita': stessi settori, stesso livello, classi pescate fra quelle gia' aperte da te
const kBot=()=>me.ke.map((i,s)=>i&&{i:CLASSI[s][rnd(kAperte(s))][0],l:kLiv(i)}).filter(Boolean);
function kFix(m,o){
 o.kx=[0,1,2].map(i=>int(m.kx?.[i],0,1e6));o.kl={};for(const id in KDI)if(m.kl?.[id])o.kl[id]=int(m.kl[id],0,1e6);
 o.ke=[0,1,2].map(s=>{const id=m.ke?m.ke[s]:CLASSI[s][0][0],c=Object.prototype.hasOwnProperty.call(KDI,id)&&KDI[id];return c&&c.s===s&&o.kx[s]>=KPUNTI[c.i]?id:''})
}
const kIco=(id,cl='')=>{const c=KDI[id];return '<span class="kico '+cl+'" style="--k:'+SETTORI[c.s].c+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+c.p+'"/></svg></span>'};
const kNum=x=>{const d=x<1?100:10;return String(Math.round(x*d+1e-6)/d).replace('.',',')};
const kDesc=(c,l)=>c.d.replace('#',kNum(Math.abs(kVal(c,l))*(c.k==='ini'?1:100)));
function kStriscia(){
 return '<h3>Classi</h3><div class="kslot">'+SETTORI.map((S,s)=>{const id=me.ke[s],c=KDI[id];return '<button data-a="classi" data-s="'+s+'" style="--k:'+S.c+'">'+(c?kIco(id):'<span class="kico vuoto"></span>')+'<span><small>'+S.n+'</small><b>'+(c?c.n:'Nessuna')+'</b>'+(c?'<i>Livello '+kLiv(id)+'</i>':'')+'</span></button>'}).join('')+'</div>'
}
function kPagina(s){
 s=int(s,0,2);const S=SETTORI[s],n=kAperte(s),x=me.kx[s],da=KPUNTI[n-1],a=KPUNTI[n];
 dlg('<div class="kpag" style="--k:'+S.c+'">'+head('Classi')+'<div class="row ktab">'+SETTORI.map((q,i)=>'<button data-a="classi" data-s="'+i+'" aria-pressed="'+(i===s)+'">'+q.n+'</button>').join('')+'</div><p class="dim">Una sola classe attiva per tipo. '+S.come+'</p><div class="pg"><span>'+(a?'Prossima: '+CLASSI[s][n][1]:'Tutte sbloccate')+'</span><b>'+(a?nf(x)+' / '+nf(a):nf(x)+' punti')+'</b><span class="bar"><i style="width:'+(a?100*(x-da)/(a-da):100)+'%"></i></span></div><div class="klista">'+CLASSI[s].map((q,i)=>{
  const c=KDI[q[0]],ap=i<n,l=kLiv(c.id),on=me.ke[s]===c.id,e=me.kl[c.id]||0,L=KLIV[l];
  return '<div class="kriga '+(on?'on':ap?'':'ch')+'">'+kIco(c.id)+'<div><b>'+c.n+'</b><p>'+kDesc(c,l)+'.</p>'+(ap?'<small>Livello '+l+(L?' · '+(L-e)+' esperienza al prossimo':' · massimo')+'</small>':'<small>Si sblocca a '+nf(KPUNTI[i])+' punti</small>')+'</div>'+(ap?'<button data-a="kusa" data-k="'+c.id+'" class="'+(on?'':'go')+'">'+(on?'Togli':'Usa')+'</button>':'')+'</div>'}).join('')+'</div></div>');
}
function kEsito(g,w,win){
 if(w.net||g.quit&&!win)return '';
 const stu=bonus(kMie()).stu,T=Math.min(1,g.t*DT/MATCH),pt=[100*(1-health(g,1-w.me))*(win?1:.6),100*health(g,w.me)*(win?1:.8),40*T+(win?60:0)].map(v=>Math.max(5,Math.round(v*stu)));
 const prima=[0,1,2].map(kAperte),lp=me.ke.map(i=>i?kLiv(i):0);pt.forEach((v,s)=>me.kx[s]+=v);
 for(const i of me.ke)if(i)me.kl[i]=(me.kl[i]||0)+Math.round((win?10:4)*stu);
 const nuove=[];[0,1,2].forEach(s=>{for(let i=prima[s];i<kAperte(s);i++)nuove.push(CLASSI[s][i][0])});const su=me.ke.filter((i,s)=>i&&kLiv(i)>lp[s]);
 return '<div class="kesito">'+SETTORI.map((S,s)=>'<span style="--k:'+S.c+'">'+S.n+' <b>+'+pt[s]+'</b></span>').join('')+'</div>'+(nuove.length?'<div class="new box knuove"><h3>'+(nuove.length>1?'Nuove classi':'Nuova classe')+'</h3>'+nuove.map(i=>'<div>'+kIco(i)+'<p><b>'+KDI[i].n+'</b><br>'+kDesc(KDI[i],1)+'.</p></div>').join('')+'<button data-a="classi" data-s="'+KDI[nuove[0]].s+'">Vedi le classi</button></div>':'')+(su.length?'<p class="ct"><b class="gr">'+su.map(i=>KDI[i].n+' sale al livello '+kLiv(i)).join(', ')+'!</b></p>':'')
}
