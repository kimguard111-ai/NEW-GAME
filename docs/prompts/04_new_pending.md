# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---

> **만드는 순서 (추천)**: ① 74 바닥 드랍 → ② 75 공단 간판 → ③ 76 무역센터 → ④ 78 아이콘 → ⑤ 77 위험 건물 바닥 → ⑥ 79 업적 아이콘 (Steam 앱 ID 가 나온 뒤에 써도 되니 가장 나중). 한 장씩 올려 주셔도 됩니다 (올린 것부터 등록).

## 74. 바닥에 놓인 드랍 9종 · `drops_ground.png` (3×3) · v2.0.115 예정

지금은 바닥에 떨어진 아이템 · 탄약 · 크레딧을 **UI 아이콘 그림**으로 그려서 "바닥에 놓인 느낌"이 약합니다. 바닥에 실제로 놓인 작은 물체 그림이 필요합니다 (아이콘보다 작고 · 쿼터뷰로 · 그림자 없이).
📐 **16:9** · 🎨 배경 마젠타 · 📎 스크린샷 1장(드랍이 보이는 것) + 기존 `icons_items.png` 1장 · 글자 없음

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 스크린샷: ![](refs/shot_drops.png)  → [`shot_drops.png`](refs/shot_drops.png)
- 기존 아이콘 시트: [`icons_items.png`](refs/icons_items.png)
- 그림체 기준(키 아트): [`key_art.jpg`](refs/key_art.jpg)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate SMALL objects lying on the ground, each centered in its own equal cell with wide empty space between them, each seen from the same isometric view as the game (camera about 35 degrees above, as if the object just dropped on the floor), each object only about 0.2 to 0.4 meters in size, so keep the silhouettes compact and chunky. In order, left to right, top to bottom: a small olive cardboard box of pistol rounds with a few brass bullets spilled beside it; two rifle magazines lying side by side with a few loose rifle cartridges; a loose pile of red shotgun shells; a long narrow wooden box of sniper rounds with the lid slightly open; a thin stack of worn green banknotes tied with a rubber band; a small white first-aid kit with a red cross, lying flat; a tiny scatter of pill blister packs and one medical injector; a messy handful of scrap metal, screws and gears; a small dark hard case for weapon parts with metal clasps. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No cast shadows, no ground, no hands, no text, no numbers, no logos.
```
(받으면 `art_raw/new/` 에 `drops_ground.png` 로 올려 주세요. 탄약 4종 · 크레딧 · 응급 키트 · 알약 · 고철 · 부품 상자로 등록하고, 바닥 드랍이 UI 아이콘 대신 이 그림을 쓰게 합니다.)

## 75. 남동공단 간판 빈 판 · 2장 · `sign_wide3.png` · `sign_tall3.png` · v2.0.113 예정

남동공단(공장 지대)은 네온 간판이 어울리지 않아 코드가 **네온 없는 판**만 쓰도록 했는데, 그러면 종류가 모자랍니다. **불이 안 들어오는 페인트 · 철판 · 법랑 판**을 더 만들어 주세요 (글자는 코드가 얹으니 판에는 글자가 없어야 합니다). 판 면은 글자가 잘 읽히도록 **한 가지 톤으로 고르게** 부탁드립니다.
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `assets/signs/sign_wide.png` 첨부 · 글자 없음

### 75-1 · 가로 간판 빈 판 5종 · `sign_wide3.png`

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 기존 가로 간판 시트: [`sign_wide.png`](refs/sign_wide.png)
- 그림체 기준: [`key_art.jpg`](refs/key_art.jpg)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK horizontal industrial shop sign boards stacked vertically, separated by thin horizontal solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a long rectangular sign about 5 times wider than tall, filling the width of its row, with absolutely NO text, NO letters, NO symbols and NO logos, and NO glowing parts (everything unlit and matte). The face of each board is one even flat color so that text can be added later. From top to bottom: 1) a dull cream-white enamel plate with a thin dark blue border and a few chips of missing enamel; 2) a faded dark green painted steel panel with bolt heads at the corners and light rust streaks; 3) a bare galvanized corrugated tin sign with a riveted frame; 4) a flat charcoal-black steel plate with a worn yellow safety stripe along the bottom edge; 5) a sun-bleached pale blue wooden board with peeling paint and visible wood grain. Evenly lit, no cast shadows, no people, no objects, no text.
```

