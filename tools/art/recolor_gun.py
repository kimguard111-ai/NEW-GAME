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
# v2.1.133 리볼버: 색만 바꾸지 않고 권총 픽셀을 지운 뒤(cut) 작은 리볼버를 끼워 넣음. 손 · 장갑 픽셀은 원래 그림이 위에 남음
RV=['.......kkk...............','.......kbk..........ko...','.kk....kkk..........kkk..','kdk.kkkkkkkkkkkkkkkkkkkkk','kddkkmmmmmmmkklhhhhhhhhhk','.kmklhhlhhlhlkllllllllllk','.kmkllmllmllmklmdmmdmmdmk','.kdkmmdmmdmmdkmmmmmmmmmk.','.kdkddddddddkkkkkkkkkkk..','..kkkddddddk.............','....kkkkkkk..............']
RVC={'k':(14,14,17),'d':(66,70,78),'m':(112,118,128),'l':(158,164,174),'h':(206,212,220),'b':(40,60,66),'o':(196,96,40)}
RV_AX=6 # 총열 가운데 줄
def swap_revolver(fr,mxl,hh0):
    a=np.asarray(fr).astype(int);op=a[...,3]>40;ys=np.where((a[...,3]>90).any(1))[0];H,Wd=op.shape
    ov=np.zeros((H,Wd,4),'uint8');cut=np.zeros((H,Wd,4),'uint8');res=mask(fr,mxl,'pistol')
    if not res or not len(ys) or ys[-1]-ys[0]<hh0*.86:return ov,cut # 쓰러진 그림은 그대로
    m,xr,d=res;k=float(d[0,0]-d[0,1]);Y,X=np.mgrid[0:H,0:Wd]
    # 슬라이드 축: 손 앞쪽(총구에서 2~9px)의 가운데
    c=[ (np.where(m[:,x])[0].min()+np.where(m[:,x])[0].max())/2 for x in range(xr-9,xr-1) if m[:,x].any()]
    if len(c)<4:return ov,cut
    k=float(np.clip(np.polyfit(range(len(c)),c,1)[0],0,.3));cy=float(np.mean(c));cx=xr-5.5;D=Y-(cy+k*(X-cx))
    sat=a[...,:3].max(2)-a[...,:3].min(2);lum=a[...,:3].max(2)
    gone=op&(D>=-7)&(D<=4.2)&(X>xr-11)&(X<=xr+2)            # 손 앞: 총뿐이라 통째로
    gone|=op&(D>=-6.5)&(D<=2.6)&(X>xr-24)&(X<=xr-11)&(((sat<30)&(lum<mxl))) & m
    rear=np.where(gone.any(0))[0].min();x0=rear-1
    for j,row in enumerate(RV):
        for i,ch in enumerate(row):
            if ch=='.':continue
            x=x0+i;y=int(round(cy+k*(x-cx)+(j-RV_AX)))
            if 0<=x<Wd and 0<=y<H and (gone[y,x] or not op[y,x]):ov[y,x,:3]=RVC[ch];ov[y,x,3]=255
    cut[gone]=255
    return ov,cut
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
            rv=g=='revolver';base=body('_military',w) if rv and arm in ('_bsuit','_eod','_hazmat') else im # 이 셋은 군용 강화복을 색만 바꾼 시트 → 자리 계산은 원본으로
            ys0=np.where((np.asarray(im.crop((0,0,192,128)))[...,3]>90).any(1))[0];hh0=ys0[-1]-ys0[0]
            if rv:out=Image.new('RGBA',(im.width,im.height*2),(0,0,0,0)) # 위: 덧그림 · 아래: 지울 자리
            for row in range(im.height//128):
                for col in range(im.width//192):
                    fr=im.crop((col*192,row*128,col*192+192,row*128+128))
                    if not fr.getbbox():continue
                    if rv:
                        bf=base.crop((col*192,row*128,col*192+192,row*128+128));o,c=swap_revolver(bf,MX.get(arm,150) if base is im else 150,hh0);s=Image.fromarray(o,'RGBA');out.paste(Image.fromarray(c,'RGBA'),(col*192,im.height+row*128))
                        f=np.asarray(fr).copy();f[c[...,3]>0]=0;fr=Image.fromarray(f,'RGBA')
                    else:s=skin(fr,parts,MX.get(arm,150),w)
                    out.paste(s,(col*192,row*128))
                    if prev and ((row,col) in ((0,0),(1,3))):
                        f=fr.copy();f.alpha_composite(s);f=f.crop((36,0,166,128));prev.paste(f,((gi*2+row)*130,ai*130),f)
            n=A+f'gunskin/player{arm}_{g}';out.save(n+'.png',optimize=True);out.save(n+'.webp',lossless=True,method=6) # 손실 압축이면 투명한 곳과 섞여 색이 죽음 → 무손실
    if prev:prev.resize((prev.width*3//2,prev.height*3//2),Image.NEAREST).save(sys.argv[1])
