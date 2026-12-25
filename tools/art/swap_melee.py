# 도끼 → 쇠지렛대 · 블레이드 → 마체테: 몸 그림에서 무기만 바꿔 끼움
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import os
# 실행 (numpy · pillow · scipy): 빈 폴더에서  python3 <저장소>/tools/art/swap_melee.py → o<옷>_mach.png · o<옷>_crow.png · 뒷모습 o<옷>_b*.png · 한눈에 보기 all_*.png
# MAN = 휘두름 효과가 덮여 자동으로 못 찾는 칸의 손 위치 · 방향. player_vest_blade 의 (2, 2) 칸은 허리가 비므로 게임에서 건너뛸 것
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/');SS=6
def poly(size,parts):
    im=Image.new('RGBA',(size[0]*SS,size[1]*SS));d=ImageDraw.Draw(im)
    for kind,pts,col,w in parts:
        q=[(x*SS,y*SS) for x,y in pts]
        if kind=='p':d.polygon(q,fill=col)
        else:
            d.line(q,fill=col,width=int(w*SS),joint='curve')
            for x,y in (q[0],q[-1]):r=w*SS/2;d.ellipse((x-r,y-r,x+r,y+r),fill=col)
    a=np.array(im).astype(float);h,w=size[1],size[0];a=a.reshape(h,SS,w,SS,4);al=a[...,3].mean((1,3));rgb=(a[...,:3]*a[...,3:]).sum((1,3))/np.maximum(a[...,3:].sum((1,3)),1)
    return np.dstack([rgb,np.where(al>105,255,0)])
OUT=(24,24,30,255);STL=(98,106,120,255);HI=(158,168,184,255);LOW=(66,72,84,255)
def over(b,t): m=t[...,3]>0;b=b.copy();b[m]=t[m];return b
def inpaint(a,er):
    B=(a[...,3]>60)&~er;fill=nd.binary_closing(np.pad(B,8),iterations=5)[8:-8,8:-8]&er
    a=a.copy();a[er,3]=0
    if fill.any():
        i=nd.distance_transform_edt(~B,return_distances=False,return_indices=True);a[fill]=a[i[0][fill],i[1][fill]]
    return a
