# v2.1.51 Gemini 적 시트(5행: idle 4 · walk 6 · attack 4 · hit 2 · death 5 · 마젠타 배경) → 게임용 줄 시트 (칸 192×128 · 한 행에 6칸 · 행마다 동작)
# 사용: /usr/bin/python3 tools/art/cut_enemy.py art_raw/new/enemy_hunter.png assets/hunter.png [키높이=100]
import sys, numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; TH = float(sys.argv[3]) if len(sys.argv) > 3 else 100
FR = [4, 6, 4, 2, 5]
im = Image.open(src).convert('RGB'); a = np.array(im).astype(float); H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
s = (np.minimum(r, b) - g) / 255.0
al = 1 - np.clip((s - 0.30) / 0.40, 0, 1)
yy, xx = np.mgrid[0:H, 0:W]; al[(xx > W * 0.86) & (yy > H * 0.78)] = 0  # ✦ 표시 (오른쪽 아래)
hole = al < .5; ring = np.zeros_like(hole)
for dy in range(-2, 3):
    for dx in range(-2, 3): ring |= np.roll(np.roll(hole, dy, 0), dx, 1)
ring &= ~hole; lim = g + 14
r = np.where(ring, np.minimum(r, lim), r); b = np.where(ring, np.minimum(b, lim), b)
rgba = np.dstack([r, g, b, al * 255]).clip(0, 255).astype('uint8'); mask = al > .5
def groups(prof, n, mingap=3):
    idx = np.where(prof)[0]; segs = []
    for i in idx:
        if segs and i - segs[-1][1] <= mingap: segs[-1][1] = i
        else: segs.append([i, i])
    if len(segs) < n: return None
    gaps = sorted(range(len(segs) - 1), key=lambda k: segs[k + 1][0] - segs[k][1], reverse=True)[:n - 1]
    cut = sorted(gaps); res = []; st = 0
    for c in cut + [len(segs) - 1]:
        res.append((segs[st][0], segs[c][1])); st = c + 1
    return res
# 행: 줄마다 위 · 아래 경계 — 세로로 비어 있는 곳 4군데 중 가장 넓은 곳
rows = groups(mask.any(1), 5, 2)
frames = []
for ri, (y0, y1) in enumerate(rows):
    cols = groups(mask[y0:y1 + 1].any(0), FR[ri], 2)
    if cols is None: raise SystemExit(f'행 {ri}: 프레임 {FR[ri]}개를 못 찾음')
    row = []
    for (x0, x1) in cols:
        sub = mask[y0:y1 + 1, x0:x1 + 1]; ys = np.where(sub.any(1))[0]; xs = np.where(sub.any(0))[0]
        f = rgba[y0 + ys.min():y0 + ys.max() + 1, x0 + xs.min():x0 + xs.max() + 1].copy()
        row.append(f)
    frames.append(row)
idleH = max(f.shape[0] for f in frames[0]); sc = TH / idleH
CW, CH = 192, 128; sheet = Image.new('RGBA', (CW * 6, CH * 5), (0, 0, 0, 0))
for ri, row in enumerate(frames):
    for ci, f in enumerate(row):
        pim = Image.fromarray(f, 'RGBA'); pim = pim.resize((max(1, round(pim.width * sc)), max(1, round(pim.height * sc))), Image.LANCZOS)
        arr = np.array(pim); am = arr[..., 3] > 128; ysn, xsn = np.where(am)
        cx = xsn.mean() if len(xsn) else pim.width / 2
        px = int(round(CW / 2 - cx)); py = 118 - pim.height
        cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
        # 칸 밖으로 나가면 잘라 냄
        x0c, y0c = max(0, -px), max(0, -py); x1c = min(pim.width, CW - px); y1c = pim.height
        if x1c > x0c: cell.paste(pim.crop((x0c, y0c, x1c, y1c)), (max(0, px), max(0, py)))
        sheet.paste(cell, (ci * CW, ri * CH))
sheet.save(out, optimize=True); print(out, '배율', round(sc, 3), '키(idle 최대)', idleH, '→', round(idleH * sc), [len(r) for r in frames])
