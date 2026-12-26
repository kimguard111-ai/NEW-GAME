# v2.1.146 아트 검수 2차 그림 손질 (한 번만 · 두 번 돌리면 또 어두워짐): 쨍한 차 · 페인트 · 핏자국을 누르고 맨홀 뚜껑만 납작하게 떼어 냄
import json,sys,numpy as np
from PIL import Image
R=json.load(open(sys.argv[1])); A='assets/'
def tone(k,b,s):
    f,r,_=R[k]; im=np.asarray(Image.open(A+f).convert('RGBA')).astype(float).copy(); x,y,w,h=r; c=im[y:y+h,x:x+w,:3]; L=(c*[.3,.59,.11]).sum(-1,keepdims=True)
    im[y:y+h,x:x+w,:3]=np.clip((L+(c-L)*s)*b,0,255); Image.fromarray(im.round().astype('uint8'),'RGBA').save(A+f,optimize=True)
for k,b,s in (('dc_paint',.62,.45),('dc_blood',.6,.72),('van',.82,.6),('taxi_o',.82,.6),('car_c',.82,.6)): tone(k,b,s)
f,r,_=R['cm_manhole']; im=np.asarray(Image.open(A+f).convert('RGBA').crop((r[0],r[1],r[0]+r[2],r[1]+r[3]))).astype(float)
W,H=88,44; yy,xx=np.mgrid[0:H,0:W]; u=(xx+.5)/W*2-1; v=(yy+.5)/H*2-1; t=np.radians(27); ma,mi=36.5,25.0; cx,cy=97.0,46.8
sx=cx+u*ma*np.cos(t)-v*mi*np.sin(t); sy=cy+u*ma*np.sin(t)+v*mi*np.cos(t)
x0=np.clip(np.floor(sx).astype(int),0,im.shape[1]-2); y0=np.clip(np.floor(sy).astype(int),0,im.shape[0]-2); fx=(sx-x0)[...,None]; fy=(sy-y0)[...,None]
o=(im[y0,x0]*(1-fx)+im[y0,x0+1]*fx)*(1-fy)+(im[y0+1,x0]*(1-fx)+im[y0+1,x0+1]*fx)*fy
rr=np.sqrt(u*u+v*v); L=(o[...,:3]*[.3,.59,.11]).sum(-1,keepdims=True); o[...,:3]=(L+(o[...,:3]-L)*.55)*.62; o[...,:3][rr>.9]*=.55; o[...,3]=np.clip((1-rr)*30,0,1)*255
Image.fromarray(np.clip(o,0,255).astype('uint8'),'RGBA').save(A+'cm_lid.png',optimize=True)
