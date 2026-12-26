# 마젠타 배경 잔여 빼기 (아트 검수 1차 · v2.1.145 에 한 번 돌림)
# 같은 그림에 두 번 돌리지 말 것: 생수 · 버스 · 이끼 · 배수구 · 유리가 또 어두워지고 화살표가 더 투명해짐. 새 그림에만 KEYS/FILES 를 바꿔 쓸 것
# 쓰는 법: node tools/art/dump_rects.js rects.json → python3 tools/art/demagenta.py rects.json <원본 assets> <다른 저장 폴더>
import json,sys,os,numpy as np
from PIL import Image
R=json.load(open(sys.argv[1]));SRC,DST=sys.argv[2],sys.argv[3]
if os.path.abspath(SRC)==os.path.abspath(DST): sys.exit('저장 폴더를 원본과 다르게')
FILES=type('F',(),{'__contains__':lambda s,f:f.startswith('props_') and 'tower' not in f})()
KEYS={'bd_arrow','dc_crack','dc_ash','dc_moss','dc_drain','bd_drain','bd_steps','dc_glass','tree','deadtree'}
SKIP={'dc_blood','nest','tw_roots','fd_glass'}
def lum(a): return a[...,0]*.3+a[...,1]*.59+a[...,2]*.11
def sat(a,k): L=lum(a)[...,None]; return L+(a-L)*k
ims={};n=0
for k,(f,r,fit) in R.items():
    if k in SKIP or k.startswith(('tw_','tw2_')) or not (f in FILES or k in KEYS): continue
    if f not in ims:
        p=os.path.join(SRC,f)
        if not os.path.exists(p): continue
        ims[f]=[np.asarray(Image.open(p).convert('RGBA')).astype(float),0]
    A=ims[f][0]; x,y,w,h=r or (0,0,A.shape[1],A.shape[0]); a=A[y:y+h,x:x+w]; al=a[...,3]>0; c=a[...,:3].copy(); o=c.copy()
    e=np.minimum(c[...,0],c[...,2])-c[...,1]; th=14 if k=='tree' else 3
    m=np.where(e>th,e-(th if k=='tree' else 0),0); c[...,0]-=m; c[...,2]-=m
    if k in('busstop','busshelter','subway','dc_glass','yd_shelter'): # 깨진 유리의 연보라
        g=(o[...,2]>o[...,1]+8)&(o[...,0]>=o[...,1]-2); q=sat(o,.22)*(.8 if k=='dc_glass' else .62); c[g]=q[g]
    if k in('dc_drain','bd_drain'): # 분홍 웅덩이 → 흙탕물
        g=(o[...,0]-o[...,1]>14)&(o[...,2]>o[...,1]*.82); L=lum(o)[...,None]*.62; c=np.where(g[...,None],L*np.array([1.06,.96,.8]),sat(c,.7)*.85)
    if k=='dc_moss':
        c[...,2]=np.minimum(c[...,2],c[...,1]*.85); c[...,0]=np.minimum(c[...,0],c[...,1]*1.22); c=sat(c,.75)*.78
    if k in('bd_steps',): c=sat(c,.6)
    if k=='ck_water': c=sat(c,.6)*.8
    if k=='bus': c=sat(c,.62)*.82
    if k=='bd_arrow': c=sat(c,.5)*.85; a[...,3]*=.55
    if k=='ck_pot': # 위에서 잘린 김을 지움 (김은 게임에서 입자로)
        yy,xx=np.mgrid[0:h,0:w]; a[...,3][((xx>122)&(yy<66))|((xx>92)&(yy<46))]=0
    c=np.clip(c,0,255); d=np.abs(c-o).max(-1)[al]
    if d.size and (d>6).mean()>.01: a[...,:3]=c; ims[f][1]+=1; n+=1
os.makedirs(DST,exist_ok=True)
for f,(A,k) in ims.items():
    if k: Image.fromarray(A.round().astype('uint8'),'RGBA').save(os.path.join(DST,f),optimize=True); print(f,k)
# 잔디에 심는 나무: 돌 화단 없이
im=Image.open(os.path.join(DST,'props_street.png')).convert('RGBA'); t=np.asarray(im.crop((4,4,122,180))).copy(); yy,xx=np.mgrid[0:t.shape[0],0:t.shape[1]]
t[(yy>112)&(np.abs(xx-60)>4.5+np.maximum(0,yy-134)*.3)]=0; t[yy>151]=0
Image.fromarray(t[:152]).save(os.path.join(DST,'props_tree_g.png'),optimize=True)
print(n)
