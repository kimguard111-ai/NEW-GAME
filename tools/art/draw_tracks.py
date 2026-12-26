# 변이체 발자국 바닥 그림 (assets/fd_track.png): 발톱 셋 달린 맨발 자국 하나 · 오른쪽(+x)이 앞 · 진흙색
import numpy as np, sys
from PIL import Image
W,H=180,96; rng=np.random.default_rng(4); y,x=np.mgrid[0:H,0:W].astype(float); a=np.zeros((H,W))
def ell(cx,cy,rx,ry,t=0,p=1.0):
    c,s=np.cos(t),np.sin(t); u=((x-cx)*c+(y-cy)*s)/rx; v=(-(x-cx)*s+(y-cy)*c)/ry; return np.clip((1-(u*u+v*v))*2.2,0,1)*p
for q in [(46,50,17,13,0,.95),(78,48,26,12,-.05,.7),(104,46,19,20,0,1),(20,53,20,6,.05,.35)]: a=np.maximum(a,ell(*q))
for cy,t in ((27,-.42),(45,-.03),(64,.36)):
    a=np.maximum(a,ell(128,cy+(46-cy)*.18,14,7,t,1))
    for k in range(26): # 발톱: 앞으로 갈수록 가늘게
        d=14+k*.95; a=np.maximum(a,ell(128+np.cos(t)*d,cy+(46-cy)*.18+np.sin(t)*d,3,max(.8,4.2*(1-k/26)),t,1))
n=np.kron(rng.random((H//4,W//4)),np.ones((4,4))); n2=np.kron(rng.random((H//2,W//2)),np.ones((2,2)))
a*=np.where(n<.16,.25,1)*(.72+.28*n2); a[a<.12]=0
rim=np.clip(np.roll(a,-2,0)-a,0,1); base=np.array([118,92,66.]); lit=np.array([176,146,110.])
c=base+(lit-base)*np.clip(rim*1.4+.25*n2,0,1)[...,None]
Image.fromarray(np.dstack([c,np.clip(a*235,0,255)]).astype('uint8'),'RGBA').save(sys.argv[1] if len(sys.argv)>1 else 'assets/fd_track.png',optimize=True)
