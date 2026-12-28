# corpo, braccia e rilievo di Bruno e del Gigante: dal disegno a pezzi con la profondita'
import sys,os,json,cv2,numpy as np
Q=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,Q);sys.path.insert(0,Q+'..')
import profondita as D, truppe_mosse as M, truppe_dati as TD, eroi_dati as ED
P=M.P;A=Q+'../sito/r/actors/';O=Q+'dati/'
TESTA={ # testa del martello da togliere, poi attacco e direzione del manico (in %)
'bruno1':('66 13 78 13 103 26 103 42 92 55 82 53 80 50 73 47 71.5 43 63 44',(76.5,47),(57,92)),
'bruno2':('59 -2 86 -2 103 24 103 38 92 48 82 43 81 38.6 75 37.6 73 34 64 27 59 12',(78.2,38),(72.5,84)),
'bruno3':('63.5 48 72 36 85 30 103 50 98 74 87 81 77 73 77.5 69 70.5 64 64 61',(74,66),(56,93)),
'gigante1':('-2 40 -2 16 8 -2 32 -2 39 9 39 15 36 19 33 20 28 19 36 25 34 32 27 27 22 40',(33,27.5),(97,55)),
'gigante2':('58 26 78 5 103 28 103 40 90 52 85 45 84 41 77.5 39 76 41 60 29',(80.7,40),(61,93)),
'gigante3':('53 30 62 -2 72 -2 103 13 103 24 90 46 82 44 76.5 38 71 37.4 66 34 56 37',(73.6,38),(62,95))}
B={ # braccia di Bruno
'bruno1':[M.p('43 50 50 48.6 60 52 69 47 72 43 82 43 82 54 78 58 74 60 70 66 76 67 82 76 81 86 74 93 68 91.5 64 92 61 98 54 101 50 95 55 86 57 78 62 72 66 62 60 63.5 52 65 46 65',(45,57),-24,40,x=6,t=(98,34))],
'bruno2':[M.p('46 63 52 58 60 57 66 53 72 54 72 50 62 51 54 49 55 43 66 38 74 36 82 37 82 48 79 54 83 60 80 68 78 76 79 84 76 92 68 92 66 82 70 76 66 74 58 73 50 71',(44,62),-24,46,x=7,t=(96,22))],
'bruno3':[M.p('35 58 44 56 52 62 60 66 70 60 78 58 80 68 76 74 75 80 70 86 62 92 62 101 54 101 50 94 56 86 48 84 42 78 36 70',(37,62),-26,40,x=7,t=(96,48))]}
MORBIDO={ # capelli, barbe, mantelli: contorno, radice, raggio, forza
'bruno1':[('6 34 6 -2 66 -2 64 14 48 18 40 36',(50,16),42,1),('-2 102 -2 46 14 36 24 40 22 60 26 84 18 102',(26,42),52,1.15)],
'bruno2':[('2 34 8 -2 60 -2 56 12 42 18 40 34',(48,14),45,1),('-2 102 -2 66 20 62 40 66 34 80 20 102',(38,64),48,1.1),('-2 68 4 42 22 27 38 36 28 60',(32,38),40,.35)],
'bruno3':[('-2 50 -2 -2 56 -2 50 16 40 24 20 42',(48,14),52,1),('52 36 68 34 66 58 54 52',(60,34),25,.35),('-2 102 -2 62 18 60 30 72 28 102',(20,60),46,1.1),('72 82 80 86 90 102 68 102',(72,82),25,.5)],
'gigante1':[('28 26 32 4 68 4 62 18 50 22 46 32',(55,18),26,.75),('-2 102 -2 60 12 42 30 32 22 50 8 66 14 90',(28,38),60,.7),('52 32 66 30 68 48 56 46',(60,31),18,.4)],
'gigante2':[('0 42 2 -2 56 -2 52 14 40 20 36 30 20 28',(48,14),45,1),('-2 96 0 44 10 44 12 60 22 78 8 98',(12,44),50,.8),('40 36 54 34 58 50 46 46',(47,35),18,.4)],
'gigante3':[('-2 52 -2 14 30 15 36 28 14 40 10 50',(34,22),40,1),('-2 102 -2 48 14 48 20 70 24 84 18 102',(14,46),52,1)]}
MORBIDO.update(TD.MORBIDO);MORBIDO.update(ED.MORBIDO);B.update(ED.B);TD.PEZZO.update(ED.PEZZO);TD.BRILLA.update(ED.BRILLA)
def poly(s,W,H,q=4):
    m=np.zeros((H*q,W*q),np.uint8);cv2.fillPoly(m,[np.array([(x*W*q/100,y*H*q/100) for x,y in P(s)],np.int32)],255);return cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA)
