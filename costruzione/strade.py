# strada larga e rovinata tra i due castelli, una per arena: python strade.py -> fonte/strade/s0..s5.webp
import numpy as np,os
from PIL import Image,ImageFilter
Q=os.path.dirname(os.path.abspath(__file__))+'/';os.makedirs(Q+'fonte/strade',exist_ok=True)
U=4;W,H=760*U,34*U;TOP=5.;SC=.175   # 760 x 34 unita' di campo; il terreno e' visto quasi di lato
X,Y=np.meshgrid(np.arange(W)/U,TOP-np.arange(H)/U);D=-Y/SC # D = profondita' vera
def H2(i,j,s): v=np.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return v-np.floor(v)
def N(x,y,s):
    i,j=np.floor(x),np.floor(y);f,g=x-i,y-j;f,g=f*f*(3-2*f),g*g*(3-2*g)
    return (H2(i,j,s)*(1-f)+H2(i+1,j,s)*f)*(1-g)+(H2(i,j+1,s)*(1-f)+H2(i+1,j+1,s)*f)*g
F=lambda x,y,s,o=4:sum(N(x*2**k,y*2**k,s+k)*.5**k for k in range(o))/(2-.5**(o-1))
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
C=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)])/255.
# terra scura, terra, terra chiara, pietra, luce pietra, erba o neve del bordo
A=[('#4a3420','#86633c','#b98f5c','#8f8b82','#cfc9ba','#2f6a14'),('#3a2016','#7a4527','#b0693a','#84675a','#d29a74','#6b3a0e'),
   ('#5f7590','#93a9c2','#c9d9ea','#76869c','#dfeaf6','#eef5fc'),('#0c1c2a','#1c3a4c','#35607a','#2f4a62','#6f9ab8','#0d3440'),
   ('#1a0806','#3a1410','#64261a','#33201e','#8a4a34','#200806'),('#574436','#94796a','#c9ab9c','#a89a9e','#efe0e2','#5f4c12')]
