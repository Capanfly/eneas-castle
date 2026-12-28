# regole delle quattro truppe nuove: Scudiero, Lanciere, Tamburino, Ronin
def regole(s,cambia):
    s=cambia(s,'d: "Vola, solo chi tira la raggiunge" }\n};','''d: "Vola, solo chi tira la raggiunge" },
  scudiero: { n: "Scudiero", c: 3, a: 1, num: 1, hp: 640, dmg: 30, cd: 1.1, r: 12, v: 27, guard: 48, d: "Ferma frecce e magie dirette a chi gli sta dietro" },
  lanciere: { n: "Lancieri", c: 3, a: 2, num: 2, hp: 132, dmg: 36, cd: 1.1, r: 23, v: 31, big: 2.6, d: "Fanno danni enormi alle truppe grandi" },
  tamburino: { n: "Tamburino", c: 3, a: 3, num: 1, hp: 330, dmg: 0, cd: 0.8, r: 0, v: 32, drum: 1.4, d: "Le truppe vicine sono più veloci" },
  ronin: { n: "Ronin", c: 4, a: 4, num: 1, hp: 300, dmg: 65, cd: 1.1, r: 17, v: 35, par: 6, arc: 13, d: "Para i colpi e falcia chi ha davanti" }
};''')
    s=cambia(s,'function hurt(g, u, n) {\n  if (u.sh > 0 || u.hp <= 0) return;','''// chi porta lo scudo copre i compagni a terra che gli stanno dietro
function copre(g, t) {
  if (CARDS[t.k].fly || CARDS[t.k].guard) return t;
  const dir = t.s ? -1 : 1;
  let b = t, v = 1e9;
  for (const o of g.u) {
    const d = (o.x - t.x) * dir, G = CARDS[o.k].guard;
    if (G && o.s === t.s && o.hp > 0 && !(o.ice > 0) && d > -6 && d < G && d < v) v = d, b = o;
  }
  return b;
}
const ritmo = (g, u) => CARDS[u.k].drum ? 1 : g.u.reduce((v, o) => CARDS[o.k].drum && o.s === u.s && o.hp > 0 && !(o.ice > 0) && Math.abs(o.x - u.x) < 62 ? Math.max(v, CARDS[o.k].drum) : v, 1);
function hurt(g, u, n) {
  if (u.sh > 0 || u.hp <= 0) return;
  if (CARDS[u.k].par && n > 15 && !(u.ice > 0) && g.t >= (u.pr || 0)) {
    u.pr = g.t + CARDS[u.k].par * TPS;
    u.cd = Math.min(u.cd, 0.1);
    g.ev.push({ t: "par", x: u.x, y: u.y + 12, s: u.s });
    return;
  }''')
    s=cambia(s,'''        g.ev.push({ t: "bolt", k: "torre", x, y: (w.y + 0.7) * CELL, a: t.x, b: t.y + 9 });
        hurt(g, t, TWR.dmg * S.k * S.b.tor);''','''        const q = copre(g, t);
        g.ev.push({ t: "bolt", k: "torre", x, y: (w.y + 0.7) * CELL, a: q.x, b: q.y + 9 });
        hurt(g, q, TWR.dmg * S.k * S.b.tor * (q === t ? 1 : 0.6));''')
    s=cambia(s,'    u.cd -= DT;\n    if (K.heal && u.cd <= 0) {','''    const R = ritmo(g, u);
    u.cd -= DT * R;
    if (K.drum && u.cd <= 0) {
      u.cd = K.cd;
      if (g.u.some((o) => o !== u && o.s === u.s && o.hp > 0 && !CARDS[o.k].decay && Math.abs(o.x - u.x) < 62)) {
        u.at = g.t;
        g.ev.push({ t: "drum", x: u.x, y: 10, s: u.s });
      }
    }
    if (K.heal && u.cd <= 0) {''')
    s=cambia(s,'    let wall = -1, wd = 1e9;\n    if (!t) for','    if (t && K.r > 30 && !K.sp) t = copre(g, t);\n    let wall = -1, wd = 1e9;\n    if (!t) for')
    s=cambia(s,'    if (t || wall >= 0 && wd <= K.r) {','    if (!K.drum && (t || wall >= 0 && wd <= K.r)) {')
    s=cambia(s,'      else if (t) hurt(g, t, K.dmg * D);','''      else if (t) {
        const H = CARDS[t.k], n = K.dmg * D * (K.big && H.hp >= 400 && !H.decay ? K.big : 1) * (K.r > 30 && H.guard ? 0.6 : 1);
        if (K.arc) for (const o of g.u) if (o !== t && o.s !== u.s && o.hp > 0 && !(CARDS[o.k].fly && !K.air) && (o.x - u.x) * dir > -6 && (o.x - u.x) * dir < K.r + K.arc) hurt(g, o, n * 0.7);
        hurt(g, t, n);
      }''')
    s=cambia(s,'const lead = K.heal && g.u','const lead = (K.heal || K.drum) && g.u'); s=cambia(s,'!CARDS[o.k].heal && !CARDS[o.k].decay &&','!CARDS[o.k].heal && !CARDS[o.k].drum && !CARDS[o.k].decay &&')
    s=cambia(s,'u.x += dir * K.v * B.vel * DT/','u.x += dir * K.v * B.vel * R * DT/')
    # il bot: il tamburo serve solo se c'e' qualcuno da accompagnare; le lance contro i grandi
    s=cambia(s,'      if (t) {\n        if (K.siege) v -= 0.5;','      if (K.drum) {\n        const o = mine2.filter((u) => !CARDS[u.k].decay && !CARDS[u.k].drum);\n        if (o.length < 2) continue;\n        v += 0.5 + o.length * 0.2;\n        a = ["p", i, Math.round(o.reduce((q, u) => q + u.x, 0) / o.length - dir * 20)];\n      } else if (t) {\n        if (K.big && CARDS[t.k].hp >= 400) v += 0.8;\n        if (K.siege) v -= 0.5;')
    return s

