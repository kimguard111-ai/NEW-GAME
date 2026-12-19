# v2.1.37 Gemini 걷기 시트(1×N, 마젠타 배경) → 칸별로 자르고 · ✦ 지우고 · 주황 패치 지우고 · 발 높이 맞춤 → 프레임 PNG + 한 줄 시트
# 사용: /usr/bin/python3 tools/art/cut_walk.py in.png outdir name [target_h=104]
import sys, os
from PIL import Image
import numpy as np
src, out, name = sys.argv[1], sys.argv[2], sys.argv[3]; TH = int(sys.argv[4]) if len(sys.argv) > 4 else 104
os.makedirs(out, exist_ok=True)
a = np.array(Image.open(src).convert('RGB')).astype(float); h, w, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
s = (np.minimum(r, b) - g) / 255.0
al = 1 - np.clip((s - 0.30) / 0.40, 0, 1)
# ✦ (오른쪽 아래): 높이 하위 25% · 오른쪽 15% 안의 흰빛은 배경
yy, xx = np.mgrid[0:h, 0:w]
star = (yy > h * 0.72) & (xx > w * 0.85); al[star] = 0
# 가장자리 분홍 번짐 눌러 주기
hole = al < .5; ring = np.zeros_like(hole)
for dy in range(-2, 3):
    for dx in range(-2, 3): ring |= np.roll(np.roll(hole, dy, 0), dx, 1)
ring &= ~hole; lim = g + 14
r = np.where(ring, np.minimum(r, lim), r); b = np.where(ring, np.minimum(b, lim), b)
rgba = np.dstack([r, g, b, al * 255]).clip(0, 255).astype('uint8')
mask = al > .5
cols = mask.sum(0) > 2
# 칸 나누기: 빈 열이 12px 이상 이어지는 곳
segs = []; x = 0
while x < w:
    if cols[x]:
        x0 = x
        gap = 0
        while x < w and gap < 12:
            gap = 0 if cols[x] else gap + 1; x += 1
        segs.append((x0, x - gap)); 
    else: x += 1
segs = [sg for sg in segs if sg[1] - sg[0] > 40]
print('칸', len(segs), segs)
frames = []
for (x0, x1) in segs:
    f = rgba[:, x0:x1].copy(); fm = f[..., 3] > 128
    ys = np.where(fm.any(1))[0]; f = f[ys.min():ys.max() + 1]
    # 주황 패치 → 주변 재킷 색
    R, G, B = f[..., 0].astype(int), f[..., 1].astype(int), f[..., 2].astype(int)
    org = (R > 170) & (G > 60) & (G < 170) & (B < 90) & (R - B > 110) & (f[..., 3] > 128)
    if org.any():
        big = org.copy()
        for _ in range(2):
            big |= np.roll(big, 1, 0) | np.roll(big, -1, 0) | np.roll(big, 1, 1) | np.roll(big, -1, 1)
        big &= f[..., 3] > 128
        ring2 = big.copy()
        for _ in range(3): ring2 |= np.roll(ring2, 1, 0) | np.roll(ring2, -1, 0) | np.roll(ring2, 1, 1) | np.roll(ring2, -1, 1)
        ring2 &= ~big & (f[..., 3] > 128) & ~org
        col = np.median(f[ring2][:, :3], axis=0)
        rng = np.random.default_rng(1)
        n = int(big.sum()); noise = rng.integers(-5, 6, size=(n, 1))
        f[big, :3] = np.clip(col + noise, 0, 255)
        print('패치 지움', n, 'px', col.astype(int))
    frames.append(f)
# 크기: 모든 칸에 같은 배율 (가장 큰 키 기준 TH)
H = max(f.shape[0] for f in frames); sc = TH / H
CW, CH = 192, 128; sheet = Image.new('RGBA', (CW * len(frames), CH), (0, 0, 0, 0))
for i, f in enumerate(frames):
    im = Image.fromarray(f, 'RGBA'); im = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)
    # 가로: 위쪽 몸(머리~허리) 가운데를 칸 가운데(96)에 · 세로: 발 바닥을 y=118 에
    arr = np.array(im); up = arr[:int(arr.shape[0] * .45), :, 3] > 128
    xs = np.where(up.any(0))[0]; cx = (xs.min() + xs.max()) / 2
    px = int(round(96 - cx)); py = 118 - im.height
    cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0)); cell.alpha_composite(im, (px, py)) if px >= 0 and px + im.width <= CW else cell.paste(im.crop((max(0, -px), 0, min(im.width, CW - px), im.height)), (max(0, px), py))
    sheet.paste(cell, (i * CW, 0)); cell.save(os.path.join(out, f'{name}_{i}.png'))
sheet.save(os.path.join(out, f'{name}_strip.png')); print('스프라이트 줄', sheet.size, '배율', round(sc, 3))