def crow(a,ref=None,man=None,back=False):
    src=a;a=ref if ref is not None else a;r,g,b,al=[a[...,i] for i in range(4)];op=al>60;H,W=op.shape
    red=op&(r>95)&(g<r*.45)&(b<r*.5);lab,n=nd.label(nd.binary_dilation(red,iterations=2))
    if not n:return None
    sz=nd.sum(red,lab,range(1,n+1));m=red&(lab==1+int(np.argmax(sz)))
    if m.sum()<16:return None
    ys,xs=np.nonzero(m);cx,cy=xs.mean(),ys.mean();X,Y=np.meshgrid(np.arange(W),np.arange(H))
    if back: # 뒷모습: 자루도 붉은색 한 덩어리 → 굵은 쪽이 머리, 왼쪽 아래 끝이 손
        X,Y=np.meshgrid(np.arange(W),np.arange(H));th=nd.binary_opening(m,np.ones((6,6)));ty,tx=np.nonzero(th if th.any() else m);ax,ay=tx.mean(),ty.mean();i=np.argsort(xs-ys)[:5];hx,hy=xs[i].mean(),ys[i].mean()
        t=np.arctan2(hy-ay,hx-ax);c,s=np.cos(t),np.sin(t);D=np.hypot(hx-ax,hy-ay);side=np.sign(((tx-ax)*-s+(ty-ay)*c).mean()) or 1
        A_=(X-ax)*c+(Y-ay)*s;body=nd.binary_opening(op&~nd.binary_dilation(m,iterations=2),np.ones((3,3)));skin=(r>150)&(g>88)&(r-b>45)
        hd=op&~body&(np.hypot(X-ax,Y-ay)<D+6)&(nd.binary_dilation(m,iterations=3))&~(skin&(A_>D-3));lp=side if side else 1
        rest=op&~nd.binary_dilation(m,iterations=1)&~hd;l2,k2=nd.label(rest);z2=nd.sum(rest,l2,range(1,k2+1));hd=hd|(rest&(l2!=1+int(np.argmax(z2)))&(np.hypot(X-ax,Y-ay)<24))
        P=np.abs((X-ax)*s-(Y-ay)*c);disk=np.hypot(*np.meshgrid(np.arange(-2,3),np.arange(-2,3)))<=2.3;hand=nd.binary_opening(skin,disk)
        st=op&~hd&(P<3.6)&(A_>D-6)&(A_<D+13)&(r>80)&(r-g>32)&(g<100)&~hand;ll,kk=nd.label(st|(hd&(P<3)&(A_>D-8)),np.ones((3,3)));near=np.unique(ll[(P<3)&(np.abs(A_-D+2)<3)]);st=st&np.isin(ll,near[near>0])
        def L(al_,p):p*=lp;return (ax+al_*c-p*s,ay+al_*s+p*c)
        o=inpaint(src.astype(float),hd);ah=D+1
        path=[L(ah,0),L(-2,0)]+[L(-2-4.2*np.sin(q),4.2-4.2*np.cos(q)) for q in np.linspace(0,np.pi*.86,8)];e=path[-1];tip=L(2.6,10.6)
        ov=poly((W,H),[('l',path,OUT,4.4),('l',[e,tip],OUT,3.6),('l',path,STL,2.5),('l',[(x-.4,y-.6) for x,y in path],HI,.9),('l',[e,tip],HI,1.5)]);ov[skin&(A_>D-3)&~st,3]=0;k=np.clip((r*.3+g*.59+b*.11)/88,.5,1.3)
        for i,v in enumerate((92,100,114)):o[...,i]=np.where(st,np.clip(v*k,18,200),o[...,i])
        return over(o,ov)
    br=op&(r-b>18)&(r>70)&(r<215)&~nd.binary_dilation(m,iterations=1);d=np.hypot(X-cx,Y-cy);gy,gx=np.nonzero(br&(d<66));best=(0,0,cx,cy)
    for oy in np.arange(-5,5.1,1):
        for ox in np.arange(-5,5.1,1):
            px,py=gx-cx-ox,gy-cy-oy
            for t in np.linspace(-np.pi,np.pi,90,endpoint=False):
                c,s=np.cos(t),np.sin(t);al_=px*c+py*s;s_=((np.abs(px*s-py*c)<1.5)&(al_>3)&(al_<58)).sum()
                if s_>best[0]:best=(s_,t,cx+ox,cy+oy)
    if best[0]<14:return None
    _,t,ax,ay=best;c,s=np.cos(t),np.sin(t);A_=(X-ax)*c+(Y-ay)*s;P=np.abs((X-ax)*s-(Y-ay)*c)
    side=np.sign(((xs-ax)*-s+(ys-ay)*c).mean()) or 1
    # 자루 (손 · 몸에 가려진 곳은 그대로)
    disk=np.hypot(*np.meshgrid(np.arange(-2,3),np.arange(-2,3)))<=2.3;skin=nd.binary_dilation(nd.binary_opening((r>150)&(g>88)&(r-b>45),disk))&(r>120)&(g>62);st=op&(P<3.2)&(A_>2)&(A_<62)&(r-b>12)&~skin&~((r<66)&(P>2))
    lab,n=nd.label(nd.binary_dilation(st,iterations=4));keep=lab==lab[tuple(np.array(np.nonzero(st&(A_<16))).T[0])] if (st&(A_<16)).any() else st;st&=keep
    hd=op&(nd.binary_dilation(m,iterations=2)|((d<15)&(A_<7)&nd.binary_dilation(m,iterations=5)&((np.abs(r-g)<26)|(r<60))))&~((A_>8))
    a=src;r,g,b=[a[...,i] for i in range(3)];z=skin&(P<3)&(A_>5);ah=A_[z].min() if z.any() else 20;ah=min(max(ah-2,6),26)
    solid=nd.binary_opening(op&~hd,np.ones((3,3)));hd=hd|(op&~solid&(d<17)&(A_<9));st=st&~hd
    o=inpaint(a.astype(float),hd);k=np.clip((r*.3+g*.59+b*.11)/88,.42,1.35)
    for i,v in enumerate((92,100,114)):o[...,i]=np.where(st&~hd,np.clip(v*k,18,200),o[...,i])
    def L(al_,p):p*=side;return (ax+al_*c-p*s,ay+al_*s+p*c)
    path=[L(ah,0),L(-2,0)]+[L(-2-4.2*np.sin(q),4.2-4.2*np.cos(q)) for q in np.linspace(0,np.pi*.86,8)];e=path[-1];tip=L(2.6,10.6);t2=L(.2,11.6)
    sh=[('l',path,OUT,4.4),('l',[e,tip],OUT,3.6),('l',[e,t2],OUT,3.2),('l',path,STL,2.5),('l',[(x-.4,y-.6) for x,y in path],HI,.9),('l',[e,tip],HI,1.5),('l',[e,t2],STL,1.2)]
    return over(o,poly((W,H),sh))
