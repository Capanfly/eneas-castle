// ---- I colpi finali: prima il comandante invade lo schermo, poi il colpo gigante sul campo ----
const COLPO_COM=`precision highp float;varying vec2 v;uniform sampler2D no,er;uniform float T,t,asp,gy,rap,calma,flip,sp,fine;uniform vec2 A,B;uniform vec3 cd,cm,cl;
vec4 N(vec2 p){return texture2D(no,p);}
float F(vec2 p){return N(p).r*.55+N(p*2.13+.31).g*.29+N(p*4.31+.67).b*.16;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec4 crudo(vec2 p,vec2 c,float h,float m){vec2 u=vec2((p.x-c.x)*rap/h*m+.5,(p.y-c.y)/h+.5);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);return texture2D(er,u);}
vec4 eroe(vec2 p,vec2 c,float h,float m){vec2 u=vec2((p.x-c.x)*rap/h*m+.5,(p.y-c.y)/h+.5);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);float e=smoothstep(0.,.16,u.x)*smoothstep(0.,.16,1.-u.x)*smoothstep(0.,.03,u.y)*smoothstep(0.,.10,1.-u.y);return texture2D(er,u)*e;}
void su(inout vec4 o,vec3 c,float a){a=clamp(a,0.,1.);o=vec4(o.rgb*(1.-a)+c*a,o.a*(1.-a)+a);}
float box(vec2 q,vec2 b){vec2 d=abs(q)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
`;
// 1: il comandante a tutto schermo (T da 0 a fine)
const COLPO_TAGLIO=COLPO_COM+`void main(){vec2 p=vec2(v.x*asp,1.-v.y);if(flip>.5)p.x=asp-p.x;float z=T/fine,q=1.-pow(1.-clamp(T/.34,0.,1.),4.);
 vec2 c=vec2(asp*.34,.46);float sc=calma*.008*sin(T*83.)*(exp(-T*5.)+smoothstep(.72,.98,z));p+=vec2(sc,sc*.7);
 float cut=abs((p.y-.5)+(p.x-asp*.5)*.16)-(.02+.95*pow(q,2.5));if(cut>.012){gl_FragColor=vec4(0.,0.,0.,.55*q);return;}
 vec2 d=p-c;float L=length(d),an=atan(d.y,d.x);
 vec3 k=mix(cd*.55,cd*1.15,smoothstep(1.1,.1,L));
 float ri=N(vec2(an*.95+.2,t*.35)).a*.5+N(vec2(an*2.6,t*.22+.4)).g*.6;k=mix(k,cm,smoothstep(.60,.78,ri)*smoothstep(.12,.75,L)*.85);k=mix(k,cl,smoothstep(.78,.90,ri)*smoothstep(.30,.95,L)*.8);
 k+=cm*exp(-L*2.0)*.9+cl*exp(-L*4.2)*.55;
 float h=1.34+.10*z+.10*smoothstep(.86,1.,z);vec2 hc=vec2(.5*h/rap-.11-(1.-q)*1.3+z*.05,.55);
 float au=0.;for(int i=1;i<6;i++){float s=float(i)*.030;vec2 o=vec2((F(p*1.1+vec2(0.,t*.5))-.5)*.20*float(i)*.4,s);au=max(au,eroe(p+o,hc,h,sp).a*(1.-float(i)*.13));}
 float f1=F(p*vec2(1.2,.65)+vec2(0.,t*.55)),f=smoothstep(.10,.55,au-(1.-f1)*.62);k=mix(k,mix(cm,cl,smoothstep(.45,1.,f*f1*1.6)),f*.92);
 for(int i=3;i>0;i--){vec4 e=eroe(p+vec2(float(i)*(.045+.35*(1.-q)),0.),hc,h,sp);k=mix(k,mix(cm,cd,float(i)*.25),e.a*.34);}
 vec2 g=p*vec2(9.,9.)+vec2(-t*5.,t*1.4);vec4 r=N((floor(g)+.5)/64.);k+=mix(cm,cl,.6)*smoothstep(.06+.10*r.b,0.,length((fract(g)-.5-(r.xy-.5)*.6)*vec2(.35,1.)))*step(.66,r.a)*1.1;
 vec4 e=eroe(p,hc,h,sp);float bo=e.a*clamp(3.-crudo(p+vec2(.010,0.),hc,h,sp).a-crudo(p-vec2(.010,0.),hc,h,sp).a-crudo(p+vec2(0.,-.010),hc,h,sp).a,0.,1.);
 k=k*(1.-e.a)+e.rgb*(1.06+.25*exp(-T*4.));k+=cl*bo*.9;
 k=mix(k,vec3(0.),smoothstep(.22,.0,1.-abs(v.y-.5)*2.)*.75);
 k+=cl*smoothstep(.0,-.012,abs(cut)-.012)*2.;
 // fotogramma d'impatto in due tinte
 float im=step(.865,z)*step(z,.93)*calma;float lu=dot(k,vec3(.35,.5,.15));k=mix(k,mix(cl,cd*.12,smoothstep(.40,.43,lu)),im);
 k=mix(k,vec3(1.,.98,.93),smoothstep(.94,1.,z)*mix(.35,1.,calma)+exp(-T*16.)*.8*calma);gl_FragColor=vec4(k,1.);}`;
