# la Falena: corpo scolpito a ciuffi, ali dal disegno (piegate e battute nella scheda grafica). -> dati/falena{1,2,3}.webp, falena.bin/json
# x=avanti, y=su, z=di lato; unita' = altezza figura
import cv2,json,math,os,numpy as np
Q=os.path.dirname(os.path.abspath(__file__))+'/';A=Q+'../sito/r/actors/';O=Q+'dati/';P=lambda s:np.array([float(x) for x in s.split()]).reshape(-1,2)
AL={1:((54,48),'-2 -2 20 -2 40 14 54 41 56 50 48 48 40 44.4 30 43.4 20 44.8 8 46.8 -2 49','56 49 46 46.6 40 43.6 30 42.8 20 44.2 8 46 -2 48 -2 101 10 101 20 90 36 84 41 76 46 67 47 58'),
 2:((59,49),'-2 -2 22 -2 40 12 52 32 59 47 58 51 52 50.6 40 50.2 26 51 10 49 -2 48','58 50 40 49.8 27 50.4 10 56 8 74 -2 90 -2 102 30 102 40 88 49 77 51 67 51 58'),
 3:((52,48),'-2 -2 22 -2 40 14 49 40 53 48 47 50 36 50 22 49.7 -2 47','52 48.6 36 49.8 22 49.7 -2 58 -2 102 14 102 26 88 40 84 45 70 46 60 46 54')}
lin=lambda h:np.array([(int(h[i:i+2],16)/255)**2.2 for i in(1,3,5)])
K=720
def ali(st):
    a=cv2.imread(A+f'falena{st}.webp',-1);H,W=a.shape[:2];(hx,hy),su,giu=AL[st];out=[];sh=np.zeros((K,K*2,4),np.uint8)
    for i,s in enumerate((su,giu)):
        m=np.zeros((H*4,W*4),np.uint8);cv2.fillPoly(m,[(P(s)*[W*4/100,H*4/100]).astype(np.int32)],255);m=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA);b=a.copy();b[...,3]=(a[...,3].astype(int)*m//255).astype(np.uint8)
        # niente pelliccia sulle ali
        h=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2HSV);x_=np.mgrid[0:H,0:W][1]/W*100;y_=np.mgrid[0:H,0:W][0]/H*100;pel=(h[...,1]<95)&(h[...,2]>95)&(np.hypot(x_-hx,(y_-hy)*H/W)<16);buco=(cv2.dilate(pel.astype(np.uint8),np.ones((5,5),np.uint8))>0)&(b[...,3]>0)
        rgb=cv2.inpaint(a[...,:3],((buco)|(a[...,3]<200)).astype(np.uint8),4,cv2.INPAINT_TELEA);b[...,:3]=np.where((buco|(a[...,3]<200))[...,None],rgb,a[...,:3])
        ys,xs=np.where(b[...,3]>10);x0,x1,y0,y1=xs.min(),max(xs.max()+1,int(hx*W/100)),ys.min(),ys.max()+1;c=b[y0:y1,x0:x1];f=(K-8)/max(c.shape[:2]);c=cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_LANCZOS4);g=cv2.GaussianBlur(c,(0,0),2.2);c[...,:3]=cv2.addWeighted(c,1.7,g,-.7,0)[...,:3];al=c[...,3].astype(np.float32);c[...,3]=np.clip((cv2.GaussianBlur(al,(0,0),1.6)-128)*2.4+128,0,255)
        h_,w_=c.shape[:2];sh[4:4+h_,i*K+4:i*K+4+w_]=c;k=.98/W;out.append(((hx*W/100-x0)*k,(hx*W/100-x1)*k,(hy*H/100-y0)*k,(hy*H/100-y1)*k,(i*K+4)/(2*K),4/K,w_/(2*K),h_/K))
    cv2.imwrite(O+f'falena{st}.webp',sh,[cv2.IMWRITE_WEBP_QUALITY,90]);return out