def mach(a,ref=None,man=None):
    src=a;a=ref if ref is not None else a;r,g,b,al=[a[...,i] for i in range(4)];op=al>60;H,W=op.shape
    bl=op&(b>135)&(g>128)&(b>=r-4)&(r+g+b>430);lab,n=nd.label(nd.binary_dilation(bl,iterations=3))
    if not n and man is None:return None
    bestk=None
    for i in range(1,n+1):
        q=bl&(lab==i);
        if q.sum()<18:continue
        ys,xs=np.nonzero(q);ev,evec=np.linalg.eigh(np.cov(np.stack([xs,ys])));sc=np.sqrt(ev[1])/(np.sqrt(ev[0])+.6)*np.sqrt(ev[1])
        if bestk is None or sc>bestk[0]:bestk=(sc,q,evec[:,1])
    if man is None and (bestk is None or bestk[0]<14):return None
    X,Y=np.meshgrid(np.arange(W),np.arange(H));behind=False
    if man is not None:
        px,py,vx,vy,behind=man;p=np.array([px,py],float);v=np.array([vx,vy],float);v/=np.hypot(*v);c,s=v;q=op&(b>105)&(g>100)&(b>=r-2)&(np.abs(r-g)+np.abs(g-b)>14);l2,k2=nd.label(q);
        z2=nd.sum(q,l2,range(1,k2+1)) if k2 else [];big=np.isin(l2,[i+1 for i,w in enumerate(z2) if w>10]);er=op&nd.binary_dilation(big,iterations=2)&((b>=r-4)|(r+g+b<120))
    else:
     _,m,u=bestk;ys,xs=np.nonzero(m);c0=np.array([xs.mean(),ys.mean()]);pr=(xs-c0[0])*u[0]+(ys-c0[1])*u[1];e=[c0+u*pr.min(),c0+u*pr.max()]
     X,Y=np.meshgrid(np.arange(W),np.arange(H))
     # 손 쪽: 자루(어두운 막대 · 살색)가 붙은 끝
     def grip(p,o_):
         v=(p-o_)/np.hypot(*(p-o_));q=p+v*6;z=(np.hypot(X-q[0],Y-q[1])<6)&op&~m;return z.sum()
     if grip(e[0],e[1])<grip(e[1],e[0]):e=e[::-1]
     p,q=e;v=(q-p)/np.hypot(*(q-p));c,s=v;A_=(X-p[0])*c+(Y-p[1])*s;P=np.abs((X-p[0])*s-(Y-p[1])*c);LEN=np.hypot(*(q-p))
     er=op&(nd.binary_dilation(m,iterations=1)|((P<4.6)&(A_>1)&(A_<LEN+3)&nd.binary_dilation(m,iterations=2)&((r+g+b<150)|(b>=r))))&(A_>-1.5)
    if man is None:er=er|(op&~nd.binary_opening(op&~er,np.ones((3,3)))&(P<5)&(A_>20)&(A_<LEN+26))
    a=src;r,g,b=[a[...,i] for i in range(3)];o=inpaint(a.astype(float),er);skin=(r>150)&(g>88)&(r-b>45)
    def L(al_,pp):return (p[0]+al_*c-pp*s,p[1]+al_*s+pp*c)
    n_=27
    sh=[('p',[L(-2,-2.6),L(-2,2.8),L(9,3.8),L(18,5.4),L(24,4.6),L(n_+1.6,-1.2),L(n_-1,-3.2),L(12,-2.8)],OUT,0),('p',[L(-1.4,-1.5),L(-1.4,1.7),L(9,2.7),L(18,4.2),L(23.4,3.4),L(n_,-1.2),L(n_-2,-2.0),L(12,-1.7)],STL,0),('p',[L(1,.9),L(1,1.8),L(9,2.8),L(18,4.3),L(23.4,3.5),L(n_,-1.0),L(22,2.0),L(17,2.6),L(9,1.4)],HI,0),('l',[L(2,-.9),L(20,-.9)],LOW,.9)]
    t=poly((W,H),sh);z=skin&(np.hypot(X-p[0],Y-p[1])<9)&~er;t[z,3]=0
    if behind:return over(np.where(t[...,3:]>0,t,0*o),o)
    return over(o,t)