### 75-2 · 세로 간판 빈 판 5종 · `sign_tall3.png`

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 기존 간판 시트: [`sign_wide.png`](refs/sign_wide.png) (75-1 과 같은 것)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK vertical industrial sign boards side by side, separated by thin vertical solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a tall narrow sign about 3 times taller than wide, with absolutely NO text, NO letters, NO symbols, and NO glowing parts (everything unlit and matte). The face of each board is one even flat color so that text can be added later. From left to right: 1) a cream enamel plate with a dark blue border and a corner chip; 2) a faded dark green steel panel with bolt heads and rust streaks; 3) a galvanized corrugated tin strip with rivets; 4) a charcoal steel plate with a worn yellow-black hazard border; 5) a pale blue painted wooden plank with peeling paint. Evenly lit, no cast shadows, no people, no objects, no text.
```
(받으면 `art_raw/new/` 에 `sign_wide3.png` · `sign_tall3.png` 로 올려 주세요. 판마다 글자색 · 높이는 제가 맞춰 등록하고, 공단 지역은 이 판들을 우선 쓰도록 합니다.)

## 76. 무너진 무역센터 다시 그리기 · `coex.png` (1:1) · v2.0.114 예정

지금 그림은 **받침 발판의 기울기가 게임 바닥보다 가팔라서** 세로를 24% 줄여 맞춰 놓은 상태입니다. 같은 건물을 **정확한 쿼터뷰 발판 위에** 다시 그려 주세요. 건물 모양 · 분위기는 지금 그림과 같게 (유리 돔 아트리움 · 붉은 전광판 · 모래주머니 · 투광등 · 바리케이드).
📐 **1:1** · 🎨 배경 마젠타 · 📎 **지금의 `assets/coex.png`** + 스크린샷 1장 · 글자 없음

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 지금의 무너진 무역센터: [`coex.png`](refs/coex.png)
- 그림체 기준: [`key_art.jpg`](refs/key_art.jpg)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Redraw the attached collapsed trade center mall landmark, keeping the same building, glass dome atrium, dead red billboard screens, sandbags, searchlights and barricades, but with a STRICT isometric 2:1 base. The building stands on one flat square concrete platform seen as a perfect diamond: every platform edge must run at exactly 2 pixels across for every 1 pixel down (about 26.5 degrees from horizontal), the left and right corners of the diamond touch the left and right edges of the image, and the bottom corner of the platform slab touches the bottom center of the image with NO empty margin below it. The platform is a thin slab (its side thickness about 4 percent of the image height). Square 1:1 image. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no logos, no cast shadow on the ground, no ground around the platform.
```
(받으면 `art_raw/new/coex.png` 로 올려 주세요. 등록하면서 지금의 세로 줄임 보정을 없앱니다. **같은 방식으로 다른 랜드마크도 쓰고 싶으시면 말씀해 주세요** — 63빌딩만 7% 정도 어긋나 있습니다.)

## 77. 위험 건물 내부 바닥 6종 · `tex_dg_floor.png` (3×2) · v2.0.118 예정

