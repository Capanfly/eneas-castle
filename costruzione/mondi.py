# i mondi dipinti: come stanno dietro ai castelli e cosa si muove dentro
import re
# linea del suolo nel disegno, altezza in unita' di campo, respiro della luce, tremolio dell'aria, cosa vola
MONDI=[dict(g=.6289,h=270,viv=.10,onda=0,pet=['#ffffff','#fff3c8']),
 dict(g=.6240,h=270,viv=.12,onda=.0005,pet=['#e0401c','#f28a1e','#c9281a']),
 dict(g=.6328,h=262,viv=.05,onda=0),
 dict(g=.6328,h=272,viv=.30,onda=.0011),
 dict(g=.6328,h=268,viv=.34,onda=.0016),
 dict(g=.6328,h=276,viv=.14,onda=0,pet=['#ffb7d2','#ff8fb8','#ffe3ee']),
 dict(g=.6445,h=250,viv=.30,onda=.0004,vola='lan',col=['#ffb050','#ff9238','#ffd080']),
 dict(g=.6396,h=214,viv=.22,onda=.0022,vola='bol',col=['#e8fffa','#b8fff0','#ffffff']),
 dict(g=.6387,h=244,viv=.22,onda=.0004,vola='luc',col=['#ffffff','#ffc0f4','#a8e4ff','#d8b8ff']),
 dict(g=.6338,h=272,viv=.30,onda=.0010,vola='bra',col=['#7fe0ff','#4aa8ff','#8cffcc']),
 dict(g=.6338,h=236,viv=.12,onda=0,vola='sab',col=['#ffd050','#ffe9a0','#f0b030']),
 dict(g=.6328,h=246,viv=.34,onda=.0014,vola='vam',col=['#3f9cff','#ff4a24'])]
