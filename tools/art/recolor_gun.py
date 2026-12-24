# 손에 든 총 부분만 색 바꾸기 (시험판 · 2026-12-24): 총구에서 이어진 회색 픽셀을 총으로 보고, 총구에서 a~b px 구간에 색을 입힘 (밝기는 그대로)
# paint(프레임, [(a, b, 색)], 밝기상한) — 방어구가 회색이면(외골격) 밝기상한을 105 쯤으로 낮춤
import numpy as np
from PIL import Image
from collections import deque
import os
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/')
def mask(fr):
    a=np.asarray(fr).astype(int);h,w,_=a.shape;op=a[...,3]>90;r,g,b=a[...,0],a[...,1],a[...,2]
    mx=a[...,:3].max(2);mn=a[...,:3].min(2);sat=mx-mn
    # 총구: 상체 높이(위 25~75%)에서 가장 오른쪽 점
    ys=np.where(op.any(1))[0];
    if len(ys)<20:return None
    y0,y1=ys[0],ys[-1];H=y1-y0;band=np.zeros_like(op);band[y0+int(H*.22):y0+int(H*.62)]=1
    t=op&band;xs=np.where(t.any(0))[0]
    if not len(xs):return None
    xr=xs[-1];ym=int(np.median(np.where(t[:,xr])[0]))
    grey=op&(sat<26)&(mx<150)
    m=np.zeros_like(op);q=deque()
    for y in range(max(0,ym-3),min(h,ym+4)):
        for x in range(xr-3,xr+1):
            if op[y,x]:m[y,x]=1;q.append((y,x))
    while q:
        y,x=q.popleft()
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                Y,X=y+dy,x+dx
                if 0<=Y<h and 0<=X<w and not m[Y,X] and grey[Y,X] and abs(Y-ym-(xr-X)*.0)<15:m[Y,X]=1;q.append((Y,X))
    return m,xr,ym
TAN=(172,142,98);OLV=(112,118,78);WOOD=(150,88,48);STL=(158,163,172)
# 총: (몸, [(총구에서 왼쪽으로 a~b px, 색)])
G=[('pistol',[(0,30,STL)]),('pistol',[(0,30,TAN)]),('smg',[(0,40,OLV)]),('long',[(12,29,WOOD),(44,60,WOOD)]),('long',[(8,52,TAN)]),('shotgun',[(30,46,STL)])]
def paint(fr,parts,mxl=150):
    r=mask(fr)
    if not r:return fr
    m,xr,ym=r;a=np.asarray(fr).astype(float).copy();o=a.copy();lum=a[...,:3].max(2);x=np.arange(a.shape[1])[None,:].repeat(a.shape[0],0)
    for p,q,c in parts:
        S=m&(x<=xr-p)&(x>xr-q)&(lum>=34)&(lum<mxl)
        f=np.clip(lum/95,0,1.45)[...,None];o[S,:3]=(np.array(c)[None,None]*f)[S]
    return Image.fromarray(np.clip(o,0,255).astype('uint8'),'RGBA')
