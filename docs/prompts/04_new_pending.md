# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

> **만드는 순서 (추천)**: ① **82** 전투 이펙트 (코드 입자를 그림으로 바꿈 · 1장) → ② **83** 보스 체력바 틀 (1장) → ③ **84** NPC 초상화 (1장) → ④ **86** 날씨 3장 → ⑤ **85** 타이틀 키아트 (가장 마지막 — 다른 그림이 다 정해진 뒤 한 번에). 한 장씩 올려 주셔도 됩니다 (올린 것부터 등록).
> **안 하는 것**: 여성 캐릭터(C2) · 인천 편(C7)은 나중에.

---

## 82. 전투 이펙트 9종 · 3×3 · 📐 **16:9** · `vfx_3.png` (v2.1.17 예정)
지금은 피 튐 · 불꽃 · 전기가 **코드로 그린 점과 줄**이라 밋밋합니다. 그림으로 바꾸면 맞는 순간 훨씬 묵직해집니다. (그림이 오면 코드 입자 위에 얹음)
📎 같이 첨부할 그림 (이 순서로 2장):
 1. [`vfx1_existing.png`](refs/vfx1_existing.png) — 지금 게임 이펙트 (폭발 · 연기 · 불 · 피 얼룩 · 크기 · 화풍 기준)
 2. [`vfx2_existing.png`](refs/vfx2_existing.png) — 총구 섬광 · 탄착 이펙트
```
Match the art style of the attached images (they show the existing combat effects in this game: use the same pixel style, outline weight and gritty colors). Create ONE image containing exactly 9 separate combat hit effects arranged in a clean 3 by 3 grid with wide empty magenta space between them, each effect centered in its own cell and drawn as a single frozen frame at its peak, seen from the same slightly top-down isometric angle as a ground effect. Order, left to right, top to bottom: 1. a fan-shaped spray of dark red blood droplets flying to the right; 2. a large round puff of red blood mist with droplets; 3. a big irregular blood puddle splatter on the ground; 4. three thin streaks of blood splatter on the ground; 5. a bright electric blue spark burst with jagged lightning branches; 6. a star-shaped burst of orange and yellow metal sparks; 7. a green acid splash with droplets; 8. a ring-shaped dust puff of gray-brown debris; 9. a small cluster of flying bone and flesh chunks. Each effect about the same size, no characters, no weapons. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no grid lines, no shadow, no border. Do not use pink or magenta inside the effects.
```
✅ 확인할 것: 9개가 칸마다 따로 있고 서로 안 겹치는지 / 피가 **진한 붉은색**(주황 아님) / 배경이 마젠타 한 가지인지.
💾 처리 (제가): `tools/art/blobs.js` 로 9개 잘라 `vfx` 아트 등록 → 피 · 불꽃 · 전기 입자 위에 얹음.

---

## 83. 보스 체력바 틀 + 보스 배지 · 📐 **16:9** · `boss_ui.png` (v2.1.17 예정)
지금 보스 체력바는 보라색 네모 칸만 있는 기본 바입니다 (이름 글자만 위에). 보스 등장 연출(WARNING 띠)과 어울리는 금속 틀이 필요합니다.
📎 같이 첨부할 그림 (이 순서로 2장):
 1. [`shot_boss_bar.png`](refs/shot_boss_bar.png) — **지금 보스 체력바** (이 자리에 들어감)
 2. [`icons_ui2.png`](refs/icons_ui2.png) — 기존 UI 아이콘 (금속 · 녹 · 외곽선 화풍 기준)
