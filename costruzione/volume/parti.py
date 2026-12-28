# rilievo di gonne, cosce, stivali e barricate -> dati/parti/<nome>.webp (solo normali)
import os,sys,glob,hashlib,json,cv2,numpy as np
import corpi as C
O=C.O+'parti/';os.makedirs(O,exist_ok=True);V={};J={}
for f in sorted(glob.glob(C.A+'*.webp')):
    n=os.path.basename(f)[:-5];b=n.rstrip('1234')
    if not(b.endswith(('Coat','boot','thigh')) or b=='barricata'): continue
    k=hashlib.md5(open(f,'rb').read()).hexdigest()
    if k in V: J[n]=V[k];continue
    a=cv2.imread(f,-1)
    if a.shape[2]==3: a=np.dstack([a,np.full(a.shape[:2],255,np.uint8)])
    H,W=a.shape[:2];al=(a[...,3]>128).astype(np.uint8)
    # gamba e stivale sono cilindri: profondita' dalla distanza dal bordo, riga per riga; stoffa e legno dal disegno
    if b.endswith(('boot','thigh')):
        z=np.zeros((H,W),np.float32)
        for y in range(H):
            x=np.where(al[y])[0]
            if len(x)>2: u=(np.arange(W)-x[0])/(x[-1]-x[0])*2-1;z[y]=np.sqrt(np.clip(1-u*u,0,1))
        z=cv2.GaussianBlur(z,(0,0),W*.05)*.62
    else: z=np.asarray(C.D.dep(a),np.float32)
    st='2' if b.endswith(('boot','thigh')) else '1'
    N=C.rilievo(a,z,st);cv2.imwrite(O+n+'.webp',N,[cv2.IMWRITE_WEBP_QUALITY,88]);V[k]=n;J[n]=n
json.dump(J,open(C.O+'parti.json','w'),separators=(',',':'));print(len(J),len(V),sum(os.path.getsize(f) for f in glob.glob(O+'*'))//1000,'KB')