def rilievo(a,z,st,bri=None): # normale + metallo
    H,W=z.shape;al=a[...,3]/255.;zz=cv2.bilateralFilter(z.astype(np.float32),7,.06,3)
    gx=cv2.Sobel(zz,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(zz,cv2.CV_32F,0,1,ksize=3)/8;k=W*.62
    al=al.astype(np.float32);g=(a[...,:3].mean(2).astype(np.float32)/255*al+.3*(1-al)).astype(np.float32);f=cv2.GaussianBlur(g,(0,0),1.1)-cv2.GaussianBlur(g,(0,0),5)
    fx=cv2.Sobel(f,cv2.CV_32F,1,0,ksize=3)/8;fy=cv2.Sobel(f,cv2.CV_32F,0,1,ksize=3)/8
    nx=-gx*k-fx*2.2;ny=gy*k+fy*2.2;l=np.sqrt(nx*nx+ny*ny);s=np.minimum(1,1.5/np.maximum(l,1e-6));nx*=s;ny*=s
    # vicino al bordo la superficie gira via
    d=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5);b=np.clip(1-d/(W*.028),0,1);c=cv2.GaussianBlur(al.astype(np.float32),(0,0),W*.012)
    ex=cv2.Sobel(c,cv2.CV_32F,1,0,ksize=3)/8;ey=cv2.Sobel(c,cv2.CV_32F,0,1,ksize=3)/8;m_=np.sqrt(ex*ex+ey*ey)+1e-5;nx-=ex/m_*b*.9;ny+=ey/m_*b*.9
    l=np.sqrt(nx*nx+ny*ny+1);nx/=l;ny/=l
    h=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2HSV);hh,ss,vv=[h[...,i].astype(int) for i in range(3)]
    oro=(hh>=16)&(hh<=32)&(ss>95)&(vv>95);acc=(hh>=100)&(hh<=135)&(ss<130)&(vv>60)&(st!='1')
    me=cv2.GaussianBlur((oro|acc).astype(np.float32),(0,0),1.2)
    if bri is not None: k_=1-bri;nx=nx*k_;ny=ny*k_;me=me*k_
    return np.dstack([me*255,(ny*.5+.5)*255,(nx*.5+.5)*255,a[...,3]]).clip(0,255).astype(np.uint8)