ARM=['','_vest','_tactical','_military','_exo','_hazmat','_bsuit','_eod'];rep={}
MAN={('player_blade',2,0):(115,41,-90,-21,1),('player_blade',3,0):(121,51,-48,-19,1),('player_vest_blade',2,1):(138,45,20,-13,0),('player_vest_blade',2,2):(131,61.5,45,4,0),('player_vest_blade',2,3):(80,53,-90,-13,0),('player_tactical_blade',2,2):(156,55,1,0,0),('player_exo_blade',2,2):(134,65,1,.15,0),('player_exo_blade',2,3):(144,63,1,.15,0),('player_exo_blade',2,4):(129,55,.6,-.8,0)}
def sweep(o):
    m=o[...,3]>60;l,n=nd.label(m,np.ones((3,3)))
    if n>1:
        z=nd.sum(m,l,range(1,n+1));o=o.copy();o[np.isin(l,[i+1 for i,w in enumerate(z) if w<16]),3]=0
    o[o[...,3]<=60,3]=0;return o
def sheet(name,fn,rows=None):
    rf=None
    for q in ('_hazmat','_bsuit','_eod'):
        if q in name:rf=Image.open(R+name.replace(q,'_military')+'.webp').convert('RGBA')
    im=Image.open(R+name+'.webp').convert('RGBA');W,H=im.size;out=im.copy();cw=192;ok=t=0;bad=[]
    for y in range(0,H,128):
        if rows is not None and y//128 not in rows:continue
        for x in range(0,W,cw):
            a=np.array(im.crop((x,y,x+cw,y+128))).astype(int)
            if (a[...,3]>60).sum()<80:continue
            t+=1;o=fn(a,None if rf is None or rf.size!=im.size else np.array(rf.crop((x,y,x+cw,y+128))).astype(int),MAN.get((name,y//128,x//cw)),**({'back':True} if 'back' in name and fn is crow else {}))
            if o is None:bad.append((y//128,x//cw));continue
            ok+=1;out.paste(Image.fromarray(np.clip(sweep(o),0,255).astype('uint8')),(x,y))
    print(name,im.size,f'{ok}/{t}',bad);return out
from concurrent.futures import ProcessPoolExecutor
def job(j):
    n,k,rows,o=j;im=sheet(n,crow if k=='c' else mach,rows);im.save(o);return o
if __name__=='__main__':
    J=[]
    for a in ARM:J+=[(f'player{a}_heavy','c',None,f'o{a}_crow.png'),(f'player{a}_blade','m',None,f'o{a}_mach.png'),(f'player{a}_back_melee','c',(0,1),f'o{a}_bcrow.png'),(f'player{a}_back_melee','m',(2,3),f'o{a}_bmach.png')]
    with ProcessPoolExecutor(4) as ex:list(ex.map(job,J))
    def strip(f,cells):
        im=Image.open(f);r=Image.new('RGBA',(150*len(cells),112),(86,86,92,255))
        for i,(y,x) in enumerate(cells):r.alpha_composite(im.crop((x*192+32,y*128+16,x*192+182,y*128+128)),(i*150,0))
        return r
    for k in ('crow','mach'):
        by=(0,1) if k=='crow' else (2,3);o=Image.new('RGB',(150*10,112*8))
        for i,a in enumerate(ARM):
            o.paste(strip(f'o{a}_{k}.png',[(0,0),(1,3),(2,0),(2,1),(2,2),(2,3),(3,0),(4,2)]).convert('RGB'),(0,i*112));o.paste(strip(f'o{a}_b{k}.png',[(by[0],0),(by[1],2)]).convert('RGB'),(1200,i*112))
        o=o.resize((o.width*13//10,o.height*13//10),Image.LANCZOS);o.save(f'all_{k}.png')