class M:
    def __init__(s): s.v=[];s.i=[]
    def add(s,p,n,c,part=0,t=0,glo=.1,emi=0,uv=(0,0)): s.v.append([*p,*n,*c,*uv,part,t,glo,emi]);return len(s.v)-1
    def palla(s,c,r,col,col2=None,part=0,glo=.1,n=12,m=8,R=None,t=lambda p:0,emi=0):
        c=np.array(c);r=np.array(r)*np.ones(3);b=len(s.v);col2=col if col2 is None else col2
        for j in range(m+1):
            for i in range(n):
                a=math.tau*i/n;e=math.pi*j/m;d=np.array([math.cos(e),math.sin(e)*math.cos(a),math.sin(e)*math.sin(a)]);p=d*r;q=d/r;q/=np.linalg.norm(q)
                if R is not None:p=R@p;q=R@q
                s.add(c+p,q,col+(col2-col)*(.5+.5*d[1]),part,t(c+p),glo,emi)
        for j in range(m):
            for i in range(n): a,b_,e,f=b+j*n+i,b+j*n+(i+1)%n,b+(j+1)*n+(i+1)%n,b+(j+1)*n+i;s.i+=[a,e,b_,a,f,e]
    def ciuffo(s,p,d,n,l,w,c0,c1,part=0,t=0,cur=.3): # ciuffo curvo a tre lati
        d=d/np.linalg.norm(d);u=np.cross(d,n);u/=np.linalg.norm(u)+1e-9;v=np.cross(u,d);b=len(s.v);g=np.array([-.5,-.35,0])*cur
        for k,(f,ww) in enumerate(((0,1),(.5,.72),(1,0))):
            o=p+d*l*f+g*l*f*f;cc=c0+(c1-c0)*f**.8
            if ww==0: s.add(o,(n*.6+d*.6),cc,part,t,.12)
            else:
                for a in range(3):
                    x=math.tau*a/3+math.pi/2;q=u*math.cos(x)+v*math.sin(x)*.6;s.add(o+q*w*ww,(q*.6+n*.7),cc,part,t,.12)
        for a in range(3): e=(a+1)%3;s.i+=[b+a,b+e,b+3+e,b+a,b+3+e,b+3+a,b+3+a,b+3+e,b+6]
    def filo(s,pts,r0,r1,col,part,ts,n=5,glo=.6):
        pts=np.array(pts,float);b=len(s.v)
        for k,p in enumerate(pts):
            T=pts[min(k+1,len(pts)-1)]-pts[max(k-1,0)];T/=np.linalg.norm(T);a=np.cross(T,[.31,.2,.93]);a/=np.linalg.norm(a);c=np.cross(T,a);r=r0+(r1-r0)*k/(len(pts)-1)
            for i in range(n): q=a*math.cos(math.tau*i/n)+c*math.sin(math.tau*i/n);s.add(p+q*r,q,col,part,ts[k],glo)
        for k in range(len(pts)-1):
            for i in range(n): a,e=b+k*n+i,b+k*n+(i+1)%n;s.i+=[a,e,e+n,a,e+n,a+n]
