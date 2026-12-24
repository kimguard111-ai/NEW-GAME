# 고렙 총 5종 (프롬프트 125 · 저격총은 뺌): 마젠타 시트 → assets/weapons_elite.png (가로 320 칸) + rect 출력
import numpy as np, json
from PIL import Image
im=Image.open('art_raw/new/weapons_new6.png' if __import__('os').path.exists('art_raw/new/weapons_new6.png') else 'art_raw/done/weapons/weapons_new6.png').convert('RGB')
a=np.asarray(im).astype(float);H,W,_=a.shape;r,g,b=a[...,0],a[...,1],a[...,2]
mg=np.clip(((r+b)/2-g-50)/90,0,1)
al=(1-mg)*255
# 배경은 가장자리에서 이어진 마젠타만이 아니라 총 안쪽 구멍도 모두 투명
sp=np.clip(np.minimum(r,b)-g,0,None);k=np.clip(sp/60,0,1)*(mg>0.02)
a[...,0]-=sp*k*0.9;a[...,2]-=sp*k*0.9
al[al<70]=0
# 남은 보라색 기운: 빨강 · 파랑이 둘 다 초록보다 센 점은 초록 높이로 눌러 회색으로 (청동 · 올리브 · 은색에는 없는 색)
pur=np.minimum(a[...,0],a[...,2])-a[...,1];P=pur>4;a[...,0]=np.where(P,a[...,0]-pur,a[...,0]);a[...,2]=np.where(P,a[...,2]-pur,a[...,2])
I=Image.fromarray(np.dstack([np.clip(a,0,255),al]).astype('uint8'),'RGBA')
names=[['revolver','hpistol','esmg'],['erifle',None,'eshot']];out=[];rects={}
for R in range(2):
    for C in range(3):
        n=names[R][C]
        if not n: continue
        x0,x1=[(0,448),(448,896),(896,1344)][C] if R==0 else [(0,447),(447,900),(900,1344)][C]
        c=I.crop((x0,R*378,x1,R*378+378));A=np.asarray(c)[...,3].copy()
        # ✦ 표식 지우기 (오른쪽 아래)
        if n=='eshot': A[230:,280:]=0;c.putalpha(Image.fromarray(A))
        ys,xs=np.where(A>120);c=c.crop((xs.min()-1,ys.min()-1,xs.max()+2,ys.max()+2))
        h=round(c.height*316/c.width);c=c.resize((316,h),Image.LANCZOS);out.append((n,c))
W2=sum(328 for _ in out);H2=max(c.height for _,c in out)+4;S=Image.new('RGBA',(W2,H2),(0,0,0,0))
for i,(n,c) in enumerate(out): S.paste(c,(i*328+2,2));rects[n]=[i*328,0,320,c.height+4]
S.save('assets/weapons_elite.png',optimize=True);print(S.size,json.dumps(rects))
