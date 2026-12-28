# ruoli: chi difende torna a cercare i nemici entrati nella propria meta' campo
import os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
REG='''
// ---- ruoli: dif = da quanto lontano una truppa torna indietro a difendere il castello ----
const RUOLI={scudiero:["Difesa",270],lanciere:["Difesa",270],ronin:["Difesa",150],predone:["Equilibrio",105],arciera:["Equilibrio",120],piromante:["Equilibrio",110],gigante:["Assalto",0],zappatore:["Assalto",0],ladro:["Assalto",0],falena:["Assalto",0],curatrice:["Supporto",0],tamburino:["Supporto",0],barricata:["Blocco",0]};
const RUTXT={Difesa:"Torna indietro a cercare chi entra nella tua metà campo",Equilibrio:"Avanza, ma si gira se un nemico vicino minaccia il castello",Assalto:"Punta sempre al castello nemico",Supporto:"Segue e aiuta le truppe vicine",Blocco:"Sta ferma e sbarra la strada"};
const difende=(g,u)=>g.legacy?0:(RUOLI[u.k]||[0,0])[1];
// l'invasore da fermare: il piu' vicino a me e al mio castello; se altri ci pensano gia', si va avanti
function invasore(g,u,K,dir,presi){
  const D=difende(g,u);let t=null,v=1e9;if(!D)return null;
  for(const o of g.u){
    if(o.s===u.s||o.hp<=0||CARDS[o.k].decay||CARDS[o.k].fly&&!K.air)continue;
    const dentro=(o.x-WW/2)*dir,mio=u.di===o.id;if(dentro>(mio?50:12))continue;
    const d=Math.abs(o.x-u.x);if(d>D*(mio?1.25:1))continue;
    if(!mio&&(presi.get(o.id)||0)>=o.hp)continue;
    const w=d+.35*(dentro+WW/2)-(mio?30:0)-(K.big&&CARDS[o.k].hp>=400?60:0);
    if(w<v){v=w;t=o}
  }
  if(t){presi.set(t.id,(presi.get(t.id)||0)+K.dmg*u.m/K.cd*6)}
  u.di=t?t.id:0;return t;
}
'''
def applica(s,cambia):
    s=cambia(s,'function repair(g, S) {',REG+'function repair(g, S) {')
    s=cambia(s,'  for (const u of g.u) {\n    if (u.hp <= 0) continue;\n    const K = CARDS[u.k], E = g.sd[1 - u.s], dir = u.s ? -1 : 1;','  const presi = new Map();\n  for (const u of g.u) {\n    if (u.hp <= 0) continue;\n    const K = CARDS[u.k], E = g.sd[1 - u.s], dir = u.s ? -1 : 1;')
    s=cambia(s,'    let t = null, v = K.r + 0.01;\n','    const inv = invasore(g, u, K, dir, presi), DF = difende(g, u) > 0;\n    let t = null, v = K.r + 0.01;\n')
    s=cambia(s,'if (d < v && (o.x - u.x) * dir > -14) {','if (d < v && (DF || (o.x - u.x) * dir > -14)) {')
    s=cambia(s,'    let wall = -1, wd = 1e9;\n    if (!t) for','    // chi lo sta inseguendo colpisce lui, se ci arriva\n    if (inv && Math.abs(inv.x - u.x) <= K.r && inv.sh <= 0) t = K.r > 30 && !K.sp ? copre(g, inv) : inv;\n    if (t && DF) u.ve = (t.x - u.x) * dir < -2 ? -1 : 1;\n    const indietro = !t && inv && (inv.x - u.x) * dir < 0;\n    let wall = -1, wd = 1e9;\n    if (!t && !indietro) for')
    s=cambia(s,'(o.x - u.x) * dir > -6 && (o.x - u.x) * dir < K.r + K.arc','(o.x - u.x) * dir * (u.ve || 1) > -6 && (o.x - u.x) * dir * (u.ve || 1) < K.r + K.arc')
    # si marcia verso l'invasore; chi aiuta segue i difensori
    s=cambia(s,'      if (!lead && (u.x - WW / 2) * dir','''      const segui = !lead && (K.heal || K.drum) && !g.legacy && g.u.find((o) => o.s === u.s && o.hp > 0 && o.ve < 0 && Math.abs(o.x - u.x) < 90);
      if (indietro || segui && (segui.x - u.x) * dir < -24) {
        const q = -dir;
        if (inv ? Math.abs(inv.x - u.x) > K.r * .8 : true) u.x += q * K.v * B.vel * R * DT / (1 + (K.fly ? 0 : Math.max(0, floorAt(g, u.x + q * 4) - floorAt(g, u.x))) * .16);
        u.ve = -1;
        u.mv = g.t;
      } else if (!lead && (u.x - WW / 2) * dir''')
    s=cambia(s,'        u.x += dir * K.v * B.vel * R * DT/(1+slope*.16);\n','        u.x += dir * K.v * B.vel * R * DT/(1+slope*.16);\n        u.ve = 1;\n')
    # il computer mette i difensori quando e' minacciato
    s=cambia(s,'        else v += 1.4;\n','        else v += 1.4;\n        if (!g.legacy && RUOLI[n][0] === "Difesa") v += 0.5;\n')
    # si voltano davvero, e uno scudo dice chi sta difendendo
    s=cambia(s,'m.position.set(X(a.x),a.y,a.z);m.scale.set(dir,1,1);m.visible=true;','a.d.volto=(a.d.volto??1)+((u.ve<0?-1:1)-(a.d.volto??1))*Math.min(1,dt*14);m.position.set(X(a.x),a.y,a.z);m.scale.set(dir*(Math.abs(a.d.volto)<.12?.12*(u.ve<0?-1:1):a.d.volto),1,1);m.visible=true;a.d.guar=(a.d.guar||0)+((u.di&&u.ve<0?1:0)-(a.d.guar||0))*Math.min(1,dt*9);if(a.d.guar>.05)put3(SCU,X(a.x),a.y-filaGiu(a.z)+a.H*1.1+9+Math.sin(now*6),25,11*a.d.guar,12*a.d.guar,1,foe?"#ff6a5a":"#6ec2ff");')
    s=cambia(s,'DYN.push(brickBatch);','''DYN.push(brickBatch);
const SCU=(()=>{const c=mk(64,64),x=c.getContext('2d');x.beginPath();x.moveTo(32,5);x.lineTo(56,13);x.quadraticCurveTo(57,43,32,59);x.quadraticCurveTo(7,43,8,13);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=6;x.strokeStyle='#0b0a16';x.stroke();x.beginPath();x.moveTo(32,17);x.lineTo(32,46);x.moveTo(20,28);x.lineTo(44,28);x.lineWidth=5;x.stroke();const m=inst(PG,BMt({map:ctex(c)}),60,22);DYN.push(m);return m})();''')
    return scena(s,cambia)
def scena(s,cambia):
    s=cambia(s,'    if (K.num > 1) riga("Truppe", K.num, null);','    if (RUOLI[k]) riga("Ruolo", RUOLI[k][0], null), out.push(`<p class="dim rud">${RUTXT[RUOLI[k][0]]}.</p>`);\n    if (K.num > 1) riga("Truppe", K.num, null);')
    s=cambia(s,"<i class=\"cost\">${K.c}</i><img class=\"ca\"","<i class=\"cost\">${K.c}</i>${(RUOLI[n]||[])[0]===\"Difesa\"?'<i class=\"scu\" aria-label=\"Difende\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z\"/></svg></i>':\"\"}<img class=\"ca\"")
    s=cambia(s,"Le truppe camminano e combattono da sole.')","Le truppe camminano e combattono da sole.')\n  +guB('Chi attacca e chi difende','<b>Scudiero, Lancieri e Ronin</b> difendono: se un nemico entra nella tua metà campo tornano indietro a cercarlo. Hanno uno scudetto sulla carta. <b>Predoni, Arciere e Piromante</b> avanzano, ma si girano se il nemico è vicino. <b>Gigante, Zappatore, Ladro e Falena</b> puntano sempre al castello nemico.')")
    return s