def fai(st):
    rng=np.random.default_rng(st);m=M();PE0,PE1=lin('#6d5a68'),lin('#fff0e2');AD0,AD1=lin('#3a2a4c'),lin('#b592c0');OR=lin('#e8ac2e');OC=lin('#0a1430')
    if st==3: AD0,AD1=lin('#3a2550'),lin('#e0b45a')
    # petto e testa, sotto la pelliccia
    m.palla((0,0,0),(.085,.07,.066),PE0,PE0*1.5);m.palla((.092,.018,0),(.05,.047,.05),PE0,PE1*.7,part=1)
    # addome a segmenti che si assottiglia
    N=7
    for k in range(N):
        t=k/(N-1);x=-.075-.225*t;y=-.012-.05*t*t;r=.052*(1-t*.62);tt=lambda p,t=t:t;m.palla((x,y,0),(.03,r,r),AD0,AD1*.55,part=2,n=12,m=5,t=tt)
        for a in range(13):
            f=math.tau*(a+.5*(k%2))/13;n=np.array([0,math.cos(f),math.sin(f)]);m.ciuffo(np.array([x+.012,y,0])+n*r*.9,np.array([-1,0,0])+n*.34,n,.062*(1-.3*t),.012*(1-.35*t),AD0,AD1 if (a+k)%3 else PE1*.8,2,t,.1)
    # pelliccia del collare
    for i in range(210):
        z=1-2*(i+.5)/210;f=i*2.39996;d=np.array([z,math.sqrt(1-z*z)*math.cos(f),math.sqrt(1-z*z)*math.sin(f)])
        if d[0]>.86: continue
        p=d*np.array([.08,.066,.062]);sal=abs(d[2])>.55 and d[1]>.25 and -.7<d[0]<.6
        l=(.045 if sal else .085)*rng.uniform(.75,1.2);dd=d+np.array([-.75,.05,0])+rng.normal(0,.12,3);m.ciuffo(p*.92,dd,d,l,.0125,PE0*rng.uniform(.8,1.3),PE1*rng.uniform(.75,1.05),0,0,.5)
    for i in range(46): # guance e fronte
        f=i*2.39996;z=-.75+1.15*(i+.5)/46;d=np.array([z,math.sqrt(1-z*z)*math.cos(f),math.sqrt(1-z*z)*math.sin(f)])
        if abs(d[2])>.62 and d[0]>-.35: continue
        m.ciuffo(np.array([.092,.018,0])+d*.044,d+np.array([-.3,.15,0]),d,.036,.0085,PE0,PE1,1,0,.3)
    for s in(1,-1):
        m.palla((.108,.022,s*.036),(.031,.036,.022),OC,lin('#2c4f96') if st<3 else lin('#7a5a10'),part=1,glo=1,n=14,m=9)
        # antenne piumate
        for j in range(2 if st==3 else 1):
            n=11;q=[]
            for k in range(n): t=k/(n-1);q.append((.122+.02*t+.085*t*t*(1-j*.7),.052+(.20-.05*j)*t-.045*t*t,s*(.014+(.055+.07*j)*t)))
            ts=[k/(n-1) for k in range(n)];m.filo(q,.0062,.0022,OR,3,ts)
            for k in range(2,n):
                p=np.array(q[k]);T=np.array(q[k])-np.array(q[k-1]);T/=np.linalg.norm(T)
                for w in(1,-1): l=.034*math.sin(math.pi*min(1,.12+ts[k]*.86));m.ciuffo(p,np.array([.75*w,.1,.25*s])+T*.75,np.array([0,.3,1.]),l,.0042,OR*.7,OR*1.3,3,ts[k],0)
        for j,(x0,a) in enumerate(((.045,.55),(.0,.05),(-.04,-.5))): # zampe
            q=[(x0,-.05,s*.03),(x0+.05*math.sin(a)+.012,-.085,s*.06),(x0+.07*math.sin(a),-.135,s*.05),(x0+.07*math.sin(a)+.022,-.172,s*.044)];m.filo(q,.0075,.0032,AD0*1.3,4,[0,.35,.75,1],5,.4)
    m.filo([(.138,.0,0),(.16,-.02,0),(.158,-.045,0),(.143,-.05,0),(.139,-.036,0)],.005,.003,OR*.7,1,[0]*5) # spirotromba
    if st==3: m.palla((.135,.055,0),(.011,.017,.011),OR,OR,part=1,glo=1,emi=.8,n=8,m=6)
    # ali: griglia; nella scheda grafica z=distanza dalla cerniera, x=corda
    ncorpo=len(m.i)
    for i,(o0,o1,f0,f1,u,v,w,h) in enumerate(ali(st)):
        for s in(0,1):
            b=len(m.v);NX,NY=12,8
            for a in range(NY+1):
                for e in range(NX+1): m.add((f0+(f1-f0)*a/NY,0,o0+(o1-o0)*e/NX),(0,1,0),(1,1,1),5+i*2+s,e/NX,.25,0,(u+w*e/NX,v+h*a/NY))
            for a in range(NY):
                for e in range(NX): p=b+a*(NX+1)+e;m.i+=[p,p+1,p+NX+2,p,p+NX+2,p+NX+1]
    V=np.array(m.v,np.float64);l=np.linalg.norm(V[:,3:6],axis=1,keepdims=True);V[:,3:6]/=l+1e-9
    t_=np.array(m.i).reshape(-1,3);a,b,c=(V[t_[:,j],:3] for j in range(3));gi=(np.cross(b-a,c-a)*(V[t_[:,0],3:6]+V[t_[:,1],3:6]+V[t_[:,2],3:6])).sum(1)<0;t_[gi]=t_[gi][:,[0,2,1]];m.i=t_.ravel().tolist();print('girate',gi.sum())
    I=np.round(np.concatenate([V[:,:3]*20000,V[:,3:6]*32000,V[:,6:9].clip(0,1)*32000,V[:,9:11]*32000,V[:,11:12],V[:,12:15].clip(0,1)*32000,V[:,:1]*0],1)).astype(np.int16)
    print(st,len(I),len(m.i)//3,ncorpo//3);return I.tobytes()+np.array(m.i,np.uint16).tobytes(),dict(v=len(I),i=len(m.i),c=ncorpo)
B=[];J={};o=0
for st in(1,2,3): b,j=fai(st);b+=b'\0'*(-len(b)%4);j['o']=o;o+=len(b);B.append(b);J[f'falena{st}']=j
open(O+'falena.bin','wb').write(b''.join(B));json.dump(J,open(O+'falena.json','w'))