NUOVE={'scudiero':'predone','lanciere':'arciera','tamburino':'zappatore','ronin':'ladro'} # da chi prendono gambe, passi e voci
def grafica(s,cambia):
    import os,json
    T='''  scudiero: { q: 0, e: "acciaio", h: "plume", s: ["Scudiero", "Guardia del Re", "Bastione del Leone"], f: "Dietro di lui c'è sempre posto." },
  lanciere: { q: 0, e: "natura", h: "horn", s: ["Lanciere", "Lame Danzanti", "Stirpe del Drago"], f: "Più è grande, più è facile da colpire." },
  tamburino: { q: 2, e: "tuono", h: "horn", s: ["Tamburino", "Battito di Guerra", "Signore dei Tuoni"], f: "Un colpo per il cuore, uno per i piedi." },
  ronin: { q: 3, e: "marea", h: "plume", s: ["Ronin", "Lama Errante", "Ronin della Grande Onda"], f: "Non serve nessuno. Oggi fa eccezione." },
'''
    s=cambia(s,'  bruno: { q: 3, e: "roccia"',T+'  bruno: { q: 3, e: "roccia"')
    s=cambia(s,'  falena3: risorsa("./a344e18395808038a.jpeg"),','  falena3: risorsa("./a344e18395808038a.jpeg"),\n'+''.join('  %s%d: risorsa("./truppe/%s%d.webp"),\n'%(k,i,k,i) for k in NUOVE for i in(1,2,3)))
    s=cambia(s," barricata:['Difesa',"," scudiero:['Copertura','#2546a8','#2746b3','#1d2c66',.98,1.06,.5],\n lanciere:['Contro i giganti','#2856a4','#204b9b','#23407e',.96,.8,1.3],\n tamburino:['Ritmo di guerra','#274fae','#274fae','#2b2f66',.92,.92,.6],\n ronin:['Parata e fendente','#2b4a94','#24418c','#1f2f63',1,.88,1.5],\n barricata:['Difesa',")
    s=cambia(s,'curatrice:[4,4,4]})[k][st-1]','curatrice:[4,4,4]}[k]||[1,2,2])[st-1]'); s=cambia(s,"const style=({bruno:","const style=({bruno:")
    s=cambia(s,' const p=bodies[id];\n if(castInfo[k]',' const p=bodies[id];\n if(castInfo[k]')
    A=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/fonte/truppe/ancore.json'))
    s=cambia(s,'const bodyAnchor={','// quanta figura sta sotto la cintura (lance, trecce, scudi)\nconst bodyGiu={'+','.join('%s:%s'%(k,v[1]) for k,v in A.items())+'};\nconst bodyAnchor={'+','.join('%s:%s'%(k,v[0]) for k,v in A.items())+',')
    s=cambia(s,"robe=['piromante','cenere','curatrice','ondina'].includes(k)","robe=['piromante','cenere','curatrice','ondina','ronin'].includes(k)")
    s=cambia(s,'const h=Math.min(heavy?57:55,(hero?87:84)/w),b=h*w','const giu=bodyGiu[k+st],h=giu===undefined?Math.min(heavy?57:55,(hero?87:84)/w):Math.min(57/(1-giu),92/w),b=h*w')
    s=cambia(s,'const X=-anchor*b,Y=4-h,','const X=-anchor*b,Y=4-h*(1-(giu||0)),')
    s=cambia(s,' c.beginPath();c.moveTo(X-1,Y-1);c.lineTo(X+b+1,Y-1);\n c.lineTo(X+b+1,-5);',' if(giu===undefined){c.beginPath();c.moveTo(X-1,Y-1);c.lineTo(X+b+1,Y-1);\n c.lineTo(X+b+1,-5);')
    s=cambia(s,'c.lineTo(X-1,-1);c.closePath();c.clip();\n c.drawImage(im,X,Y,b,h);','c.lineTo(X-1,-1);c.closePath();c.clip()}\n c.drawImage(im,X,Y,b,h);')
    s=cambia(s,'i.onerror=()=>{i.failed=true};i.src = WR[k];','i.onerror=()=>{i.failed=true};if(WR[k])i.src = WR[k];else i.failed=true;')
    s=cambia(s,'const PV = { predone: 0.5,','for (const [a, b] of '+str([[a,b] for a,b in NUOVE.items()])+') for (const k of Object.keys(SUONI)) for (const p of ["c_" + b, "v_" + b + "_", "p_" + b]) if (k.startsWith(p)) SUONI[k.replace(b, a)] ??= SUONI[k];\nconst PV = { scudiero: 0.55, lanciere: 0.42, tamburino: 0.42, ronin: 0.38, predone: 0.5,')
    s=cambia(s,'    if (e.t === "heal") puff(x, y, 2, ["#a0f080"], 14, 14, -10);','    if (e.t === "heal") puff(x, y, 2, ["#a0f080"], 14, 14, -10);\n    if (e.t === "drum") puff(x, y + 34, 2, ["#ffb84a", "#5aa8e0"], 30, 24, -6);\n    if (e.t === "par") puff(x, y, 14, ["#ffffff", "#9fe0ff", "#ffe28a"], 70, 40, 20);')
    s=cambia(s,"   else if(bow){c.moveTo(14,-66+i*4)","   else if(k==='tamburino')c.ellipse(14,-50,(1.35-hit)*30+i*11,(1.35-hit)*26+i*9,0,-1.25,1.25);\n   else if(bow){c.moveTo(14,-66+i*4)")
    s=cambia(s,'    if (t === "heal") sndB("cura", { x, g: 0.5 });','    if (t === "heal") sndB("cura", { x, g: 0.5 });\n    if (t === "drum") sndB("tonfo", { x, v: 0.5, r: 0.8, g: 0.3 });\n    if (t === "par") sndB("spada2", { x, v: 1, r: 1.35 });')
    s=cambia(s,'    if (K.cd >= 0.5 && K.dmg) riga("Colpisce ogni"','''    if (K.guard) riga("Copre chi sta dietro per", it1(K.guard / CELL), null, "", " blocchi");
    if (K.big) riga("Contro truppe grandi", "x" + it1(K.big), 1);
    if (K.drum) riga("Velocità dei vicini", "+" + Math.round(K.drum * 100 - 100) + "%", 0.8);
    if (K.par) riga("Para un colpo ogni", K.par, null, "", " secondi");
    if (K.arc) riga("Danno agli altri nel fendente", "70%", 0.7);
    if (K.cd >= 0.5 && K.dmg) riga("Colpisce ogni"''')
    s=cambia(s,'else sndB("spada" + (1 + (g.t + a.id) % 3)','else if (a.k !== "tamburino") sndB("spada" + (1 + (g.t + a.id) % 3)')
    return s
