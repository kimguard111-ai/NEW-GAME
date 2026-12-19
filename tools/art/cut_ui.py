# v2.1.35 ui_panels / ui_buttons / ui_slots (Gemini 시트) → assets/ui/*.png  (마젠타 → 투명, 꼬리표 ✦ 제외, 크기 줄임)
# 사용: /usr/bin/python3 tools/art/cut_ui.py art_raw/done/ui
import sys, os
from PIL import Image
import numpy as np
src = sys.argv[1] if len(sys.argv) > 1 else 'art_raw/new'
out = 'assets/ui'; os.makedirs(out, exist_ok=True)

def keyed(im):
    a = np.array(im.convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    s = (np.minimum(r, b) - g) / 255.0
    al = 1 - np.clip((s - 0.30) / 0.40, 0, 1)
    # 반투명 가장자리의 분홍 물 빼기
    lim = np.maximum(g, 0) + 20
    spill = al < 0.999
    a[..., 0] = np.where(spill, np.minimum(r, lim * 1.0 + 0), r)
    a[..., 2] = np.where(spill, np.minimum(b, lim * 1.0 + 0), b)
    # 투명 구멍 옆 3칸은 분홍 번짐이 남기 쉬움 → 그 띠에서만 R·B 를 G 근처로 누름 (보라색 틀 자체는 그대로)
    hole = al < 0.5
    ring = np.zeros_like(hole)
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            ring |= np.roll(np.roll(hole, dy, 0), dx, 1)
    ring &= ~hole
    lim2 = a[..., 1] + 14
    a[..., 0] = np.where(ring, np.minimum(a[..., 0], lim2), a[..., 0])
    a[..., 2] = np.where(ring, np.minimum(a[..., 2], lim2), a[..., 2])
    return Image.fromarray(np.dstack([a.clip(0, 255), al * 255]).astype('uint8'), 'RGBA')

def cut(sheet, name, box, scale, minalpha=40):
    im = keyed(Image.open(os.path.join(src, sheet)).crop(box))
    al = np.array(im)[..., 3]
    ys, xs = np.where(al > minalpha)
    im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    if scale != 1: im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    im.save(os.path.join(out, name + '.png'), optimize=True)
    print(name, im.size)

P = 'ui_panels.png'
cut(P, 'panel_metal', (15, 15, 435, 345), .40)
cut(P, 'panel_paper', (455, 15, 890, 345), .40)
cut(P, 'frame_small', (145, 390, 300, 545), .5)
cut(P, 'frame_wide', (460, 370, 885, 560), .40)
cut(P, 'bar_hazard', (960, 145, 1280, 215), .6)
cut(P, 'divider', (65, 640, 385, 690), .6)
cut(P, 'close', (1070, 615, 1170, 710), .4)
B = 'ui_buttons.png'
cut(B, 'btn_red', (45, 60, 400, 190), .38)
cut(B, 'btn_red_dn', (425, 60, 780, 190), .38)
cut(B, 'btn_steel', (805, 60, 1165, 190), .38)
cut(B, 'btn_steel_hot', (45, 245, 400, 375), .38)
cut(B, 'bar_big', (415, 250, 795, 370), .38)
cut(B, 'bar_mid', (805, 265, 1165, 355), .38)
cut(B, 'bar_thin', (45, 465, 400, 520), .5)
cut(B, 'gauge_a', (445, 425, 595, 570), .4)
cut(B, 'gauge_b', (605, 425, 755, 570), .4)
cut(B, 'chk_off', (850, 455, 925, 530), .5)
cut(B, 'chk_on', (955, 455, 1040, 535), .5)
S = 'ui_slots.png'
cols = [(295, 515), (560, 785), (825, 1050)]; rows = [(25, 245), (265, 485), (505, 730)]
names = ['slot', 'slot_sel', 'slot_lock', 'slot_r0', 'slot_r1', 'slot_r2', 'slot_r3', 'slot_r4', 'slot_r5']
for i, n in enumerate(names):
    (x0, x1), (y0, y1) = cols[i % 3], rows[i // 3]
    cut(S, n, (x0, y0, x1, y1), .34)
