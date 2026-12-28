# PROVA: battaglia vista di tre quarti (attiva solo con PROVA=1)
import os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def applica(s,cambia):
    import due;s=due.regole(s,cambia)
    s=cambia(s,'const PIT = 0.17,','const LONT = 120, PIT = 0.36,')
    s=cambia(s,'const D3 = 540, a = 0.17;','const D3 = 400, a = 0.36;')
    s=cambia(s,'CAM.fov = 2 * Math.atan(BH / 2 / D3) * 57.29578;','CAM.fov = 2 * Math.atan(BH * 1.08 / 2 / D3) * 57.29578;')
    s=cambia(s,'m.scale.setScalar(1.48+(cs||0)*.07)','m.scale.setScalar(1.14+(cs||0)*.04)')
    s=cambia(s,'(ZM.x - XC) * k * 1.15','(ZM.x - XC) * k * ZOC')
    s=cambia(s,'const zoomTo = (x, y, k) => {','const zoomTo = (x, y, k) => {\n  if (ZM.k > .1 && ZOC > 1.2 && k < .3) return;\n  if (k < .3) ZOC = 1.15;')
    s=cambia(s,'    o.m.userData.foe = foe;\n','    o.m.userData.foe = foe;\n    if (WINT >= 0 && g.win === 1 - S.s && statoR(g, S.s).t >= 0) { m.visible = m.children[0].visible = false; continue; }\n')
    s=cambia(s,'giu = WINT >= 0 && g.win === 1 - S.s && !g.quit ?','giu = WINT >= 0 && g.win === 1 - S.s && !g.quit && statoR(g, S.s).t < 0 ?')
    s=cambia(s,'const FILE_Z=[11,50,88]','const FILE_Z=[8,32,56]'); s=cambia(s,'filaGiu=z=>(z-20)*.175','filaGiu=z=>(z-20)*.35')
    s=cambia(s,'m.position.set(240, 0, 0).addScaledVector(UP, (PLU - PLD) / 2);\n  m.renderOrder = -10;','m.scale.setScalar(SFONDO); m.position.set(240, 0, -LONT).addScaledVector(UP, SFONDO * (PLU - PLD) / 2);\n  m.renderOrder = -10;')
    s=cambia(s,'const bgP = (() => {','const SFONDO = 1.0;\nconst bgP = (() => {')
    s=cambia(s,'strP.rotation.x = -PIT; strP.position.set(240, 0, -.5).addScaledVector(UP, -12);','strP.rotation.x = -Math.PI / 2; strP.scale.y = 3.1; strP.position.set(240, 0, 37);')
    s=cambia(s,'stradaT(V.a);terrain(g,V);','stradaT(V.a);suolo(V.a);terrain(g,V);')
    i=s.index('function keep3(');j=s.index('// la torre: stesso corpo',i);s=s[:i]+open(Q+'fonte/prova3d.js',encoding='utf8').read()+s[j:]
    i=s.index('function keep3(g,S,foe,V,now,L){');j=s.index('// la torre del comandante, tutta a volume',i);s=s[:i]+s[j:]
    s=cambia(s,'// la torre: stesso corpo',open(Q+'fonte/risveglio.js',encoding='utf8').read()+open(Q+'fonte/bestie.js',encoding='utf8').read()+open(Q+'fonte/drago.js',encoding='utf8').read()+'// la torre: stesso corpo')
    s=cambia(s,'nof({})),2400)','nof({})),6000)')
    # torri: ruotate col castello, e una seconda fila dietro
    s=cambia(s,'      w.py = w.y;\n','      m.position.applyMatrix4(KM[foe]);\n      w.py = w.y;\n')
    # col risveglio le torri si aprono come una cresta, e alla fine vengono risucchiate
    s=cambia(s,'      m.material=w.ice>0','''      { const R = statoR(g, S.s), t = R.t < 0 ? 0 : now - R.t, a = liscio(.45, 1.5, t), q = WINT >= 0 && g.win === 1 - S.s && R.t >= 0 ? Math.min(1, (now - WINT) / .7) : 0, l = (foe ? -1 : 1) * (w.c - 2); if (!m.userData.sc) m.userData.sc = m.scale.x; if (a) { m.position.x += l * 2.4 * a; m.position.y += (6 + Math.sin(now * 2 + w.c) * .7) * a; m.rotation.z = -l * .1 * a; } if (q) { const c = foe ? WW - 42 : 42, k = q * q * q; m.position.x = m.position.x + (c - m.position.x) * k; m.position.y = w.y * CELL * (1 - k) + 18 * k; m.rotation.z = q * q * 5; } m.scale.setScalar(m.userData.sc * (1 - q * q * .97)); m.visible = q < 1 && !(R.sf && w.c); if (R.sf) m.position.y -= Math.max(0, w.y - RESTA[w.c]) * CELL; }
      m.material=w.ice>0''')
    s=cambia(s,'m.castShadow=true;m.userData.tower=true;return m}','m.castShadow=true;m.userData.tower=true;const d=new T3.Mesh(m.geometry,M);d.position.z=-37/m.scale.x;d.castShadow=true;m.add(d);return m}')
    s=cambia(s,'b = obj("torretta" + cS[s], foe, 4.12 * CELL, 4.77 * CELL, 2.0 * CELL, 4.1);','b = new T3.Mesh(fuse(torreC(g.pl[s].ct || 0, foe)), M); b.castShadow = b.receiveShadow = true;')
    i=s.index('    setO(u.b);\n    if (u.b.visible)');j=s.index('    u.b.scale.x = D_;',i);s=s[:i]+s[j:]
    s=due.scena(s,cambia)
    return s
