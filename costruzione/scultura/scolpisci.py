# scolpisce il drago: forma -> rete leggera, squame in rilievo su texture, pesi delle ossa -> fonte/drago/
import sys,os,time,json;Q=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,Q)
import numpy as np,bpy,cv2
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
from forma import *
T0=time.time();say=lambda *a:print('%.0fs'%(time.time()-T0),*a,flush=True);rng=np.random.default_rng(4)
O=Q+'/../fonte/drago/';os.makedirs(O,exist_ok=True);TX=1536
def camp(f,p,n=300000):return np.concatenate([f(p[i:i+n]) for i in range(0,len(p),n)])
def rete(f,lo,hi,h):
    ax=[np.arange(a,b,h) for a,b in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)
    V,F,_,_=marching_cubes(camp(f,G).reshape([len(a) for a in ax]),0,spacing=(h,)*3);return V+lo,F[:,::-1]
masc=lambda p:mascella(loc(p))*HS          # la mascella a riposo e' chiusa, si apre con le ossa
def grad(f,p,e=.25):
    g=np.stack([camp(f,p+d)-camp(f,p-d) for d in np.eye(3)*e],1);return g/np.linalg.norm(g,axis=1)[:,None]
def leggera(nome,V,F,tris):
    m=bpy.data.meshes.new(nome);m.from_pydata(V.tolist(),[],F.tolist());o=bpy.data.objects.new(nome,m);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
    d=o.modifiers.new('d','DECIMATE');d.ratio=tris/len(F);bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.quads_convert_to_tris();bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=0,area_weight=.3);bpy.ops.object.mode_set(mode='OBJECT');o.select_set(False);return o
bpy.ops.wm.read_factory_settings(use_empty=True)
o1=leggera('corpo',*rete(corpo,(10,14,-38),(152,122,38),.62),11000);o2=leggera('masc',*rete(masc,(92,66,-15),(150,96,15),.42),1700);say('reti')
def scala(o,f):      # la testa ha piu' pixel del resto
    m=o.data;uv=m.uv_layers[0].data;import collections
    par=list(range(len(m.polygons)))
    def r(x):
        while par[x]!=x:par[x]=par[par[x]];x=par[x]
        return x
    ed={}
    for p in m.polygons:
        L=[(m.loops[l].vertex_index,tuple(round(c,5) for c in uv[l].uv)) for l in p.loop_indices]
        for i in range(3):
            k=tuple(sorted((L[i],L[(i+1)%3])))
            if k in ed:par[r(p.index)]=r(ed[k])
            else:ed[k]=p.index
    G=collections.defaultdict(list)
    for p in m.polygons:G[r(p.index)].append(p)
    for g in G.values():
        # riporta alla misura vera, poi ingrandisce la testa
        c=np.mean([p.center for p in g],axis=0);a3=sum(p.area for p in g);a2=0
        for p in g:
            a,b,d=[uv[l].uv for l in p.loop_indices];a2+=abs((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]))/2
        k=np.sqrt(a3/max(a2,1e-9))*f(c)
        for p in g:
            for l in p.loop_indices:uv[l].uv=uv[l].uv*k
def peso(c):
    q=loc(np.array([c]))[0];return 1.75 if q[0]>2 and abs(q[2])<14 and q[1]>-20 else .72 if c[1]<40 else 1.
scala(o1,peso);scala(o2,lambda c:1.5)
bpy.context.view_layer.objects.active=o1;o1.select_set(True);o2.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.pack_islands(margin=.0025,rotate=True,scale=True);bpy.ops.object.mode_set(mode='OBJECT');say('uv')
# squame: punti sparsi a distanza variabile, simmetrici
def lato(p):
    q=loc(p);r=np.full(len(p),2.5);c,s,n=collo(p);r=np.where(n>.55,3.3,r);r=np.where(p[:,1]<46,3.4,r)
    te=smoo(-6,3,q[:,0])*(np.abs(q[:,2])<13)*(q[:,1]>-18);rt=np.interp(q[:,0],[0,10,18,30,42],[2.3,2,1.45,1.6,1.05]);r=r*(1-te)+rt*te
    for h in MANI:r=np.where(np.linalg.norm(p-h,axis=1)<13,1.7,r)
    return r
