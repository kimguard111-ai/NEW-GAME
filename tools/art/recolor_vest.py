# v2.1.6 방탄 조끼(Lv1~9) 몸 그림의 올리브 조끼만 밝게 (후드티·피부·가방은 그대로). 사용: /usr/bin/python3 tools/art/recolor_vest.py assets/player_vest*.png (원본을 덮어씀 — 이미 적용했으면 다시 돌리지 말 것)
import sys
import numpy as np
from PIL import Image
def hsv(rgb):
    mx=rgb.max(-1); mn=rgb.min(-1); d=mx-mn; dd=np.where(d>1e-6,d,1)
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
    h=np.where(mx==r,((g-b)/dd)%6,np.where(mx==g,(b-r)/dd+2,(r-g)/dd+4))*60
    h=np.where(d>1e-6,h,0); s=np.where(mx>0,d/np.where(mx>0,mx,1),0); return h,s,mx
def rgbf(h,s,v):
    c=v*s; hh=h/60; x=c*(1-np.abs(hh%2-1)); m=v-c; sec=np.floor(hh).astype(int)%6
    R=np.choose(sec,[c,x,0*c,0*c,x,c]); G=np.choose(sec,[x,c,c,x,0*c,0*c]); B=np.choose(sec,[0*c,0*c,x,c,c,x])
    return np.stack([R+m,G+m,B+m],-1)
def recolor(src,dst,vk=1.9,vadd=0.05,sk=1.1,hue=62,hlo=38,hhi=120,slo=0.18):
    im=Image.open(src).convert('RGBA'); a=np.array(im).astype(np.float32)/255
    rgb=a[...,:3]; al=a[...,3]; h,s,v=hsv(rgb)
    m=(al>0.3)&(h>=hlo)&(h<=hhi)&(s>=slo)&(v>0.1)
    # 색상은 올리브 쪽(hue)으로 모으고 밝기·채도 올림. 어두운 곳도 잘 올라가게 감마
    nv=np.clip(np.power(v,0.8)*vk+vadd,0,1); ns=np.clip(s*sk,0,0.85); nh=h*0.5+hue*0.5
    new=rgbf(nh,ns,nv); out=rgb.copy(); out[m]=new[m]
    o=np.concatenate([out,al[...,None]],-1)
    Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8),'RGBA').save(dst); return int(m.sum())
def run(src,dst,vk,vadd,sk,sadd,hue,slo=0.09,hlo=36,hhi=135):
    im=Image.open(src).convert('RGBA'); a=np.array(im).astype(np.float32)/255
    rgb=a[...,:3]; al=a[...,3]; h,s,v=hsv(rgb)
    m=(al>0.3)&(h>=hlo)&(h<=hhi)&(s>=slo)&(v>0.09)
    nv=np.clip(v*vk+vadd,0,1); ns=np.clip(s*sk+sadd,0,0.7); nh=np.where(m,h*0.4+hue*0.6,h)
    new=rgbf(nh,ns,nv); out=rgb.copy(); out[m]=new[m]
    o=np.concatenate([out,al[...,None]],-1); Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8),'RGBA').save(dst)
if __name__ == '__main__':
    for f in sys.argv[1:]: run(f, f, 1.55, 0.05, 0.7, 0.05, 72)
