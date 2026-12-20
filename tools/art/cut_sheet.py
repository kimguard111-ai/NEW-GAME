# 마젠타 배경 시트 → 투명 아틀라스 (칸마다 물체 bbox 를 잘라 같은 크기 칸에 가운데 정렬) · 칸 좌표(rect) 출력
# 사용: python3 tools/art/cut_sheet.py <in.png> <out.png> <행> <열> [아래쪽 무시 비율(0~1, Gemini ✦ 표식이 있는 줄 등)]
import sys, json
from PIL import Image
import numpy as np
src, dst, R, C = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
cut = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
a = np.array(Image.open(src).convert('RGB')).astype(float)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mag = (r > 170) & (b > 170) & (g < 110)
H, W = mag.shape
boxes = []
for row in range(R):
    for col in range(C):
        x0, x1 = col * W // C, (col + 1) * W // C
        y0, y1 = row * H // R, min((row + 1) * H // R, int(H * cut))
        ys, xs = np.where(~mag[y0:y1, x0:x1])
        boxes.append((x0 + xs.min(), y0 + ys.min(), x0 + xs.max(), y0 + ys.max()))
mg = np.clip(((r + b) / 2 - g - 60) / 80, 0, 1); al = (1 - mg) * 255
sp = np.clip(np.minimum(r, b) - g, 0, None) * mg; a[..., 0] -= sp * 0.6; a[..., 2] -= sp * 0.6
rgba = np.dstack([np.clip(a, 0, 255), al]); rr, gg, bb, aa = [rgba[..., i] for i in range(4)]
fix = ((aa > 0) & (aa < 255)) | ((aa > 0) & (((rr + bb) / 2 - gg) > 25) & (np.minimum(rr, bb) > gg + 15))
v = np.minimum(np.minimum(rr, gg), bb) * 0.7
for c in range(3): rgba[..., c] = np.where(fix, v, rgba[..., c])
rgba[..., 3] = np.where(aa < 40, 0, aa)
I = Image.fromarray(rgba.astype('uint8'), 'RGBA')
S = max(max(x1 - x0, y1 - y0) for x0, y0, x1, y1 in boxes) + 10
out = Image.new('RGBA', (S * C, S * R), (0, 0, 0, 0)); rects = []
for i, (x0, y0, x1, y1) in enumerate(boxes):
    c = I.crop((int(x0) - 2, int(y0) - 2, int(x1) + 3, int(y1) + 3)); ox = (i % C) * S + (S - c.width) // 2; oy = (i // C) * S + (S - c.height) // 2
    out.alpha_composite(c, (ox, oy)); rects.append([int(ox), int(oy), c.width, c.height])
out.save(dst); print(json.dumps(rects))
