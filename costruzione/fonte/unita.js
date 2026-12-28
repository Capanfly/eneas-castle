// ---- un mondo solo: castelli, draghi e terreno prendono luce, aria e tratto del fondale dipinto ----
const UNI={aria:{value:new T3.Color(.5,.5,.5)},terra:{value:new T3.Color(.3,.3,.3)},forza:{value:0},grana:FXU.uD2};
function dipinto(m){const v=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{v&&v(s,r);Object.assign(s.uniforms,{uAria:UNI.aria,uTerra:UNI.terra,uForza:UNI.forza,uGrana:UNI.grana});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=vec4(transformed,1.);vec3 nq=objectNormal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;nq=mat3(instanceMatrix)*nq;\n#endif\nvPw=(modelMatrix*q).xyz;vNw=mat3(modelMatrix)*nq;}');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;uniform vec3 uAria,uTerra;uniform float uForza;uniform sampler2D uGrana;').replace('#include <output_fragment>',`{vec3 b=outgoingLight,w=vPw,n=normalize(vNw+1e-5);
 // pennellate larghe e tratti fini, come nei fondali
 vec2 p=abs(n.x)>.7?w.zy:abs(n.y)>.7?w.xz:w.xy;float g=texture2D(uGrana,p*vec2(.011,.019)).a,f=texture2D(uGrana,vec2(p.x*.05+p.y*.034,p.y*.021-p.x*.012)).a;
 b*=mix(1.,.70+.44*g+.26*f,uForza);
 float l=dot(b,vec3(.3,.59,.11));
 // ombra in basso, dove la pietra tocca terra, e colore del terreno che risale
 float giu=1.-smoothstep(0.,34.,w.y);b=mix(b,(uTerra*1.15+.02)*(.30+l*1.25),giu*.46*uForza);
 // facce in ombra piu' fredde, col colore dell'aria del mondo
 float lato=clamp(-n.x*.35+.25-n.z*.35,0.,1.);b=mix(b,b*(uAria*1.5+.12),lato*.55*uForza);
 // foschia: chi sta dietro si avvicina al paesaggio
 b=mix(b,uAria*(.55+l*.9),(.13+.16*smoothstep(10.,-90.,w.z))*uForza);
 outgoingLight=b;}
#include <output_fragment>`)};m.needsUpdate=true;return m}
dipinto(M);dipinto(brickBatch.material);
// contorno a inchiostro: lo stesso segno delle truppe
const CHINA=new T3.MeshBasicMaterial({color:lin('#1a1226'),side:T3.BackSide,fog:false});
CHINA.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed+=sign(position)*.36/vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
#else
transformed+=normalize(normal)*.5;
#endif`)};
const brickInk=new T3.InstancedMesh(brickBatch.geometry,CHINA,1);brickInk.instanceMatrix=brickBatch.instanceMatrix;brickInk.instanceColor=null;brickInk.frustumCulled=false;brickInk.onBeforeRender=()=>{brickInk.count=brickBatch.count};SC.add(brickInk);
const inchiostro=m=>{const o=new T3.Mesh(m.geometry,CHINA);m.add(o);return m};
// i colori medi del mondo: aria sopra la linea del suolo, terra sotto
function ariaDi(i,g){const c=mk(8,8),x=c.getContext('2d'),W_=i.naturalWidth,H_=i.naturalHeight,md=(a,b)=>{x.clearRect(0,0,8,8);x.drawImage(i,0,H_*a,W_,H_*(b-a),0,0,8,8);const d=x.getImageData(0,0,8,8).data;let r=0,v=0,z=0;for(let n=0;n<256;n+=4){r+=d[n];v+=d[n+1];z+=d[n+2]}return new T3.Color(r/16320,v/16320,z/16320).convertSRGBToLinear()};UNI.aria.value.copy(md(.12,g));UNI.terra.value.copy(md(g+.02,.98))}

// la riga del terreno nei fondali e' dritta: qui diventa un bordo mosso, con un velo di foschia che passa
bgM.uniforms.uAria=UNI.aria;bgM.fragmentShader='uniform vec3 uAria;'+bgM.fragmentShader.replace('p = abs(mod(p + 1., 2.) - 1.);',`float d0=p.y-(1.-mo.x),on=sin(p.x*23.)*.5+sin(p.x*61.+1.7)*.3+sin(p.x*137.+.6)*.2;p.y-=(on*.011+.006)*(1.-smoothstep(.0,.045,abs(d0)));p=abs(mod(p+1.,2.)-1.);`).replace('gl_FragColor =',`{float v0=d0-.004,ve=exp(-v0*v0/(v0>0.?.0011:.0022))*(.62+.22*sin(p.x*11.+te*.13)+.16*sin(p.x*27.-te*.21));vec3 a0=pow(uAria,vec3(1./2.2));q=mix(q,a0*1.12+.02,clamp(ve,0.,1.)*.62);}
gl_FragColor =`);bgM.needsUpdate=true;
