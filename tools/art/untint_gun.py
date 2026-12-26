# v2.1.148 방호복 · 처리반 강화복 그림에서 옷 색이 총까지 물든 것(OX-20 · LM-49 · R-12)을 되돌림
# 군복 그림(player_military_*)과 픽셀 자리가 같으므로, 총구에서 잰 총 자리만 군복 그림의 색을 그대로 가져옴 (여러 번 돌려도 같음)
# 사용: python3 tools/art/untint_gun.py
import os,numpy as np
from PIL import Image
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/');W,H=192,128
# 총: (칸 줄 → 칸 수, 총구 기준 상자 [x0,x1,y0,y1] 여러 개)
G={'ox20':({0:4,1:7,2:3},[(-51,2,-22,4),(-42,2,4,17),(-65,-51,-13,2)]),
   'lmg':({0:4,2:6},[(-43,2,-20,24),(-54,-43,-3,13)]),
   'shotgun':({0:4,1:8,2:4,3:2},[(-29,2,-16,8),(-42,-29,-15,-5)])}
for g,(rows,box) in G.items():
    M=np.asarray(Image.open(A+f'player_military_{g}.png').convert('RGBA'))
    for arm in('hazmat','eod'):
        f=A+f'player_{arm}_{g}.png';P=np.asarray(Image.open(f).convert('RGBA')).copy();assert P.shape==M.shape
        for r,n in rows.items():
            for i in range(min(n,M.shape[1]//W)):
                if not (M[r*H:(r+1)*H,i*W:(i+1)*W,3]>120).any():continue
                m=M[r*H:(r+1)*H,i*W:(i+1)*W];p=P[r*H:(r+1)*H,i*W:(i+1)*W];op=m[...,3]>120;x=np.where(op[:100].sum(0)>0)[0][-1];y=int(np.median(np.where(op[:100,x])[0]))
                for a,b,c,d in box:
                    s=np.s_[max(0,y+c):y+d,max(0,x+a):x+b];p[s]=m[s]
        if g=='lmg': # 사격 · 피격 칸 (줄, 칸, 총이 들린 각도)
            for r,i,t in((1,0,0),(1,1,-22),(1,2,-5),(3,0,-32),(3,1,0)):
                m=M[r*H:(r+1)*H,i*W:(i+1)*W];p=P[r*H:(r+1)*H,i*W:(i+1)*W];op=m[...,3]>120;x=np.where(op[:100].sum(0)>0)[0][-1];y=int(np.median(np.where(op[:100,x])[0]))
                yy,xx=np.mgrid[0:H,0:W];c,q=np.cos(np.radians(t)),np.sin(np.radians(t));u=(xx-x)*c+(yy-y)*q;v=-(xx-x)*q+(yy-y)*c
                k=np.zeros((H,W),bool)
                for a,b,e,d in box:k|=(u>=a)&(u<b)&(v>=max(e,-12))&(v<d)
                p[k]=m[k]
        if g=='ox20':P[3*H:4*H,W:2*W]=M[3*H:4*H,W:2*W]   # 바닥에 떨어진 총
        Image.fromarray(P).save(f,optimize=True)
# R-20 덧그림: 옷 색 때문에 총 자리를 못 찾아 은색이 빠져 있었음 → 자리가 같은 군복 것을 씀
for arm in('hazmat','eod'):Image.open(A+'gunskin/player_military_eshot.png').save(A+f'gunskin/player_{arm}_eshot.png',optimize=True)
