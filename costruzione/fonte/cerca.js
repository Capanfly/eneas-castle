// ---- ricerca dell'avversario: per ora guidato dal gioco, scelto vicino alla forza di chi gioca ----
const CE_N='luca marti giuly ale fede samu nico kevin sofi dani gabri mirko teo vale chiara leo eli andre vik jona tommy rick bea noemi max ivan lollo cris manu seba yuri aki hana ren mika kai zoe alex tom emma jules oscar milo nina'.split(' '),CE_P='dark el ilre xx mr shadow big super zio lady pro ninja real capitan just little ice fire king don'.split(' '),CE_C='volpe lupo drago corvo gatto ronin samurai fenice tigre falco panda bomba castello torre lama fumo tuono sakura kitsune oni'.split(' ');
const ceP=l=>l[rnd(l.length)],ceM=s=>s[0].toUpperCase()+s.slice(1);
function ceNome(){let n='';for(let i=0;i<20;i++){const a=ceP(CE_N),c=ceP(CE_C),p=ceP(CE_P),z=String(rnd(90)+10);n=ceP([()=>a+z,()=>ceM(a)+'_'+z,()=>ceM(p)+ceM(a),()=>ceM(c)+z,()=>a+'.'+c,()=>'x'+ceM(a)+'x',()=>ceM(c)+ceM(a),()=>a.toUpperCase()+z.slice(1),()=>ceM(a),()=>p+'_'+c,()=>ceM(c)+'Rosso',()=>a+a.at(-1)+a.at(-1)])();if(n.length<15&&n!==me.name&&!(me.av||[]).includes(n))break}return n}
// la forma: sale vincendo e scende perdendo, cosi' le sfide restano aperte senza regalare ne' rubare vittorie
function ceForma(w,win,tie,hp){if(!w.finto||tie)return;me.mf=Math.max(-1.3,Math.min(1.1,(me.mf||0)+(win?.16+(hp>.7?.12:0):-.24)))}
function ceAvversario(){
 const a=arenaOf(me.tr),io=mine(),media=(io.lv.reduce((x,y)=>x+y,0)/8*2+me.cl)/3,tl=Math.min(MAXL,1+me.tr/170),caso=(Math.random()+Math.random()-1)*.75,lv=media*.7+tl*.3+(me.mf||0)*.75+caso;
 const pool=CK.filter(k=>CARDS[k].a<=a),deck=mix(pool).slice(0,8);if(!deck.some(k=>CARDS[k].shot))deck[0]='palla';const L=()=>int(lv+Math.random(),1,MAXL),lvs=deck.map(L),cs=CASTLE.map((c,i)=>i).filter(i=>CASTLE[i].a<=a),cm=(l=>l.length?l:[me.cmd==='bruno'?'vela':'bruno'])(MK.filter(k=>CMD[k].a<=a&&k!==me.cmd));
 return{nome:ceNome(),tr:Math.max(0,Math.round(me.tr+(lv-media)*28+(Math.random()-.5)*44)),a,pl:{kl:kBot(),deck,lv:lvs,ev:lvs.map(l=>l>6?3:l>3?2:1),ce:lv>7?3:lv>4?2:1,cmd:cm[rnd(cm.length)],cs:cs[rnd(cs.length)],cl:L()},sk:Math.max(.15,Math.min(.95,.34+me.tr/1500+(me.mf||0)*.14+(Math.random()-.5)*.24))}
}
let CERCO=0;
function cerca(){
 if($('cerca'))return;closeD();const A=ceAvversario(),el=document.createElement('section'),mio=++CERCO,t0=performance.now(),r=Math.random(),att=r<.12?900+rnd(900):r<.82?2400+rnd(3600):6500+rnd(4500);
 el.id='cerca';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Ricerca avversario');const mt=art(me.cmd,cmE(me.cmd));
 el.innerHTML='<div class="cp io"><div class="cr"><img alt="" src="'+mt+'"></div><b>'+esc(me.name||'Tu')+'</b><small>'+nf(me.tr)+' trofei</small></div><div class="cm0"><h2 aria-live="polite">Cerco un avversario</h2><div class="cv0">VS</div><p class="fa"></p><button data-c="x">Annulla</button></div><div class="cp lui"><div class="cr"><div class="ru">'+[...MK,...MK].map(k=>'<img alt="" src="'+art(k,1)+'">').join('')+'</div></div><b>?</b><small>In cerca</small></div>';
 $('app').append(el);snd('tap');el.querySelector('[data-c]').focus({preventScroll:true});const fa=el.querySelector('.fa'),via=()=>{if(CERCO===mio)CERCO++;el.remove();removeEventListener('keydown',ts,true)},ts=e=>{if(e.key==='Escape'){e.stopPropagation();via()}};addEventListener('keydown',ts,true);
 el.onclick=e=>{e.stopPropagation();if(e.target.dataset.c){snd('tap');via()}};
 const giro=setInterval(()=>{if(CERCO!==mio||!el.isConnected)return clearInterval(giro);const s=(performance.now()-t0)/1e3,d=20+Math.floor(s/1.6)*15;fa.textContent=ARENAS[A.a].n+' · da '+nf(Math.max(0,me.tr-d))+' a '+nf(me.tr+d)+' trofei · '+Math.floor(s)+' s'},200);
 setTimeout(()=>{if(CERCO!==mio||!el.isConnected)return;clearInterval(giro);el.classList.add('trovato');const L=el.querySelector('.lui');L.querySelector('.cr').innerHTML='<img alt="" src="'+art(A.pl.cmd,A.pl.ce)+'">';L.querySelector('b').textContent=A.nome;L.querySelector('small').textContent=nf(A.tr)+' trofei';el.querySelector('h2').textContent='Avversario trovato';fa.textContent=ARENAS[A.a].n;el.querySelector('[data-c]').remove();snd('posa');snd('stacco',{v:.5});
  setTimeout(()=>{if(CERCO!==mio||!el.isConnected)return;me.av=[A.nome,...(me.av||[])].slice(0,14);begin({pl:[mine(),A.pl],seed:rnd(2e9),me:0,a:A.a,foe:A.nome,sk:A.sk,finto:1});setTimeout(via,120)},1500)},att)
}
// ogni tanto l'avversario saluta o reagisce, senza esagerare
function ceEmo(g){const E=W.em=W.em||{n:0,t:0,h:g.sd.map(s=>s.h)};if(E.n>3||g.t<E.t)return null;const a=E.h[0]-g.sd[0].h,b=E.h[1]-g.sd[1].h;if(a+b<g.sd[0].hm*.12)return null;E.h=g.sd.map(s=>s.h);E.t=g.t+260+rnd(300);if(Math.random()<.45)return null;E.n++;return['m',a>b?(Math.random()<.5?2:0):(Math.random()<.5?1:3)]}
