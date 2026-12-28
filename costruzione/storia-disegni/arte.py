import random,math,json,sys
R=random.Random(7);INK='#120c1c'
def P(d,f,s=INK,w=5,x=''):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def tetto(x,y,w,h,c,c2,t=9,w0=5):
    a,b=x-w/2,x+w/2;k=w*.20;o=P(f'M{a-w*.05:.0f},{y-h*.16:.0f} Q{a+w*.02:.0f},{y+h*.02:.0f} {a+w*.09:.0f},{y-h*.10:.0f} Q{x-k*1.35:.0f},{y-h*.38:.0f} {x-k:.0f},{y-h:.0f} L{x+k:.0f},{y-h:.0f} Q{x+k*1.35:.0f},{y-h*.38:.0f} {b-w*.09:.0f},{y-h*.10:.0f} Q{b-w*.02:.0f},{y+h*.02:.0f} {b+w*.05:.0f},{y-h*.16:.0f} Q{b-w*.04:.0f},{y+h*.20:.0f} {b-w*.12:.0f},{y+h*.12:.0f} Q{x:.0f},{y-h*.02:.0f} {a+w*.12:.0f},{y+h*.12:.0f} Q{a+w*.04:.0f},{y+h*.20:.0f} {a-w*.05:.0f},{y-h*.16:.0f}Z',c,w=w0)
    for i in range(1,t):
        u=i/t*2-1;o+=P(f'M{x+u*k*.96:.0f},{y-h*.95:.0f} Q{x+u*k*1.25:.0f},{y-h*.4:.0f} {x+u*w*.38:.0f},{y+h*.02:.0f}','none',c2,max(1.5,w0*.5))
    return o+P(f'M{x-k*1.1:.0f},{y-h*1.02:.0f} L{x+k*1.1:.0f},{y-h*1.02:.0f}','none',INK,w0*2.4)+P(f'M{x-k*1.05:.0f},{y-h*1.03:.0f} L{x+k*1.05:.0f},{y-h*1.03:.0f}','none',c2,w0*.8)
def casa(x,y,w,c='#2a2a4a',c2='#47507a',luce='#ffbe55',w0=4):
    h=w*.42;o=P(f'M{x-w*.36:.0f},{y-h:.0f} h{w*.72:.0f} v{h:.0f} h{-w*.72:.0f}Z','#3a2a38',w=w0)
    n=max(2,int(w/60))
    for i in range(n):
        q=w*.62/n;X=x-w*.31+i*q+q*.12
        if R.random()<.8:o+=P(f'M{X:.0f},{y-h*.62:.0f} h{q*.76:.0f} v{h*.45:.0f} h{-q*.76:.0f}Z',luce,w=w0*.8)+P(f'M{X+q*.38:.0f},{y-h*.62:.0f} v{h*.45:.0f} M{X:.0f},{y-h*.4:.0f} h{q*.76:.0f}','none',INK,w0*.5)
    return o+tetto(x,y-h*.92,w,w*.34,c,c2,max(5,int(w/18)),w0)
def pino(x,y,h,sp=1,c='#16323a',c2='#2f5f5c'):
    o=P(f'M{x:.0f},{y:.0f} C{x+sp*h*.10:.0f},{y-h*.3:.0f} {x-sp*h*.12:.0f},{y-h*.55:.0f} {x+sp*h*.10:.0f},{y-h:.0f}','none',INK,h*.075)+P(f'M{x:.0f},{y:.0f} C{x+sp*h*.10:.0f},{y-h*.3:.0f} {x-sp*h*.12:.0f},{y-h*.55:.0f} {x+sp*h*.10:.0f},{y-h:.0f}','none','#4a2c2c',h*.045)
    for dx,dy,r in((.30,.42,.23),(-.26,.56,.22),(.22,.72,.21),(-.14,.86,.2),(.08,1.02,.2)):
        X=x+sp*dx*h;Y=y-dy*h;q=r*h;o+=P(f'M{x+sp*h*.02:.0f},{Y+q*.35:.0f} L{X:.0f},{Y:.0f}','none',INK,h*.03)
        d=f'M{X-q:.0f},{Y:.0f} Q{X-q*1.05:.0f},{Y-q*.32:.0f} {X-q*.6:.0f},{Y-q*.34:.0f} Q{X-q*.45:.0f},{Y-q*.66:.0f} {X-q*.05:.0f},{Y-q*.55:.0f} Q{X+q*.35:.0f},{Y-q*.72:.0f} {X+q*.55:.0f},{Y-q*.36:.0f} Q{X+q*1.05:.0f},{Y-q*.34:.0f} {X+q:.0f},{Y:.0f} Q{X:.0f},{Y+q*.16:.0f} {X-q:.0f},{Y:.0f}Z';o+=P(d,c,w=4)
        for i in range(9):
            u=(i/8*2-1)*.8;o+=P(f'M{X+u*q:.0f},{Y-q*.04:.0f} l{q*.05:.0f},{-q*(.34-.18*abs(u)):.0f}','none',c2,2.4)
    return o
