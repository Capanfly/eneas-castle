# dai disegni originali (disegni-truppe/) alle carte, alle figure e alle gambe usate dal gioco
from PIL import Image,ImageOps,ImageEnhance
import os,json
Q=os.path.dirname(os.path.abspath(__file__))+'/';D=Q+'disegni-truppe/';T=Q+'fonte/truppe/';A=Q+'sito/r/actors/'
# centro e fondo della cintura nel disegno (su 394)
C=dict(lanciere1=(200,318),ronin1=(205,378),scudiero1=(170,355),tamburino1=(182,380),lanciere2=(200,322),ronin2=(195,368),scudiero2=(200,355),tamburino2=(182,382),lanciere3=(175,330),ronin3=(165,366),scudiero3=(160,353),tamburino3=(190,384))
P={}
for n,(cx,cy) in C.items():
    c=Image.open(D+n+'.png').convert('RGB');w=round(c.height*332/501);x=(c.width-w)//2;c.crop((x,0,x+w,c.height)).save(T+n+'.webp',quality=88,method=6)
    m=Image.open(D+'campo_'+n+'.png').convert('RGBA');b=m.getchannel('A').point(lambda v:255*(v>40)).getbbox();k=m.width/394;m=m.crop(b)
    P[n]=[round((cx*k-b[0])/m.width,3),round((b[3]-cy*k)/m.height,3)];m.thumbnail((620,620),Image.LANCZOS);m.save(T+'actors/'+n+'.webp',quality=90,method=6)
json.dump(P,open(T+'ancore.json','w'))
def tinta(m,sc,ch,med=None):
    a=m.getchannel('A');g=ImageOps.autocontrast(m.convert('L'),1);r=ImageOps.colorize(g,'#0c0a16',ch,mid=sc);r.putalpha(a);return r
def misto(m,sc,ch): # tinge la stoffa, lascia l'oro
    r=tinta(m,sc,ch);h=m.convert('RGB').convert('HSV').split();o=Image.eval(h[0],lambda v:255*(18<v<42));s=Image.eval(h[1],lambda v:255*(v>95));from PIL import ImageChops as I;k=I.multiply(o,s);r.paste(m,(0,0),I.multiply(k,m.getchannel('A')));r.putalpha(m.getchannel('A'));return r
o=lambda f:Image.open(A+f+'.webp').convert('RGBA')
G={'scudiero':[('zappatore1','zappatore1','predone1'),('predone2',)*3,('predone3',)*3],
 'lanciere':[('zappatore1','zappatore1','predone1'),('predone2',)*3,('ladro3','ladro3','gigante3')],
 'tamburino':[('zappatore1','zappatore1','predone1'),('zappatore2','zappatore2','gigante2'),('zappatore1','ladro3','gigante3')],
 'ronin':[('ladro1','ladro1','curatrice1'),('ladro2','ladro2','curatrice2'),('ladro3','ladro3','curatrice3')]}
f=lambda k,p:k[:-1]+p+k[-1]
for k,v in G.items():
    for i,(a,b,c) in enumerate(v,1):
        t,s,c=o(f(a,'thigh')),o(f(b,'boot')),o(f(c,'Coat'))
        if k=='tamburino': t=tinta(t,'#a39a8c','#fbf6ea')
        if k=='lanciere' and i==1: c=tinta(c,'#6b3f25','#c98a55')
        if k=='ronin': c=misto(c,['#55555f','#33343f','#1f2a4d'][i-1],['#a9a9b0','#7d7f8c','#5f74ac'][i-1])
        for p,m in(('thigh',t),('boot',s),('Coat',c)): m.save(T+'actors/%s%s%d.webp'%(k,p,i),quality=90,method=6)
