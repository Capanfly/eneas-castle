# La forma del drago come campo di distanze: unita' = unita' del gioco, castello di sinistra, il drago guarda +x
import numpy as np
from scipy.spatial import cKDTree
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def seg(p,a,b,ra,rb,sz=1.,sy=1.):
    a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip((p-a)@d/(d@d),0,1);q=p-a-t[:,None]*d
    if sz!=1 or sy!=1:q=q/np.array([1,sy,sz])
    return np.sqrt((q*q).sum(1))-(ra+(rb-ra)*t)
def ell(p,c,r):
    r=np.array(r,float);q=(p-np.array(c,float))/r;k=np.sqrt((q*q).sum(1));k2=np.sqrt(((q/r)**2).sum(1))+1e-9;return k*(k-1)/k2
# colonna: punti e raggi del collo a riposo
COL=np.array([[40,30,0],[47,46,0],[52,62,0],[50,78,0],[54,92,0],[67,99.5,0],[83,98.5,0],[98,93,0]],float)
RAG=np.array([19,18.5,15,12,10.4,9.6,9.1,9.2])
def cat(P,n):
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,c,d=Q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[Q[-2]])
LIN=cat(COL,24);RL=cat(np.c_[RAG,RAG,RAG],24)[:,0];SL=np.r_[0,np.cumsum(np.linalg.norm(np.diff(LIN,axis=0),axis=1))];TL=np.gradient(LIN,axis=0);TL/=np.linalg.norm(TL,axis=1)[:,None];NL=np.c_[-TL[:,1],TL[:,0],TL[:,2]*0]
TLIN=cKDTree(LIN)
def collo(p):
    """distanza dal collo, ascissa s, coseno rispetto al dorso"""
    _,i=TLIN.query(p);q=p-LIN[i];ax=(q*TL[i]).sum(1);j=np.clip(i+np.sign(ax).astype(int),0,len(LIN)-1);s=SL[i]+ax
    r=np.interp(s,SL,RL);n=(q*NL[i]).sum(1);z=q[:,2];ov=np.where((i==0)&(ax<0)|(i==len(LIN)-1)&(ax>0),ax,0)
    m=np.sqrt((n*.94)**2+(z*1.08)**2+ov**2)
    return m-r,s,n/np.sqrt(n*n+z*z+1e-6)
# testa: telaio locale, x avanti, y su; origine all'attacco del collo
HS=1.16;JT=np.array([96,94,0.]);AT=np.radians(-13);RT=np.array([[np.cos(AT),-np.sin(AT),0],[np.sin(AT),np.cos(AT),0],[0,0,1]])
loc=lambda p:(p-JT)@RT/HS
mondo=lambda p:np.atleast_2d(np.array(p,float))@RT.T*HS+JT
def testa(q):
    p=q.copy();p[:,2]=np.abs(p[:,2])
    d=ell(p,(6,1.5,0),(13,9.4,8.8))
    d=smin(d,seg(p,(12,1.8,0),(27,.6,0),7.4,5.2,.98,.86),5)
    d=smin(d,seg(p,(26,.4,0),(39.5,-.6,0),5.0,3.9,1.08,.84),3)
    d=smin(d,seg(p,(39,1.2,2.1),(41.2,.2,2.2),2.7,2.4),1.8)            # narici
    d=smin(d,seg(p,(41.5,-1.4,0),(42.6,-4.6,0),2.4,1.2),1.6)           # becco
    d=smin(d,seg(p,(25,3.6,3.8),(12.5,7.9,7.9),1.6,2.6,1,.85),1.5)      # arcata
    d=smin(d,seg(p,(12.5,7.9,7.9),(1,12.6,10.6),2.5,.8,1,.9),1.4)
    d=smin(d,seg(p,(20,-.8,5.6),(9,-1.2,8.4),1.5,2.3),1.8)             # zigomo
    d=smin(d,seg(p,(9,-1.2,8.4),(-1,1.6,11.6),2.3,.9),1.6)
    d=smin(d,ell(p,(3,-4.6,5.2),(8.5,6,3.8)),3.4)                        # mandibola, muscolo
    d=smin(d,seg(p,(-2,-6,8.2),(-9,-9.6,11.4),2.2,.5),1.8)
    d=smin(d,seg(p,(11,-4.4,6.9),(27,-4.2,4.7),1.4,1.3),1.5)           # labbro
    d=smin(d,seg(p,(27,-4.2,4.7),(40,-4.6,2.6),1.3,1.3),1.3)
    d=smin(d,seg(p,(12,8.4,0),(37,4.2,0),1.4,.9),2)                    # cresta del muso
    for x,y in((35.5,4.8),(31,5.8),(26.5,7),(22,8.4)):d=smin(d,seg(p,(x,y-1.4,0),(x-2.2,y+1.9,0),1.5,.25),.9)
    d=smax(d,-ell(p,(16.6,3.1,8.6),(4.2,2.3,3.4)),1)                      # orbita
    d=smax(d,-seg(p,(24,2,6.8),(33,1.2,5.6),.9,.8),1.5)
    d=smax(d,-seg(p,(41.8,1.5,3.9),(40,1.9,5),.85,1.1),.6)
    boc=smax(p[:,1]+5.0+.0*p[:,0],8.5-p[:,0],1.5);d=smax(d,-boc,.8)     # taglio della bocca
    pal=ell(p,(25,-5.4,0),(16,3.6,4.4));return smax(d,-pal,.8)