def torii(x,y,h,c='#c8321e'):
    w=h*1.05;o=''
    for s in(-1,1):o+=P(f'M{x+s*w*.33-h*.045:.0f},{y:.0f} L{x+s*w*.30-h*.04:.0f},{y-h*.86:.0f} h{h*.08:.0f} L{x+s*w*.33+h*.045:.0f},{y:.0f}Z',c)
    return o+P(f'M{x-w*.42:.0f},{y-h*.66:.0f} h{w*.84:.0f} v{h*.075:.0f} h{-w*.84:.0f}Z',c)+P(f'M{x-w*.56:.0f},{y-h*1.0:.0f} Q{x:.0f},{y-h*.90:.0f} {x+w*.56:.0f},{y-h*1.0:.0f} L{x+w*.52:.0f},{y-h*.84:.0f} Q{x:.0f},{y-h*.78:.0f} {x-w*.52:.0f},{y-h*.84:.0f}Z',c)+P(f'M{x-w*.58:.0f},{y-h*1.05:.0f} Q{x:.0f},{y-h*.94:.0f} {x+w*.58:.0f},{y-h*1.05:.0f} L{x+w*.56:.0f},{y-h*.98:.0f} Q{x:.0f},{y-h*.88:.0f} {x-w*.56:.0f},{y-h*.98:.0f}Z','#1c1626')+P(f'M{x-h*.05:.0f},{y-h*.82:.0f} h{h*.1:.0f} v{h*.17:.0f} h{-h*.1:.0f}Z','#e9c46a',w=4)
def banda(x,y,l,c,n=3):
    o='';
    for i in range(n):
        L=l*(1-.22*i)*R.uniform(.8,1.1);X=x+R.uniform(-.2,.2)*l;Y=y-i*30;o+=f'<rect x="{X-L/2:.0f}" y="{Y:.0f}" width="{L:.0f}" height="34" rx="17" fill="{c}"/>'
    return o
L={}
# vulcano
d='M-40,800 C200,760 420,560 560,330 Q640,190 700,120 L735,132 L762,112 L800,136 L842,110 L872,130 L905,118 Q960,190 1045,330 C1190,560 1400,760 1640,800Z'
o=P(d,'#2b3766',w=7);g=''
for i in range(70):
    u=R.uniform(-1,1);t0=R.uniform(.25,.8);t1=min(1,t0+R.uniform(.08,.3));f=lambda t:(800+u*(70+ (t**1.9)*760),150+t*650);a,b=f(t0),f(t1);g+=P(f'M{a[0]:.0f},{a[1]:.0f} L{b[0]:.0f},{b[1]:.0f}','none',R.choice(['#1b2348','#46568f','#1b2348']),R.uniform(3,8))
o+=f'<clipPath id="m"><path d="{d}"/></clipPath><g clip-path="url(#m)">{g}'
n='M560,330 L700,100 L905,100 L1045,330 '
xs=[1045-i*(485/13) for i in range(14)]
for i,x in enumerate(xs[1:]):n+=f'L{x+19:.0f},{330+(70 if i%2 else 10)+R.uniform(0,60):.0f} L{x:.0f},{(290 if i%2 else 320)-R.uniform(0,30):.0f} '
o+=P(n+'Z','#f1e6cf',w=5)
for i in range(16):
    x=R.uniform(690,910);o+=P(f'M{x:.0f},{R.uniform(150,200):.0f} L{800+(x-800)*R.uniform(1.4,1.9):.0f},{R.uniform(230,300):.0f}','none','#b9b3c4',3)
