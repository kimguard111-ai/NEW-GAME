# v2.1.147 위로 겨눌 때 총 색 표(ART.backGun) 만들기: 옆 · 위 모습에서 잰 총 평균색(json)으로 배율을 구해 js/assets.js 에 씀
# 사용: python3 tools/art/gun_tone.py <잰 값.json> [처음이면 first] — 잰 뒤 두 번쯤 되풀이하면 맞음
import json,re,sys,os
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../js/assets.js');d=json.load(open(sys.argv[1]));s=open(F,encoding='utf-8').read()
m=re.search(r'^ART\.backGun = (.*);.*$',s,re.M);old=json.loads(m.group(1)) if m and 'first' not in sys.argv else {}
out=dict(old) # 이번에 안 잰 방어구는 그대로
for a,W in d.items():
    out[a]={}
    for k,(side,up) in W.items():
        t=side
        g=old.get(a,{}).get(k,[1,1,1]);out[a][k]=[round(min(3.2,max(.12,g[c]*(max(t[c],7)/max(up[c],1)))),2) for c in range(3)]
for a in('hazmat','eod'): # 산탄총은 낮게 들어 옷이 섞여 재짐 → 총 그림이 같은 군복 값을 씀
    for k in('shotgun','eshot'):
        if a in out and 'military' in out:out[a][k]=out['military'][k]
line='ART.backGun = '+json.dumps(out,separators=(',',':'))+'; // v2.1.147 위로 겨눌 때 총 색 배율 (방어구 → 총 → 빨강 · 초록 · 파랑 · tools/art/gun_tone.py)'
s=s[:m.start()]+line+s[m.end():] if m else s.rstrip('\n')+'\n'+line+'\n'
open(F,'w',encoding='utf-8').write(s)
