// ---- La guida: spiega tutto il gioco. I numeri vengono dalle regole vere, al livello di chi gioca ----
const GU_T=['Battaglia','Comandanti','Carte','Castello','Crescere'];
const guB=(t,x)=>'<div class="gub"><h3>'+t+'</h3><p>'+x+'</p></div>',guN=x=>nf(Math.round(x));
// cosa fa ogni colpo finale: [bersaglio, spiegazione, quando usarlo]
const GU_Z={
 bruno:m=>['Danno a castello e truppe','Danneggia le due file più basse del castello nemico, '+guN(52*m)+' a blocco, e quello che sta sopra può crollare. Toglie '+guN(52*m)+' anche a tutte le truppe nemiche e le blocca per 3 secondi.','Usalo quando le mura in basso sono già rovinate.'],
 vela:m=>['Danno alle truppe','Toglie '+guN(330*m)+' a tutte le truppe nemiche in campo, anche a quelle che volano. Non tocca il castello.','Usalo quando il campo è pieno di nemici.'],
 cenere:()=>['Danno al castello','Incendia 10 blocchi a caso del castello nemico per 12 secondi. Il legno brucia in fretta, la pietra meno, il ferro pochissimo. Il fuoco può passare ai blocchi di legno vicini.','Usalo presto: il fuoco ha bisogno di tempo.'],
 nix:m=>['Danno alle truppe e protezione','Toglie '+guN(150*m)+' a tutte le truppe nemiche. Le tue recuperano il 40% della vita, si liberano dal gelo e per 5 secondi nessuno può ferirle.','Usalo in mezzo alla mischia, quando le tue truppe avanzano verso il castello nemico.'],
 ondina:m=>['Danno alle truppe e cura','Un’onda toglie '+guN(100*m)+' a tutte le truppe nemiche e le spinge indietro. Le tue truppe tornano a vita piena e la tua Vampa recupera il 24%.','Usalo quando i nemici sono sotto il tuo castello e la Vampa è in pericolo.']};