L['monte']=(1600,800,o+'</g>'+P(d,'none',w=7))
# villaggio dietro
o='';
for x,y,w in((90,560,210),(290,520,170),(480,560,220),(1130,560,230),(1330,518,180),(1510,562,220),(650,505,130),(960,508,140)):o+=casa(x,y,w)
o+=P('M-20,560 Q400,520 800,540 T1620,555 L1620,700 L-20,700Z','#1d1a38',w=5)
for x,y in((170,640),(420,655),(1190,650),(1450,640)):
    o+=casa(x,y,250,'#352b52','#5c5486',w0=5)
L['borgo']=(1600,700,o)
# primo piano: pini, torii, braciere
o=P('M-20,640 Q300,560 620,640 L700,610 L900,610 L980,640 Q1300,560 1620,640 L1620,800 L-20,800Z','#17132c',w=6)
o+=torii(330,690,330)+pino(70,760,620,1)+pino(1530,760,660,-1)+pino(1290,740,330,1,'#122a33','#28514f')
for x in(520,1080):
    o+=P(f'M{x-14},700 h28 v-70 h-28Z','#8b8798')+P(f'M{x-34},632 h68 v-52 h-68Z','#a9a4b4')+P(f'M{x-20},624 h40 v-36 h-40Z','#ffc24d',w=4)+P(f'M{x-52},582 Q{x},566 {x+52},582 L{x},530Z','#77728a')
for i,(w,y) in enumerate(((330,700),(270,672),(210,646))):o+=P(f'M{800-w/2},{y} h{w} v30 h{-w}Z',['#4c4862','#5e5978','#726c8e'][i])
o+=P('M722,646 L742,600 L858,600 L878,646Z','#2a2230')+P('M700,602 Q800,628 900,602 L884,566 Q800,590 716,566Z','#b5762c')+P('M716,566 Q800,590 884,566','none','#ffd98a',5)
L['davanti']=(1600,800,o)
# Enea di spalle, braccia alzate verso la fiamma
C='#241a33';C2='#3d2c50'
o=P('M300,330 C235,420 205,640 150,860 L190,846 L212,884 L262,858 L300,892 L342,860 L392,890 L420,850 L462,866 C410,640 372,420 306,330Z',C,w=7)
for a,b,c_,d_ in((300,400,262,840),(312,400,345,840),(280,470,214,830),(330,470,392,830)):o+=P(f'M{a},{b} Q{(a+c_)/2+6},{(b+d_)/2} {c_},{d_}','none',C2,6)
for s in(-1,1):
    X=lambda v:306+s*v
    o+=P(f'M{X(20)},352 C{X(70)},330 {X(96)},250 {X(104)},168 L{X(150)},176 C{X(176)},270 {X(190)},330 {X(196)},398 C{X(150)},420 {X(84)},452 {X(44)},470Z',C,w=7)
    o+=P(f'M{X(122)},200 C{X(136)},280 {X(150)},340 {X(158)},392 M{X(92)},300 C{X(110)},350 {X(112)},400 {X(108)},430','none',C2,6)
    o+=P(f'M{X(106)},172 C{X(96)},140 {X(78)},112 {X(66)},84 L{X(92)},70 C{X(112)},100 {X(134)},140 {X(144)},174Z','#8a5a42',w=6)
    o+=P(f'M{X(62)},92 C{X(44)},76 {X(48)},50 {X(66)},44 C{X(88)},40 {X(102)},58 {X(94)},80Z','#8a5a42',w=6)
o+=P('M286,300 h40 v60 h-40Z','#c98f6c',w=5)+P('M236,372 Q306,300 376,372 L352,392 Q306,344 260,392Z','#e4dccb',w=6)+P('M262,320 C252,240 360,240 350,320 C344,356 268,356 262,320Z','#d9d3cc',w=7)+P('M284,262 C280,226 332,226 328,262Z','#d9d3cc',w=6)
for i in range(7):o+=P(f'M{274+i*11},{346-abs(i-3)*5} Q{290+i*5},{300} {298+i*2},{266}','none','#8f8794',3)
o+=P('M236,508 Q306,532 378,508 L384,548 Q306,572 230,548Z','#a8321f',w=6)+P('M306,560 C286,620 300,680 276,742 L306,730 L322,752 C330,690 322,620 316,560Z','#a8321f',w=5)
L['enea']=(612,900,o)
# castello a piani: base, 1..4 (linee di taglio in y)
o=P('M150,900 C205,840 232,780 246,712 L754,712 C768,780 795,840 850,900Z','#6e6a80',w=7)
o+='<clipPath id="b"><path d="M150,900 C205,840 232,780 246,712 L754,712 C768,780 795,840 850,900Z"/></clipPath><g clip-path="url(#b)">'
for r in range(6):
    x=120+R.uniform(0,30)
    while x<880:
        w=R.uniform(48,92);o+=P(f'M{x:.0f},{712+r*32} h{w:.0f} v32 h{-w:.0f}Z',R.choice(['#6e6a80','#7f7a92','#5d5870','#8c879c']),w=4);x+=w
