# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

> **만드는 순서 (추천)**: ① **87** (편의점 · 약국 · 은행 · 파출소 — 지금 가게 배치에서 가장 비어 보이는 곳) → ② **88** (미용실 · 세탁소 · 카페) → ③ **89** (전자상가 · 서점 · 병원 · 노래방 · 학원). 한 장씩 올려 주셔도 됩니다.
> **배경**: v2.1.20 에서 가게 배치를 실제 한국 가게처럼 바꿨습니다 (입구 계산대 · 안쪽 벽 가구 · 창구 · 방). 아래 그림이 오면 각 가게의 「대표 가구」 자리에 들어갑니다. **실제 크기 비율**(사람 1.75m)을 꼭 지켜 달라고 프롬프트에 넣었습니다.

📎 세 장 모두 같은 첨부 2장: [`shot_shops_new.png`](refs/shot_shops_new.png) (지금 가게 안) · [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) (기존 가게 소품 — 화풍 · 크기 기준)

---

## 87. 가게 소품 C · 편의점 · 약국 · 은행 · 파출소 · 3×3 · 📐 **16:9** · `props_shop3.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a Korean convenience store checkout counter with a dead cash register and a tall cigarette display cabinet behind it; a ramen corner counter with a hot water dispenser and a microwave on top; a long pharmacy counter with a glass display front showing small medicine boxes; a tall pharmacy wall shelf packed with small medicine boxes and bottles; a bank number-ticket kiosk on a short pedestal with a small screen; a heavy round bank vault door in a steel frame, half open; a police holding cell section made of vertical steel bars with a barred door; a police officer desk with a monitor, a desk lamp and a radio charger; a row of three tall grey metal lockers, one door open. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```
✅ 확인: 9개가 칸마다 따로 있는지 / 계산대 · 사물함이 사람 키(1.75m)와 비교해 자연스러운 크기인지 (사물함은 사람보다 조금 큼) / 글자 · 상표 없음

---

## 88. 가게 소품 D · 미용실 · 세탁소 · 카페 · 3×3 · 📐 **16:9** · `props_shop4.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a hair salon shampoo station with a reclining chair and a black wash basin; a small waiting sofa for two with a magazine on it; a hair product display shelf with bottles; a dry cleaner hanging clothes conveyor rack with plastic-covered shirts; a steam pressing table with an iron; a large commercial front-loading washer and dryer stacked; a cafe glass display case with a few stale pastries; a cafe two-seat sofa booth with a small table; a narrow cafe window bar table with two tall stools. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```

---

## 89. 가게 소품 E · 전자상가 · 서점 · 병원 · 노래방 · 학원 · 3×3 · 📐 **16:9** · `props_shop5.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a phone store display table with several dark smartphones on stands; a wall unit holding six dead flat TV screens in two rows; a glass electronics showcase with cameras and earphones inside; a bookstore low display table stacked with books (pyeongdae); a wooden reading table with two chairs and an open book; a hospital curtain divider on a rolling metal frame, half drawn; a doctor's consultation desk with a monitor and a small examination stool; a karaoke room wall unit with a large dark TV screen, a song machine and two microphones; a cram school row of small wooden student lockers with numbered blank tags. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```
💾 처리 (제가): 세 장을 잘라 등록 → `SHOP_LAYOUT`(가게별 배치)의 계산대 · 벽 가구 · 방 가구 자리에 넣고, 크기를 사람 키 기준으로 맞춤.
