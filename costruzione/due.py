import os
# REGOLE A DUE LIVELLI: castello, poi drago; supplementari solo se cadono tutti e due (solo con PROVA=1)
REG='''
// ---- due livelli: il castello cade, rinasce come drago ----
const DUL={cuore:700,mura:.65,drago:2.4,nasce:68,spinta:62,ogni:170,fuoco:200,caldo:120,scalda:.0002,suppl:60,scop:1.6,mur:.8,brucia:.3};
const nascita=g=>g.d2&&g.sd.some(S=>S.dr&&g.t<S.dr+DUL.nasce),supplT=g=>g.ot?Math.max(0,DUL.suppl-Math.max(0,g.t-g.ot)*DT):0;
function nasceDrago(g,E){
  E.dr=g.t;E.hm*=DUL.drago;E.h=E.hm;E.fi=DUL.nasce+90;E.bo=0;
  E.col=E.base.map(l=>l.map((t,r)=>{const X=(MAT[t]||0)*E.k;return t==="H"?{t,y:r}:{t,hp:X,max:X,y:r,f:0}}));
  for(const w of E.tw){w.y=E.col[w.c].length;w.vy=0}
  g.ev.push({t:"drago",s:E.s,x:cx(E.s,2),y:30});
  if(g.sd[1-E.s].dr){g.ot=g.t+DUL.nasce;g.ev.push({t:"suppl"})}
}
function duePasso(g,T){
  for(const S of g.sd){
    const E=g.sd[1-S.s],fr=S.s?WW-84:84,dir=S.s?-1:1;
    if(S.dr){
      const n=g.t-S.dr;
      if(n===DUL.spinta){
        for(const u of g.u)if(u.s!==S.s&&!CARDS[u.k].decay&&(u.x-fr)*dir<130){u.x=S.s?Math.max(150,u.x-70):Math.min(WW-150,u.x+70);u.cd=Math.max(u.cd,1)}
        g.ev.push({t:"ruggito",s:S.s});
      }
      if(n>DUL.nasce){
        if(S.bo>0){S.bo--;if(S.bo===38){g.ev.push({t:"soffio",s:S.s});for(const u of g.u)if(u.s!==S.s&&(u.x-fr)*dir<150)hurt(g,u,DUL.fuoco*S.k*(1-.4*Math.max(0,(u.x-fr)*dir)/150))}}
        else if(--S.fi<=0){S.fi=DUL.ogni;S.bo=46}
        else if(S.fi===22)g.ev.push({t:"occhi",s:S.s});
      }
    }
    if(T>DUL.caldo&&!g.ot&&!nascita(g)){
      if(!g.caldo){g.caldo=1;g.ev.push({t:"caldo"})}
      const v=S.hm*(T-DUL.caldo)*DUL.scalda*DT;
      if(!S.dr){S.h-=v;for(const l of S.col)for(const b of l)if(b.max&&b.hp>b.max*.25)b.hp-=b.max*.006*DT;if(S.h<=0)nasceDrago(g,S)}
      else if(S.h>S.hm*.35)S.h-=v;
    }
  }
  if(g.ot&&!g.sud&&g.win===-2&&(g.t-g.ot)*DT>=DUL.suppl){
    const[a,b]=g.sd.map(S=>S.h/S.hm);
    if(Math.abs(a-b)<5e-3){g.sud=1;g.ev.push({t:"sud"})}else{g.win=a>b?0:1;g.ev.push({t:"win"})}
  }
}
'''
def regole(s,cambia):
    s=cambia(s,'function repair(g, S) {',REG+'function repair(g, S) {\n  if (S.dr) S.h = Math.min(S.hm, S.h + S.hm * .1);')
    s=cambia(s,'const g = { t: 0, ue: -99,','const g = { t: 0, d2: 1, ot: 0, ue: -99,')
    s=cambia(s,'h: HEART * k * b.cuo, hm: HEART * k * b.cuo,','dr: 0, bo: 0, fi: 0, h: DUL.cuore * k * b.cuo, hm: DUL.cuore * k * b.cuo,')
    s=cambia(s,'M = (t) => MAT[t] * k * b.mat *','M = (t) => DUL.mura * MAT[t] * k * b.mat *')
    s=cambia(s,'  const i = a[1];\n  if (a[0] !== "p"','  if (nascita(g)) return false;\n  const i = a[1];\n  if (a[0] !== "p"')
    s=cambia(s,'    if (S.st < 3 || S.used) return false;','    if (S.st < 3 || S.used || nascita(g)) return false;')
    s=cambia(s,'  if (g.win > -2) return;\n  n *= g.sd[1 - E.s].b.vam','  if (g.win > -2) return;\n  if (E.dr) { if (g.t < E.dr + DUL.nasce) return; if (E.bo > 0) n *= DUL.scop; if (g.sud && n > 1) n = 1e9; }\n  n *= g.sd[1 - E.s].b.vam')
    s=cambia(s,'  charge(g, 1 - E.s, n / E.k);\n  E.h -= n;','  charge(g, 1 - E.s, Math.min(n, E.h) / E.k);\n  E.h -= n;')
    s=cambia(s,'    E.h = 0;\n    g.win = 1 - E.s;','    if (g.d2 && !E.dr) return nasceDrago(g, E);\n    E.h = 0;\n    g.win = 1 - E.s;')
    s=cambia(s,'  if (b.t === "H") return hitH(g, E, n * 0.8);','  if (b.t === "H") return hitH(g, E, n * 0.8);\n  if (E.dr) { b.hu = g.t; return hitH(g, E, n * DUL.mur); }')
    s=cambia(s,'        hitB(g, E, c, r, q);\n','        if (E.dr) { b.hu = g.t; H = Math.max(H, q); } else hitB(g, E, c, r, q);\n')
    s=cambia(s,'(b.t === "w" ? 17 : b.t === "s" ? 9 : 4) * DT * S.k)','(S.dr ? DUL.brucia : 1) * (b.t === "w" ? 17 : b.t === "s" ? 9 : 4) * DT * S.k)')
    s=cambia(s,'  if (g.win > -2) return;\n  for (const S of g.sd) {\n    const E_','  if (g.win > -2) return;\n  if (g.d2) { duePasso(g, T); if (g.win > -2) return; }\n  for (const S of g.sd) {\n    const E_')
    s=cambia(s,'T >= MATCH - RUSH ? 0.84 : 0.42','g.d2 ? g.ot && g.t >= g.ot ? .84 : g.caldo ? .55 : .42 : T >= MATCH - RUSH ? 0.84 : 0.42')
    s=cambia(s,'  if (T >= (g.trial?90:MATCH) && g.win === -2) {','  if (!g.d2 && T >= (g.trial?90:MATCH) && g.win === -2) {')
    s=cambia(s,'  const S = g.sd[s];\n  return 0.6 *','  const S = g.sd[s];\n  if (S.dr) return .5 * S.h / S.hm;\n  return (g.d2 ? .5 : 0) + (g.d2 ? .5 : 1) * (0.6 *')
    s=cambia(s,'/ S.tot);\n};','/ S.tot));\n};')
    return s