```
Match the art style of the attached images (the second image shows the existing UI icons: use the same riveted dark metal, rust and thick dark outline style). Create ONE image containing exactly 3 separate game UI elements with wide empty magenta space between them, arranged in one vertical stack from top to bottom: 1. a very wide, thin boss health bar frame, about 10 times wider than tall, made of dark riveted iron with rust and scratches, spiked metal end caps on the left and right, a hollow dark empty slot in the middle where the health bar fill will show (the center slot must be filled with a flat solid #00FF00 green so it can be cut out), small warning chevrons on both end caps; 2. a round boss skull badge emblem, a gray skull with two crossed bones on a dark red riveted metal disc, about 100 pixels wide; 3. a small elite star badge, a single orange star on a dark riveted metal diamond plate, about 60 pixels wide. Front view, flat 2D, centered, no characters. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background everywhere except the green cut-out slot. Leave the bottom-right corner empty. No text, no numbers, no shadow, no border outside the elements. Do not use pink or magenta on the elements.
```
✅ 확인할 것: ① 틀 가운데가 **초록 한 가지**로 비어 있는지(체력 채움이 보일 자리) / 좌우 끝 장식이 대칭인지 / 글자가 안 들어갔는지.
💾 처리 (제가): 틀은 체력바 위에 씌우고(초록 구멍 → 투명), 배지는 보스 · 네임드 이름 앞에 붙임.

---

## 84. 캠프 NPC 초상화 6장 · 3×2 · 📐 **16:9** · `portraits.png` (v2.1.17 예정)
대화창에 NPC 얼굴이 없어 글자만 나옵니다. 지금 NPC 그림(작은 전신)을 그대로 얼굴 클로즈업으로 키웁니다 — **얼굴 · 옷 · 소품이 지금 그림과 같아야** 합니다.
📎 같이 첨부할 그림: [`npc_existing.png`](refs/npc_existing.png) — 위 줄 왼쪽부터 **암시장 상인 박씨 · 생존자 대장 한씨 · 의무병 이씨**, 아래 줄 **정비공 최씨 · 작전 장교 윤씨 · 창고 관리인 정씨**
```
Using the attached image as the exact character reference (six camp characters: top row left to right: a middle-aged black market dealer in a dark gray long coat and flat cap with pouches and a small green radio; an old white-bearded camp captain in a navy blue uniform and peaked cap with a rifle strap; a young female medic with short black hair in a pale gray coat with a red cross patch and a canvas bag; bottom row left to right: a mechanic in an orange coverall and cap holding a wrench; a young army operations officer in an olive uniform and green beret holding a paper map; an elderly storekeeper with glasses in a green puffer vest and gray beanie holding a clipboard), create ONE image with exactly 6 separate square portrait paintings arranged in a 3 by 2 grid with wide empty magenta space between them. Each portrait is a head-and-shoulders bust of the matching character from the reference, turned slightly toward the right, keeping the exact same face, hair, hat, clothes and props, in a perfect square frame filled with a dark muted olive-gray concrete wall background. Same size for all six, face in the upper middle of each square, a faint warm rim light from the left. Detailed dark pixel art, gritty post-apocalyptic style, the same pixel style as the reference. Solid flat #FF00FF magenta between the squares. Leave the bottom-right corner empty. No text, no numbers, no name labels, no border. Do not use pink or magenta on the characters.
```
✅ 확인할 것: 6명이 **지금 NPC와 같은 사람**으로 보이는지(모자 · 옷색 · 소품) / 정사각형 6개가 서로 안 붙었는지.
💾 처리 (제가): 6장을 잘라 대화창 · 말풍선 옆에 표시.

---

## 85. 타이틀 키아트 새로 (새 장비 입은 모습) · 📐 **16:9** · `key_art_new.png` · 가공 없음 (v2.1.17 예정 · **마지막에**)
지금 키아트는 옛 장비의 뒷모습입니다. 스토어 첫 화면에도 쓰이니 **지금 게임의 장비**(블랙선 전투복 · 건메탈 바이저 · 전설 소총 주황 빛)를 입은 모습으로 다시.
📎 같이 첨부할 그림 (이 순서로 2장):
 1. [`key_art.jpg`](refs/key_art.jpg) — 지금 키아트 (구도 · 분위기 기준)
 2. [`player_geared_closeup.png`](refs/player_geared_closeup.png) — 지금 게임 속 장비 입은 모습 (옷 · 헬멧 · 소총 색 기준)