smoo=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def semina(f,box):
    V,_=rete(f,*box,.62);V=V[V[:,2]>-.2];V=V[rng.permutation(len(V))];R=lato(V);g={};out=[]
    for i,(v,r) in enumerate(zip(V,R)):
        k=tuple((v//3.4).astype(int));ok=1
        for a in(-1,0,1):
            for b in(-1,0,1):
                for c in(-1,0,1):
                    for j in g.get((k[0]+a,k[1]+b,k[2]+c),()):
                        w=V[j]-v
                        if w@w<(r*.5+R[j]*.5)**2*.92:ok=0;break
                    if not ok:break
                if not ok:break
            if not ok:break
        if ok:g.setdefault(k,[]).append(i);out.append(i)
    A=V[out];return np.vstack([A,A*[1,1,-1]]),np.r_[R[out],R[out]]
C1,R1=semina(corpo,((10,14,-1),(152,122,38)));C2,R2=semina(masc,((92,66,-1),(150,96,15)));say('squame',len(C1),len(C2))
def rilievo(p,K,C,R,ma):
    """altezza della pelle, maschera del ventre, dentro la bocca"""
    d,i=K.query(p,k=3,workers=-1);r=R[i[:,0]];w=np.clip((d[:,1]-d[:,0])/(r*.34),0,1);h=1-(1-w)**2.4
    q=loc(p);c,s,n=collo(p);_,j=TLIN.query(p);ind=-TL[j];te=smoo(-6,2,q[:,0])[:,None];ind=ind*(1-te)-te*RT[:,0]
    dv=((p-C[i[:,0]])*ind).sum(1)/r;h=h*(.62+.38*np.clip(dv+.5,0,1))
    amp=r*.20;alt=h*amp;tono=.5+.28*h+.35*(np.sin(i[:,0]*12.9898)*.5+.5-.5)*w
    ve=np.zeros(len(p))
    if not ma:
        ve=smoo(-.62,-.76,n)*smoo(9,1.5,np.abs(c))*(1-smoo(-5,-1,q[:,0]))*(p[:,1]>20)
        f=(s/4.6)%1;pl=np.clip(f/.16,0,1)*(.55+.45*f);alt=alt*(1-ve)+ve*pl*.75;tono=tono*(1-ve)+ve*(.42+.5*pl)
        # rughe e muso liscio
        z=np.abs(q[:,2]);li=smoo(34,40,q[:,0])*.6;alt*=1-li
        bo=smoo(-4.3,-5.0,q[:,1])*smoo(9,10.5,q[:,0])*(z<8)
        rig=np.sin(q[:,0]*2.3+z*.6)*.5+.5;alt=alt*(1-bo)+bo*rig*.35;tono=tono*(1-bo)+bo*(.35+.4*rig)
    else:
        z=np.abs(q[:,2]);bo=smoo(-7.6,-7.0,q[:,1])*smoo(np.interp(q[:,0],[4,20,38],[6.6,5.2,2.2]),np.interp(q[:,0],[4,20,38],[5.6,4.2,1.4]),z)*smoo(7,9,q[:,0])
        ve=smoo(-9.4,-10.4,q[:,1])*.75;alt=alt*(1-bo);tono=tono*(1-bo)+bo*.5
    return alt,tono,ve,bo
def forno(o,f,K,C,R,ma,N,D,cov):
    m=o.data;V=np.array([v.co[:] for v in m.vertices]);F=np.array([p.vertices[:] for p in m.polygons]);U=np.array([l.uv[:] for l in m.uv_layers[0].data])[np.array([p.loop_indices[:] for p in m.polygons])]
    NV=grad(f,V);X=[];Y=[];I=[];B=[]
    for t in range(len(F)):
        u=U[t]*TX-.5;x0,y0=np.floor(u.min(0)).astype(int);x1,y1=np.ceil(u.max(0)).astype(int);gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));a,b,c=u;d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(d)<1e-6:continue
        l1=((gx-a[0])*(c[1]-a[1])-(gy-a[1])*(c[0]-a[0]))/d;l2=((b[0]-a[0])*(gy-a[1])-(b[1]-a[1])*(gx-a[0]))/d;k=(l1>-.02)&(l2>-.02)&(l1+l2<1.02)&(gx>=0)&(gy>=0)&(gx<TX)&(gy<TX)
        X.append(gx[k]);Y.append(gy[k]);I.append(np.full(k.sum(),t));B.append(np.stack([1-l1[k]-l2[k],l1[k],l2[k]],1))
    X,Y,I,B=[np.concatenate(z) for z in(X,Y,I,B)];p=(V[F[I]]*B[:,:,None]).sum(1);nl=(NV[F[I]]*B[:,:,None]).sum(1);nl/=np.linalg.norm(nl,axis=1)[:,None]
    for _ in range(2):p=p-nl*camp(f,p)[:,None]*.9
    ns=grad(f,p,.3)
    e1=V[F[:,1]]-V[F[:,0]];e2=V[F[:,2]]-V[F[:,0]];u1=U[:,1]-U[:,0];u2=U[:,2]-U[:,0];dt=u1[:,0]*u2[:,1]-u1[:,1]*u2[:,0];tt=(e1*u2[:,1:2]-e2*u1[:,1:2])/dt[:,None];bb=(e2*u1[:,0:1]-e1*u2[:,0:1])/dt[:,None]
    ta=tt[I];ta-=nl*(ta*nl).sum(1)[:,None];ta/=np.linalg.norm(ta,axis=1)[:,None]+1e-9;ba=np.cross(nl,ta);ba*=np.sign((ba*bb[I]).sum(1))[:,None]
    a1=np.cross(ns,[0,0,1.]);ln=np.linalg.norm(a1,axis=1);a1[ln<.1]=[1,0,0];a1/=np.linalg.norm(a1,axis=1)[:,None];a2=np.cross(ns,a1);e=.13;al,to,ve,bo=rilievo(p,K,C,R,ma)
    gu=(rilievo(p+a1*e,K,C,R,ma)[0]-al)/e;gv=(rilievo(p+a2*e,K,C,R,ma)[0]-al)/e;nn=ns-a1*gu[:,None]-a2*gv[:,None];nn/=np.linalg.norm(nn,axis=1)[:,None]
    ao=np.ones(len(p));tot=lambda q:np.minimum(camp(corpo,q),camp(masc,q)) if not ma else camp(masc,q)
    for d,w in((1.2,.35),(3,.3),(6,.22),(11,.16)):ao-=w*np.clip(1-tot(p+ns*d)/d,0,1)
    ao=np.clip(ao,0.12,1)
    N[Y,X]=np.stack([(nn*ta).sum(1),(nn*ba).sum(1),ao*2-1],1)*.5+.5;D[Y,X]=np.stack([to,ve,bo],1);cov[Y,X]=1;say(o.name,len(F),'tri',len(p),'texel');return V,F,U,NV