def scena(s,cambia):
    # ogni mondo ha il suo castello e il suo drago
    if os.environ.get('SOLO4'): s=cambia(s,'  W = { ...o, g: create(o.seed, o.pl), ac: 0,','  if (!o.net && !o.trial) { o.a = 4; o.pl.forEach((p) => { p.ct = 4; p.cs = 0; }); }\n  W = { ...o, g: create(o.seed, o.pl), ac: 0,')
    s=cambia(s,'W.g.legacy = !!o.net;','W.g.legacy = !!o.net; if (o.net || o.trial) W.g.d2 = 0;')
    # mira e carte: il punto toccato si legge nello spazio vero
    s=cambia(s,'function toWorld(px, py) {','function toWorld(px, py, z = 12) {\n  if (R3 && mode === "fight") { const a = VRa.set(px / VW * 2 - 1, 1 - py / VH * 2, .5).unproject(CAM), o = CAM.position, k = (z - o.z) / (a.z - o.z); return [o.x + (a.x - o.x) * k, o.y + (a.y - o.y) * k]; }')
    s=cambia(s,'toWorld(q.x, 0)[0]','toWorld(q.x, q.y, 32)[0]')
    # la fine del drago e' gia' una scena: niente replay
    s=cambia(s,'    WINT = ORA;\n    SLO = 0.3;','    WINT = ORA;\n    if (g.d2 && g.sd[1 - g.win].dr) { SLO = .7; return; }\n    SLO = 0.3;')
    s=cambia(s,'  if (e.t === "win" && g.win >= 0 && !g.quit) {\n    const s = 1 - g.win','  if (e.t === "win" && g.win >= 0 && !g.quit && !g.d2) {\n    const s = 1 - g.win')
    s=cambia(s,'    if (e.t === "win" && g.win >= 0 && !g.quit) {\n      const bx2','    if (e.t === "win" && g.win >= 0 && !g.quit && !g.d2) {\n      const bx2')
    s=cambia(s,'        if (W === w) finalCut(w);\n      }, 2100);','        if (W === w) (w.g.d2 ? finish : finalCut)(w);\n      }, w.g.d2 && !w.g.quit ? 4300 : 2100);')
    # orologio e barre
    s=cambia(s,'T = Math.max(0, (g.trial?90:MATCH) - g.t * DT), late = T <= (g.trial?30:RUSH);','sup = g.d2 && g.ot && g.t >= g.ot, T = g.d2 ? sup ? supplT(g) : 999 : Math.max(0, (g.trial?90:MATCH) - g.t * DT), late = g.d2 ? sup : T <= (g.trial?30:RUSH);')
    s=cambia(s,'  $("tm").className = late ? "y" : "";','  $("tm").className = late ? "y" : "";\n  if (g.d2) dueHud(g, sup, f);')
    s=cambia(s,'    say("Energia x2!");\n    snd("allarme");','    say(g.d2 ? "Supplementari!" : "Energia x2!");\n    snd("allarme");')
    s=cambia(s,'function fightHud(full) {','''function dueHud(g, sup, f) {
  if (!sup) $("tm").textContent = "VS";
  const n = g.sd[0].dr || g.sd[1].dr;
  $("tl").textContent = sup ? g.sud ? "Il prossimo colpo decide" : "Energia x2" : g.caldo ? "Vampe roventi" : n ? "Drago in campo" : "Fino all’ultimo";
  [["hA", W.me], ["hB", f]].forEach(([i, q]) => { const e = $(i).closest(".side"), v = g.sd[q].dr ? "Drago" : "Castello"; if (e.dataset.lv !== v) { e.dataset.lv = v; $(i).parentNode.dataset.lv = v; } });
  $("hand").classList.toggle("giu", nascita(g));
}
function fightHud(full) {''')
    s=cambia(s,"Se dopo '+MATCH/60+' minuti sono accese tutte e due, vince chi ha il castello messo meglio: la Vampa conta per il 60%, le mura per il 40%.'","La prima volta il castello crolla e rinasce come <b>drago</b>: battilo di nuovo per vincere. Quando apre la bocca la Vampa è scoperta e subisce più danni. Non c’è un tempo limite: solo se rinascono tutti e due i draghi partono i <b>supplementari</b> da 60 secondi, e alla fine vince il drago con più vita.'")
    s=cambia(s,'al doppio della velocità nell’ultimo minuto.','al doppio della velocità nei supplementari.')
    # la Vampa si spegne nel crollo e si riaccende col drago
    s=cambia(s,'    h.position.x = X(cx(S.s, 1.5));\n','    h.position.x = X(cx(S.s, 1.5));\n    h.scale.setScalar(statoR(g, S.s).hs ?? 1);\n')
    s=cambia(s,'      w.py = w.y;\n','      { const r = statoR(g, S.s).up ?? 1; m.position.y = m.position.y * r + 2 * (1 - r); m.visible = r > .12; }\n      w.py = w.y;\n')
    s=cambia(s,'    if (WINT >= 0 && g.win === 1 - S.s && statoR(g, S.s).t >= 0) {','    if (S.dr) {')
    return s
