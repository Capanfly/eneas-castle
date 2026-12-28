# sei teste di martello in Blender. y=manico (su), x=asse lungo della testa, z=verso chi guarda. Origine = attacco al manico. -> dati/martelli.bin/json
import bpy,bmesh,math,os,json,numpy as np
from mathutils import Matrix,Vector
Q=os.path.dirname(os.path.abspath(__file__))+'/dati/'
def lin(h): return [((int(h[i:i+2],16)/255)**2.2) for i in(1,3,5)]
ACC,ACS,ORO,ORS,LEG,BLU,NER,SOL=[lin(x) for x in('#6a7393','#434962','#c98422','#8a5514','#4a2e24','#3a408c','#2c2a40','#ffd45a')]
class M:
    def __init__(s): s.o=[]
    def obj(s,bm,col,met,mat=Matrix(),liscio=.6,luce=0):
        me=bpy.data.meshes.new('m');bm.to_mesh(me);bm.free();me.transform(mat)
        if mat.determinant()<0: me.flip_normals()
        ob=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(ob);me.shade_smooth()
        try: me.set_sharp_from_angle(angle=liscio)
        except Exception: pass
        for n,v in(('C',(*col,1)),('G',(met,luce,0,1))):
            at=me.color_attributes.new(n,'FLOAT_COLOR','CORNER')
            for d in at.data: d.color=v
        s.o.append(ob)
    def unito(s):
        bpy.ops.object.select_all(action='DESELECT')
        for o in s.o: o.select_set(True)
        bpy.context.view_layer.objects.active=s.o[0];bpy.ops.object.join();return bpy.context.view_layer.objects.active
def smussa(bm,w,seg=1,ang=.5):
    e=[x for x in bm.edges if len(x.link_faces)==2 and x.calc_face_angle(0)>ang];bmesh.ops.bevel(bm,geom=e,offset=w,segments=seg,profile=.6,affect='EDGES')
