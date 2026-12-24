# 손에 든 총 부분만 색을 바꾼 「덧그림」 만들기 (v2.1.131 고렙 총 5종)
# 기존 몸 그림(player[_방어구]_<총>)에서 총구부터 이어진 회색 픽셀을 총으로 보고, 총구에서 a~b px 구간에만 색을 입힘 (밝기는 그대로).
# 결과: assets/gunskin/player[_방어구]_<총>.png (총 픽셀만 · 나머지 투명 · 몸 시트와 같은 크기). 게임은 몸 그림 위에 이걸 얹어 씀 (render.js gunSkin)
# 사용: python3 tools/art/recolor_gun.py [미리보기.png]
import numpy as np, os, sys
from PIL import Image
from collections import deque
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/')
ARM=['','_vest','_tactical','_military','_exo','_bsuit','_eod','_hazmat']
STL=(150,155,164);BRZ=(158,112,74);OLV=(104,122,78);ASH=(172,171,164)
# 총: (몸 종류, [(총구에서 a~b px, 색)])
GUNS={'revolver':('pistol',[(0,17,STL)]),'hpistol':('pistol',[(0,17,BRZ)]),'esmg':('smg',[(5,30,OLV)]),'erifle':('long',[(9,40,ASH)]),'eshot':('shotgun',[(20,42,STL)])}
BAND={'pistol':(8,14),'smg':(6,13),'long':(9,13),'shotgun':(4,5)} # 총 축에서 위 · 아래로 몇 px 까지 총으로 볼지 (탄창은 아래로 길다)
STOCK={'long':(39,59,ASH,3.2,3.4)} # (총구에서 a~b px, 색, 축 위 · 아래 px) — v2.1.132 전투소총 개머리판이 검은 채로 남던 것
MX={'_exo':100,'_eod':110,'_hazmat':120}
def mask(fr,mxl,w):
    a=np.asarray(fr).astype(int);h,wd,_=a.shape;op=a[...,3]>90
    mx=a[...,:3].max(2);sat=mx-a[...,:3].min(2);ys=np.where(op.any(1))[0]
    if len(ys)<60:return None
    y0,y1=ys[0],ys[-1];hh=y1-y0;band=np.zeros_like(op);band[y0+int(hh*.22):y0+int(hh*.62)]=1
    t=op&band;xs=np.where(t.sum(0)>0)[0]
    if not len(xs):return None
    xr=xs[-1];ym=int(np.median(np.where(t[:,xr])[0]))
    grey=op&(sat<26)&(mx<mxl);m=np.zeros_like(op);q=deque()
    for y in range(max(0,ym-3),min(h,ym+4)):
        for x in range(max(0,xr-3),xr+1):
            if op[y,x]:m[y,x]=1;q.append((y,x))
    while q:
        y,x=q.popleft()
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                Y,X=y+dy,x+dx
                if 0<=Y<h and 0<=X<wd and not m[Y,X] and grey[Y,X] and abs(Y-ym)<14:m[Y,X]=1;q.append((Y,X))
    # 총열로 축을 맞춤: 총구 쪽 22px 의 가운데 선을 이어, 축에서 멀리 벗어난 픽셀(가슴 · 다리 갑옷)은 뺌
    cx=[];cy=[]
    for x in range(max(0,xr-(22 if w!='pistol' else 12)),xr-1):
        yy=np.where(m[:,x])[0]
        if len(yy) and yy[-1]-yy[0]<11:cx.append(x);cy.append((yy[0]+yy[-1])/2)
    k,c=np.polyfit(cx,cy,1) if len(cx)>5 else (0,ym);k=float(np.clip(k,-.45,.45));c=float(np.mean(cy)-k*np.mean(cx)) if cx else ym
    Y,X=np.mgrid[0:h,0:fr.width];d=Y-(k*X+c);up,dn=BAND[w];m&=(d>=-up)&(d<=dn)
    return m,xr,d
def skin(fr,parts,mxl,w):
    r=mask(fr,mxl,w);o=np.zeros((fr.height,fr.width,4),'uint8')
    if not r:return Image.fromarray(o,'RGBA')
    m,xr,d=r;a=np.asarray(fr).astype(float);lum=a[...,:3].max(2);x=np.arange(a.shape[1])[None,:].repeat(a.shape[0],0)
    for p,q,c in parts:
        S=m&(x<=xr-p)&(x>xr-q)&(lum>=26)
        if not S.any():continue
        top=max(45,np.percentile(lum[S],88));f=np.clip(0.06+0.94*lum/top,0,1.15)[...,None] # 그림마다 총 밝기가 달라 가장 밝은 부분을 기준으로 맞춤 (흰 총이 잿빛으로 죽던 것)
        o[S,:3]=np.clip(np.array(c)[None,None]*f,0,255)[S];o[S,3]=a[S,3]
    if w in STOCK and STOCK[w][2] in [c for _,_,c in parts]: # 개머리판: 손 뒤 ~ 어깨까지 총열 높이의 띠 (옷과 이어진 회색이라 따로 · 살색 · 원색은 뺌)
        p,q,c,up,dn=STOCK[w];sat=lum-a[...,:3].min(2);op=a[...,3]>90;skin=(a[...,0]-a[...,2]>45)
        S=op&(x<=xr-p)&(x>xr-q)&(d>=-up)&(d<=dn)&(sat<42)&~skin&(lum>=20)&(o[...,3]==0)
        if S.any():
            top=max(40,np.percentile(lum[S],85));f=np.clip(0.10+0.80*lum/top,0,1.0)[...,None]
            o[S,:3]=np.clip(np.array(c)[None,None]*f,0,255)[S];o[S,3]=a[S,3]
    return Image.fromarray(o,'RGBA')
def body(arm,w):
    for n in (f'player{arm}_{w}.png',f'player{arm}_{w}.webp'):
        if os.path.exists(A+n):return Image.open(A+n).convert('RGBA')
if __name__=='__main__':
    prev=Image.new('RGB',(len(GUNS)*2*130,len(ARM)*130),(96,96,100)) if len(sys.argv)>1 else None
    for gi,(g,(w,parts)) in enumerate(GUNS.items()):
        for ai,arm in enumerate(ARM):
            im=body(arm,w)
            if im is None:print('없음',arm,w);continue
            out=Image.new('RGBA',im.size,(0,0,0,0))
            for row in range(im.height//128):
                for col in range(im.width//192):
                    fr=im.crop((col*192,row*128,col*192+192,row*128+128))
                    if not fr.getbbox():continue
                    s=skin(fr,parts,MX.get(arm,150),w);out.paste(s,(col*192,row*128))
                    if prev and ((row,col) in ((0,0),(1,3))):
                        f=fr.copy();f.alpha_composite(s);f=f.crop((36,0,166,128));prev.paste(f,((gi*2+row)*130,ai*130),f)
            n=A+f'gunskin/player{arm}_{g}';out.save(n+'.png',optimize=True);out.save(n+'.webp',lossless=True,method=6) # 손실 압축이면 투명한 곳과 섞여 색이 죽음 → 무손실
    if prev:prev.resize((prev.width*3//2,prev.height*3//2),Image.NEAREST).save(sys.argv[1])