const GU_P=[
 ()=>guB('Come si vince','Spegni la <b>Vampa</b>, la fiamma dentro il castello nemico. Se dopo '+MATCH/60+' minuti sono accese tutte e due, vince chi ha il castello messo meglio: la Vampa conta per il 60%, le mura per il 40%.')
  +guB('Truppe','Trascina la carta sulla tua metà del campo. Le truppe camminano e combattono da sole.')
  +guB('Tiri','Scegli una carta di tiro, premi sul campo, trascina all’indietro come una fionda e rilascia. Se rompi i blocchi in basso, quelli sopra crollano.')
  +guB('Energia','Ogni carta costa energia: è il numero nell’angolo. Parti da 5 e arrivi al massimo a 10. Si ricarica da sola, al doppio della velocità nell’ultimo minuto.')
  +guB('La mano','Il mazzo ha 8 carte e ne hai in mano 4. Quando ne giochi una, al suo posto arriva la prossima.')
  +guB('Il comandante cresce','Parte dallo stadio 1. Sale quando rompi blocchi, colpisci la Vampa e sconfiggi truppe. Ogni salto ti dà 2 di energia. Chi sale per primo costringe l’altro a fare il doppio della fatica.')
  +guB('Colpo finale','Allo stadio 3 sulla carta del comandante compare «COLPO FINALE». Toccala. Puoi usarlo <b>una volta sola per partita</b>.'),
 ()=>'<p class="dim">Ogni comandante ha un colpo finale diverso. Lo usi una volta per partita, allo stadio 3. I danni sono quelli del tuo livello di mura, il '+me.cl+'.</p>'+MK.map(k=>{const z=GU_Z[k](ML(me.cl)),C=CMD[k];return '<div class="guc" style="--k:'+AST[k][2]+'"><img alt="" src="'+art(k,3)+'"><div><h3>'+C.n+' · '+C.z+'</h3><b class="gut">'+z[0]+'</b><p>'+z[1]+'</p><p class="dim">'+z[2]+(ownC(k)?'':' Si sblocca nell’arena '+(C.a+1)+'.')+'</p></div></div>'}).join(''),
 ()=>'<p class="dim">Le <b>truppe</b> camminano verso il castello nemico, i <b>tiri</b> si lanciano con la fionda. Tocca una carta per vederla da vicino.</p><div class="gug">'+CK.slice().sort((a,b)=>CARDS[a].a-CARDS[b].a).map(k=>{const K=CARDS[k],c=me.c[k],m=c?ML(c.l+(c.e||1)-1):1,l=[K.num>1?K.num+' truppe':'',K.hp?'vita '+guN(K.hp*m):'',K.dmg?'danno '+guN(K.dmg*m):'',K.r>30&&!K.shot?'colpisce da lontano':'',K.air&&!K.fly?'colpisce chi vola':''].filter(Boolean).join(', ');
  return '<button class="guk" data-a="'+(c?'card':'museum')+'" data-s="1" data-k="'+k+'"><i>'+K.c+'</i><img alt="" src="'+art(k,stg(k)||1)+'"><span><b>'+K.n+'</b><small>'+(K.shot?'Tiro':K.self?'Riparazione':'Truppa')+(c?'':' · '+(K.a>top_()?'arena '+(K.a+1):'nelle buste'))+'</small><em>'+K.d+'.'+(l?' '+l[0].toUpperCase()+l.slice(1)+'.':'')+'</em></span></button>'}).join('')+'</div>',
 ()=>guB('La Vampa','È il cuore del castello. Se si spegne, hai perso. Le mura la proteggono.')
  +guB('I blocchi','Il <b>legno</b> è debole e brucia in fretta. La <b>pietra</b> resiste il doppio. Il <b>ferro</b> è il più duro e quasi non brucia.')
  +guB('I crolli','Quando un blocco si rompe, quelli sopra cadono e si rovinano. Conviene mirare in basso.')
  +guB('Le torrette','Tirano da sole alle truppe che si avvicinano. Il gelo le ferma, i tiri le distruggono.')
  +guB('Forma','Ci sono '+CASTLE.length+' forme: '+CASTLE.map(c=>c.n+(c.a?' (arena '+(c.a+1)+')':'')).join(', ')+'. Le scegli nella pagina Castello.')
  +guB('Rinforzare le mura','Si paga in monete. Ogni livello dà il 10% in più a blocchi, torrette, Vampa e comandante.'),
 ()=>guB('Trofei e arene','Una vittoria vale 30 trofei. Una sconfitta ne toglie al massimo 20. Ogni arena nuova sblocca carte, comandanti o castelli.')
  +guB('Buste','Ogni vittoria ti dà una busta, se hai un posto libero. Tempi di apertura: '+BOX.map(b=>b.n.replace('Busta ','')+' '+(b.m<60?b.m+' minuti':b.m/60===1?'1 ora':b.m/60+' ore')).join(', ')+'. Ogni vittoria toglie 10 minuti a quella che si sta aprendo. Per aprirla trascina il dito lungo il bordo in alto. Ogni carta la giri come vuoi: trascinala, ingrandiscila con due dita, raddrizzala con due tocchi.')
  +guB('Livello delle carte','Nelle buste trovi copie delle carte. Con abbastanza copie e monete la carta sale di livello: ogni livello vale il 10% in più. Il massimo è '+MAXL+'.')
  +guB('Evolvere le carte','Ogni carta ha 3 stadi. Per lo stadio 2 servono il livello '+EVO[2].l+', '+EVO[2].w+' vittorie con quella carta nel mazzo e da '+nf(EVO[2].g[0])+' a '+nf(EVO[2].g[3])+' monete. Per lo stadio 3 servono il livello '+EVO[3].l+', '+EVO[3].w+' vittorie e da '+nf(EVO[3].g[0])+' a '+nf(EVO[3].g[3])+' monete. Più la carta è rara, più costa.')
  +guB('Evolvere i comandanti','Conta quante volte vinci con lui: '+EVO[2].cw+' vittorie e '+nf(EVO[2].cg)+' monete per lo stadio 2, '+EVO[3].cw+' vittorie e '+nf(EVO[3].cg)+' monete per lo stadio 3. Cambia il suo aspetto. In battaglia parte sempre dallo stadio 1.')
  +guB('Classi','Sono 30, divise in Attacco, Difesa e Castello. Ne tieni attiva una per tipo e ognuna dà un vantaggio fisso. Guadagni punti a ogni battaglia: '+SETTORI.map(S=>'<b>'+S.n+'</b>, '+S.come[0].toLowerCase()+S.come.slice(1,-1)).join('; ')+'.')
  +guB('Allenamento e Prove','In allenamento non vinci e non perdi nulla. Le Prove dei Cinque durano 90 secondi e ti fanno provare ogni comandante, con 3 stelle da vincere.')];
function guidaD(i){i=int(i,0,GU_T.length-1);dlg('<div class="guida">'+head('Guida')+'<div class="row ktab" style="--k:#ffd36e">'+GU_T.map((n,j)=>'<button data-a="help" data-g="'+j+'" aria-pressed="'+(i===j)+'">'+n+'</button>').join('')+'</div>'+GU_P[i]()+'</div>');$('dlg').scrollTop=0}
const helpD=d=>guidaD(d&&d.g);
