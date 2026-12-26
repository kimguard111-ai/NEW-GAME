# 인물 시트 가장자리의 보라 · 분홍 테두리(마젠타 배경 잔여)를 어두운 외곽선으로. 몸 안쪽 색은 안 건드림. 두 번 돌려도 같음
# 쓰는 법: python3 tools/art/defringe.py <저장 폴더> sniper hunter …
import sys
import numpy as np
from PIL import Image
for n in sys.argv[2:]:
    a = np.asarray(Image.open(f'assets/{n}.png').convert('RGBA')).astype(float).copy()
    e = a[..., 3] < 30
    for _ in range(2):  # 빈칸에서 2칸 안쪽까지만 = 가장자리
        g = e.copy(); g[1:] |= e[:-1]; g[:-1] |= e[1:]; g[:, 1:] |= e[:, :-1]; g[:, :-1] |= e[:, 1:]; e = g
    x = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
    m = e & (a[..., 3] > 0) & (x > 6)
    a[m, 0] -= x[m]; a[m, 2] -= x[m]
    Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA').save(f'{sys.argv[1]}/{n}.png', optimize=True)
    print(n, int(m.sum()))
