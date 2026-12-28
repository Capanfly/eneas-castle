import sys,cv2,numpy as np,onnxruntime as ort
A='/home/user/castelli-iphone/sito/r/actors/'
s=ort.InferenceSession('/tmp/claude-0/s/005391679232/scratchpad/prof/da2s.onnx');n=s.get_inputs()[0].name
def dep(a):
    H,W=a.shape[:2];al=a[...,3:]/255.;rgb=a[...,:3]*al+np.array([150,140,135])*(1-al)
    p=int(H*.18);rgb=cv2.copyMakeBorder(rgb.astype(np.uint8),p,p,p,p,cv2.BORDER_CONSTANT,value=(150,140,135))
    out=0
    for f in(0,1):
        q=rgb[:,::-1] if f else rgb
        x=cv2.resize(q,(700,700),interpolation=cv2.INTER_CUBIC)[...,::-1].astype(np.float32)/255;x=(x-[.485,.456,.406])/[.229,.224,.225]
        d=s.run(None,{n:x.transpose(2,0,1)[None].astype(np.float32)})[0].squeeze();d=cv2.resize(d,(rgb.shape[1],rgb.shape[0]),interpolation=cv2.INTER_CUBIC);out=out+(d[:,::-1] if f else d)
    d=out[p:p+H,p:p+W];m=a[...,3]>128;lo,hi=np.percentile(d[m],[2,99.5]);return np.clip((d-lo)/(hi-lo),0,1.1)
if __name__=='__main__':
    R=[]
    for k in sys.argv[1:]:
        a=cv2.imread(A+k+'.webp',-1);d=dep(a);np.save(sys.path[0]+'/out/'+k+'.npy',d);m=a[...,3:]/255.
        R.append(np.vstack([cv2.resize((a[...,:3]*m+110*(1-m)).astype(np.uint8),(420,380)),cv2.resize((np.repeat(d[...,None],3,2)*230*m).clip(0,255).astype(np.uint8),(420,380))]))
    cv2.imwrite(sys.path[0]+'/../z.jpg',np.hstack(R))
