# disegni ingranditi e ritagliati (sr/) -> strati per la scena: figura, sfondo senza figura, sagoma sfumata
import sys,os,numpy as np,cv2
from PIL import Image
S,O=sys.argv[1]+'/',sys.argv[2]+'/';os.makedirs(O,exist_ok=True)
for f in sorted(x for x in os.listdir(S) if x.endswith('_m.png')):
    n=f[:-6]
    if len(sys.argv)>3 and n not in sys.argv[3:]:continue
    a=Image.open(S+n+'.png').convert('RGB');m=Image.open(S+(n+'_n.png' if os.path.exists(S+n+'_n.png') else f)).convert('L');r=a.height/a.width
    W=896 if r>1.2 else 1024;A=a.resize((W,round(W*r)),Image.LANCZOS);A.save(O+'f_%s.webp'%n,quality=84,method=6)
    w=448;h=round(w*r);b=np.asarray(a.resize((w,h),Image.LANCZOS))[:,:,::-1];q=np.asarray(m.resize((w,h),Image.LANCZOS))
    q=np.clip((q.astype(float)-40)/170,0,1)
    k=cv2.dilate((q>.12).astype('uint8'),np.ones((13,13),'uint8'))
    if k.mean()<.93: b2=cv2.inpaint(b.copy(),k,9,cv2.INPAINT_TELEA)
    else: b2=cv2.GaussianBlur(b,(0,0),40)
    g=cv2.GaussianBlur(b2,(0,0),16);kk=cv2.GaussianBlur(k.astype(float),(0,0),10)[:,:,None];b2=b2*(1-kk)+g*kk;b2=cv2.GaussianBlur(b2,(0,0),1.6)
    Image.fromarray(b2.clip(0,255).astype('uint8')[:,:,::-1]).save(O+'b_%s.webp'%n,quality=80,method=6)
    P=cv2.copyMakeBorder(q,90,90,90,90,cv2.BORDER_REPLICATE);c=lambda s:cv2.GaussianBlur(P,(0,0),s)[90:-90,90:-90]
    M=np.dstack([q,c(5),c(30)]);Image.fromarray((M*255).astype('uint8')).save(O+'m_%s.png'%n,optimize=True)
    print(n,A.size,'figura %.0f%%'%(q.mean()*100),[os.path.getsize(O+x)//1000 for x in('f_%s.webp'%n,'b_%s.webp'%n,'m_%s.png'%n)],flush=True)
