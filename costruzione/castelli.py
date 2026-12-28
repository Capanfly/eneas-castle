# un castello per ogni mondo: aspetto, pagina nuova, tetto delle mura
import os,re
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def via(s,a,b):
    assert s.count(a)==1,(a,s.count(a));i=s.index(a);j=s.index(b,i);return s[:i]+s[j:]
def applica(s,cambia):
    s=via(s,'function keep3(g,S,foe,V,now,L){','const earthGeo=')
    s=via(s,'function liteFort(c,g,S,blue,t){','// Display lanes only')
    s=via(s,'function castle() {','let room = null, online')
    s=cambia(s,'const earthGeo=',open(Q+'fonte/castelli.js',encoding='utf8').read()+'\nconst earthGeo=')
    s=cambia(s,'new T3.MeshLambertMaterial(nof({})),1350)','new T3.MeshLambertMaterial(nof({})),2400)')
    s=cambia(s,'m=spire(foe,g.pl[S.s].cs||0);','m=spire(foe,g.pl[S.s].cs||0,g.pl[S.s].ct||0);')
    s=cambia(s,'    setO(u.b);\n    u.b.scale.x = D_;','    setO(u.b);\n    if (u.b.visible) { const q = CASE[g.pl[S.s].ct || 0].tt; u.b.material.color.copy(TINT); u.b.material.color.r *= q[0]; u.b.material.color.g *= q[1]; u.b.material.color.b *= q[2]; }\n    u.b.scale.x = D_;')
    # chi abita quale castello
    s=cambia(s,'ce: cmE(me.cmd), cs: me.cs, cl: eq || me.cl })','ce: cmE(me.cmd), cs: me.cs, ct: ctMio(), cl: eq || me.cl })')
    s=cambia(s,'cmd: me.cmd, cs: me.cs }), nameOf','cmd: me.cmd, cs: me.cs, ct: ctMio() }), nameOf')
    s=cambia(s,'cs: int(d.cs, 0, CASTLE.length - 1), cl: EQ }','cs: int(d.cs, 0, CASTLE.length - 1), ct: int(d.ct, 0, CASE.length - 1), cl: EQ }')
    s=cambia(s,'cs: rnd(4), cl: 3 });','cs: rnd(4), ct: arenaOf(me.tr), cl: 3 });')
    s=cambia(s,'{ ...mkp(), cs: me.cs, cmd: me.cmd,','{ ...mkp(), cs: me.cs, ct: ctMio(), cmd: me.cmd,')
    s=cambia(s,'cs: first ? 0 : cs[rnd(cs.length)], cl: L() }','cs: first ? 0 : cs[rnd(cs.length)], ct: a, cl: L() }')
    s=cambia(s,'cs:cs[rnd(cs.length)],cl:L()}','cs:cs[rnd(cs.length)],ct:Math.max(0,a-(Math.random()<.3?1:0)),cl:L()+Math.max(0,me.cl-10)}')
    s=cambia(s,'cs:j%4,cl:2,','cs:j%4,ct:j,cl:2,')
    # livelli delle mura
    s=cambia(s,'k = ML(d.cl), b = bonus','k = MLc(d.cl), b = bonus'); s=cambia(s,'m = ML(g.pl[s].cl);','m = MLc(g.pl[s].cl);')
    s=cambia(s,'const m = ML(me.cl), n = me.cl < MAXL ? ML(me.cl + 1) : 0','const m = MLc(me.cl), n = me.cl < MURA ? MLc(me.cl + 1) : 0'); s=cambia(s,'GU_Z[k](ML(me.cl))','GU_Z[k](MLc(me.cl))')
    s=cambia(s,'6800, 9800]','6800, 9800, 13000, 17000, 22000, 28000]')
    s=cambia(s,'cl: int(m.cl, 1, MAXL), st:','cl: int(m.cl, 1, 14), ct: m.ct === void 0 ? -1 : int(m.ct, -1, 11), st:')
    s=cambia(s,'cs: 0, cl: 1, st:','cs: 0, ct: -1, cl: 1, st:')
    s=cambia(s,'castle: me.cl < MAXL && me.g >=','castle: me.cl < muraMax() && me.g >=')
    s=cambia(s,'if (me.cl >= MAXL || me.g < CGOLD[L]) return;','if (me.cl >= muraMax() || me.g < CGOLD[L]) return;')
    s=cambia(s,'  shape: (d) => {','''  vetrina: (d) => { vetrina = +d.i; snd("mura"); castle(); },
  casa: (d) => { if (+d.i > top_()) return; me.ct = +d.i === top_() ? -1 : +d.i; save(); snd("sale"); W = null; demo(); castle(); },
  shape: (d) => {''')
    s=cambia(s,'  root.querySelectorAll("canvas[data-cs]")','  ritratti(root);\n  root.querySelectorAll("canvas[data-cs]")')
    # mondo nuovo = castello nuovo
    s=cambia(s,'<h3>Nuova arena: ${ARENAS[a1].n}</h3><p>','<h3>Nuova arena: ${ARENAS[a1].n}</h3><p><b class="y">Hai vinto ${CASE[a1].n}</b>${me.ct < 0 ? ", è già il tuo castello" : ": lo trovi nella pagina Castello"}. Mura fino al livello ${muraMax(a1)}. ')
    s=cambia(s,'cs = CASTLE.find((c) => c.a === a1);','cs = a1 && CASTLE.find((c) => c.a === a1);')
    s=cambia(s,'...cs ? ["castello " + cs.n] : []].length','...cs ? ["forma " + cs.n] : []].length'); s=cambia(s,'...cs ? ["castello " + cs.n] : []].join','...cs ? ["forma " + cs.n] : []].join')
    s=cambia(s,'<div class="un">${l.map','<div class="un"><span><canvas data-casa="${i}" data-f="0"></canvas><small>${CASE[i].n}</small></span>${l.map')
    s=cambia(s,"+'. Le scegli nella pagina Castello.')","+'. Le scegli nella pagina Castello.')\n  +guB('Un castello per ogni mondo','Quando conquisti un mondo vinci il suo castello. Scegli tu quale usare: cambia solo l’aspetto, la forza è la stessa.')")
    s=cambia(s,'Ogni livello dà il 10% in più a blocchi, torrette, Vampa e comandante.','Fino al livello 10 ogni livello dà il 10% in più a blocchi, torrette, Vampa e comandante, poi il 3%. Ogni mondo conquistato alza il livello massimo.')
    s=cambia(s,'Ogni arena nuova sblocca carte, comandanti o castelli.','Ogni arena nuova ti regala il suo castello e alza il livello massimo delle mura. Molte sbloccano anche carte e comandanti.')
    return s
