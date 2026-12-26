# 스토브 상점 이미지 (규격: studiodocs.onstove.com 이미지 제작 가이드 · 2026-12-26 확인)
# 쓰는 법: python3 tools/art/stove_images.py  → docs/stove/images/
import glob, os
from PIL import Image, ImageDraw, ImageFilter
OUT = 'docs/stove/images/'
art = Image.open('assets/title2.png').convert('RGB')  # 1344×756 · 타이틀 화면과 같은 그림
logo = Image.open('docs/steam/capsules/library_logo_1280.png').convert('RGBA'); logo = logo.crop(logo.getchannel('A').getbbox())


def make(name, w, h, box, lw=0, cy=.3):
    x, y, bw = box; bh = bw * h / w
    im = art.crop((round(x), round(y), round(x + bw), round(y + bh))).resize((w, h), Image.LANCZOS)
    if lw:
        L = logo.resize((round(w * lw), round(logo.height * w * lw / logo.width)), Image.LANCZOS)
        px, py = (w - L.width) // 2, round(h * cy - L.height / 2)
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).ellipse((px - w * .1, py - L.height * .7, px + L.width + w * .1, py + L.height * 1.7), fill=150)
        im.paste((8, 11, 16), (0, 0), m.filter(ImageFilter.GaussianBlur(w * .06)))
        im.paste(L, (px, py), L)
    im.save(OUT + name, optimize=True); print(name, im.size)


make('01_square_500x500.png', 500, 500, (300, 0, 756), .8, .27)
make('02_wide_757x426.png', 757, 426, (0, 0, 1344), .5, .27)
make('03_client_thumb_500x500.png', 500, 500, (300, 0, 756), .8, .27)
make('05_store_bg_1920x520.png', 1920, 520, (0, 250, 1344))
make('06_client_feature_1950x630.png', 1950, 630, (0, 170, 1344), .34, .3)
ic = Image.open('docs/store/app_icon_1024.png').convert('RGBA').resize((256, 256), Image.LANCZOS)
ic.save(OUT + '04_icon_256.ico', sizes=[(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)])
for f in sorted(glob.glob('docs/store/promo_2_1_129/*.jpg')):  # 스크린샷 860×483 (16:9 와 1px 차이 → 위아래로 1px 씀)
    im = Image.open(f).convert('RGB'); n = 'shot_' + os.path.basename(f)[:-4] + '_860x483.jpg'
    im.resize((860, 484), Image.LANCZOS).crop((0, 0, 860, 483)).save(OUT + n, quality=93)