o+='</g>'+P('M448,900 V800 Q500,756 552,800 V900Z','#1a1226',w=7)
def piano(y,h,w,tw,th,n):
    o=P(f'M{500-w/2},{y-h} h{w} v{h} h{-w}Z','#efe4cd',w=6)+P(f'M{500-w/2},{y-h*.34} h{w} v{h*.34} h{-w}Z','#33283f',w=5)
    for i in range(n):
        X=500-w/2+w*(i+.5)/n;o+=P(f'M{X-15},{y-h*.86} h30 v{h*.42} h-30Z','#ffb64a',w=4)+P(f'M{X-5},{y-h*.86} v{h*.42} M{X+5},{y-h*.86} v{h*.42}','none',INK,3.5)
    return o+tetto(500,y-h*.94,tw,th,'#28406e','#5f86bd',15,6)
o2=[piano(y,h,w,tw,th,n) for y,h,w,tw,th,n in((712,104,440,600,92,7),(540,88,330,470,82,5),(388,76,230,350,74,3),(252,64,140,250,80,2))]
top=P('M438,104 C430,78 452,70 452,92 M562,104 C570,78 548,70 548,92','none','#e9b949',11)
L['castello']=(1000,900,o2[3]+top+o2[2]+o2[1]+o2[0]+o)
# i Risvegliati: sagome mascherate
def maschera(x,y,r,c,tipo):
    o=P(f'M{x-r*.72},{y-r*.8} Q{x},{y-r*1.05} {x+r*.72},{y-r*.8} Q{x+r*.86},{y+r*.2} {x},{y+r*1.1} Q{x-r*.86},{y+r*.2} {x-r*.72},{y-r*.8}Z','#cfc6d6',w=6)
    for s in(-1,1):o+=P(f'M{x+s*r*.12},{y+r*.02} Q{x+s*r*.3},{y-r*.02} {x+s*r*.58},{y-r*.34} Q{x+s*r*.56},{y+r*.12} {x+s*r*.12},{y+r*.02}Z',c,w=3,x='class="occhio"')
    if tipo==0:o+=P(f'M{x+r*.1},{y-r*.95} L{x-r*.18},{y-r*.45} L{x+r*.06},{y-r*.5} L{x-r*.1},{y-r*.1}','none',c,7)
    if tipo==1:o+=P(f'M{x},{y+r*.95} Q{x-r*.1},{y+r*.4} {x},{y+r*.2} M{x},{y+r*.6} l{-r*.25},{-r*.12} M{x},{y+r*.5} l{r*.25},{-r*.12}','none',c,6)
    if tipo==2:o+=P(f'M{x-r*.36},{y+r*.46} h{r*.72} M{x-r*.2},{y+r*.34} v{r*.24} M{x},{y+r*.34} v{r*.24} M{x+r*.2},{y+r*.34} v{r*.24}','none',INK,6)
    if tipo==3:o+=f'<circle cx="{x}" cy="{y-r*.55}" r="{r*.13}" fill="{c}"/>'
    return o