위험 건물(E키로 들어가는 넓은 내부)은 지금 **연구소 바닥을 빌려** 쓰고 있어서 어느 지역에서든 같은 바닥입니다. 건물 종류에 맞는 바닥 6종이 필요합니다. 위에서 정면으로 본 **이음매 없이 이어지는 정사각 질감**이고, 캐릭터가 위에 올라가므로 **대비는 낮게** 부탁드립니다.
📐 **16:9** · 🎨 배경(칸 사이 틈) 마젠타 · 📎 스크린샷 1장(위험 건물 내부) + 기존 `tex_ground_*.png` 1장 · 글자 없음

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 위험 건물 내부 스크린샷: [`shot_dg_interior.png`](refs/shot_dg_interior.png)
- 기존 바닥 질감 시트: [`tex_ground_seoul.png`](refs/tex_ground_seoul.png)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate SQUARE floor texture panels for the insides of ruined buildings, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right, top to bottom: 1) scuffed grey office carpet tiles with a few dark stains and a torn corner; 2) cracked beige linoleum of a hospital corridor with faint green line marks; 3) dirty white and grey mall floor tiles with grime in the joints; 4) stained concrete warehouse floor with oil patches and yellow-black hazard paint worn away at the edges; 5) rusted perforated steel plates of a factory floor with bolts; 6) warped dark wood plank floor of an old restaurant with missing boards showing dark gaps. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```
(받으면 `art_raw/new/tex_dg_floor.png` 로 올려 주세요. 위험 건물 종류별로 바닥을 섞어 쓰도록 등록합니다. 벽 질감은 지금 것으로 충분한지 먼저 보고 필요하면 따로 부탁드리겠습니다.)

## 78. 남은 UI 아이콘 6종 · `icons_ui4.png` (3×2) · v2.0.117 예정

아직 **코드로 그린 아이콘**이 6개 남아 있습니다 (잠금 해제 · 확성기 · 손 · TV · 플라스크 · 물음표). 작게(30~50px) 보이므로 굵은 실루엣 · 한 물체만 · 칸 가운데로 부탁드립니다. (`icons_ui1~3.png` 와 같은 방식 · 17절 규칙)
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `icons_ui2.png` 1장 · 글자 없음

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 기존 UI 아이콘 시트: [`icons_ui2.png`](refs/icons_ui2.png)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate UI icons, each ONE bold chunky object centered in its own equal cell with wide empty space between them, drawn as a front-facing icon with a thick dark outline and simple shading, readable at 40 pixels. In order, left to right, top to bottom: an open padlock; an old handheld megaphone; an open hand palm facing forward; a small old cathode-ray television set with an antenna; a round-bottom chemistry flask with a bubbling green liquid; a large bold question mark. Detailed dark pixel art, desaturated colors with warm orange highlights, same style as the attached icon sheet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text other than the question mark symbol, no numbers, no logos, no ground, no shadow.
```
(받으면 `art_raw/new/icons_ui4.png` 로 올려 주세요. 6개 모두 코드 아이콘 대신 그림으로 바뀝니다.)

## 79. Steam 업적 아이콘 18종 · 3장 (3×2 × 3) · `ach_1.png` `ach_2.png` `ach_3.png` · 출시 준비

업적 18개(`docs/STEAM_ACHIEVEMENTS.md`)의 아이콘입니다. Steam 이 256×256 으로 쓰므로 **둥근 메달 안에 굵은 한 물체**로 부탁드립니다. 미달성(회색)은 제가 자동으로 만듭니다.
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `icons_ui2.png` 1장 · 글자 없음 (숫자 40 하나만 예외)

### 79-1 · 업적 아이콘 6종 · `ach_1.png` (3×2)

**📎 같이 첨부할 그림** (눌러서 저장 → Gemini 에 올리기)
- 기존 UI 아이콘 시트: [`icons_ui2.png`](refs/icons_ui2.png)
- 그림체 기준: [`key_art.jpg`](refs/key_art.jpg) (79-2 · 79-3 도 같은 첨부)

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate achievement badge icons, each ONE bold emblem centered inside its own round medallion in its own equal cell, with wide empty space between cells, front-facing, thick dark outline, readable at 64 pixels. In order, left to right, top to bottom: a worn survivor badge with a small door emblem; a dog tag and a ration crate together; an open old notebook with a pencil; a ruined Seoul skyline silhouette at dusk; a rusted suspension bridge arch over dark water; a bold gold laurel wreath around the number 40. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers (except the number 40 where stated), no logos, no ground, no shadow.
```
### 79-2 · 업적 아이콘 6종 · `ach_2.png` (3×2)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate achievement badge icons, each ONE bold emblem centered inside its own round medallion in its own equal cell, with wide empty space between cells, front-facing, thick dark outline, readable at 64 pixels. In order, left to right, top to bottom: a glowing gold rifle on a dark cloth; a mythic weapon with a purple-white aura; a brass key resting on a locked metal chest; a torn flag planted on a rubble pile; a laboratory flask and a descending stairway; a radio tower on a rooftop at night. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers (except the number 40 where stated), no logos, no ground, no shadow.
```
### 79-3 · 업적 아이콘 6종 · `ach_3.png` (3×2)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate achievement badge icons, each ONE bold emblem centered inside its own round medallion in its own equal cell, with wide empty space between cells, front-facing, thick dark outline, readable at 64 pixels. In order, left to right, top to bottom: a stack of skulls; a chain of glowing combo links; a skull with a crosshair on its head; twelve small gun attachments arranged in a circle; a heavy anvil with sparks; a campfire inside a small bunker room. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers (except the number 40 where stated), no logos, no ground, no shadow.
```
(받으면 `art_raw/new/` 에 `ach_1.png` · `ach_2.png` · `ach_3.png` 로 올려 주세요. 칸마다 256×256 으로 잘라 `docs/steam/achievements/` 에 두고, Steamworks 에 올릴 수 있게 정리합니다.)
