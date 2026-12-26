# v2.1.147 칸 밖으로 잘린 적 그림(들개 도약에서 머리가 없는 것 등)을 원본에서 다시 오려 끼움
# 잘리지 않은 부분과 맞춰 크기 · 자리 · 색을 구하고, 칸 가로를 넓혀(W) 전체를 넣음. 나머지 칸은 그대로 가운데로 옮김
# 사용 (한 번만 · 원래 시트 기준): python3 tools/art/recut_frames.py <출력 폴더>  → 확인한 뒤 assets/ 로 옮기고 js/assets.js 의 w 를 고침
import sys,os,numpy as np
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');D=R+'art_raw/done/';C=128
# (줄, 칸, 원본 점 x·y(가로 890 기준), 방식) — 방식: 숫자 = 지금 자리에 맞춘 뒤 좌우로 옮길 px · 'new' = 지금 칸이 엉뚱한 그림이라 기준 칸 자리에 새로 놓음
J={
'dog':('monsters/monster_dog',192,256,(0,0,75,60),[(2,2,370,300,-34),(2,3,520,290,-34),(4,2,340,450,0)]),
'redfang':('bosses/boss_redfang',192,256,(0,0,75,60),[(1,2,370,155,14),(1,3,525,155,14),(2,1,235,250,-22),(2,2,395,245,-40,(312,474,203,300)),(2,3,550,255,10),(4,2,365,450,12)]),
'viper':('bosses/boss_viper',192,192,(0,0,55,65),[(4,4,500,460,'new',(440,555,400,486)),(4,5,615,455,'new',(556,680,400,486))]),
'drowned':('hangang/monster_drowned',192,224,(0,0,75,65),[(2,2,345,310,0,(283,425,252,366)),(2,3,480,315,0,(412,560,252,366))]),
'stalker':('monsters/monster2_stalker',192,256,(0,0,48,67),[(1,0,48,185,'new'),(2,3,400,290,-44),(3,1,710,300,'new')]),
'drone':('monsters/monster_drone',192,224,(0,0,110,75),[(0,i,110+222*i,75,12) for i in range(4)]+[(1,i,110+222*i,190,12) for i in range(4)]+[(2,0,90,300,12),(3,0,140,430,12),(3,1,320,430,12)]),
'argos':('bosses/boss_argos',192,288,(0,0,125,60),[(y,i,125+222*i,60+120*y,0,(1+222*i,221+222*i,2+121*y,119+121*y)) for y in(0,1) for i in range(4)]+[(2,i,125+222*i,300,0,(1+222*i,221+222*i,244,361)) for i in range(2)]+[(3,i,115+190*i,430,0,((0,190,378)[i],(188,377,542)[i],366,486)) for i in range(3)]),
}
def key(f):
    im=Image.open(D+f+'.png').convert('RGB');a=np.asarray(im).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
    green=a[3,3,1]>200;s=(g-np.maximum(r,b))/255 if green else (np.minimum(r,b)-g)/255
    al=1-np.clip((s-.18)/.4,0,1);h,w=al.shape;y,x=np.mgrid[0:h,0:w]
    al[(abs(x-w*.915)<w*.025)&(abs(y-h*.845)<h*.05)&(al<.9)]=0
    if green:g=np.minimum(g,np.maximum(r,b)+8)
    else:n=np.minimum(b,g+10);r=np.where(n<b,np.maximum(np.minimum(r,g+16),r-(b-n)*1.6),r);b=n
    return np.dstack([r,g,b,al*255])
def dil(m,n):
    for _ in range(n):
        q=m.copy();q[1:]|=m[:-1];q[:-1]|=m[1:];q[:,1:]|=m[:,:-1];q[:,:-1]|=m[:,1:];m=q
    return m
def blob(S,px,py,gap,box=None):
    if box: # 옆 그림과 붙어 있는 칸은 범위를 정해 오림
        k=S.shape[1]/890;x0,x1,y0,y1=[int(v*k) for v in box];Q=np.zeros_like(S);Q[y0:y1,x0:x1]=S[y0:y1,x0:x1]
        if gap<9:return blob(Q,px,py,1)
        ys,xs=np.nonzero(Q[...,3]>110);return Q[ys.min():ys.max()+1,xs.min():xs.max()+1]
    h,w=S.shape[:2];k=w/890;q=4 if w>2000 else 2;m=S[...,3]>110;hh,ww=h//q*q,w//q*q;m=m[:hh,:ww].reshape(hh//q,q,ww//q,q).any((1,3));m=dil(m,gap)
    y,x=int(py*k/q),int(px*k/q);ys,xs=np.nonzero(m);i=np.argmin((ys-y)**2+(xs-x)**2);st=[(ys[i],xs[i])];o=np.zeros_like(m);o[st[0]]=1
    while st:
        a,b=st.pop()
        for u,v in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
            if 0<=u<m.shape[0] and 0<=v<m.shape[1] and m[u,v] and not o[u,v]:o[u,v]=1;st.append((u,v))
    O=np.zeros((h,w),bool);O[:hh,:ww]=np.repeat(np.repeat(o,q,0),q,1);T=S.copy();T[...,3]*=O;ys,xs=np.nonzero(T[...,3]>60);return T[ys.min():ys.max()+1,xs.min():xs.max()+1]