```
Match the mood and composition of the first attached image (a lone survivor seen from behind, looking out over a ruined, burning Seoul skyline at dusk with the N Seoul Tower silhouette). Create a new wide cinematic key art of the same survivor, now wearing the gear shown in the second attached image: a charcoal-gray combat suit with thin yellow edge lines, a gunmetal-gray helmet with a dark visor with an orange glowing lower edge, and an assault rifle with a faint orange rarity glow. Three-quarter back view on a ruined rooftop in the left third of the frame, rifle held low, looking right toward the burning skyline, two small silhouettes of infected in the far streets below, thick smoke, orange fire glow against a cold teal-gray dusk sky, drifting embers. Painterly detailed pixel art, gritty post-apocalyptic style, cinematic lighting. Leave the right third of the sky area relatively calm so a game title can be placed there later. No text, no logo, no numbers, no border.
```
✅ 확인할 것: 장비가 첨부 2번과 같은지(회색 전투복 · 바이저) / 오른쪽 하늘에 글자 놓을 빈 곳이 있는지 / 글자 · 로고가 안 들어갔는지.
💾 처리 (제가): 타이틀 화면 · 스팀 캡슐(`docs/steam/capsules/`)을 새 그림으로 다시 만듦.

---

## 86. 날씨 · 공기 오버레이 3종 · 각각 📐 **16:9** · `fx_rain.png` · `fx_fog.png` · `fx_dust.png` (v2.1.17 예정)
지역마다 공기감을 다르게 (명동 먼지 · 한강 안개 · 여의도 방사능 비). 게임이 **밝게 겹치기(screen)** 로 화면 위에 깔 것이라 **배경은 순수 검정**입니다 (마젠타 아님 · 도구가 검정을 투명처럼 씀). 장마다 새 대화.
📎 같이 첨부할 그림: [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) — 지금 게임 화면 (색감 · 크기 기준)

### 86-1 · 비 · `fx_rain.png`
```
Create ONE image of falling rain to be overlaid on a dark isometric game scene: many thin, bright pale blue-white diagonal rain streaks of varied length and brightness falling at a steady angle about 20 degrees from vertical, denser in some areas and sparser in others, with a few tiny splash rings near the bottom. Pure solid black #000000 background everywhere (no gradients, no vignette), the streaks must be pixel-art style lines, softly glowing, evenly spread over the whole image so it can tile. Seamless tileable pattern: the left edge matches the right edge and the top edge matches the bottom edge. No characters, no scenery, no ground, no text, no border.
```

### 86-2 · 안개 · `fx_fog.png`
```
Create ONE image of drifting ground fog to be overlaid on a dark isometric game scene: several soft, wide, low banks of pale gray-white mist with feathered edges, thin wisps and gaps between the banks, brighter in the middle of each bank and fading to nothing at the edges, subtle painterly pixel-art texture, no hard shapes. Pure solid black #000000 background where there is no mist (no gradients, no vignette). Seamless tileable pattern: the left edge matches the right edge and the top edge matches the bottom edge. No characters, no scenery, no ground, no text, no border.
```

### 86-3 · 먼지 · 재 · `fx_dust.png`
```
Create ONE image of airborne dust, ash and a few glowing embers to be overlaid on a dark isometric game scene: hundreds of tiny drifting particles of different sizes, mostly dull gray-beige specks and thin flakes, with a small number of bright orange glowing ember dots, scattered fairly evenly across the whole image with slight clusters, some blurred (out of focus) and some sharp. Pixel-art style particles. Pure solid black #000000 background everywhere (no gradients, no vignette). Seamless tileable pattern: the left edge matches the right edge and the top edge matches the bottom edge. No characters, no scenery, no ground, no text, no border.
```
✅ 확인할 것: 배경이 **진짜 검정**인지(회색이면 안 됨) / 왼쪽-오른쪽, 위-아래 끝이 이어지는지(안 이어져도 제가 가장자리를 잘라 씁니다).
💾 처리 (제가): 화면 위에 천천히 흘러가게 깔고, 지역별로 켬 (명동 먼지 · 한강 안개 · 여의도 비). 설정에서 끌 수 있게.
