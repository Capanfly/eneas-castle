# modifiche al codice Premium: ingresso, filmati (e poi classi)
import os,re
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def togli(s,nome):
    i=s.index('function '+nome+'(');j=s.index('\n}',i)+2;return s[:i]+s[j:]
def cambia(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:70]);return s.replace(a,b)
def applica(O):
    p=O+'gioco.js';s=open(p,encoding='utf8').read()
    for n in('showdown','showRoyalFilm'):s=togli(s,n)
    s=cambia(s,'const packFaces=',open(Q+'fonte/scena.js',encoding='utf8').read()+'\nconst packFaces=')
    # mentre la scena copre tutto, la battaglia sotto non si disegna
    s=cambia(s,'  if (SW < 40 || SH < 40) return;\n  const K = pick','  if (SW < 40 || SH < 40 || W.buio) return;\n  const K = pick')
    s=cambia(s,'  setTimeout(connect,50);','  setTimeout(connect,50);setTimeout(scenaPrima,300);')
    # con il movimento ridotto la scena resta, in versione calma
    s=cambia(s,'if(W.cd>3.32&&!quietFilm())showdown()','if(W.cd>3.32)showdown()')
    # nelle impostazioni: metti il gioco nella Home (solo dal browser)
    s=cambia(s,'<div class="ln"><div><b>Nome</b><small>${esc(me.name','${parent.INSTALLA && !parent.EAPP ? `<div class="ln"><div><b>App</b><small>Il gioco nella schermata Home, a schermo intero</small></div><button data-a="installa">Aggiungi</button></div>` : ""}<div class="ln"><div><b>Nome</b><small>${esc(me.name')
    s=cambia(s,' film3:d=>showRoyalFilm',' installa:()=>parent.INSTALLA?.(),\n film3:d=>showRoyalFilm')
    # la storia: al primo avvio e dalle impostazioni
    s=cambia(s,'const packFaces=',open(Q+'fonte/storia.js',encoding='utf8').read()+'\nconst packFaces=')
    s=cambia(s,'if($("roster")||$("cinema")','if($("roster")||$("storia")||$("cinema")')
    s=cambia(s,'<div class="ln"><div><b>Come si gioca</b>','<div class="ln"><div><b>La storia</b><small>La Maschera e la Vampa</small></div><button data-a="storia">Guarda</button></div><div class="ln"><div><b>Come si gioca</b>')
    s=cambia(s,' film3:d=>showRoyalFilm',' storia:()=>{closeD();storia()},\n film3:d=>showRoyalFilm')
    s=cambia(s,'  o.stars=Object','  o.sto=m.sto?1:0;\n  o.stars=Object')
    s=cambia(s,'  $("ld").remove();','  $("ld").remove();storia(true);')
    # la guida completa, anche dal menu principale
    s,n=re.subn(r'(?m)^const helpD = \(\) => dlg\(.*$',lambda m:open(Q+'fonte/guida.js',encoding='utf8').read(),s);assert n==1
    s=cambia(s,'<button class="gear" data-a="settings"','<button class="gear guidab" data-a="help" aria-label="Guida al gioco">?</button><button class="gear" data-a="settings"')
    s=cambia(s,'<button data-a="mute">${muteT()}</button><button class="no" data-a="quit2">','<button data-a="mute">${muteT()}</button><button data-a="help">Guida</button><button class="no" data-a="quit2">')
    # colpi finali a tutto schermo
    s=cambia(s,'const packFaces=',open(Q+'fonte/colpo.js',encoding='utf8').read()+'\nconst packFaces=')
    s=cambia(s,'  mossa(k,mine2,true);\n  sndB("stacco");','  if(!colpoVia(k,e.s))mossa(k,mine2,true);\n  sndB("stacco");')
    s=cambia(s,'      mossa(e.k, e.s === me2);','      if(COLPO?.on?.k===e.k&&COLPO.on.s===e.s){shake=0;colpoImpatto(e.k)}else mossa(e.k, e.s === me2);')
    s=cambia(s,'  tiltT(now);\n  try{draw(','  tiltT(now);\n  colpoT(Math.min(dt, 0.05), now);\n  try{draw(')
    s=cambia(s,'  preArt(W.g);\n  drawHand(true);','  colpoChiudi();colpoPrepara(o.pl.map(p=>p.cmd));\n  preArt(W.g);\n  drawHand(true);')
    # l'avversario non usa mai il tuo stesso comandante
    s=cambia(s,'cm = MK.filter((k) => CMD[k].a <= a);','cm = ((l) => l.length ? l : [me.cmd === "bruno" ? "vela" : "bruno"])(MK.filter((k) => CMD[k].a <= a && k !== me.cmd));')
    classi=lambda s,*c:[s:=cambia(s,a,b) for a,b in c][-1]
    s=open(Q+'fonte/classi.js',encoding='utf8').read()+s
    s=classi(s,
     ('k = ML(d.cl);\n    let tw','k = ML(d.cl), b = bonus(d.kl), M = (t) => MAT[t] * k * b.mat * (t === "w" ? b.leg : 1);\n    let tw'),
     ('hp: MAT[ch] * k, max: MAT[ch] * k','hp: M(ch), max: M(ch)'),
     ('hp: TWR.hp * k, max: TWR.hp * k','hp: TWR.hp * k * b.tvi, max: TWR.hp * k * b.tvi'),
     ('return { s, e: 5, h: HEART * k, hm: HEART * k, k,','return { s, b, e: 5 + b.ini, h: HEART * k * b.cuo, hm: HEART * k * b.cuo, k,'),
     ('vy, m, dr: K.drill','vy, m: m * S.b.can, dr: K.drill'),
     ('hp: K.hp * m, max: K.hp * m, m,','hp: K.hp * m * V, max: K.hp * m * V, m,'),
     ('  const K = CARDS[k];\n  g.u.push','  const K = CARDS[k], V = g.sd[s].b.vit * (K.decay ? g.sd[s].b.bar : 1);\n  g.u.push'),
     ('S.z += (g.trial?2:1)*n','S.z += S.b.evo*(g.trial?2:1)*n'),
     ('const t = w[r] === "H" ? "s" : w[r];\n      S.col[c].push({ t, hp: MAT[t] * S.k * 0.7, max: MAT[t] * S.k,','const t = w[r] === "H" ? "s" : w[r], X = MAT[t] * S.k * S.b.mat * (t === "w" ? S.b.leg : 1);\n      S.col[c].push({ t, hp: Math.min(X, X * 0.7 * S.b.res), max: X,'),
     ('b.hp + b.max * 0.3)','b.hp + b.max * 0.3 * S.b.res)'),
     ('if (u.sh > 0 || u.hp <= 0) return;\n','if (u.sh > 0 || u.hp <= 0) return;\n  n *= g.sd[1 - u.s].b.cac;\n'),
     ('  if (g.win > -2) return;\n  charge(','  if (g.win > -2) return;\n  n *= g.sd[1 - E.s].b.vam * E.b.cus;\n  charge('),
     ('return hitH(g, E, n * 0.8);\n','return hitH(g, E, n * 0.8);\n  n *= g.sd[1 - E.s].b.mur;\n'),
     ('  const E = g.sd[1 - s];\n  let H = 0;','  const E = g.sd[1 - s];\n  if (o.burn) o.burn *= g.sd[s].b.fuo * E.b.pom;\n  if (o.ice) o.ice *= E.b.gel;\n  let H = 0;'),
     ('hurt(g, u, dmg * (o.u || 0.75))','hurt(g, u, dmg * (o.u || 0.75) * E.b.cor)'),
     ('S.e + DT * (g.trial','S.e + S.b.ene * DT * (g.trial'),
     ('} else if (b.hp <= 0) hitB(g, S, c, r, 0);','} else if (b.hp <= 0) hitB(g, S, c, r, 0);\n        else if (S.b.rig && b.hp < b.max) b.hp = Math.min(b.max, b.hp + b.max * S.b.rig * DT);'),
     ('v = TWR.r;','v = TWR.r * S.b.git;'),
     ('hurt(g, t, TWR.dmg * S.k)','hurt(g, t, TWR.dmg * S.k * S.b.tor)'),
     ('    if (u.sh > 0) u.sh -= DT;','    const B = g.sd[u.s].b, D = u.m * kDanno(g, u);\n    if (B.gua && (u.x - WW / 2) * dir < 0) u.hp = Math.min(u.max, u.hp + u.max * B.gua * DT);\n    if (u.sh > 0) u.sh -= DT;'),
     ('dir * K.v * DT/','dir * K.v * B.vel * DT/'),
     ('K.boom, K.dmg * u.m,','K.boom, K.dmg * D,'),('K.sp, K.dmg * u.m,','K.sp, K.dmg * D,'),('hurt(g, t, K.dmg * u.m)','hurt(g, t, K.dmg * D)'),('hitB(g, E, wall, r0, K.dmg * u.m)','hitB(g, E, wall, r0, K.dmg * D)'),
     ('Math.max(1, p.y), K.rad, K.dmg * p.m','Math.max(1, p.y), K.rad * g.sd[p.s].b.rag, K.dmg * p.m'),
     # salvataggio, mazzo, premi
     ('tut: 0, at: 0, vm: 7','tut: 0, kx: [0, 0, 0], kl: {}, ke: CLASSI.map((l) => l[0][0]), at: 0, vm: 7'),
     ('  o.stars=Object','  kFix(m, o);\n  o.stars=Object'),
     ('const mine = (eq) => ({','const mine = (eq) => ({ kl: eq ? null : kMie(),'),
     ('begin({ pl: [mine(), { deck: deck2,','begin({ pl: [mine(), { kl: first ? null : kBot(), deck: deck2,'),
     ('(1 + arenaOf(me.tr) * 0.4))','(1 + arenaOf(me.tr) * 0.4) * (w.net ? 1 : bonus(kMie()).oro))'),
     ('  save();\n  musica(tie || !win','  nws += kEsito(g, w, win);\n  save();\n  musica(tie || !win'),
     ('<h3>Comandante</h3><div class="cgd">${thumbC(me.cmd)}</div>','${kStriscia()}<h3>Comandante</h3><div class="cgd">${thumbC(me.cmd)}</div>'),
     (' film3:d=>showRoyalFilm',' classi:d=>{snd("tap");kPagina(d.s||0)},kusa:d=>{const c=KDI[d.k];if(!c||me.kx[c.s]<KPUNTI[c.i])return;me.ke[c.s]=me.ke[c.s]===d.k?"":d.k;save();snd("tap");const y=$("ov").scrollTop;kPagina(c.s);$("ov").scrollTop=y},\n film3:d=>showRoyalFilm'))
    # carte vere da girare con le dita, e busta da strappare
    for f in ('wrapBox','nextCard','showCard','flip'): s=togli(s,f)
    s=cambia(s,'const packFaces=',open(Q+'fonte/carta.js',encoding='utf8').read()+'\nconst packFaces=')
    s=cambia(s,'<div class="stage" id="stg">${cardH(k, { s, big: 1, dark: s > cur })}</div><div class="vi">','<div class="stage c3" id="stg"></div><div class="vi">')
    s=cambia(s,'  $("stg").onclick=()=>exhibition(k,s,$("stg"));\n  tilt($("stg"));','  cartaIn($("stg"),{k,s,foil:!!(c&&c.h),buio:s>cur,alza:.84,max:1.2,grande:()=>ACT.inmano()});')
    s=cambia(s,'<button class="atlasBtn" data-a="museum" data-k="${k}"','<button class="atlasBtn inmano" data-a="inmano">Prendila in mano</button><button class="atlasBtn" data-a="museum" data-k="${k}"')
    s=cambia(s,' film3:d=>showRoyalFilm',' inmano:()=>cartaPiena(VC.k,VC.s,!!me.c[VC.k]?.h,VC.s>stg(VC.k)),\n film3:d=>showRoyalFilm')
    s=cambia(s,"[['CASTELLI',452,72],['IN FIAMME',525,82]]","[['ENEA’S',452,78],['CASTLE',528,88]]")
    # ricerca dell'avversario
    # le quattro truppe nuove entrano solo quando ci sono tutti i disegni (3 carte + 3 figure ciascuna)
    import truppe_nuove as TN
    if all(os.path.exists(Q+'fonte/truppe/'+d+k+str(i)+'.webp') for d in('','actors/') for k in TN.NUOVE for i in(1,2,3)): s=TN.grafica(TN.regole(s,cambia),cambia)
    # economia: evolvere costa monete, salire di livello e di stadio e' piu' lento
    s=cambia(s,'GOLD = [0, 0, 30, 70, 150, 280, 480, 800, 1300, 2e3, 3e3], CGOLD = [0, 0, 120, 260, 500, 900, 1500, 2400, 3600, 5200, 7500]','GOLD = [0, 0, 40, 90, 190, 350, 600, 1e3, 1600, 2500, 3800], CGOLD = [0, 0, 160, 340, 650, 1200, 2e3, 3100, 4700, 6800, 9800]')
    s=cambia(s,'{ l: 3, w: 5, cw: 8 }, { l: 6, w: 20, cw: 30 }]','{ l: 4, w: 12, cw: 15, g: [400, 600, 900, 1300], cg: 1e3 }, { l: 7, w: 40, cw: 50, g: [3e3, 4e3, 5500, 7e3], cg: 6e3 }], evCosto = (k) => { const E = EVO[stg(k) + 1]; return E ? CMD[k] ? E.cg : E.g[TC[k].q] : 0; }')
    s=cambia(s,'const canEvo = (k) => {','const canEvo = (k) => evOk(k) && me.g >= evCosto(k), evOk = (k) => {')
    s=cambia(s,'  const s = stg(k) + 1;\n  if (CMD[k]) me.cw[k].e = s;','  const s = stg(k) + 1;\n  me.g -= evCosto(k);\n  if (CMD[k]) me.cw[k].e = s;')
    s=cambia(s,"""${canEvo(k) ? '<button class="go evb" data-a="evo">Evolvi!</button>' : ""}</div>`""","""${row("Monete", me.g, evCosto(k))}<button class="go evb" data-a="evo" ${canEvo(k) ? "" : "disabled"}>Evolvi: ${nf(evCosto(k))} monete</button></div>`""")
    s=cambia(s,'evo = me.deck.filter((k) => !canEvo(k));','evo = me.deck.filter((k) => !evOk(k));')
    s=cambia(s,'evo = [...evo.filter(canEvo),','evo = [...evo.filter(evOk),')
    s=cambia(s,'const q = Math.min(1, (n - t0) / d), z = 1 - (1 - q) * (1 - q);\n    if (!el.isConnected)','const q = Math.max(0, Math.min(1, (n - t0) / d)), z = 1 - (1 - q) * (1 - q);\n    if (!el.isConnected)')
    s=cambia(s,'Pronta a evolversi: ${evo.map((k) => esc(nmOf(k))).join(", ")}!','Pronta a evolversi: ${evo.map((k) => esc(nmOf(k)) + " (" + nf(evCosto(k)) + " monete)").join(", ")}!')
    s=cambia(s,'EVN = [2e3, 3900]','EVN = [2800, 5e3]')
    s=cambia(s,'ch: [{ t: 3, s: 1, r: 1 }','ch: [{ t: 1, s: 1, r: 1 }')
    s=cambia(s,'ev: v.map((l) => l > 6 ? 3 : l > 3 ? 2 : 1), ce: lv > 7 ? 3 : lv > 4 ? 2 : 1','ev: v.map((l) => l > 8 ? 3 : l > 4 ? 2 : 1), ce: lv > 8 ? 3 : lv > 5 ? 2 : 1')
    s=cambia(s,'(win ? 20 : 8) * (1 + arenaOf(me.tr) * 0.4)','(win ? 25 : 8) * (1 + arenaOf(me.tr) * 0.4)')
    s=cambia(s,'const packFaces=',open(Q+'fonte/cerca.js',encoding='utf8').read()+'\nconst packFaces=')
    s=cambia(s,'  play: () => vsBot(),','  play: () => (!me.st.w && me.tr < 30 ? vsBot() : cerca()),')
    s=cambia(s,'    closeD();\n    vsBot(t);','    closeD();\n    if (t || !me.st.w && me.tr < 30) vsBot(t); else { goHome(); cerca(); }')
    s=cambia(s,'          const a = bot(g, 1, W.sk);\n          if (a) c[1].push(a);','          const a = W.finto && Math.random() < 0.12 ? null : bot(g, 1, W.sk);\n          if (a) c[1].push(a);\n          const m = W.finto && ceEmo(g);\n          if (m) c[1].push(m);')
    s=cambia(s,'  me.best = Math.max(me.best, me.tr);','  me.best = Math.max(me.best, me.tr);\n  ceForma(w, win, tie, hp);')
    s=cambia(s,'  o.stars=Object','  o.mf=Math.max(-1.3,Math.min(2.6,+m.mf||0));o.av=Array.isArray(m.av)?m.av.filter(x=>typeof x==="string").slice(0,14):[];\n  o.stars=Object')
    # truppe nitide: disegnate alla misura vera dello schermo, con contorno e luce sul bordo
    s=cambia(s,"a.width=a.height=CMD[k]?320:160;","a.width=a.height=nitido(H,k);")
    s=cambia(s,"  u.skin=new T3.Mesh(geom,mat);","  if(!CMD[k])mat.onBeforeCompile=bordoTruppa;\n  u.skin=new T3.Mesh(geom,mat);")
    s=cambia(s," const skin=u.skin,mt=skin.material,a=mt.map.image,c=a.getContext('2d'),n=a.width;"," const skin=u.skin,mt=skin.material,a=mt.map.image,c=a.getContext('2d'),vn=nitido(H,k);\n if(Math.abs(vn-a.width)>40){a.width=a.height=vn;mt.map.dispose()}\n const n=a.width;c.imageSmoothingQuality='high';")
    s=cambia(s,'function castMesh(m,k,st,H,d,foe','const nitido=(H,k)=>Math.max(128,Math.min(CMD[k]?640:416,Math.ceil(H*1.7*KK*(R3?R3.getPixelRatio():2)/32)*32));\n'+open(Q+'fonte/bordo.js',encoding='utf8').read()+'\nfunction castMesh(m,k,st,H,d,foe')
    s=cambia(s,'H=36*kbig(k,st)','H=41*kbig(k,st)')
    s=cambia(s,'z=17+(u.id*7%5-2)*4.6','z=13+(u.id*7%5-2)*3.5')
    s=cambia(s,"approach(d,'ground',floorAt(g,x,z),dt,38)","approach(d,'ground',Math.max(-2,floorAt(g,x,z)),dt,38)")
    s=cambia(s,'      riga("Truppe intoccabili per", 5','      q("Danno a ogni truppa", 150, 0.45);\n      riga("Truppe intoccabili per", 5')
    s=cambia(s,'      riga("Cura delle truppe", "100%", 1);','      q("Danno a ogni truppa", 100, 0.3);\n      riga("Respinge", "Le truppe nemiche", null);\n      riga("Cura delle truppe", "100%", 1);')
    # Nix e Ondina colpiscono anche le truppe nemiche
    s=cambia(s,"      u.hp = Math.min(u.max, u.hp + u.max * 0.4);\n    }","      u.hp = Math.min(u.max, u.hp + u.max * 0.4);\n    } else hurt(g, u, 150 * m);")
    s=cambia(s,"    for (const u of g.u) if (u.s === s) u.hp = Math.min(u.max, u.hp + u.max);","    for (const u of g.u) if (u.s === s) u.hp = Math.min(u.max, u.hp + u.max);\n    else {\n      hurt(g, u, 100 * m);\n      if (!CARDS[u.k].decay && !(u.sh > 0)) u.x = s ? Math.min(u.x, Math.max(106, u.x - 35)) : Math.max(u.x, Math.min(374, u.x + 35));\n    }")
    s=cambia(s,'c === "nix" && mine2.length > 2 || c === "ondina" && S.h < S.hm * 0.8','c === "nix" && (mine2.length > 2 || foes.length > 2) || c === "ondina" && (S.h < S.hm * 0.8 || foes.length > 2)')
    s=cambia(s,'d: "Le tue truppe sono intoccabili per 5 secondi"','d: "Ferisce i nemici e protegge le tue truppe per 5 secondi"')
    s=cambia(s,'d: "Cura truppe e Vampa"','d: "Travolge i nemici, cura le tue truppe e la Vampa"')
    s=cambia(s,'let qual = 2;','let qual = 2.5;')
    s=cambia(s,'qual = me.lq ? 1 : 2;','qual = me.lq ? 1 : 2.5;')
    s=cambia(s,'qual = qual > 1.6 ? 1.6 : 1.25;','qual = qual > 2 ? 2 : qual > 1.6 ? 1.6 : 1.25;')
    s=cambia(s,'const packFaces=',open(Q+'fonte/classi-menu.js',encoding='utf8').read()+'\nconst packFaces=')
    import campo;s=campo.applica(s,cambia)
    import mondi;s=mondi.applica(s,cambia)
    import castelli;s=castelli.applica(s,cambia)
    import mosse;s=mosse.applica(s,cambia)
    if not os.environ.get('VECCHIO'):
        import prova3d;s=prova3d.applica(s,cambia)
    import difesa;s=difesa.applica(s,cambia)
    import leggero;s=leggero.applica(s,cambia)
    open(p,'w',encoding='utf8').write(s)
