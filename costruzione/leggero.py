# fluidita': figure composte dalla scheda grafica, niente copia dello schermo, qualita' che si adatta senza strappi
import os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def applica(s,cambia):
    i=s.index('function castMesh(m,k,st,H,d,foe');s=s[:i]+open(Q+'fonte/attori.js',encoding='utf8').read()+s[i:]
    s=cambia(s,'  const a=document.createElement(\'canvas\');a.width=a.height=nitido(H,k);\n  const map=ctex(a),geom=','  const a=ATT?null:document.createElement(\'canvas\');if(a)a.width=a.height=nitido(H,k);\n  const map=a&&ctex(a),geom=')
    s=cambia(s,'  const mat=new T3.MeshBasicMaterial(nof({map,transparent:true,side:T3.DoubleSide,depthWrite:false}));\n  if(!CMD[k])','  const mat=ATT?ATT.materiale(CMD[k]?null:foe?"#e0140c":"#0a5cff"):new T3.MeshBasicMaterial(nof({map,transparent:true,side:T3.DoubleSide,depthWrite:false}));\n  if(!CMD[k]&&!ATT)')
    a=" const skin=u.skin,mt=skin.material,a=mt.map.image";i=s.index(a);j=s.index(" skin.rotation.set(-PIT,",i)
    v=s[i+len(" const skin=u.skin,mt=skin.material,"):j]
    s=s[:i]+" const skin=u.skin,mt=skin.material;\n if(ATT){ATT.disegna(skin,k,st,H,d,foe);mt.uniforms.tin.value.set(ice?.72:1,ice?.93:1,ice?1.2:1);mt.opacity=sh?.62:1}else{const "+v+" }\n"+s[j:]
    s=cambia(s,'  R3.render(SC, CAM);\n  recordEnd(g,now);','  if(ATT){ATT.scalda(g);ATT.consegna()}\n  R3.render(SC, CAM);')
    # qualita': si parte giusti per il telefono e si scende solo se serve davvero; mai ricostruire i materiali a meta' partita
    s=cambia(s,'let qual = 2.5;','let qual = lightStart ? 2 : 2.5;const RIT = { n: 0, s: 0, prima: 0, q: 0, fermo: false };')
    s=cambia(s,'qual = me.lq ? 1 : 2.5;','qual = me.lq ? 1 : lightStart ? 2 : 2.5; RIT.fermo = false; RIT.n = RIT.s = RIT.prima = 0;')
    i=s.index('  if (V.dt > 0.03) slow++;');j=s.index('  for (const m of DYN) m.count = 0;',i)
    s=s[:i]+'''  fr++;
  if (!RIT.fermo && V.dt > 0 && V.dt < .049 && mode === "fight") {
    RIT.n++; RIT.s += V.dt;
    if (RIT.n >= 90) {
      const m = RIT.s / RIT.n; RIT.n = RIT.s = 0;
      if (RIT.prima && m > RIT.prima * .93) { qual = RIT.q; RIT.fermo = true; size(); } // scendere non e' servito: si torna nitidi
      else if (m > .0195 && qual > 1.3) { RIT.prima = m; RIT.q = qual; qual = qual > 1.6 ? 1.6 : 1.3; size(); }
      else RIT.prima = 0;
    }
  }
'''+s[j:]
    s=cambia(s,'  if(ATT){ATT.scalda(g);ATT.consegna()}\n','  if(ATT){ATT.scalda(g);ATT.consegna()}\n  if (lightStart) { R3.shadowMap.autoUpdate = false; R3.shadowMap.needsUpdate = R3.shadowMap.needsUpdate || fr % 2 === 0; }\n')
    s=cambia(s,'  R3.shadowMap.type = T3.PCFSoftShadowMap;','  R3.shadowMap.type = lightStart ? T3.PCFShadowMap : T3.PCFSoftShadowMap;')
    # si consegnano solo i pezzi usati, non tutta la riserva
    s=cambia(s,'const done = (m) => {\n','const done = (m) => {\n  if (!m.count) return;\n  m.instanceMatrix.updateRange.count = m.count * 16; m.instanceColor.updateRange.count = m.count * 3;\n')
    # le teste dei draghi si costruiscono prima della partita, non quando il castello cade
    a='if(TESTE[foe?1:0]?.userData.h!==hh){const v=TESTE[foe?1:0];if(v){SC.remove(v);v.traverse(o=>{if(o.geometry)o.geometry.dispose()})}TESTE[foe?1:0]=drago(foe,hh)}'
    s=cambia(s,a,'testaPronta(foe,hh);')
    s=cambia(s,'function testa(g,S,foe,','function testaPronta(foe,hh){'+a.replace('if(TESTE[foe?1:0]?.userData.h!==hh){','if(TESTE[foe?1:0]?.userData.h===hh)return false;{')+'return true}\nfunction testa(g,S,foe,')
    # un mondo solo
    s=cambia(s,'const suoM=new T3.MeshBasicMaterial({fog:false}),',open(Q+'fonte/unita.js',encoding='utf8').read()+'const suoM=new T3.MeshBasicMaterial({fog:false,transparent:true,depthWrite:false}),')
    s=cambia(s,'function suolo(a){','''suoM.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGrana:UNI.grana});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vPw;').replace('#include <project_vertex>','#include <project_vertex>\\nvPw=(modelMatrix*vec4(transformed,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vPw;uniform sampler2D uGrana;').replace('#include <output_fragment>',`{float g=texture2D(uGrana,vPw.xz*vec2(.006,.013)).a,f=texture2D(uGrana,vPw.xz*vec2(.031,.052)).a;outgoingLight*=.74+.34*g+.18*f;
 outgoingLight*=1.-.30*smoothstep(70.,190.,vPw.z);diffuseColor.a=smoothstep(-112.,-22.,vPw.z+(g-.5)*46.);}\\n#include <output_fragment>`)};
function suolo(a){''')
    s=cambia(s,'bgM.uniforms.mo.value.set(M.g, M.h, M.viv, M.onda); }','bgM.uniforms.mo.value.set(M.g, M.h, M.viv, M.onda); ariaDi(i, M.g); }')
    s=cambia(s,'ATT.consegna()}\n','ATT.consegna()}\n  UNI.forza.value = 1;\n')
    s=cambia(s,'  R3.render(SC, CAM);\n','  R3.render(SC, CAM);\n  UNI.forza.value = 0;\n')
    s=cambia(s,'d.castShadow=true;m.add(d);return m}','d.castShadow=true;m.add(d);inchiostro(d);inchiostro(m);return m}')
    s=cambia(s,'b = new T3.Mesh(fuse(torreC(g.pl[s].ct || 0, foe)), M);','b = inchiostro(new T3.Mesh(fuse(torreC(g.pl[s].ct || 0, foe)), M));')
    s=cambia(s,'const m=new T3.Mesh(fuse(L),M);m.castShadow=true;g.add(m)}','const m=inchiostro(new T3.Mesh(fuse(L),M));m.castShadow=true;g.add(m)}')
    return s
