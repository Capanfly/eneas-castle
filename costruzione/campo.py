# campo di battaglia leggibile: tre file in profondita', colori di squadra, effetti piu' puliti, marcia piu' svelta
import re
def applica(s,cambia):
    # --- marcia: 10% di tempo in meno, 5% per chi e' gia' veloce (ladro, zappatore, falena)
    i=s.index('const CARDS = {');j=s.index('\n};',i)
    v=lambda m:m[1]+format(round(int(m[2])/(.95 if int(m[2])>=38 else .9),1),'g')+','
    b,n=re.subn(r'(hp: \d+.*? v: )(\d+),',v,s[i:j]);assert n==13,n
    s=s[:i]+b+s[j:]
    s=cambia(s,'K.v > 45 ? "Molto alta" : K.v > 32 ? "Alta" : K.v > 24 ? "Media" : "Bassa", K.v / 58','K.v > 48 ? "Molto alta" : K.v > 35.5 ? "Alta" : K.v > 26.6 ? "Media" : "Bassa", K.v / 61')
    # --- tre file
    s=cambia(s,'function castMove(g,V,u){','''// ogni truppa sceglie entrando la fila piu' libera: dietro (0), in mezzo (1), davanti (2)
const FILE_Z=[11,50,88],FILE=new WeakMap(),filaGiu=z=>(z-20)*.175;
function fila(g,u){
 let f=FILE.get(u);if(f!==undefined)return f;
 if(u.k==='gigante')f=0;else if(u.k==='barricata'||u.k==='falena')f=1;
 else{const n=[.6,.1,0];for(const o of g.u){const q=FILE.get(o);if(o!==u&&q!==undefined&&o.hp>0)n[q]+=(o.s===u.s?1:.45)*Math.max(0,1-Math.abs(o.x-u.x)/110)*(o.k==='gigante'?1.6:1)}f=n.indexOf(Math.min(...n))}
 FILE.set(u,f);return f
}
const filaZ=(g,u)=>FILE_Z[fila(g,u)]+(u.id*7%5-2)*1.6;
// quanto e' profondo il punto x: serve agli effetti, che nelle regole non hanno profondita'
function profondo(g,x,y=0){let b=15,m=13;for(const u of g.u){const d=Math.abs(u.x-x)+(CARDS[u.k].fly?Math.abs(u.y-y)*.5:0);if(d<m){m=d;b=filaZ(g,u)}}return b}
function castMove(g,V,u){''')
    s=cambia(s,'H=41*kbig(k,st)*Z*castInfo[k][4],z=13+(u.id*7%5-2)*3.5;',"H=(k==='gigante'||k==='barricata'?41:36)*kbig(k,st)*Z*castInfo[k][4],z=filaZ(g,u);")
    s=cambia(s,'''  let front=Infinity;
  for(const u of line){
   const x=coord(u)*dir,sz=u.k==='gigante'?17:10;''','''  const fr=[Infinity,Infinity,Infinity];
  for(const u of line){
   const F=fila(g,u),front=fr[F],x=coord(u)*dir,sz=u.k==='gigante'?17:12;''')
    s=cambia(s,'const at=Math.max(x-34,Math.min(boundary,front-sz));','const at=Math.max(x-38,Math.min(boundary-[5,14,0][F],front-sz));')
    s=cambia(s,'   front=at-sz;out.set(u,dir*(at-x))','   fr[F]=at-sz;out.set(u,dir*(at-x))')
    s=cambia(s,'Y=-(y-(z-17)*.32);','Y=-(y-(z-17)*.175);'); s=cambia(s,"Y=(z-17)*.32-y-H*(k==='falena'?.8:1.14)-3;","Y=(z-17)*.175-y-H*(k==='falena'?.8:1.14)-3;")
    s=cambia(s,'skin.renderOrder=CMD[k]?4.6:5+(u.z||17)*.01;','skin.renderOrder=CMD[k]?4.6:5+(u.z||17)*.0098;')
    s=cambia(s,'castMesh(m,d.k,d.st,36*castInfo[d.k][4]','castMesh(m,d.k,d.st,32*castInfo[d.k][4]')
    # --- squadra: cerchio sotto i piedi e filo di colore attorno alla figura
    s=cambia(s,'BAR = inst(PG, MB(','ANE = inst(PG, BMt({ map: dot(128, (g) => { const q = g.createRadialGradient(64, 64, 20, 64, 64, 62); q.addColorStop(0, "rgba(255,255,255,.22)"); q.addColorStop(.62, "rgba(255,255,255,.34)"); q.addColorStop(.7, "rgba(255,255,255,1)"); q.addColorStop(.9, "rgba(255,255,255,1)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }), depthTest: false, opacity: .8 }), 90, 4.5), BAR = inst(PG, MB(')
    i=s.index('const DYN = [') if 'const DYN = [' in s else s.index('DYN = [');i=s.index('[',i)+1;s=s[:i]+'ANE, '+s[i:]
    s=cambia(s,'     blob(X(a.x),d.z+1,a.H*.81);','''     blob(X(a.x),d.z+1,a.H*.81);
     put3(ANE,X(a.x),K.fly?.6:a.y+.6,d.z+1,a.H*.74,a.H*.95,1,foe?"#ff3b30":"#2f9bff",0,-1.5708);''')
    s=cambia(s,"if(st===3)glow(X(a.x),a.y+13,a.z-2,16*B,foe?'#481710':'#18375a');","if(st===3)glow(X(a.x),a.y+13,a.z-2,13*B,foe?'#2a0d09':'#0e2136');")
    s=cambia(s,'bar(X(a.x),a.y+a.H*(K.fly?.86:1.13),','bar(X(a.x),a.y-filaGiu(a.z)+a.H*(K.fly?.86:1.1),')
    s=cambia(s,'if(!CMD[k])mat.onBeforeCompile=bordoTruppa;','if(!CMD[k]){const sq=new T3.Color(foe?"#e0140c":"#0a5cff");mat.onBeforeCompile=o=>{o.uniforms.sq={value:sq};bordoTruppa(o)}}')
    s=cambia(s,"const bordoTruppa=o=>{","const bordoTruppa=o=>{o.fragmentShader='uniform vec3 sq;\\n'+o.fragmentShader;")
    s=cambia(s,'const float r=.0065;','const float r=.0085;'); s=cambia(s,'vec3 col=mix(vec3(.030,.018,.055),diffuseColor.rgb,a0);','vec3 col=mix(sq,diffuseColor.rgb,a0);')
    # --- strada larga, una per arena
    s=cambia(s,'const shP = new T3.Mesh(','''const STR = {}, strada = (a) => STR[a] ||= (() => { const i = new Image(); i.src = risorsa("./strade/s" + a + ".webp"); return i; })();
const strP = new T3.Mesh(new T3.PlaneGeometry(760, 34), new T3.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false }));
strP.rotation.x = -PIT; strP.position.set(240, 0, -.5).addScaledVector(UP, -12); strP.renderOrder = -9; strP.visible = false; SC.add(strP);
function stradaT(a) {
  const i = strada(a), m = strP.material;
  if (strP.userData.a === a) return;
  if (!i.complete || !i.naturalWidth) { strP.visible = false; return; }
  m.map?.dispose(); m.map = new T3.Texture(i); m.map.encoding = T3.sRGBEncoding; m.map.generateMipmaps = false; m.map.minFilter = T3.LinearFilter; m.map.needsUpdate = m.needsUpdate = true;
  strP.userData.a = a; strP.visible = true;
}
const shP = new T3.Mesh(''')
    s=cambia(s,'  sky(g,V);terrain(g,V);','  sky(g,V);stradaT(V.a);terrain(g,V);')
    s=cambia(s,' liteTerrain(ctx);\n const sprite',' liteTerrain(ctx);{const i=strada(V.a);if(i.complete&&i.naturalWidth)ctx.drawImage(i,-140,-5,760,34)}\n const sprite')
    s=cambia(s,"  ctx.save();ctx.translate(X,Y);ctx.scale(foe?-1:1,1);","  ctx.beginPath();ctx.ellipse(X,Y+(k==='falena'?y:0),H*.34,H*.075,0,0,7);ctx.strokeStyle=foe?'#ff3b30':'#2f9bff';ctx.lineWidth=1.3;ctx.stroke();\n  ctx.save();ctx.translate(X,Y);ctx.scale(foe?-1:1,1);")
    # --- effetti: alla profondita' giusta e piu' leggeri
    s=cambia(s,'function puff(x, y, n, cols,','let FXZ = 14, FXK = 1;\nfunction puff(x, y, n, cols,')
    s=cambia(s,'P.push({ d, x, y, z: 14 + (Math.random() - 0.5) * 14,','P.push({ d, x, y, z: FXZ + (Math.random() - 0.5) * 14,')
    s=cambia(s,'s: hard ? 1.6 + Math.random() * 3.4 : (d ? 7 : 4) + Math.random() * 8, h: hard','s: FXK * (hard ? 1.6 + Math.random() * 3.4 : (d ? 7 : 4) + Math.random() * 8), h: hard')
    s=cambia(s,'    const x = e.x, y = e.y;\n    regiaFx(e, g, me2);','''    const x = e.x, y = e.y;
    FXZ = /^(hit|die|drum|par|heal)$/.test(e.t) ? profondo(g, x, y) : 14;
    if (e.t === "bolt") { e.b -= filaGiu(profondo(g, e.a, e.b)); if (e.k !== "torre") e.y -= filaGiu(profondo(g, x, y)); }
    regiaFx(e, g, me2);''')
    s=cambia(s,'puff(x, y, 3, ["#fff", "#ffe078"], 50, 10);','FXK = 0.42;\n      puff(x, y, 3, ["#ffcf70", "#ff9c48"], 46, 10);\n      FXK = 1;')
    s=cambia(s,'puff(x, y, 14, ["#ffffff", "#9fe0ff", "#ffe28a"], 70, 40, 20);','{ FXK = 0.6; puff(x, y, 9, ["#9fe0ff", "#ffe28a"], 70, 40, 20); FXK = 1; }')
    s=cambia(s,'  g.ev.length = 0;\n}\nconst SUONI','  FXZ = 14;\n  g.ev.length = 0;\n}\nconst SUONI')
    s=cambia(s,'c.save();c.globalAlpha*=hit;\n  const spell','c.save();c.globalAlpha*=hit*.5;\n  const spell'); s=cambia(s,'c.lineWidth=(i===1?1.5:3.1)*hit;','c.lineWidth=(i===1?1.2:2)*hit;')
    # --- numeri: piu' piccoli, e i colpi vicini si sommano in uno solo
    s=cambia(s,'n2.id === id && n2.k === k && n2.t < 0.3);','n2.id === id && (n2.k === k || n2.k < 2 && k < 2) && n2.t < 0.3 && n2.a < 1.1);')
    s=cambia(s,'    n.v += v;\n    n.t = Math.min(n.t, 0.05);','    n.v += v;\n    n.k = Math.max(n.k, k);\n    n.t = Math.min(n.t, 0.12);')
    s=cambia(s,'const q = { id, x: x + (Math.random() - 0.5) * 7, y, v, k, t: 0,','const q = { id, x: x + (Math.random() - 0.5) * 7, y, v, k, t: 0, a: 0,')
    s=cambia(s,'  NL = NL.filter((n) => (n.t += dt) <','  NL = NL.filter((n) => (n.a += dt, n.t += dt) <')
    s=cambia(s,'(n.k === 3 ? 15 : n.k === 1 ? 13 : n.k === 4 ? 8.5 : 9) * U','(n.k === 3 ? 14 : n.k === 1 ? 9 : n.k === 4 ? 7.5 : 6.6) * U')
    s=cambia(s,'numero(u.id, m.position.x, (d.top || 0) + 15 * d.h, v, big ? 1 : 0);','numero("t" + u.s + Math.round(u.x / 38), m.position.x, (d.top || 0) - filaGiu(d.z || 20) + 15 * d.h, v, big ? 1 : 0);')
    s=cambia(s,'numero(u.id, m.position.x, (d.top || 0) + 15 * d.h, -v, 2);','numero("c" + u.s + Math.round(u.x / 38), m.position.x, (d.top || 0) - filaGiu(d.z || 20) + 15 * d.h, -v, 2);')
    # --- la carta giocata si mostra accanto al castello di chi la gioca, non sulla mischia
    s=cambia(s,'x = dr2 !== void 0 ? X_(dr2) : K.self ? gx - D3 * 52 : gx + D3 * 6,','x = dr2 !== void 0 ? gx + D3 * 36 : K.self ? gx - D3 * 52 : gx + D3 * 6,')
    s=cambia(s,'dr2 !== void 0 ? Math.min(top, 66) :','dr2 !== void 0 ? Math.min(top, 72) :'); s=cambia(s,'s: K.shot || K.self ? 23 : 27,','s: K.shot || K.self ? 21 : 20,'); s=cambia(s,'gy: dr2 !== void 0 ? 14 : 60 });','gy: 60 });')
    return s