GX,GY=16,14
def lama(b,hole): # ridipinge il petto nascosto dalle braccia
    import onnxruntime as ort
    global LM
    if 'LM' not in globals(): LM=ort.InferenceSession('/tmp/claude-0/s/005391679232/scratchpad/prof/lama.onnx')
    H,W=hole.shape;al=b[...,3:]/255.;im=(b[...,:3]*al+np.array([128,128,128])*(1-al)).astype(np.uint8);m=cv2.dilate(hole.astype(np.uint8),np.ones((5,5),np.uint8))
    x=cv2.resize(im,(512,512),interpolation=cv2.INTER_CUBIC)[...,::-1].astype(np.float32)/255;y=cv2.resize(m,(512,512),interpolation=cv2.INTER_NEAREST).astype(np.float32)
    n=[i.name for i in LM.get_inputs()];o=LM.run(None,{n[0]:x.transpose(2,0,1)[None],n[1]:y[None,None]})[0][0].transpose(1,2,0)
    if o.max()<=2: o=o*255
    o=cv2.resize(o[...,::-1].clip(0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA);r=b.copy();r[hole,:3]=o[hole]
    # dove ha dipinto lo sfondo, il corpo finisce
    pieno=((np.abs(o.astype(int)-128).max(2)>34)|~hole)&(b[...,3]>128);pieno=cv2.morphologyEx(pieno.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));pieno=cv2.morphologyEx(pieno,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))|((b[...,3]>128)&~hole).astype(np.uint8)
    cs,_=cv2.findContours(pieno,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros((H,W),np.uint8);cv2.drawContours(f,[max(cs,key=cv2.contourArea)],-1,1,-1)
    f=cv2.GaussianBlur(f.astype(np.float32),(0,0),1.3);f=np.clip((f-.5)*3+.5,0,1);b=b.copy();b[hole,3]=np.minimum(b[...,3],f*255).astype(np.uint8)[hole];r[...,3]=b[...,3]
    ins=cv2.erode((b[...,3]>128).astype(np.uint8),np.ones((5,5),np.uint8));bo=hole&(b[...,3]>12)&(ins==0);r[bo,:3]=(34,16,20);return r
def pulito(b): # via le briciole staccate
    n_,lb,st,_=cv2.connectedComponentsWithStats((b[...,3]>30).astype(np.uint8))
    if n_>2:
        g=1+np.argmax(st[1:,4]);b=b.copy();b[cv2.dilate((lb==g).astype(np.uint8),np.ones((3,3),np.uint8))==0,3]=0
    return b
def griglia(z,soft,W,H,x0=0,y0=0,x1=100,y1=100):
    zs=cv2.GaussianBlur(z.astype(np.float32),(0,0),W*.025);o=[]
    for j in range(GY+1):
        for i in range(GX+1):
            x=x0+(x1-x0)*i/GX;y=y0+(y1-y0)*j/GY;X=min(W-1,max(0,int(x*W/100)));Y=min(H-1,max(0,int(y*H/100)));w,r=0,0
            for m,(rx,ry),R,f in soft:
                v=m[Y,X]*min(1,np.hypot(x-rx,y-ry)/R)**1.35*f
                if v>w: w,r=v,np.hypot(x-rx,y-ry)/R
            o+=[int(np.clip(zs[Y,X],0,1)*255),int(min(1.2,w)/1.2*255),int(min(1,r)*255)]
    return o
def estendi(z,al): # la profondita' continua oltre il bordo: niente salti nella griglia
    m=(cv2.erode((al>200).astype(np.uint8),np.ones((3,3),np.uint8))==0).astype(np.uint8);z8=(z.clip(0,1)*255).astype(np.uint8);s=(z.shape[1]//3,z.shape[0]//3)
    q=cv2.inpaint(cv2.resize(z8,s),cv2.resize(m,s,interpolation=cv2.INTER_NEAREST),3,cv2.INPAINT_TELEA);return np.where(m>0,cv2.resize(q,z.shape[::-1])/255.,z)
def fai(n):
    a=cv2.imread(A+n+'.webp',-1);H,W=a.shape[:2];st=n[-1];k,st=n[:-1],n[-1];zo=D.dep(a);ht=poly(TESTA[n][0],W,H)/255. if n in TESTA else np.zeros((H,W));bri=cv2.GaussianBlur(poly(TD.BRILLA[n],W,H),(0,0),2)/255. if n in TD.BRILLA else None;sP=[(cv2.GaussianBlur(poly(c_,W,H),(0,0),W*.015)/255.,r,R,f) for c_,r,R,f in TD.PEZZO.get(n,[])]
    F=M.F[n] if n in M.F else B[n];pz=[];tot=np.zeros((H,W),bool);kk=2*round(W*.013)+1;K=np.ones((kk,kk),np.uint8)
    for q in F:
        m=poly(' '.join(f'{x} {y}' for x,y in q['c']),W,H)/255.;tot|=cv2.dilate((m>.08).astype(np.uint8),K)>0
        b=a.copy();b[...,3]=(a[...,3]*m*(1-ht)).astype(np.uint8);pz.append(pulito(b))
    a0=a.copy()
    if F and F[0].get('dietro'):
        d0=cv2.dilate((poly(' '.join(f'{x} {y}' for x,y in F[0]['c']),W,H)>20).astype(np.uint8),K)>0;a0[d0,3]=0;tot&=~d0
    if F and F[0].get('dietro'): solo=np.zeros((H,W),bool)
    else: solo=cv2.dilate((ht>.08).astype(np.uint8),K)>0
    # dove la testa del martello stava sul vuoto non si inventa niente
    vuoto=solo&~(cv2.dilate((cv2.GaussianBlur(((a[...,3]>128)&~solo).astype(np.float32),(0,0),W*.02)>.5).astype(np.uint8),K)>0);a0[vuoto,3]=0;tot=(tot|solo)&~vuoto
    c=M.rifai(cv2.cvtColor(a0,cv2.COLOR_BGRA2RGBA),tot);base=lama(cv2.cvtColor(c,cv2.COLOR_RGBA2BGRA),tot) if tot.any() else a0.copy()
    if k in('bruno','vela','cenere'): # il mantello finiva tagliato dritto: orlo mosso
        yy,xx=np.mgrid[0:H,0:W];u=yy/H*100;orl=(2.2+1.8*np.sin(u*.55)+1.4*np.sin(u*1.27+1))*W/100;orl=np.where(u>(30 if st=='3' else 40),orl,-9);base[...,3]=(base[...,3]*np.clip((xx-orl)/1.5,0,1)).astype(np.uint8)
        v=xx/W*100;of=(4+2.6*np.sin(v*.5)+1.6*np.sin(v*1.13+2))*np.clip(np.abs(v-48)/22-.55,0,1)*H/100;base[...,3]=(base[...,3]*np.clip((H-of-yy)/1.5,0,1)).astype(np.uint8)
    # orlo sotto: rientra nella cintura
    zb=D.dep(base);zb=estendi(zb,base[...,3]);zo=estendi(zo,a[...,3]);soft=[(cv2.GaussianBlur(poly(c_,W,H),(0,0),W*.03)/255.,r,R,f) for c_,r,R,f in MORBIDO[n]]
    y=0;J=[];cr=[]
    for q,b in zip(F,pz):
        ys,xs=np.where(b[...,3]>6)
        if len(xs)<900: r=None;d=[0,0,0,0];g=None
        else:
            x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;cr.append((b[y0:y1,x0:x1],zo[y0:y1,x0:x1],y,None if bri is None else bri[y0:y1,x0:x1]));r=[W+2,int(y),int(x1-x0),int(y1-y0)];y+=y1-y0+2
            d=[round(float(v),4) for v in(x0/W,y0/H,(x1-x0)/W,(y1-y0)/H)];g=griglia(zo,sP,W,H,x0*100/W,y0*100/H,x1*100/W,y1*100/H)
        J.append({**{i:v for i,v in q.items() if i not in('c',)},'r':r,'d':d,'g':g})
    LW=W+2+max([c_[0].shape[1] for c_ in cr]or[0]);LH=max(H,y);col=np.zeros((LH,LW,4),np.uint8);nor=np.zeros_like(col);col[:H,:W]=base;nor[:H,:W]=rilievo(base,zb,st)
    for b,z,y,bb in cr: h,w=b.shape[:2];col[y:y+h,W+2:W+2+w]=b;nor[y:y+h,W+2:W+2+w]=rilievo(b,z,st,bb)
    cv2.imwrite(O+n+'.webp',col,[cv2.IMWRITE_WEBP_QUALITY,92]);cv2.imwrite(O+n+'_n.webp',nor,[cv2.IMWRITE_WEBP_QUALITY,90])
    return n,dict(w=W,h=H,p=J,g=griglia(zb,soft,W,H),**({'at':TESTA[n][1],'gi':TESTA[n][2]} if n in TESTA else {}))
if __name__=='__main__':
    import fcntl
    for n in sys.argv[1:] or list(TESTA)+list(TD.MORBIDO)+list(ED.B):
        k,J=fai(n);f=O+'corpi.json'
        with open(O+'.lucchetto','w') as l: # piu' processi insieme
            fcntl.flock(l,fcntl.LOCK_EX);V=json.load(open(f)) if os.path.exists(f) else {};V[k]=J;open(f+'~','w').write(json.dumps(V,separators=(',',':')));os.replace(f+'~',f)