def prisma(sez,piani): # sezione (z,y) lungo x: piani=[(x,scala)]
    bm=bmesh.new();r=[]
    for x,k in piani: r.append([bm.verts.new((x,y*k,z*k)) for z,y in sez])
    n=len(sez)
    for a,b in zip(r,r[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(r[0][::-1]);bm.faces.new(r[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return bm
def ott(h,w,c): return [(-w+c,-h),(w-c,-h),(w,-h+c),(w,h-c),(w-c,h),(-w+c,h),(-w,h-c),(-w,-h+c)]
def giro(prof,n=20): # solido di rotazione attorno a y
    bm=bmesh.new();r=[[bm.verts.new((ra*math.cos(a*math.tau/n),y,ra*math.sin(a*math.tau/n))) for a in range(n)] for ra,y in prof]
    for a,b in zip(r,r[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(r[0]);bm.faces.new(r[-1][::-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return bm
def tubo(pts,r,n=6): # filo d'oro in rilievo
    bm=bmesh.new();R=[];pts=[Vector(p) for p in pts]
    for i,p in enumerate(pts):
        t=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized();a=t.cross(Vector((0,0,1)));a=(a if a.length>.1 else t.cross(Vector((0,1,0)))).normalized();b=t.cross(a);k=r*(.35 if i in(0,len(pts)-1) else 1)
        R.append([bm.verts.new(p+(a*math.cos(j*math.tau/n)+b*math.sin(j*math.tau/n))*k) for j in range(n)])
    for a,b in zip(R,R[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(R[0]);bm.faces.new(R[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return bm
T=Matrix.Translation;RY=lambda a:Matrix.Rotation(a,4,'Y');RZ=lambda a:Matrix.Rotation(a,4,'Z');RX=lambda a:Matrix.Rotation(a,4,'X')
def collare(m,h,r,col=ORO): m.obj(giro([(r*.8,-.03),(r*1.02,0),(r*1.02,h*.22),(r*.84,h*.3),(r*.84,h*.6),(r*1.12,h*.68),(r*1.12,h*.92),(r*.9,h+.03)],18),col,1)
def sole(m,mat,r,luce,raggi=8): # sole in rilievo sul piano xy, sporge in z
    m.obj(giro([(r*.36,-.01),(r*.38,.02),(r*.3,.05),(r*.14,.065)],20),SOL,1,mat@RX(math.pi/2),luce=luce)
    for i in range(raggi):
        a=i*math.tau/raggi;L=r*(1 if i%2 else .78);bm=bmesh.new();w=r*.1
        v=[bm.verts.new(p) for p in((r*.42,-w,0),(L,0,0),(r*.42,w,0),(r*.42,0,.04))];[bm.faces.new([v[j] for j in f]) for f in((0,1,3),(1,2,3),(2,0,3),(0,2,1))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);m.obj(bm,SOL,1,mat@RZ(a),luce=luce)
def spina(m,p,d,l,r):
    bm=bmesh.new();bmesh.ops.create_cone(bm,segments=5,radius1=r,radius2=0,depth=l);q=Vector((0,0,1)).rotation_difference(Vector(d)).to_matrix().to_4x4();m.obj(bm,ACC,1,T(Vector(p)+Vector(d).normalized()*l/2)@q,.2)
def graffi(*a): pass
def graffi_(m,cy,h,w,L,seed,n=7):
    rng=np.random.default_rng(seed)
    for i in range(n):
        x=rng.uniform(-L*.8,L*.8);y=cy+rng.uniform(-h*.6,h*.6);a=rng.uniform(-.9,.9);l=rng.uniform(.03,.09)
        for s in(1,-1):
            bm=bmesh.new();v=[bm.verts.new(q) for q in((-l,0,0),(0,-.007,0),(l,0,0),(0,.007,0))];bm.faces.new(v);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);m.obj(bm,ACS,.3,T((x,y,s*(w+.003)))@(RY(0) if s>0 else RY(math.pi))@RZ(a))
def fascia(m,x,h,w,c,cy,l=.05,g=.035,col=ORO):
    bm=prisma(ott(h+g,w+g,c+g*.4),[(-l,1),(l,1)]);smussa(bm,.012);m.obj(bm,col,1,T((x,cy,0)))
def bruno1():
    m=M();h,w,c,L=.25,.24,.085,.36;cy=.36;collare(m,.13,.085)
    bm=prisma(ott(h,w,c),[(-L-.07,.8),(-L,1),(L,1),(L+.07,.8)]);smussa(bm,.012);m.obj(bm,ACC,1,T((0,cy,0)));graffi(m,cy,h,w,L*.6,1)
    for x in(-.27,.27): fascia(m,x,h,w,c,cy)
    return m
def bruno2():
    m=M();h,w,c,L=.27,.27,.11,.38;cy=.38;collare(m,.13,.085)
    bm=prisma(ott(h,w,c),[(-L-.06,.84),(-L,1),(L,1),(L+.06,.84)]);smussa(bm,.012);m.obj(bm,ACC,1,T((0,cy,0)));graffi(m,cy,h,w,L*.5,2)
    for x in(-.33,.33,): fascia(m,x,h,w,c,cy,.055)
    for x in(-.12,.12): fascia(m,x,h,w,c,cy,.02,.02)
    for s in(1,-1):
        A=T((s*(L+.062),cy,0))@RY(s*math.pi/2);m.obj(giro([(.215,-.01),(.225,.02),(.19,.022),(.185,.005)],24),ORO,1,A@RX(math.pi/2));m.obj(giro([(.19,-.01),(.18,.008)],24),NER,.4,A@RX(math.pi/2));sole(m,A,.17,1)
    return m
def bruno3():
    m=M();cy=.40;R=.36;hx=[(R*math.cos(a),R*1.12*math.sin(a)) for a in[math.pi/6+i*math.pi/3 for i in range(6)]];collare(m,.12,.09)
    # disco esagonale spesso: l'asse lungo guarda chi gioca
    bm=prisma(hx,[(-.2,.84),(-.13,1),(.13,1),(.2,.84)]);smussa(bm,.014);A=T((0,cy,0))@RY(math.pi/2);m.obj(bm,ACC,1,A);bm=prisma([(z*1.045,y*1.045) for z,y in hx],[(-.035,1),(.035,1)]);smussa(bm,.01);m.obj(bm,ORO,1,A)
    for s in(1,-1):
        F=A@T((s*.2,0,0));k=[(z*.74,y*.74) for z,y in hx];bm=prisma(k,[(-.012,1),(.006,1)]);m.obj(bm,NER,.5,F)
        pt=[(z*.76,y*.76) for z,y in hx];pt=pt+[pt[0]];m.obj(tubo([(0,y,z) for z,y in[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for a,b in zip(pt,pt[1:]) for t in(0,.5)]+[pt[0]]],.014),ORO,1,F)
        sole(m,F@RY(s*math.pi/2)@T((0,0,.008)),.25,1)
    return m
def gigante1():
    m=M();h,w,c,L=.33,.3,.05,.26;cy=.36;collare(m,.09,.09,LEG)
    bm=prisma(ott(h,w,c),[(-L,1),(L,1)]);smussa(bm,.03);m.obj(bm,ACS,1,T((0,cy,0)));graffi(m,cy,h,w,L*.5,3)
    for x in(.17,): fascia(m,x,h,w,c,cy,.075,.03)
    for y in(-.17,.17):
        for z in(-.14,.14): spina(m,(-L,cy+y,z),(-1,y*.8,z*.8),.2,.075)
    for x in(-.14,):
        spina(m,(x,cy+h,0),(-.2,1,0),.17,.075);spina(m,(x,cy-h,.08),(-.2,-1,0),.14,.07)
        for s in(1,-1): spina(m,(x,cy+.05,s*w),(-.15,.1,s),.17,.08)
    return m
def gigante2():
    m=M();h,w,c,L=.25,.25,.07,.42;cy=.36;collare(m,.13,.095)
    bm=prisma(ott(h,w,c),[(-L,1),(L,1)]);smussa(bm,.02);m.obj(bm,ACC,1,T((0,cy,0)));graffi(m,cy,h,w,L*.6,4)
    for s in(1,-1):
        bm=prisma(ott(h+.03,w+.03,c),[(-.07,1),(.05,1),(.09,.84)]);smussa(bm,.014)
        m.obj(bm,ORO,1,T((s*(L-.01),cy,0))@(Matrix() if s>0 else RY(math.pi)));bm=prisma(ott(h*.62,w*.62,c*.7),[(-.01,1),(.012,.94)]);m.obj(bm,ACC,1,T((s*(L+.075),cy,0))@(Matrix() if s>0 else RY(math.pi)))
    for y in(1,-1):
        for z in(1,-1): m.obj(tubo([(x,cy+y*(h-.012),z*(w-.012-c*.35)) for x in np.linspace(-L+.05,L-.05,5)],.03),ORO,1)
    return m
def gigante3():
    m=M();h,w,c,L=.24,.23,.06,.40;cy=.40;collare(m,.14,.095)
    bm=prisma(ott(h,w,c),[(-L-.05,1.22),(-L+.05,1.08),(-.12,.92),(.12,.92),(L-.05,1.08),(L+.05,1.22)]);smussa(bm,.015);m.obj(bm,BLU,1,T((0,cy,0)))
    for s in(1,-1):
        bm=prisma(ott(h*1.26,w*1.26,c*1.2),[(-.05,.98),(0,1.05),(.06,1.02),(.085,.86)]);smussa(bm,.012);m.obj(bm,ORO,1,T((s*(L+.01),cy,0))@(Matrix() if s>0 else RY(math.pi)));bm=prisma(ott(h*.8,w*.8,c),[(-.01,1),(.03,.86)]);m.obj(bm,BLU,1,T((s*(L+.085),cy,0))@(Matrix() if s>0 else RY(math.pi)))
        bm=bmesh.new();v=[bm.verts.new(p) for p in((-.09,0,.07),(.09,0,.07),(.09,0,-.07),(-.09,0,-.07),(0,.17,0))];[bm.faces.new([v[i] for i in f]) for f in((0,1,4),(1,2,4),(2,3,4),(3,0,4),(3,2,1,0))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        if s>0: m.obj(bm,ORO,1,T((0,cy+h*.86,0)),.2)
        for q in(1,-1): # riccioli d'oro sulle due facce
            z=q*(w*.94)
            # voluta: sale dal centro in basso verso l'angolo e si arriccia in fuori
            pt=[(s*(.05+.17*t),cy-.17+.30*t**1.4,z+q*.03) for t in np.linspace(0,1,7)]+[(s*(.22-.075+.075*math.cos(a)*(1-a/7)),cy+.13+.075*math.sin(a)*(1-a/7),z+q*.03) for a in np.linspace(.35,4.6,9)]
            m.obj(tubo(pt,.019),ORO,1)
            m.obj(tubo([(s*(.10+.17*t),cy-.17+.10*math.sin(t*2.6),z+q*.03) for t in np.linspace(0,1,7)],.013),ORO,1)
            if s>0:
                bm=bmesh.new();v=[bm.verts.new(p) for p in((0,.115,0),(-.062,0,0),(0,-.115,0),(.062,0,0),(0,0,.07))];[bm.faces.new([v[i] for i in f]) for f in((0,1,4),(1,2,4),(2,3,4),(3,0,4),(3,2,1,0))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);m.obj(bm,SOL,1,T((0,cy+.05,z+q*.01))@(Matrix() if q>0 else RY(math.pi)),.2)
    return m
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=24;sc.render.bake.margin=6;sc.render.threads_mode='FIXED';sc.render.threads=4
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def pelle(ob,nome,K=512,dip=True): # colore dipinto: pennellate, graffi, spigoli consumati, inchiostro nelle pieghe
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.0,island_margin=.006);bpy.ops.object.mode_set(mode='OBJECT')
    if not dip: return
    im=bpy.data.images.new(nome,K,K,float_buffer=False);ma=bpy.data.materials.new(nome);ma.use_nodes=True;N=ma.node_tree.nodes;L=ma.node_tree.links;N.clear()
    def n(t,**k):
        x=N.new(t)
        for a,b in k.items(): setattr(x,a,b)
        return x
    def mat(op,a,b=None,cl=False):
        x=n('ShaderNodeMath',operation=op,use_clamp=cl)
        for i,v in enumerate((a,b)):
            if v is None: continue
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            else: L.new(v,x.inputs[i])
        return x.outputs[0]
    def ramp(f,*p):
        x=n('ShaderNodeValToRGB');e=x.color_ramp.elements;e[0].position,c0=p[0];e[0].color=(c0,c0,c0,1);e[1].position,c1=p[-1];e[1].color=(c1,c1,c1,1)
        for q,c in p[1:-1]: k=e.new(q);k.color=(c,c,c,1)
        L.new(f,x.inputs[0]);return x.outputs[0]
    def mix(bt,f,a,b):
        x=n('ShaderNodeMix',data_type='RGBA',blend_type=bt)
        for i,v in((0,f),(6,a),(7,b)):
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            elif isinstance(v,tuple): x.inputs[i].default_value=v
            else: L.new(v,x.inputs[i])
        return x.outputs[2]
    C=n('ShaderNodeVertexColor',layer_name='C').outputs[0];G=n('ShaderNodeVertexColor',layer_name='G').outputs[0];co=n('ShaderNodeTexCoord').outputs['Object'];geo=n('ShaderNodeNewGeometry')
    mp=n('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(.5,.3,.9);mp.inputs['Scale'].default_value=(2.2,11,4);L.new(co,mp.inputs[0])
    n1=n('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=1.6;n1.inputs['Detail'].default_value=3;L.new(mp.outputs[0],n1.inputs['Vector'])
    n2=n('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=9;n2.inputs['Detail'].default_value=5;L.new(co,n2.inputs['Vector'])
    pen=ramp(n1.outputs['Fac'],(.40,.62),(.46,.9),(.55,1.0),(.60,1.28),(.68,1.34));gra=ramp(n2.outputs['Fac'],(.36,.72),(.52,1.04),(.7,1.12))
    # graffi: righe sottili, solo in certe zone
    w=n('ShaderNodeTexWave',bands_direction='DIAGONAL');w.inputs['Scale'].default_value=3.1;w.inputs['Distortion'].default_value=13;w.inputs['Detail Scale'].default_value=.7;L.new(co,w.inputs['Vector']);ri=mat('MULTIPLY',ramp(w.outputs['Fac'],(.0,1),(.014,1),(.03,0)),ramp(n2.outputs['Fac'],(.5,0),(.56,1)))
    ao=n('ShaderNodeAmbientOcclusion',samples=16);ao.inputs['Distance'].default_value=.10;ink=ramp(ao.outputs['AO'],(.30,0),(.52,.42),(.72,.86),(.9,1))
    be=n('ShaderNodeBevel',samples=8);be.inputs['Radius'].default_value=.020;dt=n('ShaderNodeVectorMath',operation='DOT_PRODUCT');L.new(be.outputs[0],dt.inputs[0]);L.new(geo.outputs['Normal'],dt.inputs[1])
    conv=ramp(ao.outputs['AO'],(.8,0),(.95,1));sp=mat('MULTIPLY',mat('MULTIPLY',ramp(dt.outputs['Value'],(.93,1),(.985,0)),conv),ramp(n2.outputs['Fac'],(.38,.35),(.5,1)))
    c=mix('MULTIPLY',1.,C,pen);c=mix('MULTIPLY',1.,c,gra);c=mix('MIX',mat('MULTIPLY',ri,.55),c,(.02,.018,.035,1));c=mix('MIX',mat('MULTIPLY',sp,.8),c,mix('ADD',1.,mix('MULTIPLY',1.,C,(1.9,1.9,1.9,1)),(.10,.10,.09,1)));c=mix('MULTIPLY',1.,c,ink)
    em=n('ShaderNodeEmission');L.new(c,em.inputs[0]);ou=n('ShaderNodeOutputMaterial');L.new(em.outputs[0],ou.inputs[0]);ti=n('ShaderNodeTexImage');ti.image=im;N.active=ti
    ob.data.materials.clear();ob.data.materials.append(ma);bpy.ops.object.bake(type='EMIT');im.filepath_raw=Q+nome+'_p.png';im.file_format='PNG';im.save()
    import cv2;x=cv2.imread(Q+nome+'_p.png');cv2.imwrite(Q+nome+'_p.webp',x,[cv2.IMWRITE_WEBP_QUALITY,88]);os.remove(Q+nome+'_p.png')
B=[];J={};off=0;import sys;SOLO=sys.argv[1:]
for f in(bruno1,bruno2,bruno3,gigante1,gigante2,gigante3):
    ob=f().unito();pelle(ob,f.__name__,512,not SOLO or f.__name__ in SOLO);me=ob.data;me.calc_loop_triangles();cn=me.corner_normals;uv=me.uv_layers[0].data;at=me.color_attributes['G'].data;P=[];N=[];U_=[];G=[]
    for t in me.loop_triangles:
        for vi,li in zip(t.vertices,t.loops): P.append(tuple(me.vertices[vi].co));N.append(tuple(cn[li].vector));U_.append(tuple(uv[li].uv));G.append(tuple(at[li].color)[:2])
    P,N,U_,G=[np.array(x,np.float64) for x in(P,N,U_,G)];u,inv=np.unique(np.round(P,4),axis=0,return_inverse=True);inv=inv.ravel();S=np.zeros((len(u),3));np.add.at(S,inv,N);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9
    A=np.concatenate([np.round(P*20000),np.round(N*32000),np.round(S[inv]*32000),np.round(U_.clip(0,1)*32000),U_[:,:1]*0,np.round(G.clip(0,1)*32000)],1).astype(np.int16)
    U,ix=np.unique(A,axis=0,return_inverse=True);ix=ix.ravel().astype(np.uint16);J[f.__name__]=dict(v=len(U),i=len(ix),o=off);b=U.tobytes()+ix.tobytes();b+=b'\0'*(-len(b)%4);off+=len(b);B.append(b);print(f.__name__,len(U),len(ix)//3,flush=True)
    bpy.data.objects.remove(ob)
open(Q+'martelli.bin','wb').write(b''.join(B));json.dump(J,open(Q+'martelli.json','w'));print(off)