CERN=np.array([5,-5.2,0.])
def mascella(q):
    p=q.copy();p[:,2]=np.abs(p[:,2])
    d=seg(p,(3,-6.4,6.4),(16,-8,5.9),2.6,2.3,.8,1.25)
    d=smin(d,seg(p,(16,-8,5.9),(35.5,-8,2.6),2.2,1.7,.85,1.15),1.4)
    d=smin(d,seg(p,(35.5,-8.2,0),(38.5,-7.4,0),2.5,1.7),1.6)
    d=smin(d,seg(p,(6,-9.6,0),(35,-10.2,0),2.4,1.5,2.2,.7),2)
    d=smin(d,seg(p,(35,-10.6,0),(31.5,-15.4,0),1.7,.25),1.2)
    d=smin(d,seg(p,(17,-9.6,5.4),(11,-14,8.2),1.6,.3),1.2);d=smin(d,seg(p,(24,-9.6,4.4),(19.6,-13,6.2),1.3,.25),1)
    return smax(d,-ell(p,(23,-5.8,0),(15,2.6,3.9)),.7)
# petto e zampe che si aggrappano alle mura
MANI=[np.array([81,59,17.]),np.array([79,60,-17.])]
def busto(p):
    d=1e3*np.ones(len(p))
    for s,h in((1,MANI[0]),(-1,MANI[1])):
        sp=np.array([48,58,11*s]);el=np.array([57,51,23.5*s]);po=h+[-5,2.6,0]
        a=seg(p,sp,(el+sp)/2,9.4,7.4);a=smin(a,seg(p,(el+sp)/2,el,7.4,4.8),4);a=smin(a,seg(p,el,(el+po)/2,5,5.2),2.6);a=smin(a,seg(p,(el+po)/2,po,5.4,3.6),2.4)
        a=smin(a,seg(p,el,el+[-7,-1,4*s],2.8,.4),1.8)
        a=smin(a,ell(p,h+[-.5,1.6,0],(5.4,3.3,5.6)),2)
        for z,x in((-5,5.2),(-1.7,7.2),(1.7,7.2),(5,5.4)):
            k=h+[x*.62,2.4,z];a=smin(a,seg(p,h+[0,1.8,z*.7],k,2.2,2),1);a=smin(a,seg(p,k,h+[x,-1.2,z*1.1],2,1.6),1)
        d=np.minimum(d,a)
    return d
def corpo(p):
    c,s,n=collo(p);d=smin(c,busto(p),5);d=smin(d,ell(p,(54,52,0),(14,17,13)),6)
    q=loc(p);return smin(d,testa(q)*HS,4.6)