def rs(T,s):
    p=T.copy();p[...,:3]*=p[...,3:]/255;im=Image.fromarray(p.clip(0,255).astype('uint8'));q=np.asarray(im.resize((max(1,round(T.shape[1]*s)),max(1,round(T.shape[0]*s))),Image.LANCZOS)).astype(float).copy()
    a=np.maximum(q[...,3:],1);q[...,:3]=(q[...,:3]*255/a).clip(0,255);return q
def match(A,T,s0,sp):
    best=None;H=512;fa=np.fft.rfft2((A[...,3]>90)*2.-1+0,(H,H));fA=np.fft.rfft2((A[...,3]>90)*1.,(H,H));fW=np.fft.rfft2(np.ones(A.shape[:2]),(H,H))
    for s in s0*np.linspace(1-sp,1+sp,int(sp*100)*2+1):
        q=rs(T,s);m=(q[...,3]>90)*1.;ft=np.conj(np.fft.rfft2(m,(H,H)));inter=np.fft.irfft2(fA*ft,(H,H));vis=np.fft.irfft2(fW*ft,(H,H));iou=inter/(vis+(A[...,3]>90).sum()-inter+1);i=np.unravel_index(np.argmax(iou),iou.shape)
        if best is None or iou[i]>best[0]:best=(iou[i],s,i[0]-(H if i[0]>H//2 else 0),i[1]-(H if i[1]>H//2 else 0),q)
    return best
def fit(A,q,y,x):
    h,w=A.shape[:2];Y,X=np.nonzero(q[...,3]>200);u,v=Y+y,X+x;ok=(u>=0)&(u<h)&(v>=0)&(v<w);Y,X,u,v=Y[ok],X[ok],u[ok],v[ok];ok=A[u,v,3]>200;Y,X,u,v=Y[ok],X[ok],u[ok],v[ok];P=[]
    for c in range(3):
        a,b=q[Y,X,c],A[u,v,c];k=np.clip(b.std()/max(a.std(),1),.5,2);P.append((k,b.mean()-k*a.mean()))
    return P
def col(q,P):
    q=q.copy()
    for c,(k,m) in enumerate(P):q[...,c]=(q[...,c]*k+m).clip(0,255)
    return q
out=sys.argv[1]
for n,(f,w0,W,ref,L) in J.items():
    A=np.asarray(Image.open(R+'assets/'+n+'.png').convert('RGBA')).astype(float);rows=A.shape[0]//C;cols=max(A.shape[1]//w0,max(j[1] for j in L)+1);S=key(f);gap={'drone':4,'argos':9}.get(n,2)
    B=np.zeros((A.shape[0],cols*W,4));p=(W-w0)//2
    cell=lambda r,i:A[r*C:(r+1)*C,i*w0:(i+1)*w0]
    for r in range(rows):
        for i in range(A.shape[1]//w0):B[r*C:(r+1)*C,i*W+p:i*W+p+w0]=cell(r,i)
    T=blob(S,ref[2],ref[3],gap,(1,221,2,119) if n=='argos' else None);a=cell(ref[0],ref[1]);hh=np.nonzero((a[...,3]>60).any(1))[0];s0=(hh[-1]-hh[0]+1)/T.shape[0];b=match(a,T,s0,.08);s0=b[1];P0=fit(a,b[4],b[2],b[3]);print(n,'ref iou %.2f s %.4f'%(b[0],s0))
    for r,i,px,py,mode,*box in L:
        T=blob(S,px,py,gap,*box)
        if mode=='new':
            q=col(rs(T,s0),P0);rr=cell(r,1 if (r,i)==(1,0) else 0);ys,xs=np.nonzero(rr[...,3]>60);y=ys.max()+1-q.shape[0];x=round((xs.min()+xs.max())/2-q.shape[1]/2);iou=-1
        else:
            iou,s,y,x,q=match(cell(r,i),T,s0,.04);q=col(q,fit(cell(r,i),q,y,x));x+=mode
        Z=np.zeros((C,W,4));X0=x+p;ys0=max(0,y);ye=min(C,y+q.shape[0]);xs0=max(0,X0);xe=min(W,X0+q.shape[1]);Z[ys0:ye,xs0:xe]=q[ys0-y:ye-y,xs0-X0:xe-X0];B[r*C:(r+1)*C,i*W:(i+1)*W]=Z
        print(' ',r,i,'iou %.2f'%iou,'x',X0,'~',X0+q.shape[1],'/',W,'y',y,'CUT' if X0<0 or X0+q.shape[1]>W or y<-2 else '')
    B[B[...,3]<8]=0;Image.fromarray(B.round().clip(0,255).astype('uint8')).save(out+'/'+n+'.png',optimize=True)
