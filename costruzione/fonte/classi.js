// ---- Classi: tre settori, dieci classi ciascuno, una sola equipaggiata per settore ----
// [id, nome, chiave dell'effetto, valore al livello 1, descrizione con # = percentuale, disegno]
const SETTORI=[{n:'Attacco',c:'#ff8a5c',come:'Più castello nemico distruggi, più punti prendi.'},{n:'Difesa',c:'#74c0ff',come:'Più il tuo castello resta intero, più punti prendi.'},{n:'Castello',c:'#ffd36e',come:'Punti per ogni minuto resistito, e molti di più se vinci.'}];
const CLASSI=[[
['razziatore','Razziatore','mis',.07,'Le truppe da mischia fanno +#% di danni','M20 4L9 15M6 12l6 6M4 20l4-4'],
['tiratore','Tiratore','tir',.08,'Le truppe a distanza fanno +#% di danni','M5 4c10 1 14 6 15 15M5 4l15 15M4 20L17 7M13 7h4v4'],
['artigliere','Artigliere','can',.06,'I colpi del cannone fanno +#% di danni','M10 9a6 6 0 1 0 .1 0M14 10l4-4M19 2v3M22 6h-3'],
['staffetta','Staffetta','vel',.08,'Le truppe camminano il #% più veloci','M13 2L5 13h6l-1 9 9-12h-6z'],
['incendiario','Incendiario','fuo',.28,'Le tue fiamme durano il #% in più','M12 2c1 5 6 7 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z'],
['cacciatore','Cacciatore','cac',.08,'Più #% di danni contro le truppe nemiche','M12 5a7 7 0 1 0 .1 0M12 2v5M12 17v5M2 12h5M17 12h5'],
['demolitore','Demolitore','mur',.07,'Più #% di danni contro le mura','M4 9l5-5 6 6-5 5zM12 12l8 8'],
['bombardiere','Bombardiere','rag',.08,'Le esplosioni del cannone sono larghe il #% in più','M12 2l2 6 6-2-3 5 5 3-6 1 1 6-5-4-5 4 1-6-6-1 5-3-3-5 6 2z'],
['condottiero','Condottiero','evo',.09,'Il comandante si evolve il #% più in fretta','M6 22V3M6 4h13l-3 4 3 4H6'],
['tiranno','Tiranno','vam',.14,'Più #% di danni contro la Vampa nemica','M12 20C4 14 3 10 4 7c2-4 6-3 8 0 2-3 6-4 8 0 1 3 0 7-8 13zM9 8l3 4-2 2 3 4']
],[
['scudiero','Scudiero','vit',.07,'Le truppe hanno il #% di vita in più','M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z'],
['sentinella','Sentinella','tor',.12,'Le torrette fanno +#% di danni','M6 22V10H4V4h3v2h3V4h4v2h3V4h3v6h-2v12zM12 14v3'],
['pompiere','Pompiere','pom',-.18,'Le fiamme sul tuo castello durano il #% in meno','M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z'],
['corazziere','Corazziere','cor',-.09,'Le esplosioni feriscono le truppe il #% in meno','M5 3l7 3 7-3v9c0 5-3 7-7 9-4-2-7-4-7-9zM12 6v15'],
['alpino','Alpino','gel',-.22,'Il gelo ti blocca per il #% di tempo in meno','M12 2v20M3 7l18 10M21 7L3 17'],
['vedetta','Vedetta','git',.15,'Le torrette tirano il #% più lontano','M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 .1 0'],
['barricatore','Barricatore','bar',.22,'Le barricate hanno il #% di vita in più','M3 6h18v12H3zM3 12h18M9 6v6M15 12v6'],
['guaritore','Guaritore','gua',.012,'Nella tua metà campo le truppe recuperano l’#% di vita al secondo','M9 3h6v6h6v6h-6v6H9v-6H3V9h6z'],
['custode','Custode','cus',-.1,'La Vampa subisce il #% di danni in meno','M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v3'],
['baluardo','Baluardo','bal',.22,'Con la Vampa sotto il 40%, le truppe fanno +#% di danni','M3 18L2 7l6 5 4-8 4 8 6-5-1 11z']
],[
['muratore','Muratore','mat',.06,'Le mura hanno il #% di vita in più','M3 5h18v5H3zM3 14h18v5H3zM12 5v5M8 14v5M16 14v5'],
['tesoriere','Tesoriere','oro',.15,'Vinci il #% di monete in più','M12 3a9 9 0 1 0 .1 0M15 9c-4-3-7 0-3 3s1 6-3 3'],
['fabbro','Fabbro','tvi',.18,'Le torrette hanno il #% di vita in più','M3 7h13c2 0 4-1 5-2-1 5-4 6-7 7v3l3 4H7l3-4v-3C6 12 3 11 3 7z'],
['studioso','Studioso','stu',.2,'Tutte le classi ricevono il #% di punti in più','M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14'],
['carpentiere','Carpentiere','leg',.14,'I blocchi di legno hanno il #% di vita in più','M3 17L15 5l5 5L8 22zM7 13l2 2M10 10l2 2M13 7l2 2'],
['dispensiere','Dispensiere','ini',1,'Inizi la battaglia con # di energia in più','M6 3h12l2 9-2 9H6l-2-9zM5 8h14M5 16h14'],
['restauratore','Restauratore','res',.4,'I Muratori riparano il #% in più','M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5'],
['alchimista','Alchimista','ene',.04,'L’energia si ricarica il #% più in fretta','M9 2h6M10 2v7L4 20h16L14 9V2M7 15h10'],
['gioielliere','Gioielliere','cuo',.1,'La Vampa ha il #% di vita in più','M6 3h12l4 6-10 12L2 9zM2 9h20M9 9l3 12 3-12'],
['signore','Signore del castello','rig',.0025,'Le mura si riparano da sole dello #% al secondo','M3 21V8l3 2V5l3 2 3-4 3 4 3-2v5l3-2v13zM10 21v-5h4v5']
]];
const KPUNTI=[0,120,300,550,900,1350,1950,2700,3600,4800],KLIV=[0,40,120,250,450],KNEUTRO={gua:0,rig:0,ini:0};
const KDI={};CLASSI.forEach((l,s)=>l.forEach((c,i)=>KDI[c[0]]={s,i,id:c[0],n:c[1],k:c[2],v:c[3],d:c[4],p:c[5]}));
const kForza=l=>1+.15*(l-1),kVal=(c,l)=>c.v*kForza(l);
function bonus(kl){
 const b={mis:1,tir:1,can:1,vel:1,fuo:1,cac:1,mur:1,rag:1,evo:1,vam:1,vit:1,tor:1,pom:1,cor:1,gel:1,git:1,bar:1,cus:1,bal:1,mat:1,oro:1,tvi:1,stu:1,leg:1,res:1,ene:1,cuo:1,...KNEUTRO};
 for(const q of kl||[]){const c=q&&KDI[q.i];if(c)b[c.k]=(b[c.k]||0)+kVal(c,Math.max(1,Math.min(5,q.l|0)))}
 return b
}
const kDanno=(g,u)=>{const S=g.sd[u.s],b=S.b;return (CARDS[u.k].r>30?b.tir:b.mis)*(b.bal>1&&S.h<S.hm*.4?b.bal:1)};