N=np.full((TX,TX,3),.5,np.float32);D=np.zeros((TX,TX,3),np.float32);cov=np.zeros((TX,TX),np.uint8)
A=forno(o1,corpo,cKDTree(C1),C1,R1,0,N,D,cov);BB=forno(o2,masc,cKDTree(C2),C2,R2,1,N,D,cov)
for _ in range(8):   # margine attorno alle isole
    k=np.ones((3,3),np.float32);w=cv2.filter2D(cov.astype(np.float32),-1,k,borderType=0);new=(cov==0)&(w>0)
    for T in(N,D):
        z=cv2.filter2D(T*cov[:,:,None],-1,k,borderType=0);T[new]=z[new]/w[new][:,None]
    cov[new]=1
for T,n in((N,'rilievo'),(D,'pelle')):cv2.imwrite(O+n+'.webp',(np.clip(T[::-1,:,::-1],0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
# ossa: 0 petto, 1-7 collo, 8 testa, 9 mascella, 10 e 11 zampe
SN=np.linspace(np.interp(60,LIN[:60,1],SL[:60]),SL[-1]-4,7)
def pesi(p,ma):
    W=np.zeros((len(p),12))
    if ma:W[:,9]=1;return W
    c,s,n=collo(p);b=busto(p);q=loc(p);sn=np.r_[SN[0]-14,SN];x=np.clip(np.interp(s,sn,np.arange(8)),0,7);i=np.minimum(x.astype(int),6);f=x-i;W[np.arange(len(p)),i]=1-f;W[np.arange(len(p)),i+1]+=f
    a=smoo(1.5,-1.5,b-c)*(p[:,1]<84);W*=1-a[:,None];W[:,0]+=a
    te=smoo(-9,1,q[:,0])*(p[:,0]>80);te=np.maximum(te,(camp(testa,q)*HS<c-1.5)*(p[:,0]>80));W*=1-te[:,None];W[:,8]+=te
    for k,h in((10,MANI[0]),(11,MANI[1])):
        w=smoo(20,7,np.linalg.norm(p-h,axis=1))*a;W*=1-w[:,None];W[:,k]+=w
    return W
VV=[];II=[];M={}
for(V,F,U,NV),ma in((A,0),(BB,1)):
    W=pesi(V,ma)
    for t in range(len(F)):
        for j in range(3):
            v=F[t,j];k=(ma,v,round(U[t,j,0]*4096),round(U[t,j,1]*4096))
            if k not in M:
                M[k]=len(VV);w=np.argsort(-W[v])[:3];ww=W[v,w]/W[v,w].sum();VV.append(np.r_[V[v],NV[v],U[t,j],w,ww])
            II.append(M[k])
VV=np.array(VV);n=len(VV);lo=VV[:,:3].min(0);hi=VV[:,:3].max(0)
buf=((VV[:,:3]-lo)/(hi-lo)*65535+.5).astype('<u2').tobytes()+(np.clip(VV[:,6:8],0,1)*65535+.5).astype('<u2').tobytes()+np.array(II,'<u2').tobytes()+(VV[:,3:6]*127).round().astype('i1').tobytes()+VV[:,8:11].astype('u1').tobytes()+(VV[:,11:]*255+.5).astype('u1').tobytes()
open(O+'drago.bin','wb').write(buf);ii=np.linspace(0,len(LIN)-1,len(LIN))
fr=lambda s:[round(float(x),3) for a in(LIN,TL) for x in [np.interp(s,SL,a[:,k]) for k in(0,1)]]
json.dump(dict(n=n,i=len(II),lo=lo.round(4).tolist(),hi=hi.round(4).tolist(),collo=[fr(s) for s in SN],rag=[round(float(np.interp(s,SL,RL)),2) for s in SN],testa=JT.tolist(),ang=float(AT),hs=HS,cern=CERN.tolist(),mani=[h.tolist() for h in MANI]),open(O+'drago.json','w'))
say('vertici',n,'triangoli',len(II)//3,'byte',len(buf),[os.path.getsize(O+f) for f in os.listdir(O)])