S='#1b1430';S2='#33264f';o=''
def busto(x,y,k,c,t):
    a=''
    if t==3:a+=f'<circle cx="{x}" cy="{y-215*k}" r="{150*k}" fill="none" stroke="{c}" stroke-width="{9*k}"/>'+''.join(P(f'M{x+math.cos(q)*168*k:.0f},{y-215*k+math.sin(q)*168*k:.0f} L{x+math.cos(q)*205*k:.0f},{y-215*k+math.sin(q)*205*k:.0f}','none',c,8*k) for q in [i*math.pi/8 for i in range(16)])
    if t==1:
        for s in(-1,1):a+=P(f'M{x+s*30*k},{y-270*k} C{x+s*70*k},{y-350*k} {x+s*60*k},{y-400*k} {x+s*120*k},{y-450*k} M{x+s*66*k},{y-350*k} C{x+s*110*k},{y-360*k} {x+s*130*k},{y-340*k} {x+s*165*k},{y-370*k} M{x+s*78*k},{y-400*k} l{-s*26*k},{-60*k}','none',INK,24*k)+P(f'M{x+s*30*k},{y-270*k} C{x+s*70*k},{y-350*k} {x+s*60*k},{y-400*k} {x+s*120*k},{y-450*k} M{x+s*66*k},{y-350*k} C{x+s*110*k},{y-360*k} {x+s*130*k},{y-340*k} {x+s*165*k},{y-370*k} M{x+s*78*k},{y-400*k} l{-s*26*k},{-60*k}','none','#3a5a3c',12*k)
    if t==2:a+=P(f'M{x+150*k},{y+20*k} L{x+215*k},{y-420*k}','none',INK,30*k)+P(f'M{x+150*k},{y+20*k} L{x+215*k},{y-420*k}','none','#5a4250',16*k)+P(f'M{x+130*k},{y-470*k} l{180*k},{26*k} l{-14*k},{96*k} l{-180*k},{-26*k}Z','#6d6a80',w=7*k)
    sp=[190,170,250,175][t];a+=P(f'M{x-sp*k},{y+60*k} C{x-sp*k},{y-60*k} {x-sp*.75*k},{y-105*k} {x-60*k},{y-130*k} L{x+60*k},{y-130*k} C{x+sp*.75*k},{y-105*k} {x+sp*k},{y-60*k} {x+sp*k},{y+60*k}Z',S,w=8*k)
    for s in(-1,1):a+=P(f'M{x+s*40*k},{y-120*k} L{x+s*sp*.62*k},{y+50*k} M{x+s*sp*.5*k},{y-96*k} L{x+s*sp*.86*k},{y+30*k}','none',S2,8*k)
    a+=P(f'M{x-86*k},{y-110*k} C{x-120*k},{y-250*k} {x-70*k},{y-320*k} {x},{y-324*k} C{x+70*k},{y-320*k} {x+120*k},{y-250*k} {x+86*k},{y-110*k}Z',S,w=8*k)
    if t==0:
        for i in range(6):a+=P(f'M{x-20*k+i*8*k},{y-316*k} L{x+(60+i*42)*k},{y-(400-i*30)*k} L{x+(24+i*12)*k},{y-(290-i*8)*k}Z',S,w=6*k)
        a+=P(f'M{x-80*k},{y-96*k} Q{x-190*k},{y-120*k} {x-300*k},{y-60*k} L{x-262*k},{y-40*k} L{x-296*k},{y-8*k} Q{x-180*k},{y-50*k} {x-60*k},{y-60*k}Z','#7a5a12',w=7*k)
    if t==2:
        for s in(-1,1):a+=P(f'M{x+s*150*k},{y-60*k} q{s*96*k},{-70*k} {s*130*k},{40*k} l{-s*60*k},{44*k}Z','#58546c',w=7*k)+P(f'M{x},{y-318*k} Q{x+s*110*k},{y-318*k} {x+s*150*k},{y-440*k} Q{x+s*76*k},{y-372*k} {x},{y-364*k}Z','#c98a2e',w=6*k)
    return a+maschera(x,y-206*k,82*k,c,t)
for x,y,k,c,t in((610,650,1.0,'#7dff8a',1),(1000,650,1.06,'#ff9a4a',2),(230,760,1.12,'#ffe23c',0),(1390,760,1.08,'#fff2b0',3)):o+=busto(x,y,k,c,t)
L['altri']=(1600,820,o)
L['nebbia']=(1600,300,banda(260,190,620,'#e9ddc6',4)+banda(840,230,760,'#e9ddc6',3)+banda(1400,170,560,'#e9ddc6',4))
out={}
for k,(w,h,b) in L.items():
    fl=f'<filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="{0 if k=="nebbia" else 9}" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".9 .05" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .85  0 0 0 1.4 -.66" result="gr"/><feComposite in="gr" in2="d" operator="in" result="gg"/><feComponentTransfer in="gg" result="g3"><feFuncA type="linear" slope="{.12 if k in("enea","davanti","borgo","altri") else .26}"/></feComponentTransfer><feMerge><feMergeNode in="d"/><feMergeNode in="g3"/></feMerge></filter>'
    out[k]=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{fl}</defs><g filter="url(#r)">{b}</g></svg>'
json.dump({k:(L[k][0],L[k][1],v) for k,v in out.items()},open('st/arte.json','w'))