# nome, trofei, sole, luce, ambiente, ombre, aria, tinta (asc = qui non piove)
NUOVE='''  { n: "Trono del Cielo", t: 1200, sun: [-0.6, 0.85, 0.62], sc: "#ffe0cc", am: "#d8c0dc", sh: 0.38, fog: "#f0d0d8", tint: "#fff2f0" },
  { n: "Porto delle Mille Lanterne", t: 1600, sun: [-0.5, 1, 0.5], sc: "#ffc48a", am: "#6a74b0", sh: 0.45, fog: "#1a2350", tint: "#d8c0c8", asc: 1 },
  { n: "Tempio Sommerso", t: 2100, sun: [-0.3, 1, 0.5], sc: "#c8fff0", am: "#6cb8bc", sh: 0.34, fog: "#1c8c94", tint: "#c0ece8", asc: 1 },
  { n: "Deserto di Cristallo", t: 2700, sun: [-0.6, 0.85, 0.62], sc: "#ffe0ff", am: "#c0a0e0", sh: 0.4, fog: "#b884d8", tint: "#f4e0ff", asc: 1 },
  { n: "Cimitero dei Draghi", t: 3400, sun: [-0.5, 0.95, 0.55], sc: "#d0e0ff", am: "#8c9cc8", sh: 0.44, fog: "#5a70a8", tint: "#ccd8f4", asc: 1 },
  { n: "Ingranaggi del Tempo", t: 4200, sun: [-0.55, 0.95, 0.62], sc: "#fff0cc", am: "#ccd8f0", sh: 0.32, fog: "#c8d8f0", asc: 1 },
  { n: "Cuore della Vampa", t: 5200, sun: [-0.5, 0.95, 0.6], sc: "#ffd8c0", am: "#8880c0", sh: 0.46, fog: "#1c1430", tint: "#e4d4f0", asc: 1 }
];'''
VECCHI=['a28f418b7055fb3cf','adfb54743f7fc3c99','a106ba09301d12b4e','ae5589398681d9739','ae8f19b3a9ef216f0','ab733040b2783f203']
def applica(s,cambia):
    import json
    i=s.index('  { n: "Trono del Cielo"');j=s.index('];',i)+2;s=s[:i]+NUOVE+s[j:]
    s=cambia(s,'  a5: risorsa(','  '+' '.join('a%d: risorsa("./mondi/m%d.webp"),'%(i,i) for i in range(6,12))+'\n  '+' '.join('t%d: risorsa("./mondi/t%d.webp"),'%(i,i) for i in range(12))+'\n  a5: risorsa(')
    s=cambia(s,'k < 6; k++) if (k !== a && !document.querySelector("canvas[data-ar]")) delete','k < ARENAS.length; k++) if (k !== a) delete')
    s=cambia(s,'a: 5 - Math.abs(seedOf(id)) % 6','a: ARENAS.length - 1 - Math.abs(seedOf(id)) % ARENAS.length')
    # oltre la sesta arena i premi crescono piano: l'economia resta quella bilanciata
    s=cambia(s,'const arenaOf = (t)','const premioA = (t) => { const a = arenaOf(t); return Math.min(a, 5) + Math.max(0, a - 5) * .25; }, arenaOf = (t)')
    s=cambia(s,'(1 + arenaOf(me.tr) * 0.4)','(1 + premioA(me.tr) * 0.4)')
    s=cambia(s,'boxK = () => 1 + arenaOf(me.best) * 0.25, goldK = () => 1 + arenaOf(me.best) * 0.4','boxK = () => 1 + premioA(me.best) * 0.25, goldK = () => 1 + premioA(me.best) * 0.4')
    s=cambia(s,': "Sei arrivato in cima!"}',': a1 === ARENAS.length - 1 ? "Sei arrivato in cima, nel cuore della Vampa!" : "Un mondo leggendario si apre davanti a te."}')
    s=cambia(s,'!me.lq&&!quietFilm()&&cloud>.1&&!a.ash','!me.lq&&!quietFilm()&&!a.asc&&cloud>.1&&!a.ash')
    for i,f in enumerate(VECCHI): s=cambia(s,'  a%d: risorsa("./%s.jpeg"),'%(i,f),'  a%d: risorsa("./mondi/m%d.webp"),'%(i,i))
    s=cambia(s,'const bgM = new T3.ShaderMaterial({ uniforms: {','const MONDI = '+json.dumps(MONDI,separators=(',',':'))+';\nconst bgM = new T3.ShaderMaterial({ uniforms: { mo: { value: new T3.Vector4(.63, 270, 0, 0) }, te: { value: 0 },')
    # il disegno sta centrato tra i castelli; oltre i bordi si specchia (li' ci sono le torri)
    s=cambia(s,'uniform sampler2D t; uniform float o;','uniform vec4 mo; uniform float te; uniform sampler2D t; uniform float o;')
    s=cambia(s,'vec3 q = texture2D(t, clamp(vec2(v.x, y), .001, .999)).rgb;','''vec2 p = vec2((v.x - .5) * 1140. / (mo.y * 1.5) + .5, 1. - mo.x + (v.y * 570. - 240.) / mo.y); float alt = p.y; p.x += sin(p.y * 90. + te * 1.7) * mo.w * (sin(te * .6 + p.x * 9.) * .5 + 1.) * smoothstep(1.02, .5, alt); p = abs(mod(p + 1., 2.) - 1.); vec3 q = texture2D(t, clamp(p, .001, .999)).rgb; float lum = max(q.r, max(q.g, q.b)); q += q * smoothstep(.62, 1., lum) * mo.z * (sin(te * 1.15 + p.x * 3.) * .5 + .5) * step(1. - mo.x, alt); q = mix(q, k, smoothstep(.93, 1.02, alt));''')
    s=cambia(s,'  bgM.uniforms.t.value = t;\n  {','  bgM.uniforms.t.value = t;\n  { const M = MONDI[a]; bgM.uniforms.mo.value.set(M.g, M.h, M.viv, M.onda); }\n  {')
    # il giorno passa ancora, ma il mondo resta sempre bello da vedere
    s=cambia(s,'  bgM.uniforms.dusk.value.set((1-night*.62+gold*.12)*dim,(1-night*.57-gold*.12)*dim,(1-night*.24-gold*.17)*dim);','  bgM.uniforms.te.value=quietFilm()?0:V.t%5400;\n  bgM.uniforms.dusk.value.set((1-night*.34+gold*.05)*dim,(1-night*.30-gold*.05)*dim,(1-night*.12-gold*.07)*dim);')
    s=cambia(s,'  const A = ARENAS[V.a];\n  if (A.snow ||','''  const A = ARENAS[V.a], PE = MONDI[V.a].pet;
  if (PE && !me.lq) for (let i = 0; i < 44; i++) {
    const [a, b, c] = amb[i], y = 170 - (b * 190 + now * (7 + c * 8)) % 190, tw = Math.sin(now * (1.3 + c) + a * 20);
    if (y > 0) put3(PETALI, (a * 640 + now * (9 + c * 9)) % 640 - 80, y, 2 - c * 60, 3.4 + c * 2.6, (2.2 + c * 1.5) * (.35 + .65 * Math.abs(tw)), 1, PE[i % PE.length], now * (.5 + c) + a * 9);
  }
  volano(MONDI[V.a], now);
  if (A.snow ||''')
    s=cambia(s,'const FIRE = ["#ffd060"','''function volano(M, now) {
  if (!M.vola) return;
  const q = M.vola, n = me.lq ? 12 : q === "lan" ? 26 : 46;
  for (let i = 0; i < n; i++) {
    const [a, b, c] = amb[i % amb.length], r = M.col[i % M.col.length], z = 2 - c * 60;
    let x = a * 640 - 80, y, k = Math.min(1, .55 + .45 * Math.sin(now * (1.5 + c * 2) + a * 30));
    if (q === "sab") y = 185 - (b * 190 + now * (16 + c * 18)) % 190;
    else if (q === "luc") y = 12 + b * 165 + Math.sin(now * .5 + a * 9) * 7;
    else y = (b * 190 + now * (q === "lan" ? 5 + c * 5 : q === "bol" ? 13 + c * 12 : 10 + c * 16)) % 190;
    x += Math.sin(now * .7 + c * 9 + y * .03) * (q === "bol" ? 5 : 9);
    if (q === "lan") { const h = 6 + c * 6; put3(GLO, x, y, z, h * 3, h * 3, 1, "#7a3408"); put3(LANTERNE, x, y, z, h * .8, h, 1, r, Math.sin(now * .8 + a * 9) * .12); }
    else if (q === "bol") { const h = 2.4 + c * 5; put3(BOLLE, x, y, z, h, h, 1, r); }
    else if (q === "luc") put3(STELLE, x, y, z, (4 + c * 7) * k, (4 + c * 7) * k, 1, r, now * .2 + a * 6);
    else if (q === "vam") put3(GLO, x, y, z, 3 + c * 5, 5 + c * 8, 1, M.col[x + Math.sin(i * 7) * 60 < 240 ? 0 : 1]);
    else put3(GLO, x, y, z, 2.6 + c * 3.4, q === "sab" ? 4 + c * 7 : 2.6 + c * 3.4, 1, r);
  }
}
const FIRE = ["#ffd060"''')
    s=cambia(s,'ANE = inst(','PETALI = inst(PG, BMt({ map: dot(48, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(3, 24); g.quadraticCurveTo(22, 2, 45, 24); g.quadraticCurveTo(22, 46, 3, 24); g.fill(); }), opacity: .92 }), 60, -3), LANTERNE = inst(PG, BMt({ map: dot(64, (g) => { const q = g.createLinearGradient(0, 4, 0, 60); q.addColorStop(0, "#c8a090"); q.addColorStop(.6, "#fff4e0"); q.addColorStop(1, "#ffffff"); g.fillStyle = q; g.beginPath(); g.moveTo(14, 8); g.lineTo(50, 8); g.lineTo(45, 58); g.lineTo(19, 58); g.fill(); g.strokeStyle = "#7a4a30"; g.lineWidth = 2; g.stroke(); }) }), 60, -3), BOLLE = inst(PG, BMt({ map: dot(64, (g) => { g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 27, 0, 7); g.stroke(); g.fillStyle = "#ffffff30"; g.fill(); g.lineWidth = 5; g.beginPath(); g.arc(32, 32, 18, 3.5, 4.6); g.stroke(); }), opacity: .75 }), 60, -3), STELLE = inst(PG, BMt({ map: dot(64, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(32, 0); g.quadraticCurveTo(33, 31, 64, 32); g.quadraticCurveTo(33, 33, 32, 64); g.quadraticCurveTo(31, 33, 0, 32); g.quadraticCurveTo(31, 31, 32, 0); g.fill(); }), blending: T3.AdditiveBlending }), 60, -3), ANE = inst('); s=cambia(s,'ANE, ','ANE, PETALI, LANTERNE, BOLLE, STELLE, ')
    s=cambia(s,'const i = img("a" + a), f = () => g.drawImage(i, 420, 235, 1200, 560, 0, 0, 300, 140)','const i = img("t" + a), f = () => g.drawImage(i, 0, 0, 300, 140)')
    s=cambia(s,'new T3.PlaneGeometry(1200, 260), new T3.ShadowMaterial','new T3.PlaneGeometry(1200, 176), new T3.ShadowMaterial'); s=cambia(s,'shP.position.set(240, 0.1, 40);','shP.position.set(240, 0.1, 84);')
    # senza 3D: stesso posto, stesso specchio
    s=cambia(s," if(bg.ok)ctx.drawImage(bg,0,0,VW,VH);","""
 if(bg.ok){const M=MONDI[V.a],h=M.h*KK,w=h*1.5,x=OX+240*KK-w/2,y=GY*KK-M.g*h;ctx.drawImage(bg,0,0,bg.naturalWidth,6,0,0,VW,Math.max(0,y)+1);for(const j of [-1,1,0]){ctx.save();ctx.translate(x+w/2+j*w,y);if(j)ctx.scale(-1,1);ctx.drawImage(bg,-w/2-.5,0,w+1,h);ctx.restore()}}""")
    return s
