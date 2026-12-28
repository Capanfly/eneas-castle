// ---- I colpi finali dentro la battaglia: stanno nella scena, tra castelli e truppe, e colpiscono i bersagli veri ----
const COLPO_COM=`precision highp float;varying vec2 v;uniform sampler2D no,er;uniform float T,t,rap,calma;uniform vec2 A,B;uniform vec4 mp,U[12];const float gy=.75;uniform vec3 cd,cm,cl;
vec4 N(vec2 p){return texture2D(no,p);}
float F(vec2 p){return N(p).r*.55+N(p*2.13+.31).g*.29+N(p*4.31+.67).b*.16;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void su(inout vec4 o,vec3 c,float a){a=clamp(a,0.,1.);o=vec4(o.rgb*(1.-a)+c*a,o.a*(1.-a)+a);}
float box(vec2 q,vec2 b){vec2 d=abs(q)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
`;
// misure: 1 = 238 passi del campo; A il comandante, B il bersaglio, U le truppe (x, piedi, 1 nemica o 2 amica, caso)
const COLPO_INIZIO=`void main(){vec2 p=v*mp.xy+mp.zw;vec4 o=vec4(0.);float S=smoothstep(-1.3,-.9,T),V=1.-smoothstep(1.6,2.5,T),w=S*V,I=T>0.?exp(-T*2.4):0.,q=max(T,0.);
 // il campo si abbassa appena, il comandante si accende
 float vi=min(length((p-A)*vec2(1.,.9)),length((p-B)*vec2(.8,1.))+.12);su(o,cd*.16,.46*S*(1.-smoothstep(.2,1.2,T))*smoothstep(.10,.75,vi));
 float ch=smoothstep(-1.3,-.6,T)*(1.-smoothstep(.0,.6,T));vec2 ca=p-A;float ay=(A.y+.075-p.y)/.44,au=1.-abs(ca.x)/(.085+.05*ch)+(F(vec2(ca.x*2.2+.3,p.y*1.3+t*.95))-.5)*2.4-max(ay,0.)*.95;
 if(ay>-.05&&ch>0.){su(o,mix(mix(cd,cm,smoothstep(.10,.35,au)),cl,smoothstep(.55,.95,au)),smoothstep(.06,.16,au)*ch*.88*smoothstep(-.05,.04,ay));}
 o.rgb+=cm*exp(-length(ca)*8.)*ch*.8;
 float rg=length(ca),r1=fract(-t*.95)*.42;o.rgb+=mix(cm,cl,.5)*exp(-pow((rg-r1)*70.,2.))*(r1*2.4)*smoothstep(-1.2,-.8,T)*(1.-smoothstep(-.35,-.15,T))*calma;
 for(int i=0;i<10;i++){float k=float(i),z=fract(t*1.15+k*.618),a=k*2.4+t*.7;vec2 e=vec2(cos(a),sin(a))*(1.-z)*.38;o.rgb+=cl*smoothstep(.010*z+.003,.0,length(ca-e))*z*smoothstep(-1.25,-.9,T)*(1.-smoothstep(-.35,-.1,T))*1.6;}
`,COLPO_FINE=`
 if(T>0.&&T<1.){float D=length((p-B)*vec2(1.,1.3)),r=.52*(1.-exp(-q*4.)),an=exp(-pow((D-r)*26.,2.))*pow(1.-q,2.5)*smoothstep(gy+.09,gy-.02,p.y);o.rgb+=mix(cm,cl,.5)*an*.8;}
 su(o,mix(vec3(1.,.98,.92),cl,.35),(T>0.?exp(-T*11.):0.)*.85*exp(-length(p-B)*4.6)*mix(.3,1.,calma));
 gl_FragColor=vec4(o.rgb,o.a);}`;