// 2: il colpo sul campo (T=0 e' l'impatto)
const COLPO_INIZIO=`void main(){vec2 p=vec2(v.x*asp,1.-v.y);if(flip>.5)p.x=asp-p.x;vec4 o=vec4(0.);float S=smoothstep(-1.3,-.75,T),V=1.-smoothstep(1.75,2.6,T),w=S*V,I=T>0.?exp(-T*2.4):0.,q=T>0.?T:0.;
 float te=smoothstep(gy+.02,gy-.35,p.y);
`,COLPO_FINE=`
 if(T>0.&&T<1.1){float D=length((p-B)*vec2(1.,1.25)),r=q*2.1,an=exp(-pow((D-r)*17.,2.))*(1.-q/1.1);o.rgb+=(cl*.8+cm*.8)*an;o.a=max(o.a,an*.5);}
 su(o,mix(vec3(1.,.98,.92),cl,.3),(T>0.?exp(-T*6.5):0.)*mix(.25,1.,calma)+(T<-1.?(-1.-T)/.3*.9*mix(.25,1.,calma):0.));
 gl_FragColor=vec4(o.rgb,o.a);}`;
const COLPO_K={
bruno:` // il martello del sole
 su(o,mix(vec3(.20,.03,.02),vec3(.95,.38,.08),smoothstep(.0,gy,p.y)*.8),w*.80*(.35+.65*te));
 float an=atan(p.y-B.y,p.x-B.x),L=length(p-B);o.rgb+=vec3(1.,.55,.15)*smoothstep(.0,.25,sin(an*14.+t*.5))*exp(-L*1.0)*.55*w*(.5+.9*I);
 vec4 e=eroe(p,vec2(mix(A.x-.1,A.x+.12,S),.38),1.25,sp);e.rgb=mix(e.rgb,vec3(1.,.62,.2)*dot(e.rgb,vec3(.6)),.35);su(o,e.rgb/max(e.a,.01)*1.1,e.a*.86*w*(1.-.75*smoothstep(.1,.7,T))*smoothstep(gy+.10,gy-.12,p.y));
 float sl=smoothstep(-.17,0.,T);sl*=sl;float a=mix(mix(-.42,-.80,smoothstep(-1.1,-.25,T)),.0,sl)-(T>0.?.10*sin(min(T*9.,3.14))*exp(-T*3.):0.);vec2 pv=vec2(B.x-.56,gy-.19);
 vec2 lo=R(-a)*(p-pv);float ra=length(p-pv),ap=atan(p.y-pv.y,p.x-pv.x);
 if(T>-.17&&T<.22){float tr=smoothstep(.27,.05,abs(ra-.56))*smoothstep(-1.1,a,ap)*step(ap,a+.12);o.rgb+=vec3(1.,.7,.25)*tr*1.5*(1.-smoothstep(.02,.22,T));}
 vec2 h=lo-vec2(.56,0.);float hd=max(box(h,vec2(.140,.235))-.012,(abs(h.x)+abs(h.y))*.7071-.232),hn=max(box(lo-vec2(.10,0.),vec2(.40,.026)),-1.);float vis=smoothstep(-1.3,-.95,T)*(1.-smoothstep(.75,1.35,T));
 o.rgb+=vec3(1.,.5,.12)*exp(-max(hd,0.)*8.)*.85*vis;float hf=hd+(F(p*1.7+vec2(-t*.5,t*.6))-.5)*.34;su(o,mix(vec3(.85,.16,.02),vec3(1.,.72,.20),smoothstep(.07,-.05,hf)),smoothstep(.085,.045,hf)*vis*.9);
 float gr=F(lo*vec2(2.,.7));su(o,mix(vec3(.30,.13,.07),vec3(.62,.30,.12),gr),smoothstep(.004,-.004,hn)*vis);su(o,vec3(.07,.03,.05),smoothstep(.006,.0,abs(hn))*vis);
 vec3 mt=mix(vec3(.80,.36,.07),vec3(1.,.84,.38),smoothstep(-.14,.14,-h.x*.6-h.y*.3+(gr-.5)*.25));mt=mix(mt,vec3(.42,.17,.06),smoothstep(.50,.66,F(vec2(h.x*3.2+h.y*1.1,h.y*.6))) *.8);mt=mix(mt,vec3(1.,.95,.72),smoothstep(.006,.0,abs(h.x+.105))*step(abs(h.y),.15));mt=mix(mt,vec3(.35,.14,.07),smoothstep(.010,.0,abs(abs(h.y)-.165)-.004));mt=mix(mt,vec3(.30,.10,.06),step(.168,abs(h.y))*.45);
 float so=length(h),ar=abs(fract(atan(h.y,h.x)/6.2832*12.+.5)-.5)*2.;mt=mix(mt,vec3(1.,.97,.78),smoothstep(.004,-.004,min(so-.052,max(so-.112,(so-.052)*8.+(ar-.75)*.2-.12+.3*(1.-ar)*-1.))));mt=mix(mt,vec3(.42,.12,.05),smoothstep(.006,.0,abs(so-.122)));
 su(o,mt*(1.05+.6*exp(-abs(T)*6.)),smoothstep(.004,-.004,hd)*vis);su(o,vec3(.07,.03,.05),smoothstep(.009,.0,abs(hd))*vis);
 if(T>0.){vec2 g=p-vec2(B.x,gy);float fo=smoothstep(.08,-.02,abs(g.y-.05)-.07);
  float cr=min(abs(N(vec2(g.x*.42+.13,g.y*.85)).r-.5),abs(N(vec2(g.x*.9+.5,g.y*1.7+.2)).g-.5)*1.3),cc=smoothstep(.045,.012,cr)*smoothstep(q*3.4,q*3.4-.3,abs(g.x))*smoothstep(-.02,.03,g.y)*smoothstep(.40,.16,g.y);su(o,vec3(.09,.03,.03),cc*V);o.rgb+=vec3(1.,.46,.08)*smoothstep(.030,.0,cr)*cc*2.4*exp(-q*.7);
  float pi=exp(-pow(g.x/(.16+.25*q),2.))*exp(-q*2.6);o.rgb+=vec3(1.,.80,.40)*pi*1.7*step(p.y,gy+.05);
  for(int i=0;i<16;i++){float fj=float(i);vec4 r=vec4(0.,fract(fj*.7548),0.,fract(fj*.618+.21)),r2=vec4(fract(fj*.382),fract(fj*.2718+.4),0.,fract(fj*.873+.1));vec2 vl=vec2((r.a-.5)*3.6-.3,-(.9+1.7*r2.a));vec2 c=vec2(B.x+(r2.r-.5)*.5,gy)+vl*q+vec2(0.,1.7)*q*q;vec2 y=R(q*(r.g-.5)*16.)*(p-c);float s=.018+.055*r2.g*r2.g,ro=max(max(y.x*.9+y.y*.5,-y.x*.75+y.y*.7),max(-y.y*.95+y.x*.25,-y.x*.95-y.y*.35))-s*(.8+.5*r.g);su(o,mix(vec3(.26,.13,.10),vec3(1.,.62,.28),smoothstep(-.02,.03,-y.x-y.y)),smoothstep(.003,-.003,ro)*V);su(o,vec3(.05,.02,.03),smoothstep(.005,.0,abs(ro))*V);}
  float du=F(vec2(g.x*.7,p.y*.9-q*.12))+.25*F(p*2.2)-.12,am=1.6*smoothstep(q*2.2+.10,q*1.2-.2,abs(g.x))*exp(-max(gy+.03-p.y,0.)/(.05+.20*sqrt(q)))*smoothstep(gy+.20,gy+.04,p.y+(du-.5)*.1);su(o,mix(vec3(.45,.20,.10),vec3(1.,.78,.50),du),smoothstep(.22,.50,du*am)*.95*exp(-q*1.0));}
`,
vela:` // la pioggia di stelle
 vec2 s=p*vec2(1.,1.);vec3 no1=mix(vec3(.02,.05,.20),vec3(.12,.36,.72),smoothstep(0.,gy,p.y));su(o,no1,w*.86*(.30+.70*te));
 float cu=N(vec2(p.x*.30+t*.03,.2)).r*.34-.06,ve=exp(-max(cu+.10-p.y,0.)*14.)*exp(-max(p.y-cu-.10,0.)*4.5)*(.55+.45*N(vec2(p.x*1.5+t*.05,.4)).g);o.rgb+=mix(vec3(.15,.95,.85),vec3(.55,.45,1.),smoothstep(.05,.40,p.y))*ve*1.15*w;
 vec2 g=N((floor(p*46.)+.5)/64.).rg;o.rgb+=vec3(.9,.97,1.)*smoothstep(.22,0.,length(fract(p*46.)-.5))*step(.86,N((floor(p*46.)+.5)/64.).a)*te*w*(.5+.5*sin(t*6.+g.x*40.));
 vec4 e=eroe(p,vec2(mix(A.x-.35,A.x-.02,S),.40),1.22,sp);su(o,e.rgb/max(e.a,.01)*1.12+vec3(.0,.03,.10),e.a*.94*w*(1.-.8*smoothstep(.2,.9,T))*smoothstep(gy+.12,gy-.10,p.y));
 vec2 si=p-vec2(B.x,.17);float sr=length(si),sa=atan(si.y,si.x)+t*.4,si6=abs(mod(sa+.5236,1.0472)-.5236),su6=smoothstep(-1.2,-.4,T)*V;vec2 fi=vec2(cos(si6),sin(si6))*sr;
 float fio=min(fi.y,min(abs(fi.y-(fi.x-.10)*1.7)+step(fi.x,.10)+step(.17,fi.x),abs(fi.y-(fi.x-.17)*1.7)+step(fi.x,.17)+step(.22,fi.x)));o.rgb+=vec3(.75,.93,1.)*(smoothstep(.007,.0,fio)*step(sr,.28)+smoothstep(.006,.0,abs(sr-.30))+smoothstep(.004,.0,abs(sr-.335))+exp(-sr*6.)*.45)*su6;
 float fr=smoothstep(-.42,-.02,T);vec2 a0=vec2(A.x+.19,.23),ve2=B-a0,pt=a0+ve2*fr;if(T>-.42&&T<.35){float se=seg(p,mix(a0,pt,.15),pt);float k=1.-smoothstep(.0,.35,T);o.rgb+=(vec3(1.)*smoothstep(.012,.0,se)*1.6+vec3(.4,.8,1.)*exp(-se*24.)*1.3)*k;}
 for(int i=0;i<4;i++){float fi2=float(i),de=5.+fi2*2.6;vec2 u=R(-.34)*p;u.y-=(T+.6)*(2.5-.28*fi2);u.x+=fi2*.37;vec2 c=vec2(u.x*de,u.y*de*.34),ii=floor(c),f=fract(c);vec4 r=N((ii+.5)/64.+fi2*.17);
  float x=(f.x-.5-(r.r-.5)*.6)/de,y=f.y,on=step(.36,r.a)*smoothstep(-.30,-.05,T)*(1.-smoothstep(1.15,1.6,T))*smoothstep(B.x-.95,B.x-.35,p.x+p.y*.36)*step(p.y,gy+.03);
  float co=smoothstep(.0065-.0008*fi2,.0,abs(x))*smoothstep(.0,.55,y)*step(y,.86),pu=smoothstep(.0,-.003,abs(x)-.011*(.98-y)/.16)*step(.82,y)*step(y,.98);o.rgb+=(vec3(.45,.80,1.)*co+vec3(1.)*(pu*1.3+co*smoothstep(.5,.86,y))+vec3(.3,.65,1.)*exp(-abs(x)*70.)*smoothstep(.1,.8,y)*step(y,.93)*.55)*on*1.25;o.a=max(o.a,(co+pu)*on*.7);}
 if(T>0.){for(int i=0;i<3;i++){float fi3=float(i),de=4.2+2.7*fi3,x=(p.x+fi3*.31)*de,ix=floor(x);vec4 r=vec4(fract(ix*.618+fi3*.37),fract(ix*.7548+fi3*.21),0.,fract(ix*.5698+fi3*.53));float di=abs((ix+.5)/de-fi3*.31-B.x),gw=clamp((q-di*.42-.05*r.g)*5.,0.,1.);gw=1.-pow(1.-gw,3.);float hh=(.12+.52*r.a*r.a+.10*r.g)*(1.-.22*fi3)*exp(-di*1.5)*gw*(1.-smoothstep(1.7,2.5,T));float fx=fract(x)-.5,ti=(r.r-.5)*.8,yy=(gy+.05+.03*fi3-p.y)/max(hh,.001),xx=fx-ti*yy,la=(1.-yy)*.52;
   if(hh>.01&&yy>0.&&yy<1.&&abs(xx)<la){vec3 gh=mix(vec3(.22,.58,.95),vec3(.92,.99,1.),step(0.,xx+la*.25)*.55+yy*.35);gh+=smoothstep(.05,.0,abs(xx+la*.25))*.35;su(o,gh,.90*smoothstep(.0,.12,yy));su(o,vec3(.05,.14,.34),smoothstep(.10,.0,la-abs(xx))*.7);}}
  float ne=F(vec2(p.x*.6-q*.1,p.y*.9));su(o,vec3(.86,.95,1.),smoothstep(.30,.62,ne*.6+exp(-pow((p.y-gy-.10)*13.,2.))*.55)*smoothstep(q*1.6,q*1.6-.5,abs(p.x-B.x))*.85*V);su(o,vec3(.88,.96,1.),smoothstep(.45,.85,ne+.35*exp(-abs(p.y-gy)*9.))*exp(-q*1.3)*exp(-abs(p.x-B.x)*1.1)*.75);}
`,
cenere:` // la fenice
 su(o,mix(vec3(.10,.01,.02),vec3(.75,.16,.03),smoothstep(0.,gy,p.y)),w*.82*(.32+.68*te));
 float hz=F(p*vec2(.8,.5)+vec2(0.,t*.10));o.rgb+=vec3(.9,.25,.04)*smoothstep(.5,.9,hz)*.40*w;
 vec4 e=eroe(p,vec2(mix(A.x-.3,A.x,S),.43),1.12,sp);su(o,e.rgb/max(e.a,.01)*1.1,e.a*.92*w*(1.-.85*smoothstep(-.1,.5,T))*smoothstep(gy+.12,gy-.10,p.y));
 float z=clamp((T+1.05)/1.05,0.,1.),zz=z*z*(1.6*z-.6)*1.;zz=clamp(zz,0.,1.);vec2 P0=vec2(A.x+.18,gy-.15),P1=vec2(asp*.52,-.12),P2=B+vec2(0.,.0);float zu=pow(z,1.6);vec2 c=mix(mix(P0,P1,zu),mix(P1,P2,zu),zu),di=normalize(mix(P1-P0,P2-P1,zu)+1e-4);
 float vis=smoothstep(-1.15,-.9,T)*(1.-smoothstep(.0,.10,T));if(vis>0.){float gd=mix(.55,1.45,z);vec2 u=vec2(dot(p-c,di),dot(p-c,vec2(-di.y,di.x)))/gd;float y=abs(u.y),fl=.10*sin(t*13.)*(1.-z);
  float nn=F(vec2(u.x*.7+t*.9,u.y*.8)),n2=F(vec2(u.x*1.6+t*1.5,y*1.7));
  u.x+=.34;float ld=-.02-.95*y*y-.10*y+fl*y*2.2,wi=u.x-ld,pn=.13+.42*sin(clamp(y*2.6,0.,1.57))*(1.-smoothstep(.46,.78,y)),pi2=.5+.5*sin(y*58.);
  float al=smoothstep(.02,-.02,wi)*smoothstep(-pn*(1.05+.6*(nn-.5)+.22*pi2),-pn*.25,wi)*(1.-smoothstep(.56,.76,y+.12*(nn-.5))),pz=clamp(-wi/max(pn,.01),0.,1.);float pu3=y*58.+wi*16.+(nn-.5)*2.2,pe=sin(pu3);al*=smoothstep(.0,.30,pe+2.0-pz*3.1+(n2-.5)*1.1);float co=smoothstep(.15,.06,length((u-vec2(.10,0.))*vec2(.45,1.))+(n2-.5)*.10);
  float cd3=0.;for(int i=-1;i<2;i++){float x=float(i);cd3+=smoothstep(.045,.0,abs(u.y-x*.20*(-u.x)+.05*sin(u.x*8.+t*8.+x))+(n2-.5)*.05)*smoothstep(-1.25,-.15,u.x)*step(u.x,.02);}
  o.rgb+=vec3(1.,.36,.05)*exp(-length(u)*2.6)*1.2*vis;float tt=clamp(al+co+cd3,0.,1.);
  vec3 fc=mix(vec3(.70,.07,.02),vec3(1.,.36,.04),smoothstep(.25,.6,nn+al*.15-pi2*.12));fc=mix(fc,vec3(1.,.82,.32),smoothstep(-.12,.0,wi)*al+co*.7+cd3*.4);fc=mix(fc,vec3(.42,.03,.01),smoothstep(-.35,-.92,pe)*smoothstep(.10,.40,pz)*al*.85);fc=mix(fc,vec3(1.,.74,.22),smoothstep(.55,.98,pe)*smoothstep(.08,.3,pz)*(1.-pz)*al*.9);fc=mix(fc,vec3(1.,.98,.80),smoothstep(-.03,.0,wi)*al*.8);su(o,fc*1.1,tt*vis);
  // la testa e' quella del disegno: il becco punta dove cade
  vec2 k=p-c,lh=vec2(dot(k,vec2(di.y,-di.x)),dot(k,di))/(1.02*gd),uv=vec2(.865,.49)+lh*vec2(rap,1.);if(uv.x>.45&&uv.x<1.&&uv.y>0.&&uv.y<.52){float mk=smoothstep(.45,.62,uv.x)*smoothstep(1.,.95,uv.x)*smoothstep(.0,.08,uv.y)*mix(smoothstep(.40,.32,uv.y),1.,smoothstep(.70,.78,uv.x));vec4 te3=texture2D(er,uv);su(o,vec3(.45,.05,.01),smoothstep(.20,.05,length((uv-vec2(.88,.27))*vec2(1.5,.8)))*vis*.9);su(o,min(te3.rgb/max(te3.a,.01)*1.35,1.),te3.a*mk*vis);}}
 if(T>0.){vec2 g=p-vec2(B.x,gy);float ex=length((p-B)*vec2(1.,1.1))-(.62*(1.-exp(-q*5.))),n=F(p*1.1-normalize(p-B+1e-3)*q*.35),n2=F(p*2.3+vec2(0.,t*.6));float pa=smoothstep(.10,-.16,ex+(n-.5)*.62)*exp(-q*2.4);
  su(o,mix(mix(vec3(.55,.05,.02),vec3(1.,.40,.04),smoothstep(.3,.6,n2)),vec3(1.,.92,.55),smoothstep(.45,.85,n2+pa*.35-q*.4)),pa*1.6);
  for(int i=0;i<3;i++){float x=float(i)-1.,b=B.x+x*.34,hh=(1.05-.28*abs(x))*(1.-exp(-max(q-abs(x)*.10,0.)*6.))*(1.-smoothstep(1.3,2.3,T)),y=(gy+.05-p.y)/max(hh,.01);if(y>0.&&y<1.2){float wv=.028*sin(y*8.-t*9.+x*2.),la=(.165+.05*y)*pow(clamp(1.15-y,0.,1.),.55),xx=(p.x-b+wv)/la,nf=F(vec2((p.x+x*.3)*1.5+xx*.10+t*.12,p.y*.55+t*1.05)),ff=1.-abs(xx)+(nf-.5)*1.7-y*.18;su(o,mix(mix(vec3(.62,.06,.02),vec3(1.,.38,.04),smoothstep(.18,.40,ff)),vec3(1.,.90,.48),smoothstep(.62,.95,ff)),smoothstep(.05,.16,ff)*.97*smoothstep(.0,.10,y+(nf-.5)*.1));}}
  o.rgb+=vec3(1.,.35,.06)*exp(-length((p-B)*vec2(.8,1.))*2.2)*1.1*V*exp(-q*.5);}
 for(int i=0;i<2;i++){float k=float(i),de=6.+7.*k;vec2 b=p*de+vec2(sin(p.y*5.+t+k*2.)*.9,t*(2.6+k*1.7)+k*.4),ii=floor(b);vec4 r=vec4(N((ii+.5)/64.+k*.21).a,N((ii+.5)/64.+vec2(.33,.71)).a,N((ii+.5)/64.+vec2(.61,.17)).a,N((ii+.5)/64.+vec2(.47,.29)).a);o.rgb+=mix(vec3(1.,.40,.08),vec3(1.,.9,.5),r.b)*smoothstep(.03+.12*r.b*r.b,0.,length((fract(b)-.5-(r.xy-.5)*.75)*vec2(1.,.6)))*step(.62,r.a)*1.4*w*(.5+I+q*.4);}
`,
nix:` // l'eclissi
 float bu=smoothstep(-1.3,-.5,T)*V;su(o,mix(vec3(.015,.0,.05),vec3(.17,.03,.34),smoothstep(0.,gy,p.y)),bu*.90*(.42+.58*te));
 vec2 cs=vec2(asp*.56,.29);vec2 s=p-cs;float L=length(s),an=atan(s.y,s.x),r0=.225*smoothstep(-1.3,-.8,T),cn=N(vec2(an*.3183*1.5,L*.35-t*.10)).r*.6+N(vec2(an*.3183*4.,L*.6-t*.16)).g*.5;
 o.rgb+=(vec3(.62,.22,1.)*exp(-(L-r0)*5.5)*(.35+1.7*pow(cn,2.2))+vec3(.95,.82,1.)*exp(-abs(L-r0)*55.)*1.3)*bu*step(r0-.01,L);su(o,vec3(.012,.0,.03),smoothstep(.004,-.004,L-r0)*bu);
 float ey=smoothstep(.008,-.004,max(abs(s.y)-.050*(1.-pow(abs(s.x)/.15,2.)),abs(s.x)-.15))*smoothstep(-.7,-.35,T);vec3 oc=mix(vec3(.75,.35,1.),vec3(1.,.92,1.),smoothstep(.10,.0,abs(s.x)));oc=mix(oc,vec3(.02,0.,.05),smoothstep(.016,.009,abs(s.x)*(1.+abs(s.y)*9.)));su(o,oc,ey*bu*step(L,r0));
 vec4 e=eroe(p,vec2(mix(A.x-.5,A.x-.02,S)+.10*smoothstep(-.3,.0,T),.42),1.18,sp);su(o,e.rgb/max(e.a,.01)*1.15+vec3(.05,.0,.10),e.a*.95*w*(1.-.8*smoothstep(.3,1.,T))*smoothstep(gy+.12,gy-.10,p.y));
 for(int i=0;i<3;i++){float k=float(i),de=4.5+2.*k;vec2 dv=s*(1.+.0*k);float ro=log(max(L,.01))*2.2-(T+1.3)*(1.1+.25*k);vec2 g=vec2(an*.9549*de*.55,ro*1.6+k*.37),ii=floor(g);vec4 r=N((ii+.5)/64.+k*.23);vec2 f=(fract(g)-.5-(r.xy-.5)*.4);float ba=.16+.10*sin(t*15.+r.a*40.),cr=abs(f.y+abs(f.x)*ba*3.-.06*0.)-(.055*(1.-abs(f.x)/.34));float on=step(.55,r.a)*step(abs(f.x),.34)*smoothstep(r0,r0+.10,L);su(o,vec3(.015,.0,.04),smoothstep(.02,-.01,cr)*on*bu);}
 for(int i=0;i<2;i++){float k=float(i),st=-.02+.14*k;if(T>st){float d=T-st;vec2 a=k<.5?vec2(asp*.10,-.12):vec2(asp*1.10,-.08),b=k<.5?vec2(asp*1.25,1.12):vec2(asp*.05,1.12);vec2 dir=normalize(b-a),nn=vec2(-dir.y,dir.x);float x=dot(p-a,dir)/length(b-a),y=dot(p-a,nn)+.10*(x-.5)*(x-.5)*(k<.5?1.:-1.);float av=clamp(d*9.,0.,1.),la=.050*sin(clamp(x,0.,1.)*3.14159)*exp(-d*2.0)+.002;float in1=step(0.,x)*smoothstep(av+.02,av-.16,x-.18*step(1.,av))*(1.-smoothstep(.9,1.7,d));o.rgb+=(vec3(1.,.95,1.)*smoothstep(la,la*.25,abs(y))*1.6+vec3(.60,.16,1.)*exp(-abs(y)*(13.+d*14.))*1.25)*in1;o.a=max(o.a,smoothstep(la,la*.3,abs(y))*in1);}}
 if(T>0.){float x=p.x,av=smoothstep(q*2.4+.1,q*2.4-.25,x),n=F(vec2(x*.8+.2*sin(t),p.y*.55+t*.42)),hh=.42*exp(-pow((x-q*2.2)*1.6,2.))+.17,y=(gy+.10-p.y)/hh;float f=(1.-y)+(n-.5)*1.5;float m=smoothstep(.18,.42,f)*step(0.,y)*av*(1.-smoothstep(1.2,2.4,T))*smoothstep(0.,.35,y+(n-.5)*.3);su(o,mix(vec3(.05,.0,.12),vec3(.48,.12,.90),smoothstep(.42,.62,f)*smoothstep(1.05,.55,f)),m*.92);o.rgb+=vec3(.85,.6,1.)*smoothstep(.10,.0,abs(f-.28))*step(0.,y)*av*.55*V;}
`,
ondina:` // la grande onda
 su(o,mix(vec3(.02,.07,.17),vec3(.10,.48,.60),smoothstep(0.,gy,p.y)),w*.78*(.35+.65*te));
 vec2 lu=p-vec2(asp*.72,.20);float lr=length(lu);su(o,vec3(.97,.95,.86),smoothstep(.004,-.004,lr-.125)*w*.95);o.rgb+=vec3(.75,.9,.85)*exp(-max(lr-.125,0.)*7.)*.35*w*step(.125,lr);
 float pr=clamp((T+1.15)/2.35,0.,1.),xf=mix(-.45,asp+1.2,pr*(.75+.25*pr));float gr=.60*smoothstep(-1.2,-.5,T)*(1.-.45*smoothstep(1.0,1.8,T));
 for(int i=0;i<2;i++){float k=1.-float(i),XF=xf-.36*k,H=gr*(1.-.24*k);float yb=gy+.16-p.y,cy=clamp(yb/H,0.,1.4);float ov=.30*pow(cy,2.2)-.16*sin(cy*2.6);float x=p.x-XF-ov*(.6+gr*.5);
  float n=F(vec2(p.x*.55-T*.30,p.y*.5+k*.4)),pf=x<0.?exp(x*mix(.62,.9,k)):0.;float top=H*(pf+.05*(n-.5)+.018*sin(p.x*21.-t*5.));float dt=top-yb,df=-x;float sd=min(dt,df*1.1+.06*(n-.5));
  if(yb>-.4){float m=smoothstep(-.003,.004,sd)*S*V;vec3 ac=mix(vec3(.02,.20,.42),vec3(.05,.50,.66),smoothstep(-.1,.9,cy));float st=sin((sd+.10*n)*58.-T*7.),rm=smoothstep(.42,.60,F(vec2(p.x*.45+p.y*.25-T*.35,sd*1.5+k*.3)));ac=mix(ac,vec3(.10,.62,.76),smoothstep(-.1,.5,st)*(.35+.4*rm));ac=mix(ac,vec3(.45,.90,.93),smoothstep(.45,.75,st)*rm*.85);ac=mix(ac,vec3(.95,1.,1.),smoothstep(.86,.97,st)*rm*smoothstep(.55,.75,F(p*1.3+vec2(-T*.8,0.))+.1));ac=mix(ac,vec3(.02,.13,.31),smoothstep(-.75,-.98,st)*.6);ac*=1.-.28*k;
   float sc=F(p*vec2(1.5,1.5)+vec2(-T*.7,T*.2)),sw=.055+.075*smoothstep(.45,1.,cy)*step(x,.0);float sf=smoothstep(sw*(.55+sc*1.1),sw*(.25+sc*.6),sd);ac=mix(ac,vec3(.95,1.,.99),sf);ac=mix(ac,vec3(.03,.12,.27),smoothstep(.007,.0,abs(sd-sw*(.45+sc*.9)))*.8);su(o,ac,m*(.95-.08*k));su(o,vec3(.02,.08,.20),smoothstep(.007,.0,abs(sd-.004))*S*V*.9);
   if(i==0){float yc=gy+.16-H*.86;vec4 e=eroe(p,vec2(XF-.32,yc-.03+.014*sin(t*4.)),.80,sp);su(o,e.rgb/max(e.a,.01)*1.08,e.a*S*(1.-smoothstep(1.3,1.7,T)));}}
  vec2 g=vec2((p.x-XF)*8.,(p.y)*8.)+vec2(-t*1.2,t*2.);vec4 r=N((floor(g)+.5)/64.);float gc=smoothstep(.15+.18*r.b,.10+.14*r.b,length(fract(g)-.5-(r.xy-.5)*.5))*step(.58,r.a)*exp(-abs(x+.05)*5.)*smoothstep(-.1,.4,cy)*smoothstep(1.7,.9,cy);su(o,vec3(.93,1.,1.),gc*S*V);}
 if(T>.25){float x=p.x;vec2 g=vec2(p.x*7.,p.y*7.+t*1.5+fract(floor(p.x*7.)*.618)*5.);vec4 r=N((floor(g)+.5)/64.);float d=length(fract(g)-.5-(r.xy-.5)*.5),ra=.10+.20*r.b;float bo=(smoothstep(.03,.0,abs(d-ra))+smoothstep(.05,.0,length(fract(g)-.5-(r.xy-.5)*.5+vec2(ra*.4)))*.9)*step(.6,r.a);o.rgb+=vec3(.6,1.,.95)*bo*smoothstep(xf-.2,xf-.9,x)*V*.95;float co=exp(-pow((x-A.x*.75)*2.4,2.))*smoothstep(gy+.1,gy-.6,p.y+.5*0.);o.rgb+=vec3(.25,1.,.80)*co*.35*V*smoothstep(.5,.9,T);}
`};
const COLPO_VERSO={bruno:1,vela:-1,cenere:1,nix:1,ondina:1},COLPO_TA=1.55;
let COLPO=null;
function colpoMotore(){
 if(COLPO&&!COLPO.gl.isContextLost())return COLPO;COLPO?.el.remove();COLPO=null;
 const el=document.createElement('div');el.id='colpo';el.hidden=true;el.innerHTML='<canvas></canvas><div class="nome"><small></small><b></b></div>';$('app').append(el);
 const tela=el.firstChild,gl=tela.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});if(!gl){el.remove();return null}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const nd=new Uint8Array(262144);{let z=4421;const Rn=()=>(z=z*16807%2147483647)/2147483647;for(let c=0;c<4;c++){const S=new Float32Array(65536);let am=1;for(let g=c===3?256:8;g<=256;g*=2){const l=Array.from({length:g*g},Rn),s=256/g;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/s,Y=y/s,i=X|0,j=Y|0,a=X-i,b=Y-j,f=a*a*(3-2*a),h=b*b*(3-2*b),p=l[j*g+i],q=l[j*g+(i+1)%g],r=l[(j+1)%g*g+i],u=l[(j+1)%g*g+(i+1)%g];S[y*256+x]+=am*(p+(q-p)*f+(r-p)*h+(p-q-r+u)*f*h)}am*=.5}let lo=9,hi=-9;for(const q of S){lo=Math.min(lo,q);hi=Math.max(hi,q)}for(let i=0;i<65536;i++)nd[i*4+c]=255*(S[i]-lo)/(hi-lo)}}
 const tex=(s,rip)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);const w=rip?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rip);if(rip)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,s);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);return x};
 // si compila senza fermare il gioco, dove il telefono lo permette
 const par=gl.getExtension('KHR_parallel_shader_compile'),pr=async f=>{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram(),V=sh(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}"),X=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(p,V);gl.attachShader(p,X);gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);for(let i=0;par&&i<200&&!gl.isContextLost()&&!gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR);i++)await new Promise(r=>setTimeout(r,50));if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(X)||gl.getProgramInfoLog(p));return{p,l:{}}};
 return COLPO={el,tela,gl,rum:tex(nd,true),tex,pr,P:{},E:{},q:me.lq?.7:Math.min(1.25,devicePixelRatio||1),lenti:0,on:null}
}
// a inizio battaglia si prepara tutto, cosi' il colpo parte senza scatti
async function colpoPrepara(ks){
 if(COLPO){COLPO.on=null;COLPO.el.hidden=true}
 try{const C=colpoMotore();if(!C)return;const pausa=()=>new Promise(r=>setTimeout(r,60));
  for(const k of new Set(ks)){if(!C.E[k]){const u='./eroi/'+k+'.webp',M=parent!==window&&parent.MATERIALE,i=new Image();await new Promise(async(s,n)=>{i.onload=s;i.onerror=n;try{i.src=M?await M('eroi/'+k):risorsa(u)}catch(e){n(e)}});if(C!==COLPO)return;C.E[k]={x:C.tex(i),r:i.naturalHeight/i.naturalWidth};await pausa()}
   if(!C.P.taglio){C.P.taglio=await C.pr(COLPO_TAGLIO);await pausa()}if(!C.P[k]){C.P[k]=await C.pr(COLPO_COM+COLPO_INIZIO+COLPO_K[k]+COLPO_FINE);await pausa()}
   if(!C.on){C.tela.width=C.tela.height=8;colpoDisegna(C,'taglio',k,.5,true,8,8);colpoDisegna(C,k,k,.2,true,8,8)}}
 }catch(e){console.warn('colpo',e)}
}
function colpoDisegna(C,quale,k,T,mio,w,h){
 const {gl}=C,P=C.P[quale],u=n=>P.l[n]===undefined?P.l[n]=gl.getUniformLocation(P.p,n):P.l[n],f=(n,x)=>gl.uniform1f(u(n),x),E=C.E[k],rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255),[,D,M,L]=AST[k],H=VH,cx=x=>(OX+KK*x)/H;
 gl.viewport(0,0,w,h);gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,C.rum);gl.uniform1i(u('no'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,E.x);gl.uniform1i(u('er'),1);
 f('T',T);f('t',(C.on?.ora||0)+4);f('asp',w/h);f('gy',GY*KK/H);f('rap',E.r);f('calma',quietFilm()?0:1);f('flip',mio?0:1);f('sp',COLPO_VERSO[k]);f('fine',COLPO_TA);gl.uniform2f(u('A'),cx(104),(GY-63)*KK/H);gl.uniform2f(u('B'),cx(428),(GY-42)*KK/H);gl.uniform3fv(u('cd'),rgb(D));gl.uniform3fv(u('cm'),rgb(M));gl.uniform3fv(u('cl'),rgb(L));gl.drawArrays(gl.TRIANGLES,0,3)
}
// vero se il colpo spettacolare e' partito; altrimenti resta l'effetto semplice
function colpoVia(k,s){
 const C=COLPO;if(!C||C.gl.isContextLost()||!C.P[k]||!C.P.taglio||!C.E[k])return false;const mio=s===W.me;
 C.on={k,s,mio,ta:0,tb:-1.3,ora:0,uscito:false,W};if(!W.net)W.ferma=true;else C.on.ta=.35;
 const n=C.el.querySelector('.nome');n.lastChild.textContent=CMD[k].z;n.firstChild.textContent=nmOf(k,3);n.style.setProperty('--l',AST[k][3]);n.style.setProperty('--m',AST[k][2]);n.style.setProperty('--d',AST[k][1]);
 C.el.className=mio?'':'loro';C.el.hidden=false;document.body.classList.add('colpo');return true
}
const colpoCopre=()=>!!(COLPO?.on&&W===COLPO.on.W&&W.ferma&&COLPO.on.ta>.3);
function colpoImpatto(k){const o=COLPO?.on;if(o&&o.k===k){o.uscito=true;o.tb=0;if(k!=='nix'||1){snd('boom2',{v:.9});sndB('boom2',{v:.7,d:.09})}}}
function colpoChiudi(){const C=COLPO;if(!C?.on)return;C.on.W.ferma=false;C.on=null;C.el.hidden=true;document.body.classList.remove('colpo');cv.style.translate='';cv.style.scale=''}
function colpoT(dt,ora){
 const C=COLPO,o=C?.on;if(!o)return;if(!live()||W!==o.W)return colpoChiudi();if(W.pause)return;
 if(C.gl.isContextLost())return colpoChiudi();
 if(C.prima&&ora){const d=ora-C.prima;C.lenti=d>26&&d<200?C.lenti+1:Math.max(0,C.lenti-.5);if(C.lenti>12&&C.q>.62){C.q*=.8;C.lenti=0}}C.prima=ora;
 o.ora+=dt;const w=Math.round(VW*C.q),h=Math.round(VH*C.q);if(C.tela.width!==w||C.tela.height!==h){C.tela.width=w;C.tela.height=h}
 if(o.ta<COLPO_TA){o.ta+=dt;for(const a of C.el.querySelector('.nome').getAnimations?.()||[]){a.pause();a.currentTime=Math.min(o.ta,COLPO_TA)*1e3}colpoDisegna(C,'taglio',o.k,Math.min(o.ta,COLPO_TA),o.mio,w,h);if(W.net)o.tb+=dt*.2;if(o.ta>=COLPO_TA){W.ferma=false;C.el.classList.add('campo')}return}
 o.tb+=dt;if(!o.uscito)o.tb=Math.min(o.tb,W.end?9:-.015);
 if(o.tb>2.6)return colpoChiudi();
 const T=o.tb,cal=quietFilm(),a=cal?0:(T>0?17*Math.exp(-T*2.6):3.2*Math.max(0,(T+1.1)/1.1)),z=1+(cal?0:T>0?.075*Math.exp(-T*2.2)+.02*Math.max(0,1-T/2.5):.045*Math.max(0,(T+1.3)/1.3));
 cv.style.transformOrigin=(OX+KK*(o.mio?400:80))+'px '+GY*KK+'px';cv.style.scale=String(z);cv.style.translate=(a*Math.sin(o.ora*67)).toFixed(1)+'px '+(a*Math.cos(o.ora*53)).toFixed(1)+'px';
 colpoDisegna(C,o.k,o.k,T,o.mio,w,h)
}
