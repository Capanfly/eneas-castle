# armi che si muovono + carte girate alla misura giusta
import os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def applica(s,cambia):
    J=open(Q+'fonte/truppe/mosse/mosse.json').read()
    s=cambia(s,'function drawBody(c,k,st,H,d,team=0){',open(Q+'fonte/mosse.js',encoding='utf8').read().replace('__MOSSE__',J)+'function drawBody(c,k,st,H,d,team=0){')
    s=cambia(s,"  approach(d,'hit',attack,dt,46);","  approach(d,'hit',attack,dt,46);\n  braccio(d,g,u,r>.3,age,dt);")
    s=cambia(s,' // The loose sides end above the waist while the center overlaps the belt.\n',' const mo=armaIm(k+st);if(mo)pezziM(c,k+st,mo,k,d,X,Y,b,h,true);c.save();\n')
    s=cambia(s,' c.drawImage(im,X,Y,b,h);\n c.restore();return true',' if(mo){const J=MOSSE[k+st];c.drawImage(mo,0,0,J.w,J.h,X,Y,b,h);c.restore();pezziM(c,k+st,mo,k,d,X,Y,b,h,false)}else{c.drawImage(im,X,Y,b,h);c.restore()}\n c.restore();return true')
    s=cambia(s," if(!hero&&hit>.01&&k!=='barricata'){"," if(!hero&&hit>.01&&k!=='barricata'&&!(MOSSE[k+st]?.p[0].t)&&k!=='scudiero'&&k!=='tamburino'&&k!=='lanciere'){")
    s=cambia(s,"c.save();c.translate(24,-53+Math.sin(d.t*4)*.7);","const br=d.arm||0;c.save();c.translate(24+6*br,-53+Math.sin(d.t*4)*.7+(br<0?14*br:7*br));")
    s=cambia(s,'if(castInfo[k])bodyOf(k,stOf(g,s,k))','if(castInfo[k]){bodyOf(k,stOf(g,s,k));for(let n=1;n<4;n++)armaIm(k+n)}')
    # vicino al castello nemico si passa davanti alla torre: il colpo si deve vedere
    s=cambia(s,'const filaZ=(g,u)=>FILE_Z[fila(g,u)]+(u.id*7%5-2)*1.6;','const filaZ=(g,u)=>{const z=FILE_Z[fila(g,u)]+(u.id*7%5-2)*1.6,x=u.px??u.x,q=easeTime((112-(u.s?x-84:WW-84-x))/70);return z+Math.max(0,FILE_Z[2]-6-z)*q};')
    return s