const COLPO_K={
bruno:` // il martello del sole cala sul castello nemico
 {float f=smoothstep(-1.05,-.5,T);vec2 P1=vec2(mix(A.x,B.x,.5),.24),P2=vec2(B.x-.10,.36);for(int i=0;i<9;i++){float z=clamp(f-float(i)*.035,0.,1.);vec2 c=mix(mix(A,P1,z),mix(P1,P2,z),z);o.rgb+=mix(cl,cm,float(i)/9.)*smoothstep(.030-.002*float(i),0.,length(p-c))*(1.-smoothstep(-.55,-.35,T))*step(.01,f)*.8;}}
 float sl=smoothstep(-.17,0.,T);sl*=sl;float a=mix(mix(-.25,-.72,smoothstep(-1.1,-.25,T)),.0,sl)-(T>0.?.10*sin(min(T*9.,3.14))*exp(-T*3.):0.);vec2 pv=vec2(B.x-.36,gy-.155);
 vec2 lo=R(-a)*(p-pv)/.62;float ra=length(p-pv)/.62,ap=atan(p.y-pv.y,p.x-pv.x);
 if(T>-.17&&T<.22){float tr=smoothstep(.27,.05,abs(ra-.56))*smoothstep(-1.1,a,ap)*step(ap,a+.12);o.rgb+=vec3(1.,.7,.25)*tr*1.5*(1.-smoothstep(.02,.22,T));}
 vec2 h=lo-vec2(.56,0.);float hd=max(box(h,vec2(.140,.235))-.012,(abs(h.x)+abs(h.y))*.7071-.232),hn=max(box(lo-vec2(.10,0.),vec2(.40,.026)),-1.);float vis=smoothstep(-.75,-.45,T)*(1.-smoothstep(.75,1.35,T));
 o.rgb+=vec3(1.,.5,.12)*exp(-max(hd,0.)*8.)*.85*vis;float hf=hd+(F(p*1.7+vec2(-t*.5,t*.6))-.5)*.34;su(o,mix(vec3(.85,.16,.02),vec3(1.,.72,.20),smoothstep(.07,-.05,hf)),smoothstep(.085,.045,hf)*vis*.9);
 float gr=F(lo*vec2(2.,.7));su(o,mix(vec3(.30,.13,.07),vec3(.62,.30,.12),gr),smoothstep(.004,-.004,hn)*vis);su(o,vec3(.07,.03,.05),smoothstep(.006,.0,abs(hn))*vis);
 vec3 mt=mix(vec3(.80,.36,.07),vec3(1.,.84,.38),smoothstep(-.14,.14,-h.x*.6-h.y*.3+(gr-.5)*.25));mt=mix(mt,vec3(.42,.17,.06),smoothstep(.50,.66,F(vec2(h.x*3.2+h.y*1.1,h.y*.6))) *.8);mt=mix(mt,vec3(1.,.95,.72),smoothstep(.006,.0,abs(h.x+.105))*step(abs(h.y),.15));mt=mix(mt,vec3(.35,.14,.07),smoothstep(.010,.0,abs(abs(h.y)-.165)-.004));mt=mix(mt,vec3(.30,.10,.06),step(.168,abs(h.y))*.45);
 float so=length(h),ar=abs(fract(atan(h.y,h.x)/6.2832*12.+.5)-.5)*2.;mt=mix(mt,vec3(1.,.97,.78),smoothstep(.004,-.004,min(so-.052,max(so-.112,(so-.052)*8.+(ar-.75)*.2-.12+.3*(1.-ar)*-1.))));mt=mix(mt,vec3(.42,.12,.05),smoothstep(.006,.0,abs(so-.122)));
 su(o,mt*(1.05+.6*exp(-abs(T)*6.)),smoothstep(.004,-.004,hd)*vis);su(o,vec3(.07,.03,.05),smoothstep(.009,.0,abs(hd))*vis);
 if(T>0.){vec2 g=p-vec2(B.x,gy);float fo=smoothstep(.08,-.02,abs(g.y-.05)-.07);
  float cr=min(abs(N(vec2(g.x*.42+.13,g.y*.85)).r-.5),abs(N(vec2(g.x*.9+.5,g.y*1.7+.2)).g-.5)*1.3),cc=smoothstep(.045,.012,cr)*smoothstep(q*3.4,q*3.4-.3,abs(g.x))*smoothstep(1.2,.9,abs(g.x))*smoothstep(-.02,.03,g.y)*smoothstep(.17,.04,g.y);su(o,vec3(.09,.03,.03),cc*V);o.rgb+=vec3(1.,.46,.08)*smoothstep(.030,.0,cr)*cc*2.4*exp(-q*.7);
  float pi=exp(-pow(g.x/(.09+.18*q),2.))*exp(-q*2.6);o.rgb+=vec3(1.,.80,.40)*pi*.75*smoothstep(gy+.04,gy-.03,p.y);
  for(int i=0;i<16;i++){float fj=float(i);vec4 r=vec4(0.,fract(fj*.7548),0.,fract(fj*.618+.21)),r2=vec4(fract(fj*.382),fract(fj*.2718+.4),0.,fract(fj*.873+.1));vec2 vl=vec2((r.a-.5)*2.4-.3,-(.7+1.0*r2.a));vec2 c=vec2(B.x+(r2.r-.5)*.5,gy)+vl*q+vec2(0.,1.7)*q*q;vec2 y=R(q*(r.g-.5)*16.)*(p-c);float s=.010+.030*r2.g*r2.g,ro=max(max(y.x*.9+y.y*.5,-y.x*.75+y.y*.7),max(-y.y*.95+y.x*.25,-y.x*.95-y.y*.35))-s*(.8+.5*r.g);su(o,mix(vec3(.26,.13,.10),vec3(1.,.62,.28),smoothstep(-.02,.03,-y.x-y.y)),smoothstep(.003,-.003,ro)*V);su(o,vec3(.05,.02,.03),smoothstep(.005,.0,abs(ro))*V);}
  float du=F(vec2(g.x*.7,p.y*.9-q*.12))+.25*F(p*2.2)-.12,am=1.6*smoothstep(q*2.2+.10,q*1.2-.2,abs(g.x))*exp(-max(gy+.03-p.y,0.)/(.05+.20*sqrt(q)))*smoothstep(gy+.09,gy+.0,p.y+(du-.5)*.1);su(o,mix(vec3(.45,.20,.10),vec3(1.,.78,.50),du),smoothstep(.22,.50,du*am)*.95*exp(-q*1.0));}
 for(int i=0;i<12;i++){if(U[i].z!=1.)continue;vec2 g=p-U[i].xy;float d=T-.10*abs(U[i].x-B.x);if(d<0.||abs(g.x)>.16)continue;float la=smoothstep(.10*(1.-exp(-d*14.)),.0,length(g*vec2(1.,2.6)));su(o,vec3(1.,.72,.34),la*exp(-d*3.5)*.9);vec2 st=g+vec2(0.,.215);float an=atan(st.y*2.6,st.x)+t*3.;o.rgb+=vec3(1.,.86,.35)*smoothstep(.012,.0,abs(length(st*vec2(1.,2.6))-.045))*step(.0,sin(an*3.))*V*1.2;}
`,
vela:` // una freccia al cielo, poi una pioggia che cerca ogni nemico
 vec2 so=vec2(mix(A.x,B.x,.62),.37),si=p-so;float sr=length(si*vec2(1.,1.5)),sa=atan(si.y*1.5,si.x)+t*.5,s6=abs(mod(sa+.5236,1.0472)-.5236),su6=smoothstep(-.75,-.35,T)*(1.-smoothstep(.7,1.4,T));vec2 fi=vec2(cos(s6),sin(s6))*sr;
 float fio=min(fi.y,min(abs(fi.y-(fi.x-.06)*1.7)+step(fi.x,.06)+step(.10,fi.x),abs(fi.y-(fi.x-.10)*1.7)+step(fi.x,.10)+step(.13,fi.x)));o.rgb+=vec3(.7,.92,1.)*(smoothstep(.006,.0,fio)*step(sr,.17)+smoothstep(.005,.0,abs(sr-.18))+smoothstep(.003,.0,abs(sr-.20))+exp(-sr*9.)*.5)*su6;
 {float f=smoothstep(-.80,-.45,T);vec2 a0=A+vec2(.07,-.03),pt=mix(a0,so,f);float se=seg(p,mix(a0,pt,.45),pt),k=step(-.80,T)*(1.-smoothstep(-.42,-.15,T));o.rgb+=(vec3(1.)*smoothstep(.009,.0,se)*1.5+vec3(.4,.8,1.)*exp(-se*42.)*1.1)*k;}
 const vec2 di=vec2(.30,.954);
 for(int i=0;i<2;i++){float k=float(i),de=9.+k*4.;vec2 u=vec2(dot(p,vec2(di.y,-di.x)),dot(p,di));u.y-=(T+.6)*(2.3-.4*k);vec2 c=vec2(u.x*de+k*.37,u.y*de*.30),f=fract(c);vec4 r=N((floor(c)+.5)/64.+k*.17);float x=(f.x-.5-(r.r-.5)*.6)/de,on=step(.52,r.a)*smoothstep(-.28,-.08,T)*(1.-smoothstep(.5,.95,T))*smoothstep(A.x+.08,A.x+.25,p.x)*smoothstep(1.66,1.50,p.x)*step(p.y,gy)*smoothstep(so.y-.02,so.y+.10,p.y);o.rgb+=(vec3(.5,.82,1.)*smoothstep(.0032,.0,abs(x))*smoothstep(.2,.9,f.y)*step(f.y,.95))*on;}
 for(int i=0;i<12;i++){if(U[i].z!=1.)continue;vec2 g=p-U[i].xy;if(g.x>.20||g.x<-.42)continue;for(int j=0;j<3;j++){float k=float(j),tl=.015+.055*k+.05*U[i].w,d=T-tl;vec2 e=U[i].xy+vec2((k-1.)*.036+.01*U[i].w,-.03*k+.005)+di*min(d,0.)*3.4;if(d<-.24)continue;float vi2=1.-smoothstep(1.1,1.5,T),se=seg(p,e-di*.105,e);o.rgb+=vec3(.35,.75,1.)*exp(-se*85.)*.9*vi2*(d<0.?1.4:.5);su(o,vec3(.95,.99,1.),smoothstep(.0040,.0015,se)*vi2);vec2 z=p-e+di*.105;float pe=max(abs(dot(z,vec2(di.y,-di.x)))-.007,abs(dot(z,di))-.016);su(o,vec3(.35,.70,1.),smoothstep(.002,-.002,pe)*vi2);}
  float d=T-.03;if(d>0.){float an=atan(g.y+.012,g.x),rr=.085*(1.-exp(-d*15.))*(.45+.55*pow(abs(cos(an*4.5+U[i].w*6.)),5.)),l=length(g+vec2(0.,.012));float ic=smoothstep(.004,-.004,l-rr)*(1.-smoothstep(.9,1.4,T))*step(g.y,.03);su(o,mix(vec3(.45,.78,1.),vec3(.96,1.,1.),smoothstep(rr,rr*.3,l)),ic*.92);o.rgb+=vec3(.6,.9,1.)*exp(-length(g+vec2(0.,.09))*16.)*exp(-d*5.)*1.6;}}
`,
cenere:` // la fenice nasce dalle sue mani e si getta sul castello
 float z=clamp((T+1.05)/1.05,0.,1.),zz=z*z*(1.6*z-.6)*1.;zz=clamp(zz,0.,1.);vec2 P0=A+vec2(.03,-.03),P1=vec2(mix(A.x,B.x,.55),.22),P2=B+vec2(0.,.0);float zu=pow(z,1.6);vec2 c=mix(mix(P0,P1,zu),mix(P1,P2,zu),zu),di=normalize(mix(P1-P0,P2-P1,zu)+1e-4);
 float vis=smoothstep(-1.15,-.9,T)*(1.-smoothstep(.0,.10,T));if(vis>0.){float gd=mix(.28,.74,z);vec2 u=vec2(dot(p-c,di),dot(p-c,vec2(-di.y,di.x)))/gd;float y=abs(u.y),fl=.10*sin(t*13.)*(1.-z);
  float nn=F(vec2(u.x*.7+t*.9,u.y*.8)),n2=F(vec2(u.x*1.6+t*1.5,y*1.7));
  u.x+=.34;float ld=-.02-.95*y*y-.10*y+fl*y*2.2,wi=u.x-ld,pn=.13+.42*sin(clamp(y*2.6,0.,1.57))*(1.-smoothstep(.46,.78,y)),pi2=.5+.5*sin(y*58.);
  float al=smoothstep(.02,-.02,wi)*smoothstep(-pn*(1.05+.6*(nn-.5)+.22*pi2),-pn*.25,wi)*(1.-smoothstep(.56,.76,y+.12*(nn-.5))),pz=clamp(-wi/max(pn,.01),0.,1.);float pu3=y*58.+wi*16.+(nn-.5)*2.2,pe=sin(pu3);al*=smoothstep(.0,.30,pe+2.0-pz*3.1+(n2-.5)*1.1);float co=smoothstep(.15,.06,length((u-vec2(.10,0.))*vec2(.45,1.))+(n2-.5)*.10);
  float cd3=0.;for(int i=-1;i<2;i++){float x=float(i);cd3+=smoothstep(.045,.0,abs(u.y-x*.20*(-u.x)+.05*sin(u.x*8.+t*8.+x))+(n2-.5)*.05)*smoothstep(-1.25,-.15,u.x)*step(u.x,.02);}
  o.rgb+=vec3(1.,.36,.05)*exp(-length(u)*2.6)*1.2*vis;float tt=clamp(al+co+cd3,0.,1.);
  vec3 fc=mix(vec3(.70,.07,.02),vec3(1.,.36,.04),smoothstep(.25,.6,nn+al*.15-pi2*.12));fc=mix(fc,vec3(1.,.82,.32),smoothstep(-.12,.0,wi)*al+co*.7+cd3*.4);fc=mix(fc,vec3(.42,.03,.01),smoothstep(-.35,-.92,pe)*smoothstep(.10,.40,pz)*al*.85);fc=mix(fc,vec3(1.,.74,.22),smoothstep(.55,.98,pe)*smoothstep(.08,.3,pz)*(1.-pz)*al*.9);fc=mix(fc,vec3(1.,.98,.80),smoothstep(-.03,.0,wi)*al*.8);su(o,fc*1.1,tt*vis);
  // la testa e' quella del disegno: il becco punta dove cade
  vec2 k=p-c,lh=vec2(dot(k,vec2(di.y,-di.x)),dot(k,di))/(1.02*gd),uv=vec2(.865,.49)+lh*vec2(rap,1.);if(uv.x>.45&&uv.x<1.&&uv.y>0.&&uv.y<.52){float mk=smoothstep(.45,.62,uv.x)*smoothstep(1.,.95,uv.x)*smoothstep(.0,.08,uv.y)*mix(smoothstep(.40,.32,uv.y),1.,smoothstep(.70,.78,uv.x));vec4 te3=texture2D(er,uv);su(o,vec3(.45,.05,.01),smoothstep(.20,.05,length((uv-vec2(.88,.27))*vec2(1.5,.8)))*vis*.9);su(o,min(te3.rgb/max(te3.a,.01)*1.35,1.),te3.a*mk*vis);}}
 if(T>0.){vec2 g=p-vec2(B.x,gy);float ex=length((p-B)*vec2(1.,1.1))-(.34*(1.-exp(-q*5.))),n=F(p*1.1-normalize(p-B+1e-3)*q*.35),n2=F(p*2.3+vec2(0.,t*.6));float pa=smoothstep(.10,-.16,ex+(n-.5)*.40)*exp(-q*2.4);
  su(o,mix(mix(vec3(.55,.05,.02),vec3(1.,.40,.04),smoothstep(.3,.6,n2)),vec3(1.,.92,.55),smoothstep(.45,.85,n2+pa*.35-q*.4)),pa*1.6);
  for(int i=0;i<3;i++){float x=float(i)-1.,b=B.x+x*.115,hh=(.50-.10*abs(x))*(1.-exp(-max(q-abs(x)*.10,0.)*6.))*(1.-smoothstep(1.3,2.3,T)),y=(gy+.05-p.y)/max(hh,.01);if(y>0.&&y<1.2){float wv=.014*sin(y*8.-t*9.+x*2.),la=(.085+.02*y)*pow(clamp(1.15-y,0.,1.),.55),xx=(p.x-b+wv)/la,nf=F(vec2((p.x+x*.3)*2.4+xx*.10+t*.12,p.y*1.1+t*1.05)),ff=1.-abs(xx)+(nf-.5)*1.7-y*.18;su(o,mix(mix(vec3(.62,.06,.02),vec3(1.,.38,.04),smoothstep(.18,.40,ff)),vec3(1.,.90,.48),smoothstep(.62,.95,ff)),smoothstep(.05,.16,ff)*.97*smoothstep(.0,.10,y+(nf-.5)*.1));}}
  o.rgb+=vec3(1.,.35,.06)*exp(-length((p-B)*vec2(.8,1.))*4.2)*.9*V*exp(-q*.5);}
 for(int i=0;i<2;i++){float k=float(i),de=12.+9.*k;vec2 b=p*de+vec2(sin(p.y*7.+t+k*2.)*.9,t*(2.6+k*1.7)+k*.4),ii=floor(b);vec4 r=vec4(N((ii+.5)/64.+k*.21).a,N((ii+.5)/64.+vec2(.33,.71)).a,N((ii+.5)/64.+vec2(.61,.17)).a,N((ii+.5)/64.+vec2(.47,.29)).a);o.rgb+=mix(vec3(1.,.40,.08),vec3(1.,.9,.5),r.b)*smoothstep(.03+.12*r.b*r.b,0.,length((fract(b)-.5-(r.xy-.5)*.75)*vec2(1.,.6)))*step(.60,r.a)*1.4*V*(T>0.?exp(-length((p-B)*vec2(1.,.7))*3.2)*1.6:exp(-length(p-A)*5.)*S);}
`,
nix:` // l'eclissi le sorge alle spalle; le ombre corrono dai nemici
 {vec2 s=p-A-vec2(0.,-.045);float L=length(s),an=atan(s.y,s.x),r0=.135*smoothstep(-1.25,-.7,T)*(1.-smoothstep(.5,1.1,T)),cn=N(vec2(an*.4775,L*.6-t*.12)).r*.6+N(vec2(an*1.2732,L*1.1-t*.2)).g*.5,k=step(.01,r0);
 o.rgb+=(vec3(.62,.22,1.)*exp(-max(L-r0,0.)*13.)*(.3+1.6*pow(cn,2.))+vec3(.95,.82,1.)*exp(-abs(L-r0)*120.)*1.3)*k*step(r0-.006,L);su(o,vec3(.015,.0,.04),smoothstep(.003,-.003,L-r0)*k*.94);}
 {float av=mix(A.x-.05,1.62,smoothstep(-.75,.35,T)),x=p.x,n=F(vec2(x*1.6+.2*sin(t),p.y*1.1+t*.5)),hh=.055+.12*exp(-pow((x-av)*6.,2.)),y=(gy+.02-p.y)/hh,f=(1.-y)+(n-.5)*1.6;float m=smoothstep(.18,.42,f)*step(-.3,y)*smoothstep(av+.05,av-.08,x)*smoothstep(A.x-.25,A.x+.05,x)*smoothstep(-.75,-.6,T)*(1.-smoothstep(.9,1.8,T));su(o,mix(vec3(.05,.0,.12),vec3(.48,.12,.90),smoothstep(.42,.62,f)*smoothstep(1.05,.55,f)),m*.92);o.rgb+=vec3(.85,.6,1.)*smoothstep(.10,.0,abs(f-.28))*step(0.,y)*m*.5;}
 for(int i=0;i<12;i++){if(U[i].z<.5)continue;vec2 c=U[i].xy-vec2(0.,.095),g=p-c;
  if(U[i].z==1.){float f=clamp((T+.55-.08*U[i].w)/.5,0.,1.);if(f>0.&&f<1.){vec2 m=mix(A,c,.5)-vec2(0.,.14*(.5+U[i].w));for(int j=0;j<5;j++){float z=clamp(f*f-float(j)*.035,0.,1.);vec2 e=mix(mix(A,m,z),mix(m,c,z),z),h=p-e;h.y+=abs(h.x)*(.7+.5*sin(t*26.+U[i].w*9.));float s=.030-.004*float(j);su(o,j==0?vec3(.02,.0,.05):vec3(.45,.12,.85),smoothstep(.004,-.002,max(abs(h.x)-s,abs(h.y)-s*.22*(1.2-abs(h.x)/s)))*(1.-.18*float(j)));}}
   for(int j=0;j<2;j++){float d=T-.02-.10*float(j)-.05*U[i].w;if(d>0.&&d<.9&&abs(g.x)<.24){vec2 y=R(j==0?.75:-.70)*g;float av=clamp(d*11.,0.,1.),x=(y.x+.17)/.34,la=.017*sin(clamp(x,0.,1.)*3.1416)*exp(-d*3.6)+.0005,in1=step(0.,x)*step(x,av)*(1.-smoothstep(.45,.9,d)),yy=abs(y.y+.10*(x-.5)*(x-.5));o.rgb+=vec3(.60,.16,1.)*exp(-yy*60.)*in1*1.2*sin(clamp(x,0.,1.)*3.1416);su(o,vec3(1.,.94,1.),smoothstep(la,la*.4,yy)*in1);}}
  }else{float d=length(g*vec2(1.25,1.))-.115,k=smoothstep(-.05,.25,T)*V;su(o,vec3(.10,.01,.22),smoothstep(.0,-.08,d)*.25*k);o.rgb+=vec3(.70,.35,1.)*exp(-abs(d)*75.)*(.55+.45*sin(atan(g.y,g.x)*5.+t*4.))*k;}}
`,
ondina:` // l'onda esce dai piedi della torre e attraversa il campo
 {float pr=clamp((T+.85)/1.45,0.,1.),xf=mix(A.x-.16,1.60,pr*(.7+.3*pr)),gr=.36*smoothstep(-1.0,-.45,T)*(1.-.92*smoothstep(.55,1.25,T));
 for(int i=0;i<2;i++){float k=1.-float(i),XF=xf-.15*k,H=gr*(1.-.24*k)+.001,yb=gy+.030-p.y,cy=clamp(yb/H,0.,1.4),ov=.17*pow(cy,2.2)-.09*sin(cy*2.6),x=p.x-XF-ov;
  float n=F(vec2(p.x*.9-T*.5,p.y*.9+k*.4)),pf=x<0.?exp(x*mix(1.9,2.5,k)):0.;pf*=smoothstep(A.x-.34,A.x+.10,p.x);float top=H*(pf+.06*(n-.5)+.018*sin(p.x*36.-t*7.)),dt=top-yb,sd=min(dt,-x*1.1+.035*(n-.5));
  if(yb>-.01){float m=smoothstep(-.002,.003,sd)*S*smoothstep(-.01,.0,yb)*(1.-smoothstep(1.1,1.7,T));vec3 ac=mix(vec3(.02,.20,.42),vec3(.05,.50,.66),smoothstep(-.1,.9,cy));float st=sin((sd+.06*n)*96.-T*9.),rm=smoothstep(.42,.60,F(vec2(p.x*.75+p.y*.4-T*.6,sd*2.5+k*.3)));ac=mix(ac,vec3(.10,.62,.76),smoothstep(-.1,.5,st)*(.35+.4*rm));ac=mix(ac,vec3(.45,.90,.93),smoothstep(.45,.75,st)*rm*.85);ac=mix(ac,vec3(.02,.13,.31),smoothstep(-.75,-.98,st)*.6);ac*=1.-.28*k;
   float sc=F(p*2.6+vec2(-T*1.1,T*.3)),sw=.030+.042*smoothstep(.45,1.,cy)*step(x,.0),sf=smoothstep(sw*(.55+sc*1.1),sw*(.25+sc*.6),sd);ac=mix(ac,vec3(.95,1.,.99),sf);ac=mix(ac,vec3(.03,.12,.27),smoothstep(.004,.0,abs(sd-sw*(.45+sc*.9)))*.8);su(o,ac,m*(.93-.10*k));su(o,vec3(.02,.08,.20),smoothstep(.0045,.0,abs(sd-.002))*S*smoothstep(-.01,.0,yb)*(1.-smoothstep(1.0,1.5,T))*.9);}
  vec2 g=vec2((p.x-XF)*15.,p.y*15.)+vec2(-t*1.2,t*2.);vec4 r=N((floor(g)+.5)/64.);float gc=smoothstep(.15+.18*r.b,.10+.14*r.b,length(fract(g)-.5-(r.xy-.5)*.5))*step(.58,r.a)*exp(-abs(x+.03)*9.)*smoothstep(-.1,.4,cy)*smoothstep(1.5,.9,yb/H)*step(p.y,gy);su(o,vec3(.93,1.,1.),gc*S*(1.-smoothstep(.8,1.3,T)));}
 if(T>.35){float d=T-.45;for(int i=0;i<12;i++){float k=float(i),r=fract(k*.618),r2=fract(k*.7548);vec2 c=vec2(1.52,gy-.03)+vec2((r-.65)*.9,-(.55+.75*r2))*max(d,0.)+vec2(0.,1.25)*d*d;su(o,vec3(.90,1.,1.),smoothstep(.004,-.003,length(p-c)-(.008+.014*r2))*step(0.,d)*step(c.y,gy)*.95);}}}
 for(int i=0;i<12;i++){if(U[i].z<.5)continue;vec2 g=p-U[i].xy;if(abs(g.x)>.16)continue;if(U[i].z==1.){float d=T-(U[i].x-1.0)*.35;if(d>0.&&d<.8){float an=atan(g.y+.03,g.x);float l=length(g+vec2(0.,.03)),rr=(.05+.11*(1.-exp(-d*7.)))*(.6+.4*pow(abs(cos(an*5.+U[i].w*7.)),3.));su(o,vec3(.88,1.,1.),smoothstep(.016,.0,abs(l-rr))*exp(-d*4.)*step(g.y,.01));}}
  else{float k=smoothstep(-.05,.2,T)*(1.-smoothstep(1.4,2.2,T));o.rgb+=vec3(.25,1.,.72)*exp(-abs(g.x)*26.)*smoothstep(.01,-.02,g.y)*smoothstep(-.30,-.05,g.y)*.65*k;for(int j=0;j<4;j++){float z=fract(t*.8+float(j)*.27+U[i].w);vec2 c=g-vec2(sin(float(j)*2.4+z*5.)*.045,-z*.25);o.rgb+=vec3(.7,1.,.9)*smoothstep(.009,.0,min(max(abs(c.x)*3.,abs(c.y)),max(abs(c.x),abs(c.y)*3.)))*sin(z*3.14)*k*1.5;}}}
 o.rgb+=vec3(.25,1.,.8)*exp(-length(p-vec2(.19,gy-.09))*9.)*smoothstep(.0,.3,T)*V*.8;
`};
let COLPO=null;
function colpoMotore(){
 if(COLPO&&!COLPO.gl.isContextLost())return COLPO;COLPO?.el.remove();COLPO=null;
 const el=document.createElement('div');el.id='colpo';el.hidden=true;el.innerHTML='<b></b>';$('app').insertBefore(el,$('top'));
 const tela=document.createElement('canvas'),gl=tela.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});if(!gl){el.remove();return null}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const nd=new Uint8Array(262144);{let z=4421;const Rn=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const S=new Float32Array(65536);let am=1;for(let g=c===3?256:8;g<=256;g*=2){const l=Array.from({length:g*g},Rn),s=256/g;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,a=X-i,b=Y-j,f=a*a*(3-2*a),h=b*b*(3-2*b),p=l[j*g+i],q=l[j*g+(i+1)%g],r=l[(j+1)%g*g+i],u=l[(j+1)%g*g+(i+1)%g];S[y*256+x]+=am*(p+(q-p)*f+(r-p)*h+(p-q-r+u)*f*h)}am*=.5}let lo=9,hi=-9;for(const q of S){lo=Math.min(lo,q);hi=Math.max(hi,q)}for(let i=0;i<65536;i++)nd[i*4+c]=255*(S[i]-lo)/(hi-lo)}}
 const tex=(s,rip)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);const w=rip?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rip);if(rip)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,s);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);return x};
 // si compila senza fermare il gioco, dove il telefono lo permette
 const par=gl.getExtension('KHR_parallel_shader_compile'),pr=async f=>{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram(),V=sh(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}"),X=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(p,V);gl.attachShader(p,X);gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);for(let i=0;par&&i<200&&!gl.isContextLost()&&!gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR);i++)await new Promise(r=>setTimeout(r,50));if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(X)||gl.getProgramInfoLog(p));return{p,l:{}}};
 return COLPO={el,tela,gl,rum:tex(nd,true),tex,pr,P:{},E:{},q:me.lq?.7:Math.min(1.25,devicePixelRatio||1),lenti:0,on:null}
}
// i due veli nella scena: uno dietro alle truppe, uno basso davanti ai loro piedi
function colpoVeli(C){
 if(!C.veli){const x=C.fig=new T3.CanvasTexture(C.tela);x.premultiplyAlpha=true;x.generateMipmaps=false;x.minFilter=x.magFilter=T3.LinearFilter;
  C.veli=[4.55,6].map((ro,i)=>{const m=new T3.Mesh(new T3.PlaneGeometry(2,2),new T3.ShaderMaterial({uniforms:{m:{value:x},y:{value:0},h:{value:.1},o:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D m;uniform float y,h,o;void main(){gl_FragColor=texture2D(m,q)'+(i?'*o*smoothstep(y+h,y+h*.25,q.y)':'')+';}',transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false}));m.frustumCulled=false;m.renderOrder=ro;m.visible=false;if(!i)m.onBeforeRender=(r,s,cam)=>{const o=C.on;if(!o)return;colpoMisura(o,cam);colpoDisegna(C,o.k,o.tb,o,C.tela.width,C.tela.height);x.needsUpdate=true;const f=C.veli[1].material.uniforms;f.y.value=o.y0;f.h.value=o.pas*.075;f.o.value={ondina:.72,nix:.62}[o.k]||.3};return m})}
 for(const m of C.veli)if(m.parent!==SC)SC.add(m)
}
const CO_V=T3&&[new T3.Vector3(),new T3.Vector3(),new T3.Vector3()];
// dove cade il campo sullo schermo in questo istante: segue zoom e scosse della telecamera
function colpoMisura(o,cam){const [a,b,c]=CO_V;a.set(0,0,15).project(cam);b.set(480,0,15).project(cam);c.set(0,100,15).project(cam);const x0=(a.x+1)/2,y0=(a.y+1)/2,sx=480/238/((b.x-a.x)/2),sy=100/238/((c.y-a.y)/2);o.mp=o.mio?[sx,-sy,-x0*sx,.75+y0*sy]:[-sx,-sy,480/238+x0*sx,.75+y0*sy];o.y0=y0;o.pas=1/sy}
// le truppe vere: si seguono finche' vivono, poi resta il punto dove sono cadute
function colpoTruppe(o,g){for(const u of g.u){let i=o.id.indexOf(u.id);if(i<0){if(o.id.length>11||o.tb>.3)continue;i=o.id.push(u.id)-1;o.U[i*4+3]=(u.id*.618)%1}if(u.hp<=0)continue;o.U[i*4]=(o.s?480-u.x:u.x)/238;o.U[i*4+1]=.75+filaGiu(filaZ(g,u))/238-(CARDS[u.k].fly?Math.max(0,(u.y||0)-14):0)/238;o.U[i*4+2]=u.s===o.s?2:1}
 if(o.tb<0||!o.B){let n=0,x=0;for(let i=0;i<12;i++)if(o.U[i*4+2]===1){x+=o.U[i*4];n++}o.B=o.k==='bruno'||o.k==='cenere'?[428/238,.75-42/238]:[n?x/n:1.2,.75-.09]}}
// a inizio battaglia si prepara tutto, cosi' il colpo parte senza scatti
async function colpoPrepara(ks){
 if(COLPO)colpoChiudi();if(!R3)return;
 try{const C=colpoMotore();if(!C)return;colpoVeli(C);const pausa=()=>new Promise(r=>setTimeout(r,60));
  for(const k of new Set(ks)){if(!C.E[k]){if(k==='cenere'){const M=parent!==window&&parent.MATERIALE,i=new Image();await new Promise(async(s,n)=>{i.onload=s;i.onerror=n;try{i.src=M?await M('eroi/'+k):risorsa('./eroi/'+k+'.webp')}catch(e){n(e)}});if(C!==COLPO)return;C.E[k]={x:C.tex(i),r:i.naturalHeight/i.naturalWidth}}else C.E[k]={x:C.rum,r:1};await pausa()}
   if(!C.P[k]){C.P[k]=await C.pr(COLPO_COM+COLPO_INIZIO+COLPO_K[k]+COLPO_FINE);await pausa()}
   if(!C.on){C.tela.width=C.tela.height=8;colpoDisegna(C,k,.2,{mp:[2,-1,0,1],U:new Float32Array(48),B:[1.8,.57]},8,8)}}
 }catch(e){console.warn('colpo',e)}
}
function colpoDisegna(C,k,T,o,w,h){
 const {gl}=C,P=C.P[k],u=n=>P.l[n]===undefined?P.l[n]=gl.getUniformLocation(P.p,n):P.l[n],f=(n,x)=>gl.uniform1f(u(n),x),E=C.E[k],rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255),[,D,M,L]=AST[k];
 gl.viewport(0,0,w,h);gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,C.rum);gl.uniform1i(u('no'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,E.x);gl.uniform1i(u('er'),1);
 f('T',T);f('t',(o.ora||0)+4);f('rap',E.r);f('calma',quietFilm()?0:1);gl.uniform4fv(u('mp'),o.mp);gl.uniform4fv(u('U'),o.U);gl.uniform2f(u('A'),110/238,.75-62/238);gl.uniform2fv(u('B'),o.B);gl.uniform3fv(u('cd'),rgb(D));gl.uniform3fv(u('cm'),rgb(M));gl.uniform3fv(u('cl'),rgb(L));gl.drawArrays(gl.TRIANGLES,0,3)
}
// vero se il colpo e' partito; altrimenti resta l'effetto semplice
function colpoVia(k,s){
 const C=COLPO;if(!R3||!C||C.gl.isContextLost()||!C.P[k]||!C.E[k])return false;colpoVeli(C);
 C.on={k,s,mio:s===W.me,tb:-CUT*DT,ora:0,uscito:false,W,id:[],U:new Float32Array(48)};colpoTruppe(C.on,W.g);
 const n=C.el.firstChild;n.textContent=CMD[k].z;C.el.style.setProperty('--l',AST[k][3]);C.el.style.setProperty('--d',AST[k][1]);const X=OX+KK*104;document.getElementById('hint')?.classList.add('colpo');C.el.style.left=(C.on.mio?X:VW-X)+'px';C.el.style.top=Math.max(64,(GY-150)*KK)+'px';C.el.hidden=true;void C.el.offsetWidth;C.el.hidden=false;return true
}
function colpoImpatto(k){const o=COLPO?.on;if(o&&o.k===k){colpoTruppe(o,W.g);o.uscito=true;o.tb=0;snd('boom2',{v:.9});sndB('boom2',{v:.7,d:.09})}}
function colpoChiudi(){const C=COLPO;if(!C)return;for(const m of C.veli||[])m.visible=false;if(!C.on)return;C.on=null;C.el.hidden=true;document.getElementById('hint')?.classList.remove('colpo');cv.style.translate='';cv.style.scale=''}
function colpoT(dt,ora){
 const C=COLPO,o=C?.on;if(!o)return;if(!live()||W!==o.W||C.gl.isContextLost())return colpoChiudi();if(W.pause)return;
 if(C.prima&&ora){const d=ora-C.prima;C.lenti=d>26&&d<200?C.lenti+1:Math.max(0,C.lenti-.5);if(C.lenti>12&&C.q>.62){C.q*=.8;C.lenti=0}}C.prima=ora;
 const w=Math.round(VW*C.q),h=Math.round(VH*C.q);if(C.tela.width!==w||C.tela.height!==h){C.tela.width=w;C.tela.height=h;C.fig.dispose()}
 o.ora+=dt;o.tb+=dt;if(!o.uscito)o.tb=Math.min(o.tb,W.end?9:-.015);if(o.tb>2.5)return colpoChiudi();colpoTruppe(o,W.g);for(const m of C.veli)m.visible=true;
 const T=o.tb,cal=quietFilm(),a=cal||T<0?0:{bruno:10,cenere:8}[o.k]*Math.exp(-T*3.4)||4*Math.exp(-T*4),z=1+(cal||T<0?0:.022*Math.exp(-T*3));
 cv.style.transformOrigin='50% '+GY*KK+'px';cv.style.scale=z>1.0005?String(z):'';cv.style.translate=a>.1?(a*Math.sin(o.ora*67)).toFixed(1)+'px '+(a*Math.cos(o.ora*53)).toFixed(1)+'px':''
}
