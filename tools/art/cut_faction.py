# v2.1.52 세력 표식 · 소품 3×3 시트(마젠타 배경) → 칸마다 알파로 잘라 한 장의 아틀라스 + 위치표
# 사용: /usr/bin/python3 tools/art/cut_faction.py art_raw/done/faction/faction_marks.png assets/marks_faction.png 이름1,이름2,... [축소=1]
import sys, json, numpy as np
from PIL import Image
src, out, names = sys.argv[1], sys.argv[2], sys.argv[3].split(','); K = float(sys.argv[4]) if len(sys.argv) > 4 else 1
im = Image.open(src).convert('RGB'); a = np.array(im).astype(float); H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]; s = (np.minimum(r, b) - g) / 255.0
al = 1 - np.clip((s - 0.30) / 0.40, 0, 1)
hole = al < .5; ring = np.zeros_like(hole)
for dy in range(-2, 3):
    for dx in range(-2, 3): ring |= np.roll(np.roll(hole, dy, 0), dx, 1)
ring &= ~hole; lim = g + 14
r = np.where(ring, np.minimum(r, lim), r); b = np.where(ring, np.minimum(b, lim), b)
rgba = np.dstack([r, g, b, al * 255]).clip(0, 255).astype('uint8'); m = al > .5
cw, ch = W // 3, H // 3; sprites = []
for i, n in enumerate(names):
    cx, cy = (i % 3) * cw, (i // 3) * ch; sub = m[cy:cy + ch, cx:cx + cw].copy()
    sub[int(ch * 0.82):, int(cw * 0.78):] = False  # ✦ 표시 (칸 오른쪽 아래)
    ys, xs = np.where(sub)
    if not len(xs): print('빈 칸', n); continue
    box = (cx + xs.min(), cy + ys.min(), cx + xs.max() + 1, cy + ys.max() + 1)
    p = Image.fromarray(rgba[box[1]:box[3], box[0]:box[2]], 'RGBA')
    # ✦ 가 물체 위에 겹친 칸은 알파만 지우기
    arr = np.array(p); lx0, ly0 = int((cx + cw * 0.78) - box[0]), int((cy + ch * 0.82) - box[1])
    sprites.append((n, p, (lx0, ly0)))
if K != 1: sprites = [(n, p.resize((max(1, round(p.width * K)), max(1, round(p.height * K))), Image.LANCZOS), q) for n, p, q in sprites]
# 간단한 줄 쌓기
x = y = 2; rowh = 0; MAXW = 1024; place = {}
for n, p, _ in sprites:
    if x + p.width + 2 > MAXW: x = 2; y += rowh + 2; rowh = 0
    place[n] = [x, y, p.width, p.height]; x += p.width + 2; rowh = max(rowh, p.height)
atlas = Image.new('RGBA', (MAXW, y + rowh + 2), (0, 0, 0, 0))
for n, p, _ in sprites: atlas.alpha_composite(p, tuple(place[n][:2]))
atlas.save(out, optimize=True); print(out, atlas.size); print(json.dumps(place, ensure_ascii=False))
