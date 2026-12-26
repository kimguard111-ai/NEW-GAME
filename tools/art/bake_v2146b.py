# v2.1.146 던전 그림 손질 (한 번만): 책상 의자 밑 자주색 · 깨진 유리의 연보라
import json,sys,numpy as np
from PIL import Image
R=json.load(open(sys.argv[1])); A='assets/'
for k in ('tw_desk','lab_cell','tw2_window'):
    f,r,_=R[k]; im=np.asarray(Image.open(A+f).convert('RGBA')).astype(float).copy(); x,y,w,h=r; c=im[y:y+h,x:x+w,:3]; L=(c*[.3,.59,.11]).sum(-1)
    if k=='tw_desk': e=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1],0,None); c[...,0]-=e; c[...,2]-=e
    else:
        g=(c[...,2]>c[...,1]+8)&(c[...,0]>=c[...,1]-2)&(L>=(120 if k=='tw2_window' else 0)); c[g]=(L[...,None]+(c-L[...,None])*.25)[g]
    im[y:y+h,x:x+w,:3]=c; Image.fromarray(im.round().astype('uint8'),'RGBA').save(A+f,optimize=True)