def strada(a):
    ds,dm,dl,ps,pl,er=map(C,A[a])
    # bordi: larga in mezzo, stretta ai castelli, con smottamenti
    mid=np.exp(-((X-380)/150)**2);su=3.4+1.0*(F(X/9,X*0,3)-.5)*2;giu=-(17.5+3.2*mid)+3.4*(F(X/34,X*0,7)-.5)*2+1.7*(F(X/5,X*0,9)-.5)*2
    e=np.minimum((su-Y)/.8,(Y-giu)/1.);m=ss(-.2,.9,e+.9*(F(X/2.2,D/6,11)-.5))
    n=F(X/26,D/60,1),F(X/6,D/16,2),F(X/1.6,D/5,4,3)
    v=np.clip(.62*n[0]+.42*n[1]+.22*n[2]-.12,0,1);v=np.floor(v*7+.5*n[2])/7
    k=np.clip(v*2,0,1)[...,None],np.clip(v*2-1,0,1)[...,None];c=ds+(dm-ds)*k[0];c=c+(dl-dm)*k[1]
    c*=(.86+.24*ss(-22,0,Y))[...,None]
    # solchi dei carri
    for q,w in((22,2.6),(40,2.6),(68,3.1),(88,3.1)):
        o=q+9*(F(X/70,X*0+q,21)-.5)*2+2*(F(X/12,X*0+q,23)-.5);g=np.exp(-((D-o)/w)**2)*(.45+.75*F(X/18,X*0+q,25));l=np.exp(-((D-o-w*1.7)/(w*.6))**2)*.5*F(X/11,X*0+q,27)
        c=c*(1-.5*g[...,None])+(dl-c)*l[...,None]
    # lastre rotte: resti di una strada antica
    gx,gy=X/13,D/17+.25*np.sin(X/13);i,j=np.floor(gx),np.floor(gy);b1=np.full(X.shape,9.);b2=b1*1;ci=i*0;cj=i*0;by=i*0
    for u in(-1,0,1):
        for t in(-1,0,1):
            p,q=i+u,j+t;dx,dy=p+.5+.62*(H2(p,q,31)-.5)-gx,q+.5+.62*(H2(p,q,37)-.5)-gy;d=np.hypot(dx,dy);z=d<b1
            b2=np.where(z,b1,np.minimum(b2,d));ci,cj,by=np.where(z,p,ci),np.where(z,q,cj),np.where(z,dy,by);b1=np.where(z,d,b1)
    zona=F(ci/5,cj/3,41);vive=(H2(ci,cj,43)*.55+zona*.75>.70);bo=b2-b1-.10*n[2]
    st=vive*ss(.07,.13,bo)*(e>1.2);t=H2(ci,cj,47)
    pc=ps*(.72+.5*t[...,None])*(.8+.4*n[1][...,None]);lu=ss(.1,.5,by)*.45+.12*(n[2]>.62);pc=pc+(pl-pc)*lu[...,None]
    cr=np.abs(F(X/7,D/18,53)-.5)<.012;pc=pc*np.where(cr&(t>.35),.55,1)[...,None]
    om=vive*ss(.0,.09,b2-b1)*(1-st)*(e>1);c=c*(1-.45*om[...,None]);c=c*(1-st[...,None])+pc*st[...,None]
    # sassi e detriti
    r=np.random.default_rng(5+a)
    for _ in range(170):
        x,d=r.uniform(4,756),r.uniform(4,122)**1.;y=-d*SC;s=r.uniform(.35,1.5)*(.75+d/200)*(1.6 if r.random()<.06 else 1);X0,X1=int((x-4)*U),int((x+4)*U);Y0,Y1=int((TOP-y-3)*U),int((TOP-y+3)*U);sl=np.s_[max(Y0,0):max(min(Y1,H),1),max(X0,0):X1]
        xx,yy=X[sl]-x,Y[sl]-y;f=np.hypot(xx,yy/.58)+.28*s*(n[2][sl]-.5);c[sl]*=(1-.42*(np.hypot(xx-.35*s,(yy+.34*s)/.34)<s*1.1))[...,None]
        q=(f<s);h=np.clip(.5+yy/s*.7-xx/s*.35,0,1);h=np.floor(h*3.99)/3;co=ps*.55+(pl-ps*.55)*h[...,None];c[sl]=np.where(q[...,None],co,c[sl]);m[sl]=np.maximum(m[sl],q*1.)
    md=c[(Y<0)&(Y>-16)].mean(0);c=(md+(c-md)*.6)*.93 # morbida: le truppe devono restare le protagoniste
    if a==4: # crepe di lava
        z=np.abs(F(X/38,D/70,61)-.5);w=F(X/20,D/40,63);g=np.exp(-(z/.03)**2)*ss(.42,.6,w);l=np.exp(-(z/.009)**2)*ss(.45,.6,w)
        c=c+g[...,None]*C('#c01800')*.9;c=c*(1-l[...,None])+l[...,None]*C('#ffb21e')
    # bordo: ombra e ciuffi
    c*=(.62+.38*ss(.2,2.4,e))[...,None]
    for _ in range(520):
        x=r.uniform(3,757);k=int(x*U);sotto=r.random()<.72;y=(giu if sotto else su)[0,min(k,W-1)]+r.uniform(-.9,1.1);h=r.uniform(1.,2.7) if sotto else r.uniform(.5,1.2)
        for b in range(4):
            dx=r.uniform(-1.4,1.4);hh=h*r.uniform(.6,1);bend=r.uniform(-.8,.8);tn=r.uniform(.6,1.45)
            for s in range(int(hh*U)):
                yy=y+s/U;xx=x+dx+bend*(s/U/hh)**2;R=int((TOP-yy)*U);K=int(xx*U)
                if 0<=R<H and 0<=K<W-1: wd=2 if s<hh*U*.6 else 1;c[R,K:K+wd]=er*tn*(.7+.5*s/U/hh);m[R,K:K+wd]=1
    im=np.dstack([np.clip(c,0,1),m]);im=Image.fromarray((im*255).astype('uint8'),'RGBA');rgb=im.convert('RGB').filter(ImageFilter.ModeFilter(3)).filter(ImageFilter.UnsharpMask(1.2,60,2));rgb.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(.6)));return rgb
if __name__=='__main__':
    import sys
    for a in map(int,sys.argv[1:] or range(6)): strada(a).save(Q+'fonte/strade/s%d.webp'%a,quality=88,method=6)
