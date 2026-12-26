# 머리(헬멧)만 목을 축으로 줄인다. 시트마다 칸별 머리 위치 표가 필요하다.
# 쓰는 법: python3 tools/art/shrink_head.py merc [배율] [출력]
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

R = 'assets/'
# poly: 기준 칸의 머리 테두리 · mid: 헬멧 가운데 · neck: 줄일 때 축 · cut: 이 아래는 원래 그림을 남김(목 · 깃)
# f: (줄, 칸): (칸 안 원점 x, y, 가운데 x, y, 기울기°[, 턱 자르는 높이])
SHEET = {
    'merc': dict(
        k=.77, w=192, h=128, mid=(26.5, 13), neck=(28.5, 31), cut=23,
        poly=[(11, 23), (12, 13), (15, 6), (21, 3), (27, 1), (34, 3), (39, 9), (42, 16), (42, 20), (38, 21), (38, 27), (35, 32), (30, 34), (25, 31), (21, 26), (17, 25)],
        f={(0, 0): (73, 22, 26.5, 13, 0), (0, 1): (73, 21, 26.5, 13, 0), (0, 2): (73, 21, 26.5, 13, 0), (0, 3): (75, 21, 24.5, 13, 0),
           (1, 0): (71, 26, 29.5, 13, 0), (1, 1): (67, 25, 33.5, 13, 0), (1, 2): (78, 24, 23.5, 13, 0), (1, 3): (66, 25, 30.5, 13, 0), (1, 4): (62, 24, 34, 13, 0), (1, 5): (74, 23, 29, 13, 0),
           (2, 0): (76, 22, 25.5, 12, 0, 25.5), (2, 1): (76, 22, 25.5, 12, 0, 25.5), (2, 2): (75, 22, 26.5, 12, 0, 25.5), (2, 3): (75, 21, 26.5, 12, 0, 25.5),
           (3, 0): (66, 24, 17, 12.5, -25), (3, 1): (66, 25, 17, 12.5, -25),
           (4, 0): (65, 37, 48, 14, 20), (4, 1): (71, 41, 62, 16, 30), (4, 2): (40, 34, 34.5, 14, 20)},
        # 엎드린 칸: (머리 테두리, 축) 칸 좌표 그대로
        lie={(4, 3): ([(134, 92), (138, 86), (156, 86), (157, 116), (138, 116), (133, 110)], (134, 102)),
             (4, 4): ([(132, 91), (136, 85), (154, 85), (155, 115), (136, 115), (131, 109)], (132, 101))}),
}


def shrink(im, s, k):
    Z = 8
    out = im.copy()
    jobs = list(s['f'].items()) + list(s.get('lie', {}).items())
    for (r, c), v in jobs:
        lie = len(v) == 2
        ox, oy, mx, my, deg = (0, 0, *s['mid'], 0) if lie else v[:5]
        chin = v[5] if len(v) > 5 else 999
        X, Y = c * s['w'] + ox + mx, r * s['h'] + oy + my  # 헬멧 가운데 (시트 좌표)
        t = np.radians(deg)
        ca, sa = np.cos(t), np.sin(t)
        fw = lambda p: (X + (p[0] - s['mid'][0]) * ca - (p[1] - s['mid'][1]) * sa, Y + (p[0] - s['mid'][0]) * sa + (p[1] - s['mid'][1]) * ca)
        x0, y0 = c * s['w'], r * s['h']
        cell = im.crop((x0, y0, x0 + s['w'], y0 + s['h']))
        pts = [((a - x0) * Z, (b - y0) * Z) for a, b in map(fw, v[0] if lie else s['poly'])]
        m = Image.new('L', (s['w'] * Z, s['h'] * Z), 0)
        ImageDraw.Draw(m).polygon(pts, fill=255)
        yy, xx = np.mgrid[0:s['h'], 0:s['w']]
        ly = -(xx + .5 + x0 - X) * sa + (yy + .5 + y0 - Y) * ca + s['mid'][1]  # 기준 칸으로 되돌린 높이
        lx = (xx + .5 + x0 - X) * ca + (yy + .5 + y0 - Y) * sa + s['mid'][0]
        M = np.asarray(m.resize((s['w'], s['h']), Image.BOX)) > 127
        M &= ly < chin
        A = np.asarray(cell).astype(float)
        head = A.copy(); head[~M] = 0
        head[..., :3] *= head[..., 3:] / 255
        nx, ny = fw(v[1] if lie else (s['neck'][0], min(s['neck'][1], chin)))
        nx -= x0; ny -= y0
        ch = []
        for i in range(4):  # 곱한 알파로 줄이기 (가장자리 색 번짐 방지)
            p = Image.fromarray(head[..., i].astype('float32'), 'F').resize((s['w'] * 4, s['h'] * 4), 0)
            p = p.transform((s['w'] * 4, s['h'] * 4), Image.AFFINE, (1 / k, 0, nx * 4 * (1 - 1 / k), 0, 1 / k, ny * 4 * (1 - 1 / k)), Image.BILINEAR)
            ch.append(np.asarray(p.resize((s['w'], s['h']), Image.BOX)))
        H = np.stack(ch, -1)
        a = H[..., 3:] / 255
        rgb = np.where(a > .01, H[..., :3] / np.maximum(a, .01), 0)
        a = np.clip((a - .3) / .4, 0, 1)
        # 지울 곳은 테두리보다 2.5칸 넓게 (바깥 외곽선까지)
        W = np.asarray(m.filter(ImageFilter.MaxFilter(2 * int(2.5 * Z) + 1)).resize((s['w'], s['h']), Image.BOX)) > 127
        base = A.copy(); base[(M & (xx > nx + 2)) if lie else (M & (ly < s['cut'])) | (W & (ly < np.where(lx < 32, s['cut'] + 1, s['cut'] - 3)))] = 0
        ba = base[..., 3:] / 255
        oa = a + ba * (1 - a)
        o = np.where(oa > 0, (rgb * a + base[..., :3] * ba * (1 - a)) / np.maximum(oa, .001), 0)
        oa = oa[..., 0]
        for _ in range(3):  # 줄이면서 생긴 바늘구멍 메우기 (세 방향이 막힌 빈칸 → 외곽선 색)
            s4 = oa > .4
            n4 = np.zeros(oa.shape, int)
            n4[1:] += s4[:-1]; n4[:-1] += s4[1:]; n4[:, 1:] += s4[:, :-1]; n4[:, :-1] += s4[:, 1:]
            h = W & (oa < .6) & (n4 >= 3)
            o[h] = (16, 17, 21); oa[h] = 1
        oa = oa[..., None]
        res = np.concatenate([o, oa * 255], -1).round().clip(0, 255).astype('uint8')
        out.paste(Image.fromarray(res, 'RGBA'), (x0, y0))
    return out


if __name__ == '__main__':
    n = sys.argv[1]
    s = SHEET[n]
    k = float(sys.argv[2]) if len(sys.argv) > 2 else s['k']
    dst = sys.argv[3] if len(sys.argv) > 3 else R + n + '.png'
    shrink(Image.open(R + n + '.png').convert('RGBA'), s, k).save(dst, optimize=True)
