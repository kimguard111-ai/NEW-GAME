# 프롬프트 · 소품 · 건물 · 바닥 · 칸막이 · 지역 특색 · 던전

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

---

## 8. 랜드마크 (건물마다 1장)
📎 콘셉트 아트 · 결과 코드는 `js/assets.js`의 **`landmarks`** 안에 (sprites 아님)

### 8-1. 무너진 명동성당 · 🔧 **cathedral** · 정사각형
```
Match the art style of the attached concept image. Create ONE image of a single ruined red-brick gothic cathedral (Myeongdong Cathedral in Seoul) with a tall pointed bell tower and a cross, part of the roof collapsed, broken stained glass windows, rubble at the base, a few candles glowing warm. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no street, no ground, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 8-2. 보신각 · 🔧 **bosingak** · 정사각형
```
Match the art style of the attached concept image. Create ONE image of a single traditional Korean bell pavilion (Bosingak in Seoul) on a stone platform: red wooden pillars, a curved dark gray tiled roof with upturned eaves, a large bronze bell hanging inside, weathered and dusty, raider graffiti and scrap barricades around the base. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no street, no ground, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 8-3. 버려진 용산 기지 · 🔧 **base** · 정사각형
```
Match the art style of the attached concept image. Create ONE image of a single abandoned military base compound: a concrete bunker, sandbag walls, a rusty abandoned tank, a small watchtower with a searchlight, barbed wire, military crates. The compound stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the compound: no street, no ground outside it, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 8-4. 63빌딩 잔해 · 🔧 **tower63** · **세로로 긴 이미지 (9:16)**
```
Match the art style of the attached concept image. Create ONE tall vertical image of a single ruined golden glass skyscraper (the 63 Building in Seoul): tall tower with golden reflective glass, the top floors broken and collapsed, some windows glowing, green radioactive haze at the base. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no street, no ground, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 8-5. 무너진 코엑스 (강남) · 🔧 **coex** · 정사각형 · ⚠ 분홍 전광판 때문에 **초록 배경**
```
Match the art style of the attached concept image. Create ONE image of a single ruined modern convention center and mall (COEX in Gangnam, Seoul): a wide low building with a large cracked glass atrium dome, a huge broken outdoor LED screen flickering red, collapsed entrance canopy, black military barricades and floodlights of a private army camp at the entrance. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no street, no ground, no people, no shadow, no text, no letters on the screen. Solid flat #00FF00 green background. Leave the bottom-right corner empty. Do not use bright green on the building.
```

### 8-6. 롯데월드타워 잔해 (잠실) · 🔧 **lotte** · **세로로 아주 긴 이미지 (9:16)**
```
Match the art style of the attached concept image. Create ONE tall vertical image of a single ruined supertall skyscraper (Lotte World Tower in Jamsil, Seoul): a slender tapering pale gray glass tower, the very top spire broken off, a blinking red aviation light on the broken top, dark organic mutant growths and vines creeping up from the base, a faint cold blue glow in some windows. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no street, no ground, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. Do not use pink or magenta on the building.
```

---

## 10. 타이틀 키아트 (1장) · 가공 없음 · **가로 16:9**
📎 콘셉트 아트 · 저장: `assets/title.png` → `js/assets.js`의 `title: null`을 `title: 'title.png'`로 바꾸기
> 게임 제목·메뉴는 게임이 위에 올리므로 **글자 없이**, 화면 **가운데 위쪽과 아래쪽을 비워** 두세요.
```
Match the art style of the attached concept image. Create ONE wide 16:9 cinematic key art image for a post-apocalyptic action RPG set in Seoul in the year 2049. A lone survivor with a backpack and a rifle stands on a broken rooftop on the left third of the image, seen from behind, looking over the ruined Seoul skyline at night: the broken N Seoul Tower on a dark hill, collapsed skyscrapers, a ruined glass supertall tower on the far horizon with a blinking red light, scattered fires and a few flickering Korean neon signs in the streets below, falling ash, a faint green radioactive glow near the river. Moody dark blue night sky with warm orange firelight. Keep the upper center and the bottom area darker and empty for the game title and menu. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no logo, no watermark, no border.
```

---

## 12. 소품 · 맵 꾸미기 (v1.18) · 한 장에 여러 개 (격자)

지금 거리·캠프의 소품은 전부 코드로 그린 도형입니다. 아래 6장을 만들면 **등록한 것부터 그림으로 바뀝니다** (없는 건 지금 그대로).
불빛·불꽃·경광등·연기는 게임이 그림 위에 계속 얹으므로 **그림에는 켜진 불·불꽃을 그리지 않습니다.**

| 장 | 🔧 도구 이름 | 격자 | 파일 이름 | 들어가는 곳 |
|---|---|---|---|---|
| 12-1 | **v1.18 거리 소품 9종** | 3×3 | `props_street.png` | 가로등 · 나무 · 죽은 나무 · 쓰레기봉투 · 고깔 · 드럼통 · 소화전 · 벤치 · 신호등 |
| 12-2 | **v1.18 차량 6종** | 3×2 | `props_vehicle.png` | 길 위 폐차 3종 · 경찰차 · 버스 · 불탄 차 |
| 12-3 | **v1.18 맵 오브젝트 9종** | 3×3 | `props_object.png` | 뒤질 곳 4종 · 금고 · 보급 상자 · 발전기 · 변이 둥지 · 지뢰 |
| 12-4 | **v1.18 캠프 소품 9종** | 3×3 | `props_camp.png` | 천막 · 의무 천막 · 상자 더미 · 작업대 · 작전 탁자 · 무전기 · 모닥불 · 컨테이너 · 모래주머니 |
| 12-5 | **v1.18 잔해·옥상 장식 9종** | 3×3 | `props_deco.png` | 잔해 더미 · 콘크리트 판 · 옥상 물탱크·실외기·안테나 · 타이어 · 쇼핑카트 · 쓰레기 |
| 12-6 | **v1.22 서울 거리 소품 6종** | 3×2 | `props_seoul.png` | 전봇대 · 버스 정류장 · 포장마차 · 배달 오토바이 · 지하철 입구 · 옥상 교회 십자가 |

**순서**: 회색 상자 → Gemini (📎 콘셉트 아트 첨부) → 결과를 `art_raw/new/`에 위 파일 이름으로 올리기 → 끝 (가공·등록은 제가 합니다).
직접 할 때: 도구에서 🔧 이름 선택 → 그림 끌어다 놓기 → **PNG 다운로드**를 `assets/`에 → 도구 아래 코드를 `js/assets.js`의 **`props`** 안에 붙여넣기.

**격자 규칙 (중요)**: 도구는 그림을 **격자 칸으로 똑같이 나눠** 칸마다 물건 하나를 꺼냅니다. 순서는 **왼쪽 위 → 오른쪽 → 다음 줄**이고, 물건마다 칸 가운데에 두고 **바닥에 닿는 부분이 칸 아래쪽**에 오게 합니다. 칸이 비거나 두 물건이 붙으면 그 칸만 빠집니다 (도구가 알려 줌).
크기는 상관없습니다 — 게임이 `js/assets.js`의 `propFit`(화면 가로 px)에 맞춰 줄입니다.

### 12-1. 거리 소품 9종 · 🔧 **v1.18 거리 소품 9종 (3×3)** · `props_street.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street props from a ruined post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them, every prop standing upright with its base at the bottom of its cell. In order, left to right, top to bottom: 1) a tall broken Korean street lamp, curved metal pole with the lamp head arching to the right, lamp OFF (dark glass); 2) a small leafy roadside ginkgo tree in a square tree pit; 3) a dead leafless tree with bare twisted branches; 4) a pile of three tied black garbage bags with some scattered paper; 5) an orange traffic cone with white stripes on a square base; 6) a rusty open-top steel oil drum used as a fire barrel, NO fire, NO flames; 7) a red Korean fire hydrant; 8) a weathered wooden park bench with a black metal frame, the long side running diagonally toward the bottom-right; 9) a traffic light pole with a horizontal arm reaching to the LEFT holding a dark three-light signal box, all lights OFF. All props in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, same scale (the lamp and traffic light are the tallest). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no street, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the props.
```

### 12-2. 차량 6종 · 🔧 **v1.18 차량 6종 (3×2)** · `props_vehicle.png`
📎 콘셉트 아트 · ⚠ **모든 차가 같은 방향**(앞이 오른쪽 아래)이어야 합니다. 반대 차선은 게임이 뒤집어 씁니다.
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate abandoned vehicles from a ruined post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them. EVERY vehicle points the SAME way: parked diagonally with its FRONT toward the BOTTOM-RIGHT of the image (isometric view, the long side of the vehicle runs from top-left to bottom-right), wheels on the ground at the bottom of the cell. In order, left to right, top to bottom: 1) a dusty gray Korean compact sedan with a cracked windshield and a flat tire; 2) a rusty dark green SUV with a dented door; 3) a faded red hatchback with broken side windows and rust patches; 4) an abandoned white Korean police car with a dark blue stripe and a roof light bar (lights OFF); 5) a long green Seoul city bus, windows partly broken, doors open (this one is much longer than the cars); 6) a completely burnt-out black car shell, charred and rusted, no fire. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale (the bus is about 3 times longer than a car). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no road, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the vehicles.
```

### 12-3. 맵 오브젝트 9종 · 🔧 **v1.18 맵 오브젝트 9종 (3×3)** · `props_object.png`
📎 콘셉트 아트 · 뒤질 곳(1~4)은 뒤지고 나면 게임이 어둡게 만듭니다
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects for a post-apocalyptic looting game, each centered in its own equal cell with wide empty space between them, every object resting on its base at the bottom of its cell. In order, left to right, top to bottom: 1) a dark green metal garbage dumpster with a half-open lid; 2) a tall olive-green military storage locker with stenciled markings; 3) a white sealed laboratory equipment case with a blue stripe and a small keypad; 4) a dusty abandoned canvas backpack lying on its side; 5) a heavy steel wall safe on the floor with a round combination dial, door closed; 6) an olive military supply airdrop crate with white markings and a collapsed parachute bundle on top; 7) a yellow portable diesel generator with a fuel can beside it; 8) a large pulsing mutant flesh nest: a dark red organic mound with veins, small glowing yellow egg sacs and short tentacles spreading on the ground; 9) a small round olive anti-personnel landmine with a tiny sensor on top. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale (the nest is the largest, the landmine the smallest). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the objects.
```

### 12-4. 캠프 소품 9종 · 🔧 **v1.18 캠프 소품 9종 (3×3)** · `props_camp.png`
📎 콘셉트 아트 · 모닥불은 **장작과 돌만** (불꽃은 게임이 그림)
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate props for a survivor camp inside a ruined Seoul subway plaza, each centered in its own equal cell with wide empty space between them, every prop resting on its base at the bottom of its cell. In order, left to right, top to bottom: 1) a worn olive-green canvas A-frame tent with an open flap; 2) a white medical A-frame tent with a big red cross on the side; 3) a stack of wooden supply crates with a small green military box on top; 4) a mechanic's workbench made of steel with tools, a vise and scrap parts; 5) a wooden operations table with a paper map of Seoul and a small unlit lantern; 6) a field radio set on a crate with a tall thin antenna mast and guy wires; 7) a campfire ring of gray stones with crossed charred logs, NO fire, NO flames; 8) a rusty blue shipping container with doors closed; 9) a short wall of stacked tan sandbags, three layers high, with a strand of barbed wire on top. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale (the shipping container and tents are the largest). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no people, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the props.
```

### 12-5. 잔해·옥상 장식 9종 · 🔧 **v1.18 잔해·옥상 장식 9종 (3×3)** · `props_deco.png`
📎 콘셉트 아트 · 1·2·3·7·9는 잔해 바닥에 흩어 놓고, 4·5·6은 건물 옥상에 올라갑니다
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate debris and rooftop props from a ruined post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them, every prop resting on its base at the bottom of its cell. In order, left to right, top to bottom: 1) a low wide pile of broken concrete chunks and bricks with bent rusty rebar sticking out; 2) a smaller rubble pile of gray concrete pieces and dust; 3) a large cracked slab of concrete floor tilted at an angle with rebar edges; 4) a round blue rooftop water tank on a small steel stand; 5) a gray rooftop air conditioner outdoor unit with a fan grille; 6) a thin rooftop TV antenna mast with crossbars; 7) a stack of four old car tires; 8) an abandoned rusty shopping cart tipped slightly; 9) a scattered heap of trash: broken boxes, plastic crates and newspapers. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the props.
```

### 12-6. 서울 거리 소품 6종 · 🔧 **v1.22 서울 거리 소품 6종 (3×2)** · `props_seoul.png`
📎 콘셉트 아트 · 게임이 계속 코드로 얹는 것: **전봇대 사이 전선**, **지하철 역 이름·노선 번호 기둥**, **십자가 빨간 불빛** → 그림에는 전선·글씨·켜진 불을 넣지 않습니다
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate street props that make a ruined post-apocalyptic city feel like SEOUL, KOREA, each centered in its own equal cell with wide empty space between them, every prop standing upright with its base at the bottom of its cell. In order, left to right, top to bottom: 1) a tall gray concrete Korean utility pole with two short crossbars near the top, white ceramic insulators, a small gray cylindrical transformer box hanging on one side, and a yellow-and-black warning band near the bottom, NO wires hanging off it; 2) a Seoul city bus stop shelter: thin steel posts, a glass back panel with cracks, a curved green roof, a narrow bench, and a small blank blue sign panel on a post (no letters), the long side running diagonally toward the bottom-right; 3) an abandoned Korean street food tent bar (pojangmacha): an orange-red plastic tarp tent over a metal frame, a rolled-up front flap, a small counter, and a few stacked red plastic stools beside it; 4) a Korean food delivery motor scooter standing on its kickstand, with a square insulated delivery box on the back, dusty and scratched; 5) a Seoul subway station stair entrance: low concrete walls with steps going DOWN into darkness, covered by a curved glass-and-steel canopy, open at the front, NO sign pillar, NO letters; 6) a small rooftop church cross: a slim metal pole holding a plain cross made of red neon tubes, the neon OFF (dark red glass), no glow. All props in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale (the utility pole is the tallest, about 3 times a person; the subway entrance and food tent are the widest). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no street, no people, no wires, no text, no letters, no numbers, no grid lines, no border. Do not use pink or magenta on the props.
```

> v1.21부터 사람이 실제 비율(약 1.75m)로 작아졌습니다. 12-2 차량을 이미 만들었다면 그대로 써도 게임이 승용차 2칸 · 버스 5칸 크기로 맞춥니다. 새로 만든다면 프롬프트의 "the bus is about 3 times longer than a car"를 **"about 2.5 times longer"**로 바꾸면 더 정확합니다.

> 소품이 너무 크거나 작게 보이면 `js/assets.js`의 `propFit`에서 그 키의 `w`(화면 가로 px)만 바꾸면 됩니다. 땅에서 떠 보이면 `y`를 키우세요.

---

## 13. 건물 외벽 · 옥상 질감 (v1.19) · 한 장에 여러 개 (격자)

건물은 매 출격마다 크기·높이가 달라서 **통째 그림이 아니라 "질감"**을 씁니다. 게임이 건물 상자의 벽·옥상 면에 그림을 **기울여 붙이고, 층마다 반복**합니다 (1층은 상가 질감). 같은 블록의 건물은 같은 외벽을 씁니다.
- 외벽 한 칸 = **건물 한 칸 너비 × 한 층 높이를 정면에서 본 평면 그림** (원근·기울임 없음). 가로:세로 = **8:9** (거의 정사각형, 세로가 조금 김)
- 반복해서 이어 붙이므로 **위·아래·좌·우 끝이 자연스럽게 이어져야** 합니다 (가장자리에 테두리·그림자 금지)
- 명암(남쪽 면은 어둡게)·건물마다 밝기 차이는 게임이 넣으므로 **고르게 밝게** 그립니다

| 지역 | 쓰는 외벽 |
|---|---|
| 명동 · 종로 · 잠실 | 벽돌 · 아파트 (· 사무실 · 불탄 벽) |
| 용산 · 여의도 | 사무실 · 불탄 벽 · 유리 |
| 강남 | 유리 (고층은 항상) · 사무실 |
지역별 후보는 `js/assets.js`의 `texZones`에서 바꿀 수 있습니다.

### 13-1. 외벽 질감 6종 · 🔧 **v1.19 건물 외벽 질감 6종 (3×2)** · `tex_facade.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate flat building facade texture tiles for a post-apocalyptic Seoul, each tile a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth), each tile a solid filled rectangle slightly taller than wide (width to height ratio 8:9), placed in its own equal cell with wide empty space between tiles. Each tile shows exactly ONE story of ONE narrow section of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline around the tile. In order, left to right, top to bottom: 1) a beige weathered Korean apartment wall with two windows, small balcony railing, stains and cracks, one window faintly lit warm orange; 2) a dark red brick wall with two old windows with metal frames, one window boarded up; 3) a gray concrete office wall with a horizontal ribbon window, dirty glass, one dim fluorescent light inside; 4) a dark blue glass curtain wall of a skyscraper with thin metal mullions, a few cracked panes reflecting faint light; 5) a burnt soot-blackened concrete wall with two shattered empty window holes and scorch marks; 6) a ground floor storefront: a closed rusty metal roll-down shutter with graffiti and a blank dark sign band above it (no letters). Evenly lit, no shadows on the tiles, no sky, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no grid lines between tiles. Do not use pink or magenta inside the tiles.
```

### 13-2. 옥상 질감 3종 · 🔧 **v1.19 옥상 질감 3종 (3×1)** · `tex_roof.png`
📎 콘셉트 아트 · 하나가 옥상 4×4칸에 걸쳐 펼쳐지므로 무늬가 크고 고르게
```
Match the art style of the attached concept image. Create ONE image with 3 separate square flat rooftop floor textures side by side for a post-apocalyptic Seoul, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic, no perspective), placed in its own equal cell with wide empty space between them. Each texture must tile seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. From left to right: 1) a weathered gray concrete roof slab with expansion joints, cracks, water stains and a little moss; 2) a light brown gravel roof with scattered small stones, a few puddle marks and debris; 3) a dark patched tar waterproofing roof with seams, bubbles and old repair patches. Evenly lit, no shadows, no objects, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no grid lines between tiles. Do not use pink or magenta inside the tiles.
```

> 이음매가 보이면: 해당 칸만 "seamless tileable texture, edges match exactly" 를 강조해 다시 생성하세요. 창문이 너무 크면 "smaller windows, more wall" 을 덧붙이세요.

---

## 14. 건물 내부 꾸미기 (v1.25) · 한 장에 여러 개 (격자)

들어갈 수 있는 상가 12종(편의점 · 약국 · 마트 · 서점 · 전자상가 · 카페 · 분식집 · 은행 · 병원 · 파출소 · PC방 · 세탁소)의 실내입니다.
아래 3장을 `art_raw/new/`에 올리면 **등록한 것부터 바로 그림으로 바뀝니다** (없는 건 지금 코드 그림 그대로).

| 장 | 🔧 도구 이름 | 격자 | 파일 이름 | 들어가는 곳 |
|---|---|---|---|---|
| 14-1 | **v1.25 실내 소품 9종 — 상가** | 3×3 | `props_interior1.png` | 상가마다 진열대·탁자 (한 칸짜리, 줄지어 반복) |
| 14-2 | **v1.25 실내 소품 9종 — 창구·상자·장식** | 3×3 | `props_interior2.png` | 은행·병원·파출소 창구 · 보급 상자(닫힘/열림) · 바닥 장식 4종 |
| 14-3 | **v1.25 실내 바닥 질감 6종** | 3×2 | `tex_floor.png` | 상가 바닥 (2×2칸에 한 장을 펼침) |

- 진열대·창구는 **게임이 한 칸에 하나씩 줄지어 놓습니다** → 한 칸(약 1.6m) 크기의 **한 단위**만 그리면 됩니다. 길게 이어 그리지 마세요.
- **긴 쪽이 왼쪽 위 → 오른쪽 아래**로 놓이게 (벤치·정류장과 같은 방향). 반대 방향 줄은 게임이 뒤집어 씁니다.
- 넘어진 의자 · 상자 · 잔해 · 병원 침대는 **장식**: 그림이 있을 때만 바닥에 드물게 흩어 놓고, 부딪히지 않습니다.
- 어느 상가에 어느 그림이 들어가는지는 `js/assets.js`의 `shopArt`에서 바꿀 수 있습니다.

### 14-1. 상가 소품 9종 · 🔧 **v1.25 실내 소품 9종 — 상가 (3×3)** · `props_interior1.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate interior furniture pieces from abandoned shops in post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them, every piece standing on its base at the bottom of its cell. Each piece is ONE short unit about as wide as a person is tall, with its long side running diagonally toward the bottom-right. In order, left to right, top to bottom: 1) a Korean convenience store snack shelf, metal, half-empty with colorful chip bags and ramen cups, some fallen; 2) a white pharmacy shelf with small medicine boxes and bottles, mostly looted; 3) a wooden bookstore bookshelf with dusty books, some fallen; 4) an electronics store display shelf with old TVs, phones and boxes, glass cracked; 5) a supermarket refrigerated drink cooler with a glass door, dark and dirty, a few bottles inside; 6) a small round cafe table with two wooden chairs; 7) a stainless steel Korean snack-bar (bunsik) table with two round stools; 8) a white front-loading washing machine from a laundromat, dirty; 9) a PC-bang gaming desk with a dark monitor, keyboard and a reclining gaming chair. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no floor, no walls, no people, no text, no letters, no logos, no numbers, no grid lines, no border. Do not use pink or magenta on the objects.
```

### 14-2. 창구 · 상자 · 장식 9종 · 🔧 **v1.25 실내 소품 9종 — 창구·상자·장식 (3×3)** · `props_interior2.png`
📎 콘셉트 아트 · 5번(열린 상자)은 4번과 **같은 상자**가 뚜껑이 열리고 비어 있는 모습
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate interior objects from abandoned buildings in post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them, every object resting on its base at the bottom of its cell. Counters (1 to 3) are ONE short unit about as wide as a person is tall, with the long side running diagonally toward the bottom-right. In order, left to right, top to bottom: 1) a Korean bank teller counter segment with a cracked glass partition on top; 2) a white hospital reception counter segment with scattered papers and a dark monitor; 3) a gray Korean police station desk with a dark monitor, files and a desk lamp (off); 4) a closed olive military supply crate with a latch and stenciled marks; 5) the SAME crate but open and empty, lid leaning on its side; 6) a fallen wooden chair lying on its side; 7) a small stack of three dusty cardboard boxes, one torn; 8) a flat patch of fallen ceiling tiles, broken plaster and scattered papers on the floor (very low); 9) an old hospital bed with a stained mattress and metal rails. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no floor, no walls, no people, no text, no letters, no logos, no numbers, no grid lines, no border. Do not use pink or magenta on the objects.
```

### 14-3. 실내 바닥 질감 6종 · 🔧 **v1.25 실내 바닥 질감 6종 (3×2)** · `tex_floor.png`
📎 콘셉트 아트 · 한 장이 바닥 2×2칸에 펼쳐지므로 무늬가 너무 크지 않게
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate square indoor floor textures for abandoned shops in post-apocalyptic Seoul, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic, no perspective), placed in its own equal cell with wide empty space between them. Each texture must tile seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. In order, left to right, top to bottom: 1) dirty white square ceramic floor tiles of a convenience store, a few cracked tiles and dust; 2) worn brown wooden floorboards of a cafe, scratches and stains; 3) faded green hospital linoleum with scuffs and a few tears; 4) dark gray stained carpet of a PC bang with a subtle pattern; 5) polished beige stone tiles of a bank lobby, cracked and dusty; 6) bare gray concrete floor with oil stains and cracks. Evenly lit, no shadows, no objects, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no grid lines between tiles. Do not use pink or magenta inside the tiles.
```

> 소품이 칸보다 커서 겹치면 `js/assets.js`의 `propFit`에서 그 키의 `w`를 줄이세요 (기본 34).

---

## 15. 외벽 다양화 (v1.31.1) · 한 장에 여러 개 (격자)

건물 외벽은 **한 칸(약 1.6m) × 한 층(2.7m)** 크기의 그림을 층마다 쌓아 붙입니다. 그래서 그림 하나는 **세로로 긴 직사각형 (가로:세로 ≈ 3:5)** 이어야 합니다 (정사각형으로 만들면 옆으로 눌려 보임).
- 15-1 **1층 상가 9종**: 일반 건물 1층에 칸·면마다 다른 가게가 들어감 → 거리가 가게들로 이어져 보임
- 15-2 **위층 외벽 9종**: 지역마다 섞여 쓰임 (명동 상가 간판틀 · 종로 타일·빌라 · 용산 군 시설 · 여의도 석재 · 잠실 복도식 아파트 …)
- 15-3·15-4 **들어갈 수 있는 상가 12종의 가게 앞모습**: 그 상가 외벽 1층 (위층은 지역 외벽). 문은 게임이 따로 그리므로 **문 없이 쇼윈도만**, 간판 자리는 비워 두기 (게임이 한글 간판을 씀)

| 장 | 🔧 도구 이름 | 격자 | 파일 이름 |
|---|---|---|---|
| 15-1 | v1.31.1 1층 상가 9종 | 3×3 | `tex_ground.png` |
| 15-2 | v1.31.1 위층 외벽 9종 | 3×3 | `tex_facade3.png` |
| 15-3 | v1.31.1 상가 앞모습 1 (6종) | 3×2 | `tex_shopfront1.png` |
| 15-4 | v1.31.1 상가 앞모습 2 (6종) | 3×2 | `tex_shopfront2.png` |

공통 규칙: **정면에서 본 평평한 그림** (원근 없음, 기울이지 않음) · 칸마다 하나 · 칸 사이는 마젠타 · 글씨·숫자·로고 없음 · 좌우가 이어지게 (옆 칸에 같은 그림을 붙여도 자연스럽게)

### 15-1. 1층 상가 9종 · `tex_ground.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate flat building texture panels for the ground floor of abandoned shops in a ruined post-apocalyptic Seoul, each panel a TALL RECTANGLE (width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective, no angle), placed in its own equal cell with thin magenta gaps between them. Each panel shows ONE narrow shop bay exactly one storey high, filling the whole panel edge to edge, and its left and right edges continue seamlessly. In order, left to right, top to bottom: 1) a rolled-down rusty metal shutter covered in spray-paint graffiti shapes (no readable letters); 2) a shattered glass shop window with dark empty shelves behind; 3) a small restaurant front with a torn striped fabric awning and fogged window; 4) a mobile phone shop window with faded blank posters and an empty display; 5) a half-open steel grille gate with darkness behind; 6) a hair salon front with a spiral barber pole beside a dusty window; 7) a real-estate office glass front plastered with blank paper notices; 8) a karaoke entrance with dark tinted glass and a broken neon tube frame (unlit); 9) an empty boarded shop with plywood over the window and peeling paper. Each panel has a blank dark signboard band across the top (no text). Evenly lit, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 15-2. 위층 외벽 9종 · `tex_facade3.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate flat building wall texture panels for the UPPER floors of ruined buildings in post-apocalyptic Seoul, each panel a TALL RECTANGLE (width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective), placed in its own equal cell with thin magenta gaps between them. Each panel shows exactly ONE storey and ONE window bay, filling the whole panel edge to edge, with left and right edges that continue seamlessly. In order, left to right, top to bottom: 1) a 1980s Korean building wall of small beige ceramic tiles with a single aluminum window, some tiles fallen off; 2) a red-brick villa wall with a silver sliding-sash veranda window and a rusty railing; 3) an apartment corridor side: open outdoor walkway with a concrete parapet and a door-less dark opening behind; 4) a commercial building wall with an empty rectangular signboard frame (blank) above a dirty window; 5) an old motel wall in faded pink-beige plaster with a small frosted window and an air conditioner unit; 6) a grey military concrete wall with a narrow slit window, stenciled stripes and rust streaks; 7) a polished grey stone office wall with a dark tinted window, cracked; 8) a wall covered by construction scaffolding pipes and torn green safety netting; 9) a concrete wall overgrown with ivy vines around a broken window. Evenly lit, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 15-3. 상가 앞모습 1 (6종) · `tex_shopfront1.png`
📎 콘셉트 아트 · 순서: 편의점 · 약국 · 은행 · 카페 · 병원 · 마트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate flat shop-front texture panels for abandoned Korean shops, each panel a TALL RECTANGLE (width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective), placed in its own equal cell with thin magenta gaps. Each panel shows ONE storey of a shop front WITHOUT a door: a display window bay with a blank signboard band on top (no text), filling the panel edge to edge, left and right edges continuing seamlessly. In order, left to right, top to bottom: 1) a convenience store window with toppled snack shelves and a blank colored stripe band; 2) a pharmacy window with a green cross shape (no letters) and empty medicine shelves; 3) a bank front of heavy tinted glass and a closed steel security shutter half down; 4) a cafe window with wooden frame, hanging lamps (off) and chairs stacked inside; 5) a clinic front with frosted white glass and a red cross shape (no letters); 6) a supermarket window with shopping carts piled inside and torn sale posters (blank). Evenly lit, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 15-4. 상가 앞모습 2 (6종) · `tex_shopfront2.png`
📎 콘셉트 아트 · 순서: PC방 · 파출소 · 분식집 · 전자상가 · 서점 · 세탁소
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate flat shop-front texture panels for abandoned Korean shops, each panel a TALL RECTANGLE (width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective), placed in its own equal cell with thin magenta gaps. Each panel shows ONE storey of a shop front WITHOUT a door: a display window bay with a blank signboard band on top (no text), filling the panel edge to edge, left and right edges continuing seamlessly. In order, left to right, top to bottom: 1) a PC-bang front with dark tinted glass and faint monitor glow shapes inside; 2) a police box front in white and navy panels with a barred window and a dead blue lamp; 3) a snack restaurant window with steamed-up glass, a menu board shape (blank) and plastic stools; 4) an electronics shop window with stacked old TVs and phone boxes behind cracked glass; 5) a bookstore window with dusty books stacked and fallen; 6) a laundromat window showing a row of front-loading washing machines. Evenly lit, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

> 결과를 `art_raw/new/`에 위 파일 이름으로 올리면 가공해 연결합니다. 예전 외벽(13번)도 세로로 긴 비율로 다시 만들면 덜 눌려 보입니다 — 원하면 같은 이름으로 다시 올리세요.

---

## 16. 바닥 · 터렛 · 남은 것 (v1.31.2) · 한 장에 여러 개 (격자)
v1.31.2부터 **바닥(도로·인도·풀밭·흙·물·광장)** 과 **엔지니어 터렛 3종** 은 그림을 올리면 바로 붙습니다 (없으면 지금처럼 코드 그림).
- 바닥 그림 한 장은 게임에서 **4×4칸에 나눠 펼침** → 칸마다 다른 부분이 보여 반복이 덜함. 그래서 **위에서 똑바로 내려다본 정사각형**, 네 변이 이어져야 함

| 장 | 격자 | 파일 이름 |
|---|---|---|
| 16-1 | 3×2 | `tex_street.png` |
| 16-2 | 3×1 | `props_turret.png` |
| 16-3 | 1장 | `props_lamp.png` (가로등 다시) |
| 16-4 | 1장 | `tex_vines.png` (15-2에서 빠진 담쟁이 벽) |

### 16-1. 바닥 질감 6종 · `tex_street.png`
📎 콘셉트 아트 · 순서: 아스팔트 · 인도 블록 · 풀밭 · 흙·잔해 · 물 · 광장 포장
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate SQUARE ground texture panels for a ruined post-apocalyptic Seoul, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right, top to bottom: 1) cracked dark asphalt road with faded patches, oil stains and small potholes (no lane markings); 2) grey Korean sidewalk paving blocks, some missing or tilted, weeds in the cracks; 3) overgrown dark green grass with dry patches and small weeds; 4) packed brown dirt with scattered concrete crumbs, gravel and bits of brick; 5) murky dark green-grey water surface with faint ripples and floating debris specks; 6) a plaza of large square stone pavers, cracked, with dust in the joints. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 16-2. 엔지니어 터렛 3종 · `props_turret.png`
📎 콘셉트 아트 · 순서: 기관총 터렛 · 화염 터렛 · 박격포 터렛
```
Match the art style of the attached concept image. Create ONE image with a 3 by 1 grid of 3 separate small deployable military turrets for a post-apocalyptic survivor engineer, each in its own equal cell, seen from a high three-quarter isometric angle (same angle as the concept image), each sitting on a compact tripod or base plate, gun barrel pointing to the RIGHT. In order: 1) a light machine-gun turret with an ammo box and a small armored shield, scrap-built; 2) a flamethrower turret with a fuel tank and a short wide nozzle, scorch marks; 3) a squat mortar turret with a short thick tube angled up and to the right, shell crates beside it. No muzzle fire, no smoke, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta on the objects.
```

### 16-3. 가로등 다시 · `props_lamp.png`
📎 콘셉트 아트 — 12-1에서 받은 가로등에 **신호등이 붙어 있어** 보류 중
```
Match the art style of the attached concept image. ONE single Korean street lamp post for a ruined city: a tall grey metal pole with a single curved arm and one lamp head at the top (unlit), a little rust and a torn paper notice taped on the pole, seen from a high three-quarter isometric angle, lamp arm pointing to the RIGHT. ONLY the street lamp — NO traffic light, NO signs, NO wires, NO other objects. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No text, no letters, no numbers, no logos, no border.
```

### 16-4. 담쟁이 벽 · `tex_vines.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. ONE flat building wall texture panel, a TALL RECTANGLE (width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective): one storey of a grey concrete wall overgrown with dark green ivy vines around a single broken window, filling the image edge to edge, left and right edges continuing seamlessly. Evenly lit. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos, no border.
```

> 16번 4장은 v1.31.3에 연결됨. 15번 4장은 v1.31.2에 연결됨. Gemini가 이번에도 **정사각형에 가깝게** 그려서 외벽이 조금 옆으로 눌려 보입니다 — 신경 쓰이면 「**세로 그림 한 장씩**」(16-4처럼 3:5 한 장) 으로 다시 받는 게 확실합니다.

---

## 17. 아이콘 (v1.35.1) · 한 장에 여러 개 (격자)
무기·헬멧 아이콘은 이미 그림에서 자동으로 만들어집니다. 나머지(방어구 · 소모품 · 탄약 4종 · 스킬)는 지금 코드로 그린 단순한 아이콘이라, 그림을 올리면 **가방 · 핫바 · 상점 · 스킬 창 아이콘이 바로 바뀝니다** (메뉴 아이콘은 작은 크기에서 또렷한 코드 아이콘이 나아 그대로 둠).
- 아이콘은 **작게(30~50px) 보이므로** 굵은 실루엣 · 한 물체만 · 배경 없이 · 칸 가운데
- 방향: 약간 위에서 본 3/4 (무기 그림과 같은 느낌)

| 장 | 격자 | 파일 이름 | 내용 |
|---|---|---|---|
| 17-1 | 3×3 | `icons_gear.png` | 방어구 4종 · 벨트 · 구급상자 · 탄약 상자 · 고철 · 전자 부품 |
| 17-2 | 3×3 | `icons_items.png` | 화염병 · 섬광탄 · 지뢰 · 자극제 · 방탄판 · 탄약 4종 (권총탄 · 기관총탄 · 산탄 · 저격탄) |
| 17-3 | 3×2 | `icons_skills.png` | 스킬 5종 (집중 사격 · 수류탄 · 응급 처치 · 아드레날린 · 포탑) + 슬라이딩 |

### 17-1. 장비 아이콘 9종 · `icons_gear.png`
📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate inventory item icons for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, seen from a slight top-down three-quarter angle, with a bold clear silhouette that stays readable at very small size. In order, left to right, top to bottom: 1) a worn olive canvas vest with a few pouches; 2) a tan tactical plate carrier vest with magazine pouches; 3) a dark blue-gray military ballistic vest with a high collar and shoulder guards; 4) a bulky steel-gray powered exoskeleton chest piece with hydraulic tubes; 5) a rugged tactical belt with pouches and a metal buckle; 6) a red-and-white first aid kit box with a white cross shape; 7) an olive metal ammunition box with a carry handle; 8) a small pile of scrap metal pieces, bolts and a bent pipe; 9) a green electronic circuit board chip with gold contacts. No people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

### 17-2. 투척·보조·탄약 아이콘 9종 · `icons_items.png`
📎 콘셉트 아트 · 탄약 3종은 **색으로 구분** (게임 화면의 탄약 상자 색과 같게)
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate inventory item icons for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, seen from a slight top-down three-quarter angle, with a bold clear silhouette readable at very small size. In order, left to right, top to bottom: 1) a glass bottle molotov cocktail with a burning cloth wick; 2) a cylindrical flashbang grenade with a pull ring; 3) a round flat anti-personnel landmine with a pressure plate; 4) a combat stimulant auto-injector syringe with a yellow liquid window; 5) a gray ballistic armor plate insert; 6) a small stack of brass pistol cartridges with a pale yellow paper box; 7) a curved rifle magazine full of brass rounds, ochre colored; 8) a few fat red plastic shotgun shells with brass bases; 9) three long slim sniper rifle cartridges on a light blue-gray clip. No people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

### 17-3. 스킬 아이콘 6종 · `icons_skills.png`
📎 콘셉트 아트 · 스킬은 물체가 아니라 **상징 그림** (원형 배지 안)
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate round skill badge icons for a post-apocalyptic action game, each a circular dark metal badge with a single bold symbol inside, centered in its own equal cell with empty space around it, readable at very small size. In order, left to right, top to bottom: 1) a crosshair with three speed lines (rapid focused fire), orange glow; 2) a frag grenade mid-air with a short fuse spark, orange glow; 3) a white medical cross with a bandage wrap, green glow; 4) a beating heart with a lightning bolt (adrenaline), red glow; 5) a small tripod gun turret seen from the side, cyan glow; 6) a runner sliding feet-first on the ground with dust (slide dodge), blue glow. Detailed dark pixel art, desaturated colors with warm highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines. Do not use pink or magenta on the badges.
```

---

## 18. 외벽 다시 (세로 3:5) · 한 장에 3개 (v1.35.1)
지금 외벽 그림 대부분이 **정사각형에 가깝게** 만들어져서, 한 칸(1.6m) × 한 층(2.7m) = **세로로 긴 3:5** 자리에 붙으면 옆으로 눌려 보입니다 (16-4 담쟁이 벽처럼 세로로 받으면 안 눌림).
Gemini는 격자로 부탁하면 칸을 정사각형으로 만드는 경향이 있어서, **가로로 긴 한 장(16:9)에 세로 기둥 3개를 나란히** 그리게 합니다. 이미 쓰고 있는 이름(키)을 그대로 바꿔 끼우므로 코드 변경 없이 바로 적용됩니다.
- 먼저 **18-1 · 18-2** (아파트 · 벽돌 · 사무실 · 유리 · 불탄 벽 — 거의 모든 지역에서 씀)부터, 나머지는 여유 있을 때

| 장 | 파일 이름 | 3개 (왼쪽부터) | 바뀌는 외벽 |
|---|---|---|---|
| 18-1 ★ | `tex_tall1.png` | 아파트 · 빨간 벽돌 · 사무실 | f_apartment · f_brick · f_office |
| 18-2 ★ | `tex_tall2.png` | 유리 고층 · 불탄 벽 · 연두색 아파트 | f_glass · f_burnt · f_apartment2 |
| 18-3 | `tex_tall3.png` | 갈색 벽돌(실외기) · 회색 패널 사무실 · 초록 유리 | f_brick2 · f_office2 · f_glass2 |
| 18-4 | `tex_tall4.png` | 불탄 벽 2 · 80년대 타일 · 빌라 | f_burnt2 · f_tile · f_villa |
| 18-5 | `tex_tall5.png` | 복도식 아파트 · 간판틀 상가 · 모텔 | f_corridor · f_signframe · f_motel |
| 18-6 | `tex_tall6.png` | 군 시설 · 석재 오피스 · 공사 비계 | f_military · f_stone · f_scaffold |

**공통 문장** (아래 각 장의 `[ ]` 부분만 바꿔 씀):
```
Match the art style of the attached concept image. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: [1) …; 2) …; 3) …]. Evenly lit, no cast shadows, no sky, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```

### 18-1 ★ · `tex_tall1.png`
```
1) a beige weathered Korean apartment wall with one aluminum window and a small balcony railing, water stains and cracks, the window faintly lit warm orange; 2) a dark red brick wall with one old window with a metal frame, a few bricks missing; 3) a gray concrete office wall with one dirty horizontal window and a dim fluorescent light inside
```
### 18-2 ★ · `tex_tall2.png`
```
1) a dark blue glass curtain wall of a skyscraper with thin metal mullions and a few cracked panes reflecting faint light; 2) a burnt soot-blackened concrete wall with one shattered empty window hole and scorch marks streaking upward; 3) a pale mint-green painted Korean apartment wall with one window, a rusty laundry rack outside and peeling paint
```
### 18-3 · `tex_tall3.png`
```
1) a brown brick wall with one window and a rusty air conditioner unit mounted below it, drip stains; 2) a light gray metal-panel office wall with one tinted window and visible panel seams and rivets; 3) a green-tinted glass curtain wall with thin dark mullions, one pane broken and patched with plywood
```
### 18-4 · `tex_tall4.png`
```
1) a fire-damaged plaster wall half collapsed showing bent rebar around one empty window hole; 2) a 1980s Korean building wall of small beige ceramic tiles with one aluminum window, some tiles fallen off; 3) a red-brick villa wall with one silver sliding window and a rusty railing
```
### 18-5 · `tex_tall5.png`
```
1) an apartment corridor side: an open outdoor walkway with a concrete parapet at the bottom and a dark door-less opening behind; 2) a commercial building wall with one empty rectangular signboard frame (blank) above one dirty window; 3) an old motel wall in faded beige plaster with one small frosted window and an air conditioner unit
```
### 18-6 · `tex_tall6.png`
```
1) a gray military concrete wall with one narrow slit window, painted hazard stripes and rust streaks; 2) a polished gray stone office wall with one dark tinted window, slightly cracked; 3) a wall covered by construction scaffolding pipes and torn green safety netting over one window
```

> 결과는 가운데 기둥 위주로 잘라 씁니다. 세 기둥이 똑같이 나오면(16-4처럼) 그중 하나만 쓰고, 나머지 이름은 기존 그림 유지 — 그 장만 다시 생성하세요.

---

## 19. 간판 (v1.46) · 글자 없는 간판 판 → 글자는 게임이 씀
지금 간판은 전부 코드 그림입니다 — **거리 네온 간판**(벽에 붙은 가로·세로 간판: 약국 · 호프 · 노래방 · PC방…)과 **가게 문 위 상호판**(노란 띠 「파출소」 「편의점」).
이미지 AI는 한글을 거의 항상 틀리게 그려서(받침 깨짐 · 없는 글자), **글자 없는 빈 간판 판만** 받고 한글은 게임이 그 위에 씁니다. 그러면 맞춤법이 틀릴 일이 없고, 맵마다 간판 내용도 지금처럼 바뀝니다.
- 순서: **19-1 · 19-2**(가로·세로 — 거리 대부분) → 19-3(문 위 상호판) → 19-4(고장 난 간판, 선택)
- 올리는 곳: `art_raw/new/` (파일 이름은 아래 표대로 — 달라도 괜찮음, 무엇인지만 알려 주세요)

| 장 | 파일 이름 | 내용 | 쓰는 곳 |
|---|---|---|---|
| 19-1 ★ | `sign_wide.png` | 가로 간판 판 5개 (위에서 아래로 쌓음) | 벽 가로 네온 간판 |
| 19-2 ★ | `sign_tall.png` | 세로 돌출 간판 판 5개 (나란히) | 벽 세로 간판 (3글자 이상) |
| 19-3 | `sign_door.png` | 가게 문 위 상호판 4개 (위에서 아래로) | 들어갈 수 있는 가게 문 위 |
| 19-4 | `sign_broken.png` | 고장 난 간판 3개 (반쯤 꺼짐 · 깨짐 · 기울어짐) | 일부 간판 무작위 |

**공통 규칙** (모든 장에 이미 들어 있음): 정면 평면 (원근·쿼터뷰 없음) · 그림 칸 사이는 **#FF00FF 자홍 띠** · **글자·숫자·로고 없음** · 칸 안에 자홍색 쓰지 않기 · 콘셉트 이미지 첨부

### 19-1 ★ · `sign_wide.png` — 가로 간판 판 5개
```
Match the art style of the attached concept image. Create ONE square 1:1 image containing exactly 5 separate BLANK horizontal shop signboards stacked vertically, each signboard a wide flat rectangle with width to height ratio about 5:1 that spans almost the full image width, separated by thin horizontal solid #FF00FF magenta stripes. Each signboard is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle). The CENTER of every signboard must be an EMPTY flat dark area where text will be added later. From top to bottom: 1) a black panel framed by a glowing warm red neon tube border, slightly dusty; 2) a white backlit acrylic lightbox in a dented gray metal case, the light dim and uneven; 3) a deep blue panel framed by a glowing cyan neon tube border with one tube segment dark; 4) a faded red acrylic lightbox with grime streaks and a rusty bottom edge; 5) a dark green panel framed by a warm yellow neon tube border, with small mounting bolts. Post-apocalyptic Seoul at night, abandoned for 20 years: dust, rust, small cracks, but every signboard is still clearly recognizable. Detailed dark pixel art, desaturated colors with the neon as the only bright accent. Absolutely no text, no letters, no Korean characters, no numbers, no logos, no symbols. Do not use pink or magenta anywhere inside the signboards.
```

### 19-2 ★ · `sign_tall.png` — 세로 돌출 간판 판 5개
```
Match the art style of the attached concept image. Create ONE wide 16:9 image containing exactly 5 separate BLANK vertical projecting shop signs side by side, each sign a tall narrow rectangle with width to height ratio about 1:4 that fills almost the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each sign is a FLAT FRONT ORTHOGRAPHIC view (no perspective). The middle of every sign must be an EMPTY tall dark strip where vertical text will be added later. From left to right: 1) a black vertical box with a glowing red neon tube border; 2) a white backlit vertical lightbox in a rusty metal frame, dim; 3) a dark blue vertical box with a glowing cyan neon border, one corner cracked; 4) a vertical box with a glowing green neon border and a small rusty mounting bracket at the top; 5) a faded orange vertical lightbox with grime and a broken lower corner. Post-apocalyptic Seoul at night, dusty and rusty but still recognizable. Detailed dark pixel art, desaturated colors with neon as the only bright accent. Absolutely no text, no letters, no Korean characters, no numbers, no logos. Do not use magenta inside the signs.
```

### 19-3 · `sign_door.png` — 가게 문 위 상호판 4개
```
Match the art style of the attached concept image. Create ONE square 1:1 image containing exactly 4 separate BLANK storefront fascia boards stacked vertically, each board a wide flat rectangle with width to height ratio about 4:1 that spans almost the full image width, separated by thin horizontal solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view (no perspective). The CENTER of every board must be an EMPTY flat area where a shop name will be added later. From top to bottom: 1) a faded mustard-yellow painted metal fascia board with rust spots and two small lamps above it (a typical old Korean shop sign); 2) a pale blue-and-white official building fascia with a thin metal trim (like a police box or clinic); 3) a green fascia board with a cracked plastic surface and a striped torn awning edge below; 4) a dark brown wooden fascia board with weathered planks. Post-apocalyptic, dusty, abandoned 20 years, but clean enough that text placed on it stays readable. Detailed dark pixel art, desaturated colors, warm orange light accents. Absolutely no text, no letters, no Korean characters, no numbers, no logos. Do not use pink or magenta inside the boards.
```

### 19-4 (선택) · `sign_broken.png` — 고장 난 간판 3개
```
Match the art style of the attached concept image. Create ONE wide 16:9 image containing exactly 3 separate BLANK broken shop signboards side by side, each a wide rectangle with width to height ratio about 3:1, separated by thin vertical solid #FF00FF magenta stripes. FLAT FRONT ORTHOGRAPHIC view. From left to right: 1) a signboard with its neon tube border half dark and half flickering dim orange, the empty center area dusty; 2) a lightbox with a shattered acrylic face showing bare fluorescent tubes inside, one tube still faintly lit; 3) a signboard hanging crooked from one broken bracket, tilted about 10 degrees, rust streaks running down. Post-apocalyptic Seoul at night. Detailed dark pixel art, desaturated colors. Absolutely no text, no letters, no Korean characters, no numbers, no logos. Do not use magenta inside the signboards.
```

> **결과가 이상할 때** — 판 안에 글자 같은 무늬가 생기면: 프롬프트 끝에 `The sign faces must be completely plain and empty.` 를 한 번 더 붙여 다시 생성. 판 개수가 틀리면(4개 · 6개) 그 장만 다시. 네온 테두리가 판 밖으로 번지는 건 괜찮습니다 (가공 때 정리).
> **한글이 들어간 간판을 꼭 원하면** — 「약국」 「PC방」처럼 **2~3글자 한 단어만** 따로 부탁해 보고, 맞게 나온 것만 골라 쓰는 방법도 있습니다. 다만 대부분 틀리게 나와서 기본은 위의 빈 판 방식을 권합니다.

---

## 25. 서울 거리 2 — 탈것 · 거리 시설 (v1.56, 2단계) · 한 장에 9개 (3×3)
피드백 「서울만의 것이 안 느껴진다」 → 한국 사람이면 바로 알아보는 거리 물건을 채움. **글자·상표 없이** (현수막·간판 글씨는 게임이 씀)
| 장 | 파일 이름 | 9개 |
|---|---|---|
| 25-1 ★ | `props_seoul2.png` | 1톤 트럭 · 마을버스 · 주황 택시 · 은색 택시 · 배달 오토바이 · 학원 승합차 · 냉동 탑차 · 손수레 · 공공자전거 거치대 |
| 25-2 ★ | `props_seoul3.png` | 붕어빵 노점 · 분리수거함 · 공중전화 부스 · 빨간 우체통 · 의류수거함 · 지하철 환기구 · 신문 가판대 · 쓰레기 더미 · 전선 감긴 가로수 |
📎 콘셉트 아트 (같은 그림체)

### 25-1 ★ · 탈것 9종 · `props_seoul2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate abandoned vehicles from a ruined post-apocalyptic Seoul, Korea, each centered in its own equal cell with wide empty space between them, every vehicle facing toward the BOTTOM-RIGHT of the image (isometric view, the long side runs from top-left to bottom-right), wheels on the ground at the bottom of the cell. In order, left to right, top to bottom: 1) a small blue Korean 1-ton pickup truck with a low open cargo bed holding a few cardboard boxes, dusty and dented; 2) a short green neighborhood minibus (smaller than a city bus), windows cracked; 3) an orange Korean taxi sedan with a small taxi lamp box on the roof (lamp OFF, no letters); 4) a silver taxi sedan with a roof lamp box and a dented hood; 5) a delivery scooter with a big square insulated delivery box on the back, lying on its side; 6) a yellow children's academy shuttle van with black-and-yellow stripes on the back; 7) a white refrigerated box truck with a tall insulated cargo box, rust streaks; 8) a rusty two-wheeled hand cart (Korean street vendor cart) loaded with flattened cardboard; 9) a row of three rusty public rental bicycles in a small metal docking rack. All in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left, realistic relative scale (the trucks are a little longer than a car, the minibus about twice a car). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no road, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the props.
```
### 25-2 ★ · 거리 시설 9종 · `props_seoul3.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects that make a ruined post-apocalyptic city feel like SEOUL, KOREA, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above). In order, left to right, top to bottom: 1) a small Korean street-food cart for fish-shaped pastries: a metal cart with a row of fish-shaped iron molds, a torn orange plastic tarp roof, cold and abandoned; 2) a row of three plastic recycling bins in blue, yellow and green with dented lids and a pile of plastic bags next to them; 3) a tall glass public phone booth with a silver frame, one glass pane cracked, the phone handset hanging; 4) a round red metal mailbox on a short post, faded and rusty; 5) a green metal clothing donation box, rectangular with a slot, rust stains; 6) a square subway ventilation grate block on the sidewalk, low concrete base with a metal grille top; 7) a small newsstand kiosk with a closed metal shutter and old faded magazines stuck to the side (no readable letters); 8) a pile of black garbage bags and broken furniture leaning against a stack of tied cardboard; 9) a square concrete tree planter with a dead ginkgo tree and a tangle of wires wrapped around the trunk. Same lighting from the upper left, realistic relative scale. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no road, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the props.
```

---

## 26. 지역마다 다른 건물 외벽 (v1.56, 3단계) · 한 장에 3개 (18절과 같은 방식)
지금은 모든 지역이 같은 외벽 몇 장을 돌려 써서 반복이 보임 → **지역마다 그 동네 건물**을 더함 (기존 외벽과 섞여 쓰임). 우선순위 ★ (명동 · 종로 · 잠실 = 첫인상)
| 장 | 지역 | 3개 (왼쪽부터) |
|---|---|---|
| 26-1 ★ | 명동 | 빈 간판 틀이 다닥다닥한 상가 · 흰 타일 가게 건물 · 70년대 호텔 |
| 26-2 ★ | 종로 | 한옥 벽 (기와 처마 띠) · 60년대 갈색 타일 상가 · 귀금속 상가 |
| 26-3 | 용산 | 전자상가 (빈 광고 틀) · 기지 담장 (철조망) · 관사 |
| 26-4 | 여의도 | 화강석 증권가 오피스 · 방송국 (둥근 창) · 강변 아파트 |
| 26-5 | 강남 | 병원 빌딩 (세로 간판 틀) · 오피스텔 · 유리+석재 빌딩 |
| 26-6 ★ | 잠실 | 아파트 측벽 (동 번호 자리 비움) · 복도식 아파트 (주황 난간) · 단지 상가 |

**공통 문장** — `[ ]` 자리에 아래 문장을 넣음 · 📎 콘셉트 아트
```
Match the art style of the attached concept image. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: [ ]. Evenly lit, no cast shadows, no sky, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos. Do not use pink or magenta on the walls. Never draw roof tiles, eaves, a roofline or sky: the top and bottom edges must be plain wall so that floors can be stacked.
```
### 26-1 ★ · 명동 · `tex_dist1.png`
```
1) a narrow Korean commercial building wall crowded with several EMPTY blank signboard frames of different sizes around one small window, bolts and old cables; 2) a bright white glazed-tile shop building wall with a large window and an empty horizontal sign frame above it, dirt streaks; 3) an old 1970s hotel wall in faded beige plaster with one small window and a rusty vertical sign bracket (empty)
```
### 26-2 ★ · 종로 · `tex_dist2.png`
```
1) a traditional Korean hanok wall: dark wooden posts and beams, white plaster panels and one latticed paper window, with a plain flat top edge (NO roof tiles and NO eaves — roofs are drawn separately); 2) a 1960s Korean shop building wall of small brown square tiles with one wooden-frame window and rusty bars; 3) a gray stone-and-plaster wall of an old jewelry shopping arcade with one barred window and a closed small metal shutter
```
### 26-3 · 용산 · `tex_dist3.png`
```
1) an electronics market building wall of plain concrete covered with many empty rectangular advertisement frames and tangled cables around one window; 2) a tall gray military base perimeter wall topped with coiled barbed wire, painted faded green camouflage at the bottom, no window; 3) an old two-storey officers' residence wall in pale yellow paint with one sliding window and a rusty air conditioner
```
### 26-4 · 여의도 · `tex_dist4.png`
```
1) a polished dark granite finance-district office wall with one tall tinted window; 2) a white concrete broadcasting building wall with one round porthole window; 3) a high-rise riverside apartment wall in light gray with one window and an enclosed balcony with a rusted railing
```
### 26-5 · 강남 · `tex_dist5.png`
```
1) a medical clinic building wall with a long EMPTY vertical sign frame running down the right side next to one window; 2) a studio-apartment (officetel) wall with two small identical windows close together and tiny balconies; 3) a mixed glass and beige stone office wall with one wide tinted window and a thin metal canopy
```
### 26-6 ★ · 잠실 · `tex_dist6.png`
```
1) the plain side wall of a tall Korean apartment tower, smooth light-beige paint with ONE large EMPTY flat panel area near the top (for a building number) and a thin colored stripe, no window; 2) a corridor-style apartment wall: an open outdoor corridor with an orange-painted metal railing and doors behind; 3) an apartment complex shopping building wall with one wide window and an empty horizontal sign frame
```

## 27. 옥상 질감 2 (v1.56, 3단계) · `tex_roof2.png` · 3개 (13-2와 같은 방식)
기와 지붕 (종로 한옥) · 초록 방수페인트 옥상 (빌라 · 지금은 코드로 칠함 → 그림이 오면 교체) · 함석·슬레이트 지붕
```
Match the art style of the attached concept image. Create ONE image with 3 separate square flat rooftop textures side by side for a post-apocalyptic Seoul, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic, no perspective), placed in its own equal cell with wide empty space between them. Each texture must tile seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. From left to right: 1) dark gray traditional Korean curved clay roof tiles (giwa) in neat overlapping rows, a few cracked or missing; 2) a flat Korean villa rooftop painted bright green waterproofing paint, faded and peeling in patches, with a small drain and hairline cracks; 3) a corrugated rusty metal and slate roof with patched sheets and bolts. Evenly lit, no shadows, no objects, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No text, no letters, no numbers.
```

> 25~27절 그림이 오면: 소품은 길가·골목에 배치 (지역마다 비율 다르게), 외벽은 그 지역 목록(`texZones`)에 추가, 옥상은 지역·건물 높이에 따라 씀

## 28~32. 서울다움 추가 (v1.56 · 사용량 쉬는 동안 만들 그림)
그림이 오면 배치·등록은 코드로 함 (지역마다 비율 다르게). **우선순위 ★** · 이미 있는 22~27절 다음으로

| 순서 | 절 | 파일 | 무엇 | 어디에 |
|---|---|---|---|---|
| 1 ★ | 28 | `props_subway.png` | 시청역 지하철 소품 9종 (개찰구 · 자판기 · 스크린도어 · 노선도 · 의자 · 계단 입구 …) | **캠프** (첫 화면 · 「시청역 캠프」답게) |
| 2 ★ | 30 | `tex_street2.png` | 바닥 6종 (**노란 점자블록** · 붉은 보도블록 · 버스전용차로 · 주차장 · 한강공원 길 · 횡단보도) | 모든 지역 길 |
| 3 ★ | 29-1 | `props_landmark.png` | 거리 오마주 9종 (해태 같은 석상 · 정자 · 공원 운동기구 · 중앙차로 정류장 · 한강 편의점 파라솔 · 궁궐 담장 …) | 광장 · 공원 · 큰길 |
| 4 | 29-2 | `prop_overpass.png` | 육교 (한 장) | 큰 교차로 |
| 5 | 29-3 | `gate.png` | 성문 잔해 (랜드마크 한 장) | 종로 |
| 6 | 31 | `props_district.png` | 지역 대형 9종 (회전목마 · 롤러코스터 레일 · 야구장 조명탑 · **오리배** · 관람차 곤돌라 · 전광판 · 전시 탱크 · 매표소 · 유람선) | 잠실 · 여의도 · 강남 · 용산 |
| 7 | 32 | `props_interior3.png` | 한국 가게 실내 9종 (PC방 · 노래방 · 분식집 · 은행 번호표 · 미용실 · 세탁소 · 교실 · 신발장 · 편의점 계산대) | 수색 건물 안 |
| (빠진 것) | 18-3 | `tex_tall3.png` | 갈색 벽돌(실외기) · 회색 패널 사무실 · 초록 유리 | 외벽 (18절) |

공통: 📎 콘셉트 아트 첨부 · 글자·숫자·상표 없이 (글씨는 게임이 씀) · 실제 장소를 그대로 그리지 말고 "느낌"만

### 28 ★ · 시청역 지하철 소품 9종 · `props_subway.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate pieces of an abandoned Seoul subway station turned into a survivors' camp, each centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a row of three stainless-steel subway ticket gates with small glass flaps, dusty; 2) a ticket vending machine with a dark screen and coin slots, one side kicked in; 3) a short section of glass platform screen doors with a sliding door half open; 4) a long subway line map board on two legs showing only colored lines and dots (no words); 5) a row of four connected plastic waiting chairs on a metal bar, one chair broken; 6) a red fire hose cabinet and an emergency phone box on a short wall piece; 7) a closed station kiosk with a rolled-down metal shutter and stacked boxes; 8) the top of a subway entrance staircase going down, with a metal handrail and a small roof; 9) a stack of sandbags with a camp lantern and a folded blanket on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the objects.
```

### 29-1 ★ · 거리 오마주 9종 · `props_landmark.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street landmarks and park objects that feel like Seoul without copying any real place, each centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a weathered stone statue of a mythical lion-like guardian creature (haechi-like) on a low square pedestal, one ear chipped; 2) a small traditional Korean wooden pavilion (jeongja) with a curved dark tile roof on four red posts, a little damaged; 3) a set of outdoor public exercise machines painted yellow and blue (twist stand, leg swing), rusty; 4) a center-lane bus stop island: a long glass shelter roof on posts with a bench and a blank sign panel; 5) a round dry stone fountain basin filled with leaves and debris; 6) a riverside convenience store terrace: a plastic table with a torn parasol and plastic chairs, some knocked over; 7) a short stretch of stone palace-style wall with a dark tiled cap on top; 8) a bronze bust statue on a stone pillar, covered in moss, face worn away; 9) a stack of traffic barricades and a green construction fence panel. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the objects.
```
### 29-2 · 육교 · `prop_overpass.png`
```
Match the art style of the attached concept image. Create ONE wide 16:9 image of a single ruined Korean pedestrian overpass (footbridge) crossing a road: concrete stairs going up on the left end and down on the right end, a long flat deck with green-painted steel railings, a blank rectangular sign panel hanging on the side of the deck, rust streaks, one section of railing bent. The bridge runs from the left edge toward the right edge, viewed in isometric 3/4 top-down view (camera about 35 degrees above). Only the bridge: no road, no ground, no people, no shadow, no text. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```
### 29-3 · 성문 잔해 (종로 랜드마크) · `gate.png`
```
Match the art style of the attached concept image. Create ONE image of a single ruined traditional Korean city gate (inspired by the old Seoul fortress gates, not a copy of any real one): a massive stone base with one arched tunnel passage, and on top a wooden pavilion with red-painted columns and a dark curved double tile roof, part of the roof collapsed and burnt, weeds growing on the stones, a few lanterns. The gate stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the gate: no street, no ground, no people, no shadow, no text. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 30 ★ · 바닥 질감 2 (6종) · `tex_street2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate SQUARE ground texture panels for a ruined post-apocalyptic Seoul, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right, top to bottom: 1) gray Korean sidewalk blocks with a strip of bright yellow tactile paving tiles (raised bars and dots) running straight through the middle, dirty and cracked; 2) red-brown interlocking sidewalk bricks in a herringbone pattern, some missing, weeds in the gaps; 3) dark asphalt with a red-painted bus-only lane surface, the red paint faded and patchy (no letters); 4) a parking lot of gray concrete with faded white parking-space lines and oil stains; 5) a riverside park path of faded blue-green rubber running track with a white edge line; 6) dark asphalt with thick faded white crosswalk stripes. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 31 · 지역 대형 오브젝트 9종 · `props_district.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate large district objects from a ruined post-apocalyptic Seoul, each centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a broken carousel with faded painted horses and a collapsed striped canopy; 2) a short twisted section of roller-coaster track on steel supports; 3) a tall stadium floodlight tower with a grid of dark lamps, slightly bent; 4) a swan-shaped pedal boat lying on its side, white paint peeling; 5) a fallen Ferris wheel gondola car, dented, door hanging open; 6) a giant outdoor billboard screen frame on a thick pole, the screen black and cracked (no image); 7) an old green military tank on a low display platform, rusted, hatch open; 8) an amusement park ticket booth with a striped roof and a closed window; 9) a beached small river cruise boat hull section, rusty, tilted. Each object fits its cell; the tall tower, track and billboard may fill the full cell height. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the objects.
```

### 32 · 한국 가게 실내 9종 · `props_interior3.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate interior furniture pieces from abandoned Korean shops in post-apocalyptic Seoul, each ONE short unit about as wide as a person is tall with its long side running diagonally toward the bottom-right, each centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a row of two internet-cafe gaming desks with dark monitors, keyboards and padded gaming chairs; 2) a karaoke room sofa (U-shaped, red vinyl) with a low table and a microphone on it; 3) a stainless-steel snack-bar table with two red plastic stools and a tissue box; 4) a bank waiting-ticket machine next to a row of three waiting chairs; 5) a hair salon chair with a large mirror on a stand, mirror cracked; 6) a laundry shop clothes rail with plastic-covered shirts hanging; 7) a school classroom desk with a chair, initials scratched into the wood (no readable letters); 8) a sauna-style shoe locker cabinet with small numbered-looking doors (no real numbers); 9) a convenience store counter with a register, a small display of gum and a microwave behind it. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no letters, no numbers, no logos, no grid lines, no border. Do not use pink or magenta on the objects.
```

## 35~38. 완성도 아트 (v1.70 점검 · 출시 전)
v1.70에 게임 전체를 훑어본 결과: **캐릭터 · 적 · 보스 · 동료 · 주민 · 소품 · 장비 아이콘은 모두 그림이 있음.** 아직 코드로 그린 것은 아래뿐입니다.

| 순서 | 장 | 파일 이름 | 어디에 보이나 | 왜 |
|---|---|---|---|---|
| 1 ★ | 35 | `app_icon.png` (정사각 1장) | 폰 홈 화면 · 구글 플레이 · itch | 지금 아이콘은 타이틀 그림을 잘라 쓴 것이라 작게 보면 아무것도 안 보임. **출시에 꼭 필요** |
| 2 ★ | 36 | `store_feature.png` (가로 2:1 1장) | 구글 플레이 상단 배너 · itch 커버 | 스토어 필수 이미지 |
| 3 ★ | 37-1~3 | `icons_ui1.png` · `icons_ui2.png` · `icons_ui3.png` | **화면 오른쪽 위 메뉴 버튼 6개(가방 · 미션 · 능력치 · 스킬 · 설정 · 폰)** · 기록 줄 · 창 제목 · 업적 · 출격 지도 | 22개가 아직 코드로 그린 단순 도형. 메뉴 버튼은 항상 보이는 자리 |
| 4 | 38 | `ending.png` (가로 16:9 1장) | 6장을 끝냈을 때 엔딩 화면 | 지금은 검은 바탕에 글자만 |

- 35 · 36은 Gemini가 글자를 잘 못 쓰므로 **글자 없이** 받고, 게임 이름(SEOUL 2049)은 제가 도구로 얹습니다.
- 37은 17절 아이콘과 같은 방식 (격자 · 마젠타 배경 · **오른쪽 아래 칸은 비움** — 17-1에서 9번째 「전자 부품」이 워터마크와 같이 지워져 지금도 코드 그림인 것도 여기서 다시 받음).
- (안 해도 되는 것) 도끼 · 카타나 · 소총 전용 몸: 근접 몸 · 장총 몸을 같이 써서 어색하지 않음 / 학원 간판: 다른 가게 외벽 그림으로 대신 그려짐 / NPC 걷기 동작: 서 있기만 함.

### 35. 앱 아이콘 · `app_icon.png` (정사각)
📎 콘셉트 아트 + `Player.png` (주인공)
```
Match the art style of the attached concept image. Create ONE square app icon illustration for a post-apocalyptic Seoul survival action game: a close-up bust of the attached character wearing a dark gas mask with glowing orange lens reflections, hood up, a rifle strap over the shoulder, seen from a slight low angle, filling most of the square, with the silhouette of Namsan Seoul Tower and a burning orange-red sky behind him. Very bold simple shapes and strong contrast so it stays readable when shrunk to a tiny phone icon, the face and mask centered inside the middle 70 percent of the square. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos, no border, no frame, no rounded corners.
```

### 36. 스토어 배너 · `store_feature.png` (가로 2:1)
📎 콘셉트 아트 + `Player.png` · 왼쪽 40%는 제가 게임 이름을 얹을 자리로 비워 둠
```
Match the art style of the attached concept image. Create ONE wide banner illustration in a 2:1 aspect ratio for a post-apocalyptic Seoul survival action game. On the right side, the attached character in a hooded jacket and tactical vest aims a rifle toward the left, standing on a cracked Seoul street with abandoned buses, collapsed neon Korean shop signs, mutated creatures approaching in the haze, and Namsan Seoul Tower against a burning orange night sky in the distance. Keep the left 40 percent of the image calm and darker (smoky sky and silhouetted ruins only) with no important details there. Cinematic isometric-leaning three-quarter view, detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos, no border.
```

### 37. UI 아이콘 22종 · 3장 (17절과 같은 방식)
📎 콘셉트 아트 · 아이콘은 **작게(20~40px) 보이므로** 굵은 실루엣 · 한 물체만 · 칸 가운데

| 장 | 격자 | 파일 이름 | 내용 (순서대로) |
|---|---|---|---|
| 37-1 | 3×3 | `icons_ui1.png` | 배낭(가방) · 임무 수첩 · 능력치 막대그래프 · 톱니바퀴(설정) · 낡은 휴대폰 · 접힌 지도 · 자물쇠 · 전자 부품 · 크레딧 동전 |
| 37-2 | 3×3 | `icons_ui2.png` | 별 훈장(업적) · 해골 · 경고 삼각형 · 방사능 표지 · 무전기 · 보급 상자 · 문(탈출) · 방패 · 현상수배 전단 |
| 37-3 | 2×2 | `icons_ui3.png` | 전구(팁) · 나침반 · 엇갈린 칼 두 자루 · 새싹(성장) |

#### 37-1 · `icons_ui1.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate game interface icons for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, seen from a slight top-down three-quarter angle, with a very bold clear silhouette that stays readable at very small size. In order, left to right, top to bottom: 1) a worn olive canvas backpack; 2) a small leather mission notebook with a pencil; 3) a small bar chart of three rising metal bars; 4) a steel gear cog; 5) a cracked old smartphone with a glowing screen; 6) a folded paper city map with a red route line; 7) a heavy steel padlock; 8) a green electronic circuit board chip with gold contacts; 9) a stack of gold-and-brass coins stamped with a simple ring pattern. No people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner of the whole image empty of drawing except the ninth icon kept small and away from the corner. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

#### 37-2 · `icons_ui2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate game interface icons for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, with a very bold clear silhouette that stays readable at very small size. In order, left to right, top to bottom: 1) a gold star-shaped military medal on a short ribbon; 2) a cracked human skull; 3) a yellow-and-black warning triangle sign with an exclamation shape made of a bar and dot; 4) a round yellow radiation hazard sign; 5) a rugged handheld military radio with an antenna; 6) an olive supply crate with a parachute strap; 7) a heavy metal emergency exit door slightly open with light behind it; 8) a battered riot shield; 9) a torn paper wanted poster with a red stamp mark and a silhouette face. No people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Keep the ninth icon small and away from the bottom-right corner. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

#### 37-3 · `icons_ui3.png`
```
Match the art style of the attached concept image. Create ONE image with a 2 by 2 grid of 4 separate game interface icons for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, with a very bold clear silhouette that stays readable at very small size. In order, left to right, top to bottom: 1) a glowing yellow light bulb; 2) a brass field compass with a red needle; 3) two crossed machetes; 4) a small green sprout growing from a crack in concrete. No people, no hands. Detailed dark pixel art, desaturated colors with warm highlights. Solid flat #FF00FF magenta background. Keep the fourth icon away from the bottom-right corner. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

### 38. 엔딩 그림 · `ending.png` (가로 16:9)
📎 콘셉트 아트 + `Player.png` · 엔딩 글자가 가운데 아래에 겹치므로 아래 1/3은 어둡고 단순하게
```
Match the art style of the attached concept image. Create ONE wide 16:9 illustration for the ending of a post-apocalyptic Seoul survival game: at dawn, the attached character seen from behind stands on a rooftop beside a small group of survivors and a hand-made flag, looking over the ruined Seoul skyline toward Namsan Seoul Tower, the first pale golden sunlight breaking through thinning radioactive clouds, a few rebuilt rooftop gardens and string lights in the camp below, quiet and hopeful mood. Keep the bottom third of the image dark and simple. Detailed dark pixel art, desaturated colors with warm golden highlights. No text, no letters, no numbers, no logos, no border.
```

---

### 39. 학원 앞모습 · `tex_shopfront3.png` (1장 · 15-3/15-4와 같은 방식)
지금 학원은 앞모습 그림이 없어 다른 가게 외벽으로 대신 그려짐 · 📎 콘셉트 아트 + (있으면) `tex_shopfront2.png` (같은 그림체 · 같은 비율)
```
Match the art style of the attached concept image. Create ONE image showing a single flat shop-front texture panel for an abandoned Korean after-school academy (hagwon) on the ground floor, the panel a TALL RECTANGLE (width to height about 3:5) placed in the center with wide magenta space around it, seen perfectly FRONT-ON (orthographic, no perspective). The panel shows ONE storey of the shop front WITHOUT a door: a large window bay with a blank signboard band on top (no text), filling the panel edge to edge, left and right edges continuing seamlessly. Behind the dusty cracked glass: rows of small student desks and chairs, a green chalkboard with faint blank chalk marks, a tilted wall clock, and paper notices taped to the glass (blank). Evenly lit, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background around the panel. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panel.
```

---

## 40~43. 연구소 · 캠프 시설 · 캠프 바닥 (v1.76 점검)
지금 코드 그림(회색 상자 · 단색 판)인 곳: **지하 연구소 벽 · 바닥 · 실험 장비**, **캠프 시설(사격장 · 작업대 · 의무실 · 창고 지게차)**, **캠프 바닥**.

| 순서 | 절 | 파일 이름 | 내용 |
|---|---|---|---|
| 1 ★ | 40-1 | `tex_lab_floor.png` (3×1) | 연구소 바닥 3종 (위에서 본 정사각) |
| 2 ★ | 40-2 | `tex_lab_wall.png` (3×1) | 연구소 벽 앞면 3종 (세로 3:5, 16:9 한 장에 나란히) |
| 3 ★ | 41 | `props_lab.png` (3×3) | 실험 장비 9종 (지금 회색 상자) |
| 4 ★ | 42 | `props_campfac.png` (3×3) | 캠프 시설 9종 (사격장 · 작업대 · 의무실 · 지게차) |
| 5 | 43 | `tex_camp.png` (3×2) | 캠프 바닥 6종 |

공통: 📎 콘셉트 아트 첨부 · 글자 · 숫자 · 상표 없이

### 40-1. 연구소 바닥 · `tex_lab_floor.png`
```
Match the art style of the attached concept image. Create ONE wide image with 3 separate SQUARE floor texture panels side by side for an abandoned underground bio-research laboratory, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective), placed in its own equal cell with thin magenta gaps, each tiling SEAMLESSLY on all four sides. Left to right: 1) dark grey steel floor plates with rivets, scuffs and dried dark stains; 2) cracked white-grey lab floor tiles with grime in the joints and a few missing tiles; 3) a dark metal drainage grate floor with a faint teal glow from below. Dim emergency lighting, low contrast so characters stand out on top. Detailed dark pixel art, desaturated cold colors. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 40-2. 연구소 벽 · `tex_lab_wall.png`
```
Match the art style of the attached concept image. Create ONE wide 16:9 image with 3 separate TALL wall texture panels side by side (each panel width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective), with thin magenta gaps, each panel filling its cell edge to edge with left and right edges continuing seamlessly. Walls of an abandoned underground bio-research laboratory, one storey high. Left to right: 1) stained concrete wall with a yellow-and-black hazard stripe band along the bottom and a dead fluorescent light; 2) white laboratory wall panels with scratches, a small dark observation window and pipes running across; 3) reinforced steel bulkhead wall with bolts, a sealed vent and a faint red emergency light. Dim cold lighting. Detailed dark pixel art, desaturated colors. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 41. 실험 장비 9종 · `props_lab.png`
지금 연구소 방마다 놓인 회색 상자(키 작은 것 · 큰 것) 자리에 섞어 놓음
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate pieces of equipment from an abandoned underground bio-research laboratory in post-apocalyptic Seoul, each ONE object about as wide as a person is tall, centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a tall cracked glass specimen tank with murky teal liquid and a dark shape inside; 2) a steel lab bench with a microscope, test tube racks and scattered papers; 3) a tall server rack with blinking tiny lights and loose cables; 4) a frosted cryogenic sleep pod lying on a base; 5) a bent steel animal cage with its door torn open; 6) two yellow chemical drums with dents; 7) a stainless surgical table with a lamp arm above; 8) a computer terminal console with a cracked dark screen; 9) a toppled metal filing shelf with folders spilling out. No people, no creatures outside the tank. Dim cold lighting. Detailed dark pixel art, desaturated colors. Solid flat #FF00FF magenta background. Leave the bottom-right corner of the whole image empty except the ninth object kept small and away from the corner. No text, no letters, no numbers, no logos, no grid lines. Do not use pink or magenta on the objects.
```

### 42. 캠프 시설 9종 · `props_campfac.png`
시설 단계가 오를 때마다 하나씩 더 놓임 (1단계 → 3단계)
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects for a survivors' camp built in a ruined Seoul subway plaza, each centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a shooting range firing line made of stacked sandbags with a wooden shelf on top; 2) a single wooden shooting target stand with a round paper target; 3) a small roofed firing booth of scrap sheet metal with a hanging work lamp; 4) a long wooden workbench with a vise, hand tools on a pegboard and a toolbox; 5) an old floor-standing drill press; 6) a small yellow chain hoist crane on an A-frame; 7) a folding army stretcher cot with a grey blanket; 8) a converted white shipping container field clinic with a red cross shape and an open side door; 9) a battered yellow forklift. No people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner of the whole image empty except the ninth object kept small and away from the corner. No text, no letters, no numbers, no logos, no grid lines. Do not use pink or magenta on the objects.
```

### 43. 캠프 바닥 6종 · `tex_camp.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 2 grid of 6 separate SQUARE ground texture panels for a survivors' camp inside a ruined Seoul subway station plaza, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps, each tiling SEAMLESSLY on all four sides. In order, left to right, top to bottom: 1) worn beige subway concourse floor tiles with grime and small cracks; 2) a faded blue tarpaulin laid over the ground, wrinkled and patched; 3) wooden pallet decking with gaps between the planks; 4) black anti-slip rubber floor mat with a diamond pattern, dusty; 5) grey painted concrete with faded yellow guide lines and footprints; 6) gravel and sand spilled from old sandbags. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

---

## 44. 스카이타워 (v1.78 · 두 번째 도전 던전)
지금은 코드 그림 (갈색 카펫 칸 · 푸른 유리 칸막이 · 갈색 책상 · 회색 서류장). 연구소(40~41)와 같은 방식이라 올리면 바로 바뀜.

| 장 | 파일 이름 | 내용 |
|---|---|---|
| 44-1 ★ | `tex_tower_floor.png` (3×1) | 사무실 바닥 3종 (위에서 본 정사각) |
| 44-2 ★ | `tex_tower_wall.png` (3×1, 16:9) | 벽 앞면 3종 (세로 3:5) |
| 44-3 ★ | `props_tower.png` (3×3) | 사무 집기 · 뿌리 9종 |

### 44-1. 사무실 바닥 · `tex_tower_floor.png`
```
Match the art style of the attached concept image. Create ONE wide image with 3 separate SQUARE floor texture panels side by side for an abandoned skyscraper office floor in post-apocalyptic Seoul overgrown by a purple mutant root organism, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective), placed in its own equal cell with thin magenta gaps, each tiling SEAMLESSLY on all four sides. Left to right: 1) worn grey-brown office carpet tiles with stains and scattered papers; 2) cracked polished stone lobby floor with dust and shards of glass; 3) office carpet with thin dark purple roots creeping across it and dried sap stains. Low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with cold blue light. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 44-2. 벽 · `tex_tower_wall.png`
```
Match the art style of the attached concept image. Create ONE wide 16:9 image with 3 separate TALL wall texture panels side by side (each panel width to height about 3:5), seen perfectly FRONT-ON (orthographic, no perspective), with thin magenta gaps, each panel filling its cell edge to edge with left and right edges continuing seamlessly. Interior walls of an abandoned skyscraper office floor, one storey high. Left to right: 1) a cracked blue-tinted glass office partition in a steel frame with a torn notice (blank); 2) a beige office wall with a dead ceiling light, an empty notice board and a fire extinguisher box; 3) a concrete core wall split open by thick dark purple mutant roots with a faint violet glow. Detailed dark pixel art, desaturated colors with cold blue light. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 44-3. 사무 집기 · 뿌리 9종 · `props_tower.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects from an abandoned skyscraper office floor in post-apocalyptic Seoul overgrown by a purple mutant root organism, each ONE object about as wide as a person is tall, centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) an office desk with a dark monitor, keyboard and a toppled chair; 2) two grey metal filing cabinets, one drawer hanging open; 3) a meeting table with scattered documents; 4) a water cooler next to a potted plant that has died; 5) a copy machine with paper spilling out; 6) a stack of cardboard moving boxes; 7) a thick knot of dark purple mutant roots bursting through the floor with a faint violet glow; 8) an emergency stair door frame with a green-and-white running-man sign shape (no letters); 9) a broken elevator door slightly open with darkness inside. No people, no creatures. Detailed dark pixel art, desaturated colors with cold blue light. Solid flat #FF00FF magenta background. Leave the bottom-right corner of the whole image empty except the ninth object kept small and away from the corner. No text, no letters, no numbers, no logos, no grid lines. Do not use pink or magenta on the objects.
```

---

## 45. 도전 던전 출입구 4종 · `props_dunexit.png` (2×2)
지금 코드 그림인 **연구소 승강기(▼ 다음 층)** · **타워 위층 계단(▲ 다음 층)**, 그리고 두 던전의 **비상 계단(탈출)** 자리. 다음 층으로 가는 것과 탈출구가 한눈에 구별되게 (다음 층 = 차갑고 위험한 색 · 탈출 = 초록 비상구 느낌)
```
Match the art style of the attached concept image. Create ONE image with a 2 by 2 grid of 4 separate objects, each about one and a half times as tall as a person, centered in its own equal cell with wide empty space between them, every object standing on its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: 1) a heavy industrial freight elevator in an underground bio-research lab, steel doors half open with darkness below, yellow-and-black hazard stripes around the frame and a cold cyan indicator light pointing down; 2) an emergency stairwell exit in the same underground lab, a reinforced steel door propped open with concrete stairs leading up and a glowing green emergency light above; 3) an open stairwell in an abandoned skyscraper office floor, a fire door held open showing stairs climbing upward, purple mutant roots creeping along the frame and a warm amber light from above; 4) an emergency exit in the same skyscraper, a green-painted fire door slightly open with stairs leading down and a glowing green emergency light above. No people. No text, no letters, no numbers, no arrows drawn as text, no logos, no grid lines. Detailed dark pixel art, desaturated colors. Solid flat #FF00FF magenta background. Keep the fourth object away from the bottom-right corner. Do not use pink or magenta on the objects.
```

---

## 46~50. 완성도 아트 2차 (v1.82 점검) — ✅ v1.83 9장 모두 반영
v1.82에 다시 훑어본 결과, 아직 **빌려 쓰거나 코드로 그린 것**은 아래뿐입니다. 올리면 제가 잘라서 연결합니다 (`art_raw/new/`).

| 순서 | 절 | 파일 이름 | 지금 | 바뀌는 곳 |
|---|---|---|---|---|
| 1 ★ | 46 | `root.png` (동작 시트) | 잠실 「바벨」 그림을 크게 키워 재사용 | 스카이타워 옥상 보스 「뿌리」 · 도감 |
| 2 ★ | 47 | `card_lab.png` · `card_tower.png` (정사각 2장) | 아이콘 하나 | 출격 지도의 두 던전 카드 |
| 3 ★ | 48 | `vfx_1.png` (4×2 격자) | 주황 원 하나 · 점 몇 개 | 폭발 (수류탄 · OX-20 · 화염병 · 보스) · 산성 · 불 · 연기 |
| 4 | 49-1 · 49-2 | `researcher.png` · `guardbot.png` (동작 시트) | 없음 (새 적) | 연구소 · 스카이타워에만 나오는 일반 적 |
| 5 | 50-1 · 50-2 | `bg_extract.png` · `bg_death.png` (가로 16:9) | 단색 창 | 출격 결과 창 뒤 배경 (탈출 / 사망) |

- 46 · 49는 9절 · 7절과 같은 동작 시트 방식입니다. 📎 콘셉트 아트 + 비슷한 적 그림을 같이 첨부하면 크기·명암이 맞습니다.
- 48 이펙트는 **위에서 비스듬히 본 바닥 위 효과**라 캐릭터가 없습니다. 칸마다 하나씩, 칸 사이는 넓게 띄웁니다.
- 47 · 50은 가공 없이 그대로 씁니다 (글자는 게임이 얹음).

### 46. 바벨 원형체 「뿌리」 (스카이타워 옥상 보스) · 🔧 **root** · 🔢 `idle 4, walk 6, attack 4, hit 2, death 5` · ⚠ 보라색이라 **초록 배경**
📎 콘셉트 아트 + `babel.png` (같은 종류 괴물의 **덜 자란 첫 실험체** 느낌으로)
> 공격 패턴: 바닥 내리찍기 · 돌진 · 새끼 뿌리 소환. 3번째 줄은 **양팔 뿌리를 바닥에 박는 동작**이면 셋 다 어울립니다.
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge mutant boss three times human size, the first failed prototype of a purple mutant root organism that grew inside a skyscraper office: a hunched body made of thick twisted dark purple roots and bark-like plates fused with office debris (a broken desk chair, cables, shards of glass, a crushed computer monitor stuck in its shoulder), no real face, only a cluster of glowing violet eyes in a split in the chest, long root arms that drag on the floor ending in sharp wooden claws, root tendrils trailing behind like a cape. Rows: row 1: 4 frames of idle, the roots slowly writhing; row 2: 6 frames of a slow dragging walk; row 3: 4 frames of raising both root arms and stabbing them down into the floor; row 4: 2 frames of getting hit, bark chips flying; row 5: 5 frames of a death animation, the roots withering and the body collapsing into a heap. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #00FF00 green background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use bright green on the character.
```

### 47. 던전 출격 카드 (정사각 2장) · 가공 없음
📎 콘셉트 아트 · 다른 지도 카드는 8절 랜드마크 그림을 씁니다. 던전은 **건물 바깥이 아니라 입구 장면**이 더 잘 읽힙니다.

#### 47-1. 지하 연구소 · `card_lab.png`
```
Match the art style of the attached concept image. Create ONE square image: the entrance of a secret underground bio-research laboratory beneath ruined Seoul, a massive round steel blast door half open in a concrete wall, red emergency lights flashing, a broken biohazard warning sign (symbol only), cracked containment tank glass and dried stains on the floor, cold mist pouring out of the dark opening. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with red emergency light and warm orange highlights. The door fills the center of the image. No people, no creatures, no text, no letters, no numbers, no logo, no watermark, no border.
```

#### 47-2. 스카이타워 · `card_tower.png`
```
Match the art style of the attached concept image. Create ONE square image looking up at a ruined glass supertall skyscraper in post-apocalyptic Seoul at night, thick dark purple mutant roots wrapping around the tower and bursting out of broken windows high up, a faint violet glow at the very top, a few floors still lit with cold blue light, smoke drifting across the tower. Dramatic low angle from the base so the tower rises to the top edge of the image. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with cold blue light and violet glow. No people, no text, no letters, no numbers, no logo, no watermark, no border.
```

### 48. 전투 이펙트 8종 · `vfx_1.png` (4×2 격자) · 마젠타 배경
> 위험 색 규칙: **적 공격(산성 · 독)은 초록 금지** — 그래서 산성은 노란 주황입니다.
```
Match the art style of the attached concept image. Create ONE wide image with a 4 by 2 grid of 8 separate visual effects for a top-down isometric action game, each centered in its own equal cell with wide empty space between them, all seen from the same isometric 3/4 top-down view (camera about 35 degrees above), lying on or rising from an invisible flat floor. In order, left to right, top to bottom: 1) the first moment of a grenade explosion, a small bright white-yellow core; 2) a big round fireball explosion at full size, orange and yellow fire with dark smoke edges; 3) the explosion fading, a ring of dark smoke and a few embers; 4) a scorched black blast mark on the floor with small glowing embers (flat on the floor); 5) a splash of sizzling yellow-orange acid on the floor with bubbles (flat on the floor); 6) a patch of burning fire on the floor with tall flickering orange flames; 7) a puff of thick gray-brown smoke cloud; 8) a burst of dark red blood splatter on the floor (flat on the floor). No characters, no people, no weapons. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner of the whole image empty except the eighth effect kept small and away from the corner. No text, no letters, no numbers, no grid lines, no border. Do not use pink or magenta on the effects.
```

### 49. 던전 전용 일반 적 2종 · 🔢 모두 `idle 4, walk 6, attack 4, hit 2, death 5`
📎 콘셉트 아트 + 비슷한 적 그림 (49-1 → `subject.png` · 49-2 → `sentry.png`)
> 그림이 오면 제가 새 적으로 넣습니다. 계획: **변이 연구원** — 가까이 와서 할퀴고, 죽을 때 등의 가스통이 터져 **보라색 독가스 웅덩이**를 남김 (연구소 B2부터). **경비 로봇** — 두 다리로 걷는 경비 로봇, 3점사 + 정면 장갑 (스카이타워 40층부터).

#### 49-1. 변이 연구원 (연구소) · 🔧 **researcher**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a mutated lab researcher: a torn and stained white lab coat, an ID badge on a lanyard, a cracked gas mask with one lens broken, a dented metal gas canister strapped to the back leaking faint purple vapor, gray mottled skin with swollen purple veins on the hands and neck, hunched and twitching. Rows: row 1: 4 frames of idle twitching; row 2: 6 frames of a staggering walk; row 3: 4 frames of lunging forward and clawing with both hands; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, the gas canister bursting in a purple cloud as the body falls and lies on the ground. The same creature in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #00FF00 green background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use bright green on the character.
```

#### 49-2. 경비 로봇 (스카이타워) · 🔧 **guardbot**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a corporate security robot about human height walking on two digitigrade legs: a white and dark gray armored body scratched and dirty, yellow-and-black hazard stripes on the shoulders, a narrow visor head with a single red sensor line, a thick armored plate on the front of the torso, a compact gun built into the right forearm, thin purple mutant roots tangled around one leg. Rows: row 1: 4 frames of idle, the head scanning; row 2: 6 frames of a stiff mechanical walk; row 3: 4 frames of raising the arm gun and firing a short burst with recoil, no muzzle flash; row 4: 2 frames of getting hit, sparks flying; row 5: 5 frames of a death animation, sparking, the legs buckling and the robot collapsing on the ground. The same robot in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the robot.
```

### 50. 출격 결과 배경 (가로 16:9 2장) · 가공 없음
> 가운데에 결과 창이 올라가므로 **가운데는 어둡고 단순하게**, 볼거리는 양옆 · 아래에 둡니다 (38절 엔딩과 같은 방식).

#### 50-1. 탈출 성공 · `bg_extract.png`
```
Match the art style of the attached concept image. Create ONE wide 16:9 cinematic image: a rescue helicopter lifting off from a ruined rooftop in post-apocalyptic Seoul at dawn, seen from a distance, the survivor's silhouette with a heavy backpack sitting in the open side door, dust blown up by the rotors, the ruined city skyline below with smoke columns, the first pale orange sunlight on the horizon. Keep the center of the image darker and simpler, put the helicopter in the upper right and the rooftop in the lower left. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no logo, no watermark, no border.
```

#### 50-2. 사망 · `bg_death.png`
```
Match the art style of the attached concept image. Create ONE wide 16:9 cinematic image: a dropped survivor's backpack and a cracked helmet lying on a rainy ruined street in post-apocalyptic Seoul at night, a few spent shell casings around them, a distant flickering red neon sign reflected in the puddles, dark shapes of infected wandering in the fog far behind. Cold, quiet and heavy mood. Keep the center of the image dark and simple, put the backpack and helmet in the lower left. Detailed dark pixel art, desaturated colors with cold blue light and a little red. No people in focus, no text, no letters, no logo, no watermark, no border.
```

---

## 51. v2.0 한강 다리 (Lv30~34 · 7장) — 🔒 지금은 잠겨 있음 · ✅ v1.98.7 51-1~51-5 반영 (가로등 · 51-6 은 다시)
게임에는 다 들어가 있고 `js/data.js` 의 `V2_READY = false` 로 닫혀 있습니다 (주소 끝에 `?v2` 를 붙이면 미리 열려서 그림 확인 가능).
지금은 다른 그림에 물빛 색만 입혀 임시로 씁니다. 아래 4장이 오면 임시 줄을 바꾸고 `V2_READY = true`.

| 순서 | 🔧 이름 | 누구 · 무엇 | 지금 임시 그림 | 등록할 때 |
|---|---|---|---|---|
| ★1 | **drowned** | 물귀신 변이체 (한강 일반 적 · 가장 많이 나옴) | 탈주 실험체 + 물빛 | `js/assets.js` 의 `drowned:` 줄을 도구 결과로 **바꾸기** |
| ★2 | **pump** | 한강 배수 펌프장 (랜드마크 · 출격 지도 카드도 이 그림) | 코드 그림 | `landmarks` 안에 붙여넣기 |
| ★3 | **sumun** | 7장 보스 「한강 수문장」 | 파수꾼 + 물빛 | `sumun:` 줄 바꾸기 |
| 4 | **leech** | 필드 보스 「거머리」 | 군체 + 물빛 | `leech:` 줄 바꾸기 |
| (선택) | 다리 꾸미기 (51-5) · 한강 소품 (51-6) | 대교 아치 · 가로등 · 다리 바닥 · 둔치 소품 | 없음 (기존 소품) | 코드 연결이 필요 — 그림 오면 제가 붙임 |

📎 콘셉트 아트 + (캐릭터는) 1번 플레이어 그림 · 🔢 캐릭터 3장 모두 `idle 4, walk 6, attack 4, hit 2, death 5`
**색 규칙:** 한강 쪽은 **청록 · 진흙 갈색 · 녹슨 쇠** 위주로 (다른 맵과 구분). 물빛이라도 위험 표시는 초록이 아니라 주황 · 빨강.

### 51-1 ★ · 물귀신 변이체 · 🔧 **drowned**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a drowned river mutant: a bloated waterlogged human corpse with pale blue-gray wrinkled skin, long wet black hair hanging over the face, torn muddy rain jacket, river weeds and mud stuck to the body, long thin arms with webbed clawed fingers, water dripping, hunched and crawling posture. Rows: row 1: 4 frames of idle swaying and dripping; row 2: 6 frames of a lurching hunched run; row 3: 4 frames of lunging forward and grabbing with both clawed hands; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing into a wet heap on the ground. The same creature in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 51-2 ★ · 한강 배수 펌프장 · 🔧 **pump** · 정사각형
```
Match the art style of the attached concept image. Create ONE image of a single ruined concrete riverside drainage pump station on the Han River in Seoul: a low gray concrete main hall with a flat roof, a small square control tower with broken windows, three thick rusty orange pipes coming out of the wall and bending down into the ground, a large steel sluice gate frame on one side, a blinking yellow warning lamp on the tower, moss, water stains and cracks, a few sandbags at the door. The building stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the building: no river, no street, no ground, no people, no shadow, no text, no logos. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. Do not use pink or magenta on the building.
```

### 51-3 ★ · 한강 수문장 (7장 보스) · 🔧 **sumun**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge mutant floodgate keeper, two times human size: a hulking brute fused with rusty steel floodgate plates like armor on the shoulders and back, a broken heavy chain wrapped around one arm, a corroded iron valve wheel embedded in its chest, teal-gray skin covered in barnacles and river mud, glowing pale cyan eyes, water pouring from the joints. Rows: row 1: 4 frames of idle heavy breathing; row 2: 6 frames of a slow heavy stomping walk; row 3: 4 frames of raising both fists and slamming the ground; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling forward and lying on the ground. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 51-4 · 물귀신 군주 「거머리」 (필드 보스) · 🔧 **leech**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a giant leech-like river mutant, three times human size: a thick segmented slimy body standing upright like a worm, dark olive-brown wet skin with pale cyan spots, a huge round mouth full of rings of teeth at the top, several drowned human arms growing from its sides, small leeches dropping off its body. Rows: row 1: 4 frames of idle writhing; row 2: 6 frames of a slithering crawl forward; row 3: 4 frames of rearing back and striking forward with the round mouth; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 51-5 (선택) · 다리 꾸미기 — 길이 · 폭은 **코드가 정함**, 그림은 겉모습만
다리 **크기 · 모양 (몇 칸 넓이 · 강 폭 · 끊긴 곳 · 전망 쉼터)** 은 지도를 만드는 코드가 정합니다 → v1.98.6 에서 강 22칸 · 대교 10칸 · 쉼터로 넓혀 둠. 그림으로는 **다리 위 바닥 · 난간 · 아치 구조물** 을 바꿀 수 있습니다. 그림이 오면 제가 코드에 붙입니다.

#### 51-5a · 다리 바닥 · 난간 질감 6종 · `tex_bridge.png` (3×2) · 16-1 바닥 질감과 같은 방식
```
Match the art style of the attached concept image. Create ONE image with 6 separate square seamless top-down ground textures arranged in a 3 by 2 grid with thin empty gaps: 1. cracked dark asphalt bridge deck with a faded double yellow center line running vertically, 2. cracked dark asphalt bridge deck with a faded white dashed lane line running vertically, 3. gray concrete paving blocks of a bridge observation deck with small drains, 4. a steel expansion joint plate crossing a bridge deck horizontally, rusty, 5. a broken bridge deck edge with exposed rebar and crumbling concrete, 6. asphalt deck with dried mud, puddles and a few river weeds. Flat top-down view, no perspective, detailed dark pixel art, desaturated colors with warm orange highlights. No objects, no cars, no people, no text. Solid flat #FF00FF magenta background between the tiles.
```

#### 51-5b · 대교 아치 · 기둥 · 가로등 9종 · `props_bridge.png` (3×3) · 12절과 같은 방식 (★ 다리를 「한강답게」 만드는 핵심)
```
Match the art style of the attached concept image. Create ONE image with 9 separate isometric game props arranged in a 3 by 3 grid with wide empty gaps between them, every prop on a square diamond-shaped footprint viewed from the south corner: 1. a tall rusty steel arch truss segment of a large river bridge, rising high, 2. the same steel arch truss segment but broken and bent, 3. a thick concrete bridge pier rising out of the water with water stains, 4. a tall double-arm bridge street lamp with a warm orange light, 5. the same street lamp bent and dark, 6. a steel bridge guardrail section with a small rusty sign plate (no text), 7. a bridge observation deck bench with a broken coin binocular viewer, 8. a toll-booth-like small bridge control booth, windows broken, 9. a hanging cable stay anchor with snapped steel cables. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. No people, no shadow, no ground, no water, no text, no logos, no brand names. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. Do not use pink or magenta on the props.
```

#### 51-5c · 대교 옆 아치 (측면 트러스) 3종 · `props_arch.png` (가로로 3개) · 📐 **16:9** — v1.98.8 아치 다시
51-5b 의 아치는 **바닥까지 있는 작은 다리**라 난간에 세우면 옆에 다리가 또 붙은 것처럼 보였음 → **한쪽 난간에 세우는 아치 한 줄만** (바닥 · 도로 없음). 게임이 다리 양옆에 이어 붙여 긴 아치교를 만듦.
```
Match the art style of the attached concept image. Create ONE wide image with 3 separate pieces side by side with wide empty gaps between them, all drawn in the same isometric 3/4 top-down view, each piece running diagonally from the bottom-left to the top-right of its own area (like a fence seen from the south corner): 1. ONE side of a steel arch bridge: a single tall curved steel arch rib made of riveted dark rusty steel lattice beams, with thin vertical steel hanger rods dropping from the arch down to a straight horizontal steel bottom beam, both ends resting on small square concrete bases; 2. the same single arch side but broken in the middle, the arch rib snapped and bent down, some hanger rods hanging loose; 3. a short square steel end post with a warm orange warning lamp on top. Only the thin side structure: no bridge deck, no road surface, no floor, no ground, no water, no second parallel arch, no shadow, no text, no logos. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. Do not use pink or magenta on the structure.
```

### 51-6 (선택) · 한강 소품 9종 · `props_hangang.png` (3×3) · 12절과 같은 방식
⚠ v1.98.7: 첫 결과는 소품마다 **검은 바닥 판**이 붙어 와서 못 씀 → 프롬프트 끝에 이 문장을 붙여 다시: `Each prop stands alone on the magenta background: do not draw any floor tile, base plate, platform or ground under the props.` (51-5b 다리 소품의 가로등도 같은 이유로 보류 — 가로등 2개만 이 문장을 붙여 다시 뽑으면 바로 넣음)
```
Match the art style of the attached concept image. Create ONE image with 9 separate isometric game props arranged in a 3 by 3 grid with wide empty gaps between them, every prop on a square diamond-shaped footprint viewed from the south corner: 1. a broken concrete bridge railing section with bent steel bars, 2. a rusty swan-shaped pedal boat lying on its side, 3. a toppled row of public rental bicycles, 4. a faded orange life ring on a short post, 5. a riverside convenience store folding table with two plastic chairs and a broken parasol, 6. a stack of sandbags with a flood warning light, 7. a half-sunken rusty patrol boat bow, 8. a tangle of river reeds and floating trash, 9. a cracked concrete bridge pillar stump. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. No people, no shadow, no ground, no text, no logos, no brand names. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. Do not use pink or magenta on the props.
```

---

## 54. 지역마다 특색 소품 (v2.0.10 후속) · 한 장에 9개 (3×3) · 6장
피드백 「지역마다 특색이 없다 · 오브젝트 배치가 적재적소여야 한다」. v2.0.10 에서 **장면(묶음) 배치와 지역별 소품 비율**은 코드가 먼저 해 두었고, 지금은 **기존 그림을 돌려 쓰는 상태**입니다. 이 6장이 오면 지역마다 **그 동네에만 있는 소품**이 생깁니다.
📐 **16:9** · 📎 콘셉트 아트 첨부 · 글자·상표 없음 (간판 글씨는 게임이 씀)

| 장 | 파일 이름 | 지역 | 연결될 자리 (코드) |
|---|---|---|---|
| 54-1 | `props_myeongdong.png` | 명동 (쇼핑 · 관광 거리 · Lv1~4) | kiosk · fishcart · handcart · clothesbin 자리 (노점 줄) |
| 54-2 | `props_jongno.png` | 종로 (옛 서울 · 궁궐 · 포차 골목 · Lv5~9) | handcart · fishcart · phonebooth · 포차 골목 |
| 54-3 | `props_yongsan.png` | 용산 (군사구역 · Lv10~15) | barricades · hg_sandbag · floodlight 자리 (검문소) |
| 54-4 | `props_yeouido.png` | 여의도 (금융 · 방송국 · 한강 공원 · Lv15~22) | busshelter · mailbox · phonebooth · bikes · delivery 자리 (정류장) |
| 54-5 | `props_gangnam.png` | 강남 (유흥 · 성형외과 · 고급 상가 · Lv22~26) | billboard · delivery · trashpile 자리 (유흥가) |
| 54-6 | `props_jamsil.png` | 잠실 (놀이공원 · 호수 · 야구장 · Lv25~30) | ticketbooth · kiosk · parasol · bikes 자리 (놀이공원 입구) |

**등록할 때:** `new` 폴더에 파일 이름대로 올려 주면 제가 9개를 잘라 `js/assets.js` 에 넣고, `js/city.js` 의 지역별 장면(`SCENES`)과 길가 비율(`CW`)에 연결합니다. 9개가 다 쓰이지 않아도 괜찮아요 (맘에 안 드는 칸은 비워 두면 건너뜀).

### 54-1 · 명동 (쇼핑 · 관광 거리 · Lv1~4) · `props_myeongdong.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined crowded Seoul shopping street (Myeongdong), each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a Korean street-food stall with a striped faded awning, a grill and skewers; a cosmetics shop sandwich-board stand with a blank panel; a tourist gift-and-flower cart with wilted flowers; a collapsed shop roll shutter with two dusty mannequins behind it; a bent blank neon sign pole; a pile of abandoned tourist suitcases and a rolling luggage cart; a dented drink vending machine with a cracked front; a street musician's busking amp and speaker on a small crate; a stack of colorful shopping bags and boxes spilling onto the pavement. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 54-2 · 종로 (옛 서울 · 궁궐 · 포차 골목 · Lv5~9) · `props_jongno.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined old-town Seoul (Jongno) next to a palace, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a pojangmacha tent stall with an orange tarp roof, plastic stools and a few green soju bottles on a folding table; a small curved-roof hanok gate fragment (traditional Korean tile roof on two wooden posts, partly collapsed); a traditional stone lantern; a stone guardian base pedestal with chipped carvings; a pole with a string of faded paper lanterns; an old traditional-market stall with hanging dried fish and cloth bundles under a tarp; an antique and jewelry shop sidewalk display shelf with a dusty glass case; a low stone stair bench with moss; a big traditional wooden drum on a stand with a torn skin. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 54-3 · 용산 (군사구역 · Lv10~15) · `props_yongsan.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined Korean military zone in Yongsan, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a small military checkpoint guard booth with a red-and-white striped barrier arm; a row of concrete jersey barriers with faded paint; a coil section of razor wire fence on posts; a sandbag machine-gun nest with an empty tripod; a stack of olive military supply crates under a tarp; a camouflage-net tent over a field table; a portable generator beside a floodlight tripod; an abandoned olive military jeep with flat tires; a field radio table with antenna and a folding chair. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 54-4 · 여의도 (금융 · 방송국 · 한강 공원 · Lv15~22) · `props_yeouido.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined Seoul financial district and riverside park (Yeouido), each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: an office-district bus stop with a cracked glass shelter and a blank route board; a broadcast news van with a bent satellite dish on the roof; a stock-ticker pole kiosk with a dead dark screen; a dead cherry-blossom tree with a few pale pink petals; a riverside picnic mat with an overturned cooler and a folding chair; a row of three broken flagpoles with tattered flags; large office-lobby planters with dead shrubs; a security turnstile gate with a cracked glass panel; a pile of rental bicycles tangled together. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 54-5 · 강남 (유흥 · 성형외과 · 고급 상가 · Lv22~26) · `props_gangnam.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined luxury nightlife district in Gangnam, Seoul, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a tall blank neon-frame billboard tower with dead lights; a nightclub entrance with a velvet rope, chrome bollards and a dusty red carpet; an abandoned low sports coupe with a smashed windshield; a valet stand podium with a bunch of keys on a board; a clinic standing banner frame with a blank face-shaped panel and a rolling stool; a cluster of food-delivery scooters with boxes on the back; a snapped LED-screen pole with a shattered screen; a bubble-tea and coffee kiosk with a broken glass counter; a smashed designer storefront window with a mannequin in a torn evening dress. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 54-6 · 잠실 (놀이공원 · 호수 · 야구장 · Lv25~30) · `props_jamsil.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined amusement park and lake park in Jamsil, Seoul, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a striped amusement-park ticket booth with a blank window; a balloon vendor cart with deflated faded balloons hanging; a cotton-candy cart with a rusted spinning bowl; a broken carousel horse on a bent pole; a baseball-stadium turnstile with faded pennant flags; a giant cartoon mascot costume head lying on its side (generic bear-like, no logo); a rack of paddle swan boats stacked on the lakeshore; a park bench with a bent lamp post; a few stacked fireworks launch crates with burnt fuses. Detailed dark pixel art, desaturated colors with warm orange highlights, worn, dusty and abandoned. NO text, NO letters, NO logos, NO brand names anywhere (signs and banners must be blank or just color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

## 55. 연구소 · 스카이타워 · 한강 특색 소품 (v2.0.11 후속) · 한 장에 9개 (3×3) · 3장
54절(서울 지역 6곳)과 같은 방식. 이미 있는 그림(연구소 `props_lab.png` 10종 · 스카이타워 `props_tower.png` 10종 · 한강 `hg_*` 소품)과 **겹치지 않는 것**만 골랐습니다. 던전 안은 방마다 장식을 더 깔고, 한강은 둔치 · 다리 위 장면에 연결할 예정입니다.
📐 **16:9** · 📎 콘셉트 아트 첨부 (연구소 · 타워는 기존 `props_lab.png` · `props_tower.png` 도 같이 첨부하면 그림체가 맞음) · 글자·상표 없음

| 장 | 파일 이름 | 어디에 |
|---|---|---|
| 55-1 | `props_lab2.png` | 여의도 지하 연구소 |
| 55-2 | `props_tower2.png` | 스카이타워 |
| 55-3 | `props_hangang2.png` | 한강 다리와 둔치 |

**등록할 때:** `new` 폴더에 파일 이름대로 올려 주면 제가 9개를 잘라 `js/assets.js` 에 넣고 연구소 · 타워 방 장식과 한강 장면 배치에 연결합니다. 마음에 안 드는 칸은 비워 두면 건너뜀.

### 55-1 · 여의도 지하 연구소 · `props_lab2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects from an abandoned underground bio-research laboratory under Yeouido, Seoul (a chimera escaped here), each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: a tall rack of cracked specimen jars holding pale floating organs in murky green liquid; a hazmat suit and helmet rack with three torn suits hanging; a decontamination shower booth with a fogged glass door and a rusted drain; a stack of yellow-black hazard barrels, one leaking a faint glowing teal fluid (plain hazard stripes, no text); a centrifuge and autoclave machine with dark gauges and loose cables; a hospital gurney with leather restraints and a tipped-over IV stand; an overhead monorail sample cart with open crates of broken vials; a shattered glass containment cell with huge claw gouges in the steel frame; an emergency power panel with exposed cables and a blinking red warning lamp. Detailed dark pixel art, desaturated cold steel-blue and grey colors with sickly teal glows and a few warm orange emergency lights. NO text, NO letters, NO numbers, NO logos, NO brand names anywhere (labels, screens and signs must be blank or plain color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty. Do not use pink or magenta inside the objects.
```

### 55-2 · 스카이타워 · `props_tower2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects from an abandoned skyscraper office tower in Seoul overgrown by a purple mutant root organism, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: a curved lobby reception desk with dead monitors and a toppled brass bell; a shattered revolving glass door with a few purple roots pushing through; a snack vending machine and a coffee machine with cracked fronts; a server rack wrapped in thick purple roots with a dim green light; a glass trophy and award display case with dusty empty shelves; a cluster of four office cubicles with low partitions, monitors and tangled chairs; a tall observation window frame with a broken brass telescope facing outward; a cocoon of dark purple roots with a few faintly glowing pods; a collapsed pile of ceiling tiles, air ducts and hanging cables. Detailed dark pixel art, desaturated beige, grey and steel-blue with glowing dark-purple roots and a few warm orange emergency lights. NO text, NO letters, NO numbers, NO logos, NO brand names anywhere (labels, screens and signs must be blank or plain color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty. Do not use pink or magenta inside the objects.
```

### 55-3 · 한강 다리와 둔치 · `props_hangang2.png`
```
Match the art style of the attached concept image. Create ONE image with a 3 by 3 grid of 9 separate objects from a ruined Han River bridge deck and riverside park in Seoul after the great collapse, with river mud and rust everywhere, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), same lighting from the upper left. In order, left to right, top to bottom: an angler's spot with a folding chair, a bucket of dead fish and two rods leaning on a rail; a riverside outdoor exercise machine set (two pieces on one base) with rusted handles; a plastic picnic table with several empty instant-noodle cups, chopsticks and a convenience-store noodle cooking machine beside it; a flood-gate valve wheel on a rusty pipe stand with a puddle; a lifebuoy post with a throw-rope box, one buoy missing; a rusted floating ferry dock pontoon section with mooring bollards and a coiled rope; a muddy abandoned family tent camp with a folding wagon and a tipped cooler; a bridge maintenance gantry cart with a rusted cable spool and orange safety cones; a half-sunken police patrol boat tilted at the bank with its blue light bar broken. Detailed dark pixel art, desaturated teal, river-mud brown and rusty iron colors with warm orange highlights. NO text, NO letters, NO numbers, NO logos, NO brand names anywhere (labels, screens and signs must be blank or plain color shapes). Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty. Do not use pink or magenta inside the objects.
```

## 63. 서울 첫인상 패키지 (최종 정리 · 63·64절을 이걸로 대체) · 아트 10장
**왜 서울부터인가:** 처음 켜면 **캠프 → 명동 → 종로** 순서로 보게 됩니다. 인천은 천천히 해도, 이 세 곳이 첫인상을 정합니다. 게임이 이미 바뀐 것 (v2.0.56~59): 캠프는 **지하 벙커(대합실)**, 용산은 **낮은 막사 · 연병장**, 잠실은 **아파트 단지**.

### 순서 (★ = 먼저)
| 순서 | 파일 이름 | 내용 | 바뀌는 곳 |
|---|---|---|---|
| 1 ★ | `concept_camp.png` | 지하 벙커 캠프 분위기 기준 그림 | (기준 · 이후 캠프 그림에 첨부) |
| 2 ★ | `tex_camp_wall.png` | 벙커 벽 3종 (세로 패널) | 캠프 벽 (지금은 연구소 벽을 빌려 씀) |
| 3 ★ | `tex_camp_floor.png` | 벙커 바닥 3종 | 캠프 바닥 (지금 천막 광장 바닥) |
| 4 ★ | `props_camp2.png` | 벙커 생활 소품 9종 | 캠프 소품 (천막 · 상자 외에 더함) |
| 5 ★ | `concept_myeongdong.png` | 명동 분위기 기준 그림 | (기준) |
| 6 ★ | `props_myeongdong2.png` | 명동 소품 9종 (54-1과 안 겹치게) | 명동 거리 |
| 7 | `tex_dist3b.png` | 용산 군 부지 외벽 3종 (막사 · 격납고 · 위병소) | 용산 낮은 건물 |
| 8 | `tex_dist7b.png` | 잠실 아파트 단지 외벽 3종 | 잠실 판상형 아파트 |
| 9 | `tex_roof_seoul.png` | 서울 공통 옥상 3종 (콘크리트 · 방수 페인트 · 자갈) | 모든 서울 지도 (지금 돌려쓰는 것 대체) |
| 10 | `tex_ground_seoul.png` | 서울 공통 바닥 3종 (아스팔트 · 보도블록 · 맨홀 구역) | 모든 서울 지도 |

### 이번에 고친 점 (이전 프롬프트의 문제)
| 문제 | 고침 |
|---|---|
| 63-1이 "남동공단 그림을 따라"라고 써서 서울 분위기가 공단처럼 나올 수 있었음 | 서울 콘셉트는 **처음의 "최종 이 느낌" 그림 + 게임 스크린샷**을 첨부하도록 바꿈 |
| 그림마다 밝기 · 채도가 달라 합치면 튐 | 모든 프롬프트에 **같은 색 규칙**(어두운 회색 바탕 + 주황 포인트 + 초록 비상등 한 가지)을 문장으로 넣음 |
| 소품이 너무 커서 사람 옆에서 안 맞음 | **크기 기준 문장** 추가: 사람 키 = 소품 높이의 기준 (아래 공통 문장) |
| 글자 · 로고가 가끔 섞여 나옴 | 모든 프롬프트 끝에 **NO text** 반복 + 간판은 "blank" |

### 첨부 (모든 프롬프트 공통) 
📎 ① 처음의 콘셉트 아트 ② 게임 스크린샷 한 장 (벙커는 `ref_camp_bunker.png`, 명동은 `ref_myeongdong.png`). 공통 문장(색 · 크기 규칙)은 **각 프롬프트 안에 이미 들어 있어서** 그대로 복사만 하면 됩니다.

### 63-1 ★ · 벙커 캠프 콘셉트 · `concept_camp.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, strategy-game view) of a survivor camp inside a closed underground subway concourse of Seoul City Hall station, 20 years after the collapse. A rectangular hall with thick dirty concrete walls, ceiling pipes and cable bundles, flickering fluorescent tube lights, yellow-and-black hazard lines painted on the cracked tile floor, a faded blank subway line map on the wall, broken fare gates and ticket machines near the entrance, a small oil-drum fire in the middle with a few mismatched chairs around it, army tents and bunk beds along one wall, a medic corner with a white curtain, a workbench with tools, stacked supply crates, a diesel generator with fuel cans, a radio table with an antenna. Warm orange lamplight pools against a cold blue-grey dark hall. About eight small survivors going about their day. No sky, no sun. NO text, NO letters, NO logos anywhere (all signs blank). No magenta background needed (this is a reference picture).
```

### 63-2 ★ · 벙커 벽 3종 · `tex_camp_wall.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate TALL flat wall texture panels side by side, each a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth) of an underground subway concourse wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. From left to right: 1) dirty white glazed subway tile wall with a dark grime band, cracked tiles and a yellow-black hazard stripe along the bottom; 2) bare poured concrete wall with form-board marks, rusty water streaks, a bolted steel cable tray across the middle and a small caged emergency lamp; 3) a steel-plated bulkhead wall with big rivets, a painted-out blank panel and a dim green emergency light bar. Evenly lit, no cast shadows, no people. Dark pixel art matching the attached images. No text, no letters, no numbers, no logos. Do not use pink or magenta on the walls.
```

### 63-3 ★ · 벙커 바닥 3종 · `tex_camp_floor.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 1 row of 3 separate SQUARE ground texture panels for an underground subway concourse, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no objects), in its own equal cell with thin magenta #FF00FF gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. Left to right: 1) worn beige-grey square station floor tiles with grime, cracks and a few missing tiles; 2) dark concrete floor with oil stains, drag marks and faded yellow-black hazard paint worn away at the edges; 3) a metal diamond-plate floor with rust and bolts, partly covered by a thin dirty rubber mat. Evenly lit, low contrast so characters stand out on top. Dark pixel art matching the attached images. No text, no logos.
```

### 63-4 ★ · 벙커 생활 소품 9종 · `props_camp2.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate objects for an underground survivor camp, each centered in its own equal cell with wide empty space between them, every object upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above) seen from the front-left. In order, left to right, top to bottom: a double bunk bed with grey blankets and a hanging lamp; a clothes-drying line between two poles with rags; a wall-mounted blank notice board with paper scraps; a large blue plastic water tank with a tap and a few buckets; a stack of supply shelves with canned food and boxes; a canvas-curtain partition on a metal frame; a ceiling-pipe segment standing as a free post with hanging cables and a caged lamp; a shared dining table with benches and tin bowls; a small altar-like memorial shelf with candles and folded paper notes. NO text, NO logos. Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 63-5 ★ · 명동 콘셉트 · `concept_myeongdong.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, strategy-game view) of Myeongdong, Seoul's crowded shopping street, abandoned 20 years after the collapse, at dusk. A narrow cracked road lined with tightly packed 4 to 7 storey shops with EMPTY blank signboard frames and torn striped awnings, dead street-food stalls, tilted cosmetics sandwich boards, abandoned tourist suitcases, a dented vending machine, broken neon tubes hanging from facades, and in the background a hill with a gothic brick cathedral with a broken spire catching the last orange light. Wet asphalt reflecting a few warm shop lights, scattered trash, a burnt-out taxi, a few infected shapes in the distance. Cold blue-grey shadows with warm orange accents. NO text, NO letters, NO logos or brand names (all signs blank). Reference picture, no magenta background.
```

### 63-6 ★ · 명동 소품 2 · `props_myeongdong2.png` · 📐 16:9 (54-1과 안 겹침)
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined crowded Seoul shopping street (Myeongdong), each centered in its own equal cell with wide empty space between them, every object upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view seen from the front-left. In order, left to right, top to bottom: a tteokbokki and fish-cake street cart with a steam-stained cover and metal trays; a rack of abandoned souvenir hanbok costumes on a wheeled stand; a tilted drugstore blank A-frame sign with scattered sample jars; a row of dead electric scooters chained to a pole; a broken touchscreen tourist information kiosk with a cracked screen; a toppled blank advertising column with torn posters; a closed money-exchange booth with a bent grille; a heap of paper shopping bags and a toppled mannequin torso; a manhole with orange traffic cones and a hazard tape stand. NO text, NO logos. Plain solid magenta #FF00FF background, no shadows, no ground, no grid lines, leave the bottom-right corner empty.
```

### 63-7 · 용산 군 부지 외벽 3종 · `tex_dist3b.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: 1) a low military barracks wall of dull olive-grey painted concrete block with a small barred window and a stencil-style empty number plate area; 2) a large aircraft-hangar style corrugated steel wall with a big rolling door edge, rust streaks and a faded yellow stripe; 3) a guardhouse wall of reinforced concrete with a narrow slit window, sandbag base and a coil of rusty barbed wire along the top. Evenly lit, no cast shadows, no sky, no people. No text, no letters, no numbers, no logos. Do not use pink or magenta on the walls.
```

### 63-8 · 잠실 아파트 단지 외벽 3종 · `tex_dist7b.png` · 📐 16:9
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: 1) a plain 1990s Korean apartment block side wall of pale beige paint, cracked and streaked, with one small stairwell window and an EMPTY blank building-number area; 2) a corridor-type apartment front with a long orange railing, rows of closed doors and tiny windows (one storey, one bay); 3) a newer high-rise apartment wall of grey panels with a balcony window sealed with plastic and rusty air-conditioner brackets. Evenly lit, no cast shadows, no sky, no people. No text, no letters, no numbers, no logos. Do not use pink or magenta on the walls.
```

### 63-9 · 서울 공통 옥상 3종 · `tex_roof_seoul.png` · 📐 16:9 (61-3과 같은 방식)
```
Match the art style of the attached images (the concept image and the in-game screenshot); use the screenshot only as a style and scale reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with 3 separate square flat rooftop textures side by side for a ruined Seoul city, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic), in its own equal cell with wide empty space between them. Each tiles seamlessly: left edge matches right edge, top edge matches bottom edge, no border. From left to right: 1) cracked grey concrete roof with puddle stains and a few vent scars; 2) peeling green waterproof paint roof with bare grey patches; 3) tar-and-gravel roof with dark patches and scattered pebbles. Evenly lit, no shadows, no objects, no people. Dark pixel art matching the attached images. Solid flat #FF00FF magenta between and around the three squares. No text.
```

### 63-10 · 서울 공통 바닥 3종 · `tex_ground_seoul.png` · 📐 16:9 (v2.0.68 수정판)
**왜 고쳤나:** 같은 그림을 칸마다 잘라 반복하는데, 작은 무늬(벽돌 · 잔 균열)가 규칙적이면 넓은 곳에서 격자로 보입니다. 그래서 ① **큰 판석 · 큰 얼룩 · 큰 균열** 위주로, ② 가장자리 4면이 이어지도록, ③ **밝기 차이가 작게** (캐릭터가 위에서 잘 보이게) 요구합니다. 광장용 큰 판석 1장을 더해 3종 → 광장 · 보도 · 도로.
```
Match the art style of the attached images (the concept image and the in-game screenshot); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 1 row of 3 separate SQUARE ground texture panels for a ruined Seoul city, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no objects, no people, no shadows), in its own equal cell with thin solid #FF00FF magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY: the left edge matches the right edge and the top edge matches the bottom edge. IMPORTANT for all three: use LARGE shapes only (large slabs, large stains, a few long cracks) and avoid any small repeating pattern, avoid a regular grid of identical tiles, and keep the brightness difference between light and dark areas small (low contrast) so characters stand out on top. Left to right: 1) a wide plaza of big grey-brown stone slabs, each slab about one quarter of the panel width, laid with offset joints, every slab a slightly different shade, a few long cracks crossing slab joints, one or two chipped corners, soft dust and a couple of big dark water stains; 2) a sidewalk of medium grey paving slabs about one eighth of the panel width, with moss only in a few joints, two missing slabs showing dirt, and a faded patch of tactile yellow strip at one edge area (no more than one); 3) cracked dark asphalt for a road with patched repairs in slightly different greys, oil stains, one or two long cracks, and NO lane paint at all. No text, no letters, no numbers, no logos.
```

**등록할 때:** `art_raw/new/` 에 파일 이름대로 올려 주세요. 1·5번은 기준 그림이라 게임에 안 넣고 **2~4번 · 6번을 만들 때 첨부**합니다. 순서는 1 → 2·3·4, 5 → 6 → 7·8 → 9·10.

## 64. 건물 안 칸막이 그림 (v2.0.71 · 얇은 칸막이용) · 3종 · `tex_partition.png`
게임 안 건물 내부가 **얇은 칸막이로 방이 나뉘게** 바뀌었습니다 (복도형 · 두 방형). 지금은 단색 회벽으로 그려지고, 이 그림이 오면 칸막이 양면에 입혀집니다. 칸막이는 **허리~가슴 높이(약 1.2m)**, 두께는 얇은 판 하나입니다.
📎 첨부: 벙커 또는 명동 스크린샷 1장 (그림체 기준) · 📐 16:9 · 마젠타 배경 · 글자 · 로고 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate flat interior partition wall panels side by side, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth, no thickness shown) of a single low interior partition, about 1.2 meters tall and 1.6 meters wide, shown as a horizontal rectangle with width to height ratio 4:3 filling most of its cell, with plain empty magenta above it. The panel's left and right edges must be plain (no end caps) so that panels can be placed side by side. From left to right: 1) a cheap plasterboard partition in dirty cream paint with a darker lower wainscot band, a few cracks, peeling patches and a dark baseboard; 2) a glass shopfront partition: a thin dark metal frame holding two large panes, one pane cracked and dusty, the other with a faded translucent film, no text; 3) a wooden office partition made of vertical planks with a mid rail, scratched and water-stained, one plank missing. Evenly lit, no cast shadows, no people, no objects. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```
(받으면 `tex_partition.png` → 칸막이 3종으로 등록하고, 칸막이 칸마다 섞어 입힙니다. 유리 칸막이는 나중에 **총알은 막고 시야는 통과**하는 별도 종류로 확장할 수 있습니다.)

### 64-2 · 칸막이 변형 3종 · `tex_partition2.png` · 📐 16:9 (64절 그림과 같은 방식 · 같은 비율)
📎 첨부: 64절에서 만든 `tex_partition.png` + 스크린샷 1장 (그림체를 맞추기 위해)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate flat interior partition wall panels side by side, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth, no thickness shown) of a single low interior partition, about 1.2 meters tall and 1.6 meters wide, shown as a horizontal rectangle with width to height ratio 4:3 filling most of the width of its cell, placed at the BOTTOM of its cell with plain empty magenta above it (same layout as the attached partition sheet). The panel's left and right edges must be plain (no end caps) so that panels can sit side by side. From left to right: 1) a hospital-style partition of dirty white glazed tiles on the lower half and pale green paint above, with cracked tiles, a dark grout grid and a few brown stains; 2) a clean-looking but dusty glass partition in a thin steel frame with ONE large pane covered by a frosted translucent film, scratched, with a small unfrosted clear patch in a corner, no text; 3) a riveted steel panel partition in dull grey-blue paint with horizontal ribs, rust streaks at the bottom, two bolted patch plates and one faded yellow-black hazard stripe near the bottom edge. Evenly lit, no cast shadows, no people, no objects. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```

### 64-3 · 칸막이 끝 기둥 3종 · `tex_partition_post.png` · 📐 16:9 (방 입구 양옆에 세우는 가는 기둥 — 문틀 대신)
방 문(2칸 틈)이 지금은 그냥 뚫린 틈이라 방 입구로 읽히지 않습니다. 틈 양옆에 이 기둥을 세워 입구를 표시합니다.
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent of emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate flat posts side by side, separated by thin vertical solid #FF00FF magenta stripes. Each post is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth) of a single slim vertical door post that stands at the end of a low interior partition: about 0.3 meters wide and 1.2 meters tall, shown as a tall narrow rectangle with width to height ratio 1:4, centered in its cell and standing at the BOTTOM of its cell, with plain empty magenta around it. From left to right: 1) a square steel post with a worn dark metal cap, bolted base plate and a thin strip of faded yellow-black hazard paint; 2) a square wooden post with a chipped flat cap, nail heads and scratches; 3) a concrete post with exposed rebar at the top, cracks and a green-grey stain. Evenly lit, no cast shadows, no people, no objects. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the posts.
```
(받으면 칸막이 틈 양옆에 기둥을 세우고, 두 장 모두 `art_raw/new/`에 올려 주세요: `tex_partition.png` · `tex_partition2.png` · `tex_partition_post.png`)

## 65. 가게 안 소품 · 종류별 전용 소품 18종 · 2장 (3×3 × 2) · v2.0.78 예정

지금 가게 안 소품(진열대·책상·창구·세탁기)은 **단색 상자**로 그려집니다. 이 그림이 오면 가게 종류마다 어울리는 전용 소품이 놓입니다. 사진처럼 그리지 말고 **기존 소품 시트와 같은 그림체**로 만들어 주세요.
📐 **16:9** · 📎 스크린샷 1장(가게 안이 보이는 것) + 기존 소품 시트 1장(예: `assets/props_jongno.png`) · 🎨 배경 마젠타 · 글자 · 상표 없음
연결될 자리(코드): 병원 · 약국 · 은행 · 파출소 · PC방 · 세탁소 · 노래방 · 미용실 · 학원 · 서점 · 카페 · 분식집 · 편의점 · 마트

### 65-1 · 가게 소품 A (병원 · 약국 · 은행 · 파출소 · PC방 · 세탁소 · 노래방 · 미용실 · 학원) · `props_shop1.png`
```
Match the art style of the attached images (one in-game screenshot and one existing prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a desk is 0.75 meters tall, a chair seat 0.45 meters, a hospital bed 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects from different ruined shops, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a hospital bed with a stained mattress and a bent IV stand; a glass medicine cabinet with empty shelves and a few broken bottles; a bank teller counter with a cracked glass screen and a small slot; a police station reception desk with a dusty radio and a stack of papers; a gaming PC desk with two dark monitors and a tilted chair; a row of two industrial washing machines with open doors; a karaoke booth bench with a small table and a dead screen; a barber chair with a mirror stand and a rusty sink; a school desk with a chair and a tilted chalkboard stand. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

### 65-2 · 가게 소품 B (서점 · 카페 · 분식집 · 편의점 · 마트 · 공통) · `props_shop2.png`
```
Match the art style of the attached images (one in-game screenshot and one existing prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a shelf is 1.6 meters tall, a table 0.75 meters, a chair seat 0.45 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects from ruined shops, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a tall bookshelf with fallen books and a ladder; a cafe table with two chairs and a cracked cup; a cafe counter with an old espresso machine; a street-food counter with a rusty steel pot and a stack of paper bowls; a convenience store drink cooler with a cracked glass door and a few cans; a supermarket shelf with torn boxes and a tipped basket; a checkout counter with a dead cash register and a conveyor belt; a shopping cart tipped on its side with a broken wheel; a cardboard box stack with a plastic crate and a mop bucket. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

**등록할 때:** `art_raw/new/` 에 `props_shop1.png` · `props_shop2.png` 로 올려 주세요. 제가 18개를 잘라 가게 종류별로 연결합니다 (배치 규칙은 지금 칸 그대로 · 소품 크기만 그림에 맞춤).

## 66. 전 맵 공통 소품 · 길거리 18종 · 2장 (3×3 × 2) · `props_common1.png` `props_common2.png`

지금 길가 소품(가로등 · 벤치 · 차 · 나무 등)은 대부분 그림이 있습니다. 이 장은 **어느 지역에나 놓을 수 있는, 아직 없는 공통 소품**입니다 (도로 표지판 · 펜스 · 변압기 같은 것). 받으면 모든 서울 · 인천 맵의 길가 · 골목에 섞어 놓아 길이 덜 단조롭게 됩니다.
📐 **16:9** · 📎 스크린샷 1장(길거리가 보이는 것) + 기존 소품 시트 1장(예: `assets/props_jongno.png`) · 🎨 배경 마젠타 · 글자 · 상표 없음

### 66-1 · 길거리 공통 A · `props_common1.png`
```
Match the art style of the attached images (one in-game screenshot and one existing prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a road sign pole is 2.5 meters, a concrete barrier 0.8 meters, a chain-link fence section 1.8 meters, a transformer box 1.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate street objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a bent road sign pole with a blank faded blue sign panel; a stack of orange-and-white road construction barricades knocked over; a short section of rusted chain-link fence with a torn gap; a row of two concrete jersey barriers with chipped paint; a grey electrical transformer box with open door and hanging wires; a dented metal street trash can on its side with spilled garbage; a toppled wooden utility pole piece with cables; a rusty steel manhole cover leaning against a curb piece; a collapsed bus-stop timetable stand with a cracked glass panel. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

### 66-2 · 길거리 공통 B · `props_common2.png`
```
Match the art style of the attached images (one in-game screenshot and one existing prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a shopping trolley 1 meter, a plastic crate 0.4 meters, a wooden pallet 0.15 meters high. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate street objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a wrecked baby stroller with a torn canopy; a rusty wheelchair tipped on one wheel; a pile of wooden pallets with broken planks; a stack of grey plastic crates with a tarp thrown over them; a street vending cart with a faded umbrella and no goods; a rusted metal planter box with dead plants and cigarette stubs; a collapsed tent made of blue tarp and sticks; a rolled-up dirty carpet with a broken lamp; an old CRT television and a radio dumped on a milk crate. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

## 67. 바닥 얼룩 · 흔적 데칼 9종 · `decals_common.png` (3×3)

바닥에 얹는 납작한 그림입니다 (물체가 아니라 얼룩 · 균열). 지금은 일부를 코드로 그리고 있어 단조롭습니다. 받으면 길 · 광장 · 실내 바닥에 무작위로 섞어 깔립니다.
📐 **16:9** · 📎 스크린샷 1장 · 🎨 배경 마젠타 · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic green. Create ONE image with a 3 by 3 grid of 9 separate FLAT ground decals, each centered in its own equal cell with wide empty space between them, each decal seen from the same isometric top-down view as the ground of the game (flat on the floor, as if painted onto a tile, camera about 35 degrees above), no objects standing up, soft irregular edges that fade out. In order, left to right, top to bottom: a branching crack in asphalt; a large dried dark-red stain with a drag mark; an oil puddle with a faint rainbow sheen; scattered shattered glass shards; a pile of ash and burnt paper; a circular rusty drain grate with leaked brown water; a patch of dead moss and mud on concrete; tire skid marks curving across the ground; a splash of faded yellow paint with chipped edges. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no logos, no ground tile outline.
```
(받으면 `art_raw/new/` 에 `props_common1.png` · `props_common2.png` · `decals_common.png` 로 올려 주세요. 소품은 길가에 섞어 놓고, 데칼은 바닥 위에 무작위로 깔도록 등록합니다.)

## 68. 간판 판 변형 · 빈 판 14종 (글자는 코드가 씀) · 3장 · v2.0.92 예정

간판은 **빈 판 그림 위에 코드가 한글 글자와 네온 빛을 얹는 방식**입니다 (`ART.signs`: wide 5 · tall 5 · door 4). 판 모양이 5종뿐이라 같은 간판이 반복돼 보입니다. **글자가 없는 빈 판**을 더 만들어 주세요 (글자를 넣으면 겹쳐서 안 읽힙니다).
📐 판 그림 3장 · 🎨 배경 마젠타 · 📎 기존 `assets/signs/sign_wide.png` 첨부

### 68-1 · 가로 간판 빈 판 · `sign_wide2.png` (16:9)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK horizontal shop sign boards stacked vertically, separated by thin horizontal solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a long rectangular sign about 5 times wider than tall, filling the width of its row, with absolutely NO text, NO letters, NO symbols and NO logos on the face (the face is left empty and dark so text can be added later). From top to bottom: 1) a dented steel lightbox sign with a cracked translucent dark face and a rusty frame; 2) a dark wooden board with a carved border and peeling paint; 3) a flat black plastic panel sign with a thin bright border tube (unlit) and a few missing screws; 4) a corrugated metal sign with a bolted frame and rust streaks; 5) a glass-fronted lightbox sign with the glass shattered at one corner and a dead tube light inside. Evenly lit, no cast shadows, no people, no objects, no text.
```

### 68-2 · 세로 간판 빈 판 · `sign_tall2.png` (16:9)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK vertical shop sign boards side by side, separated by thin vertical solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a tall narrow sign about 3 times taller than wide, with absolutely NO text, NO letters, NO symbols and NO logos on the face (face left empty and dark). From left to right: 1) a tall steel lightbox with a bent corner and a dead tube; 2) a narrow wooden plank sign with a rope hanging from the top; 3) a tall black plastic panel with a chipped white border; 4) a rusty perforated metal board with a mounting bracket on its side; 5) a vertical glass lightbox with a crack running down it. Evenly lit, no cast shadows, no people, no objects, no text.
```

### 68-3 · 문 위 판 + 차양 · `sign_door2.png` (16:9)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 4 separate BLANK shop door-header boards stacked vertically, separated by thin horizontal solid #FF00FF magenta stripes. Each is a FLAT FRONT ORTHOGRAPHIC view of a wide short board that hangs above a shop entrance, about 5 times wider than tall, with absolutely NO text, NO letters, NO symbols. From top to bottom: 1) a plain yellow-ochre steel plate with bolts and faded edges; 2) a blue-and-white government style plate with a slim frame; 3) a faded green plate with a torn striped fabric awning hanging below it; 4) a dark wooden plank with a small tiled roof lip above it. Evenly lit, no cast shadows, no objects, no text.
```

## 70. 전투 이펙트 확장 · 2장 (3×3) · `vfx_2.png` · `vfx_3.png` · v2.0.92 예정

지금 이펙트는 8종(flash · ball · ring · scorch · acid · fire · smoke · blood)입니다. 총 종류별 화염과 피격 불꽃 · 파편 · 탄피 · 피 변형을 추가합니다. **빛나는 이펙트라 배경은 순수 검정**으로 만들어 주세요 (받으면 밝기 기준으로 투명하게 바꿔 가산 합성합니다).
📐 16:9 · 🎨 **배경 순수 검정 #000000** · 글자 없음

### 70-1 · 총구 화염 · 피격 불꽃 · `vfx_2.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate glowing combat effects, each centered in its own equal cell with wide empty space between them, each drawn as bright pixel-art light and sparks with no solid objects, seen from the same isometric view as the game. In order, left to right, top to bottom: a small pistol muzzle flash (short bright orange-white burst); a long rifle muzzle flash (narrow white-yellow cone with a thin smoke tail); a wide shotgun muzzle blast (fan of orange fire with sparks); a submachine gun rapid flash (small double burst); a bullet impact on concrete (white sparks and grey dust puff); a bullet impact on metal (bright blue-white sparks with tiny fragments); a ricochet streak (thin bright line with a spark); a spent brass casing flying out with a tiny glint; a small explosion ring of orange shock and dust. Solid pure black background #000000. Leave the bottom-right corner empty. No text, no numbers, no ground, no shadow.
```

### 70-2 · 파편 · 피 · 연기 변형 · `vfx_3.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate combat effects, each centered in its own equal cell with wide empty space between them, same isometric game view, no solid backgrounds inside the effects. In order, left to right, top to bottom: concrete debris fragments flying outward; wood splinters and sawdust burst; glass shards bursting outward; a dark red blood splash (small); a larger blood spray in a fan shape; a green-yellow toxic acid splash; a puff of grey dust that fades out; a thin column of black smoke rising; a flickering ember cloud with floating sparks. Solid pure black background #000000. Leave the bottom-right corner empty. No text, no numbers, no ground, no shadow.
```


## 69. 현수막 · 포스터 · 전단지 빈 판 · `banner_blank.png` (3×3 · v2.0.92 예정)

현수막과 전단지도 지금은 코드로 그려서 단조롭습니다. **글자 없는 천 · 종이**를 9종 받으면 글자는 코드가 얹습니다.
📐 16:9 · 🎨 마젠타 · 글자 · 로고 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate BLANK hanging cloth banners and paper posters, each centered in its own equal cell with wide empty space between them, each shown as a FLAT FRONT ORTHOGRAPHIC view with absolutely NO text, NO letters, NO symbols and NO logos (surfaces are left empty so text can be added later). In order, left to right, top to bottom: a long horizontal fabric banner sagging with torn grommets, off-white; a long horizontal banner in faded red with one side detached and hanging; a long horizontal banner in faded blue wrinkled by wind; a tall vertical cloth banner on two poles, torn at the bottom; a rectangular paper poster half peeled off a wall with curled corners; a stack of three overlapping posters in different faded pastel colors; a small flyer sheet with a torn corner and tape marks; a cluster of four small flyers pinned unevenly; a large cardboard notice board with a torn paper sheet stuck on it. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos.
```

## 71. 문 · 창문 · 셔터 변형 · `facade_parts.png` (3×3 · v2.0.93 예정)

건물 앞면에 덧입히는 정면 판입니다 (칸막이 그림과 같은 방식). 외벽이 덜 반복돼 보이게 합니다.
📐 16:9 · 🎨 마젠타 · 📎 건물 외벽 스크린샷 1장
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 9 separate FLAT FRONT ORTHOGRAPHIC building facade parts in a 3 by 3 grid, separated by thin solid #FF00FF magenta stripes. Each part is a single rectangular panel that fills most of its cell with plain magenta around it, no perspective, no cast shadows, no people, no text. In order, left to right, top to bottom: a double window with one pane broken and a faded curtain behind; a window with a warm orange lamp glow inside and dust on the glass; a window boarded up with crossed wooden planks; a dark empty window opening with a rusted air-conditioner on its sill; a steel roll-up shutter half open with graffiti-free rust streaks; a fully closed shutter dented and dusty; a glass shop door with a cracked pane and a chain handle; a worn wooden apartment door with a small mail slot and peeling green paint; a metal fire door with a faded green stripe and a push bar.
```

## 72. 스토어 키 아트 · 캡슐 · `key_art.png`

Steam 상점 페이지의 가장 중요한 그림입니다. **글자 없이** 한 장을 만들고, 제목 글자는 제가 올립니다 (AI 그림 속 글자는 틀리기 쉬워서).
📐 16:9 (가로 3840×1240로 자르기 좋게 위아래 여유) · 📎 게임 스크린샷 2~3장 (쉘터, 강남 거리, 스카이타워 잔해) + 플레이어 캐릭터 그림
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide cinematic key illustration, 16:9, painted in the same detailed dark pixel-art style as the attached game screenshots but with richer lighting. A lone armed survivor in a worn dark jacket and tactical vest stands in the lower left on the edge of a ruined rooftop in Seoul at dusk, seen from slightly behind and to the side, holding an assault rifle low. Beyond him a vast ruined city of tilted apartment blocks and glass towers stretches to the horizon, and in the center-right distance the broken Sky Tower rises wrapped in thick pulsing dark-red roots with faint blue light glowing inside it. Warm orange fires and street lamps glow in the streets below, cold blue-grey haze fills the sky, small silhouettes of infected figures gather in the street far below. Leave a calm dark area in the upper left for a title to be added later. Dramatic composition, strong focal point on the survivor and the tower, no text, no letters, no numbers, no logos, no watermark.
```
(받으면 캡슐 · 헤더 · 라이브러리 히어로 등 Steam 규격으로 잘라 제목을 얹습니다. 규격: 헤더 460×215 · 메인 캡슐 616×353 · 작은 캡슐 231×87 · 세로 캡슐 374×448 · 라이브러리 캡슐 600×900 · 라이브러리 히어로 3840×1240 · 로고 1280×720 투명.)

---

## 73. 쉘터(시청역 지하 벙커) 전용 그림 · 소품 · 칸막이 · 바닥 흔적 · 4장 · v2.0.103 반영

쉘터는 **지하철역 대합실을 개조한 벙커**입니다 (콘크리트 · 철판 · 배관 · 형광등 · 노란 안전선). 지금은 다른 지역 소품을 빌려 쓰고 있어서, 벙커 분위기를 살리는 전용 그림이 필요합니다. 첫인상이 중요한 곳이라 이 장부터 만드시길 추천합니다.
📐 16:9 · 🎨 배경 마젠타 · 📎 쉘터 스크린샷 1장(방이 보이는 것) + 기존 소품 시트 1장 · 글자 · 로고 없음

### 73-1 · 벙커 전용 소품 9종 · `props_shelter.png` (3×3)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Scale rule: an adult survivor is about 1.7 meters tall; a ration crate is 0.5 meters, a breaker cabinet 1.8 meters, a water barrel 1 meter. Create ONE image with a 3 by 3 grid of 9 separate objects for a survivors' bunker built inside an abandoned subway station, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a wall-mounted industrial ventilation fan unit with a rusty grille and a short duct; a floor-standing bundle of thick pipes with two valve wheels and a pressure gauge; a steel electrical breaker cabinet with its door open and bundled wires; a neat stack of sealed ration crates with stencil marks but no readable text; a water filter assembly made of two barrels, hoses and a tap; a battery bank of old car batteries wired together on a metal shelf with a small warm lamp; a pile of rolled sleeping mats and folded grey blankets; a portable gas stove with a dented pot on a crate; a metal weapon rack with two rifles and a helmet hanging on it. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos.
```

### 73-2 · 벙커 칸막이 3종 · `tex_partition3.png` (64절과 같은 방식 · 가로 3칸)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate flat interior partition wall panels side by side, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth, no thickness shown) of a single low partition, about 1.2 meters tall and 1.6 meters wide, shown as a horizontal rectangle with width to height ratio 4:3 filling most of the width of its cell, placed at the BOTTOM of its cell with plain empty magenta above it. The panel's left and right edges must be plain (no end caps) so panels can sit side by side. From left to right: 1) a reinforced concrete block partition with a faded yellow-black hazard stripe along the top edge, chipped corners and rebar showing at one crack; 2) a sandbag wall seen from the front, burlap bags stacked in a brick pattern, some torn and leaking sand, with a few dark stains; 3) a corrugated steel sheet partition in dull blue-grey with vertical ribs, bolted to thin posts, rust streaks and one patched hole. Evenly lit, no cast shadows, no people, no objects. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```

### 73-3 · 벙커 칸막이 3종 (2) · `tex_partition4.png` (같은 방식)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate flat interior partition wall panels side by side, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no depth, no thickness shown) of a single low partition, about 1.2 meters tall and 1.6 meters wide, shown as a horizontal rectangle with width to height ratio 4:3 filling most of the width of its cell, placed at the BOTTOM of its cell with plain empty magenta above it. The panel's left and right edges must be plain (no end caps). From left to right: 1) a heavy translucent plastic sheet curtain hanging from a rail, dirty and creased, with a gap seam in the middle and a few duct-tape patches; 2) a chain-link fence section with a dark green tarp lashed to the lower half by wire, frayed edges; 3) a wall made of stacked wooden shipping pallets with planks missing, gaps showing darkness, nailed together with scrap boards. Evenly lit, no cast shadows, no people, no objects. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```

### 73-4 · 벙커 바닥 흔적 9종 · `decals_shelter.png` (3×3 · 67절과 같은 방식)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate FLAT floor decals for the floor of a subway-station bunker, each centered in its own equal cell with wide empty space between them, each seen from the same isometric top-down view as the ground of the game (flat on the floor, as if painted onto the tiles, camera about 35 degrees above), nothing standing up, soft worn edges. In order, left to right, top to bottom: a worn woven rug in dull red and brown with frayed ends; a blue tarp laid flat with duct-tape patches; flattened cardboard sheets used as a floor mat; a faded yellow safety line with a small chipped gap; a hazard-striped square floor marking (yellow and black) with scuffs; a worn stencil-style arrow painted on the floor in white (no letters); a trail of muddy boot prints; a rusty drain grate with a brown water stain around it; a scatter of dropped cigarette butts, paper scraps and a bottle cap. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no logos, no ground tile outline.
```
(v2.0.103 반영: 소품 9종은 쉘터 방마다 · 칸막이 6종은 방 종류별(커튼=의무실·생활, 팔레트=보급, 골함석=정비, 철조망=무전, 모래주머니=사격, 콘크리트=개찰구) · 바닥 흔적 9종은 방 바닥에 · 쉘터 물건은 지나갈 수 없음.)

---

## 76. 무너진 무역센터 다시 그리기 · `coex.png` (1:1) · v2.0.119 반영

지금 그림은 **받침 발판의 기울기가 게임 바닥보다 가팔라서** 세로를 24% 줄여 맞춰 놓은 상태입니다. 같은 건물을 **정확한 쿼터뷰 발판 위에** 다시 그려 주세요. 건물 모양 · 분위기는 지금 그림과 같게 (유리 돔 아트리움 · 붉은 전광판 · 모래주머니 · 투광등 · 바리케이드).
📐 **1:1** · 🎨 배경 마젠타 · 📎 **지금의 `assets/coex.png`** + 스크린샷 1장 · 글자 없음

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Redraw the attached collapsed trade center mall landmark, keeping the same building, glass dome atrium, dead red billboard screens, sandbags, searchlights and barricades, but with a STRICT isometric 2:1 base. The building stands on one flat square concrete platform seen as a perfect diamond: every platform edge must run at exactly 2 pixels across for every 1 pixel down (about 26.5 degrees from horizontal), the left and right corners of the diamond touch the left and right edges of the image, and the bottom corner of the platform slab touches the bottom center of the image with NO empty margin below it. The platform is a thin slab (its side thickness about 4 percent of the image height). Square 1:1 image. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no logos, no cast shadow on the ground, no ground around the platform.
```
(받으면 `art_raw/new/coex.png` 로 올려 주세요. 등록하면서 지금의 세로 줄임 보정을 없앱니다. **같은 방식으로 다른 랜드마크도 쓰고 싶으시면 말씀해 주세요** — 63빌딩만 7% 정도 어긋나 있습니다.)
(반영: 새 그림은 발판이 아직 약간 가팔라(기울기 0.72) 코드에서 세로를 31% 줄여 맞췄습니다. 원본 `art_raw/done/landmarks/coex_v2_raw.webp` · 이전 그림 `coex_v1.png`.)

---

## 74. 바닥에 놓인 드랍 9종 · `drops_ground.png` (3×3) · v2.0.120 반영

지금은 바닥에 떨어진 아이템 · 탄약 · 크레딧을 **UI 아이콘 그림**으로 그려서 "바닥에 놓인 느낌"이 약합니다. 바닥에 실제로 놓인 작은 물체 그림이 필요합니다 (아이콘보다 작고 · 쿼터뷰로 · 그림자 없이).
📐 **16:9** · 🎨 배경 마젠타 · 📎 스크린샷 1장(드랍이 보이는 것) + 기존 `icons_items.png` 1장 · 글자 없음

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate SMALL objects lying on the ground, each centered in its own equal cell with wide empty space between them, each seen from the same isometric view as the game (camera about 35 degrees above, as if the object just dropped on the floor), each object only about 0.2 to 0.4 meters in size, so keep the silhouettes compact and chunky. In order, left to right, top to bottom: a small olive cardboard box of pistol rounds with a few brass bullets spilled beside it; two rifle magazines lying side by side with a few loose rifle cartridges; a loose pile of red shotgun shells; a long narrow wooden box of sniper rounds with the lid slightly open; a thin stack of worn green banknotes tied with a rubber band; a small white first-aid kit with a red cross, lying flat; a tiny scatter of pill blister packs and one medical injector; a messy handful of scrap metal, screws and gears; a small dark hard case for weapon parts with metal clasps. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No cast shadows, no ground, no hands, no text, no numbers, no logos.
```
(받으면 `art_raw/new/` 에 `drops_ground.png` 로 올려 주세요. 탄약 4종 · 크레딧 · 응급 키트 · 알약 · 고철 · 부품 상자로 등록하고, 바닥 드랍이 UI 아이콘 대신 이 그림을 쓰게 합니다.)

## 75. 남동공단 간판 빈 판 · 2장 · `sign_wide3.png` · `sign_tall3.png` · v2.0.120 반영

남동공단(공장 지대)은 네온 간판이 어울리지 않아 코드가 **네온 없는 판**만 쓰도록 했는데, 그러면 종류가 모자랍니다. **불이 안 들어오는 페인트 · 철판 · 법랑 판**을 더 만들어 주세요 (글자는 코드가 얹으니 판에는 글자가 없어야 합니다). 판 면은 글자가 잘 읽히도록 **한 가지 톤으로 고르게** 부탁드립니다.
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `assets/signs/sign_wide.png` 첨부 · 글자 없음

### 75-1 · 가로 간판 빈 판 5종 · `sign_wide3.png`

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK horizontal industrial shop sign boards stacked vertically, separated by thin horizontal solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a long rectangular sign about 5 times wider than tall, filling the width of its row, with absolutely NO text, NO letters, NO symbols and NO logos, and NO glowing parts (everything unlit and matte). The face of each board is one even flat color so that text can be added later. From top to bottom: 1) a dull cream-white enamel plate with a thin dark blue border and a few chips of missing enamel; 2) a faded dark green painted steel panel with bolt heads at the corners and light rust streaks; 3) a bare galvanized corrugated tin sign with a riveted frame; 4) a flat charcoal-black steel plate with a worn yellow safety stripe along the bottom edge; 5) a sun-bleached pale blue wooden board with peeling paint and visible wood grain. Evenly lit, no cast shadows, no people, no objects, no text.
```

### 75-2 · 세로 간판 빈 판 5종 · `sign_tall3.png`

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 5 separate BLANK vertical industrial sign boards side by side, separated by thin vertical solid #FF00FF magenta stripes. Each board is a FLAT FRONT ORTHOGRAPHIC view of a tall narrow sign about 3 times taller than wide, with absolutely NO text, NO letters, NO symbols, and NO glowing parts (everything unlit and matte). The face of each board is one even flat color so that text can be added later. From left to right: 1) a cream enamel plate with a dark blue border and a corner chip; 2) a faded dark green steel panel with bolt heads and rust streaks; 3) a galvanized corrugated tin strip with rivets; 4) a charcoal steel plate with a worn yellow-black hazard border; 5) a pale blue painted wooden plank with peeling paint. Evenly lit, no cast shadows, no people, no objects, no text.
```
(받으면 `art_raw/new/` 에 `sign_wide3.png` · `sign_tall3.png` 로 올려 주세요. 판마다 글자색 · 높이는 제가 맞춰 등록하고, 공단 지역은 이 판들을 우선 쓰도록 합니다.)

## 77. 위험 건물 내부 바닥 6종 · `tex_dg_floor.png` (3×2) · v2.0.120 반영

위험 건물(E키로 들어가는 넓은 내부)은 지금 **연구소 바닥을 빌려** 쓰고 있어서 어느 지역에서든 같은 바닥입니다. 건물 종류에 맞는 바닥 6종이 필요합니다. 위에서 정면으로 본 **이음매 없이 이어지는 정사각 질감**이고, 캐릭터가 위에 올라가므로 **대비는 낮게** 부탁드립니다.
📐 **16:9** · 🎨 배경(칸 사이 틈) 마젠타 · 📎 스크린샷 1장(위험 건물 내부) + 기존 `tex_ground_*.png` 1장 · 글자 없음

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate SQUARE floor texture panels for the insides of ruined buildings, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right, top to bottom: 1) scuffed grey office carpet tiles with a few dark stains and a torn corner; 2) cracked beige linoleum of a hospital corridor with faint green line marks; 3) dirty white and grey mall floor tiles with grime in the joints; 4) stained concrete warehouse floor with oil patches and yellow-black hazard paint worn away at the edges; 5) rusted perforated steel plates of a factory floor with bolts; 6) warped dark wood plank floor of an old restaurant with missing boards showing dark gaps. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```
(받으면 `art_raw/new/tex_dg_floor.png` 로 올려 주세요. 위험 건물 종류별로 바닥을 섞어 쓰도록 등록합니다. 벽 질감은 지금 것으로 충분한지 먼저 보고 필요하면 따로 부탁드리겠습니다.)

## 78. 남은 UI 아이콘 6종 · `icons_ui4.png` (3×2) · v2.0.120 반영

아직 **코드로 그린 아이콘**이 6개 남아 있습니다 (잠금 해제 · 확성기 · 손 · TV · 플라스크 · 물음표). 작게(30~50px) 보이므로 굵은 실루엣 · 한 물체만 · 칸 가운데로 부탁드립니다. (`icons_ui1~3.png` 와 같은 방식 · 17절 규칙)
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `icons_ui2.png` 1장 · 글자 없음

```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a crate 0.6 meters, a bench 0.5 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 2 grid of 6 separate UI icons, each ONE bold chunky object centered in its own equal cell with wide empty space between them, drawn as a front-facing icon with a thick dark outline and simple shading, readable at 40 pixels. In order, left to right, top to bottom: an open padlock; an old handheld megaphone; an open hand palm facing forward; a small old cathode-ray television set with an antenna; a round-bottom chemistry flask with a bubbling green liquid; a large bold question mark. Detailed dark pixel art, desaturated colors with warm orange highlights, same style as the attached icon sheet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text other than the question mark symbol, no numbers, no logos, no ground, no shadow.
```
(받으면 `art_raw/new/icons_ui4.png` 로 올려 주세요. 6개 모두 코드 아이콘 대신 그림으로 바뀝니다.)

## 79. Steam 업적 아이콘 18종 · 3장 (3×2 × 3) · `ach_1.png` `ach_2.png` `ach_3.png` · v2.0.120 반영

업적 18개(`docs/STEAM_ACHIEVEMENTS.md`)의 아이콘입니다. Steam 이 256×256 으로 쓰므로 **둥근 메달 안에 굵은 한 물체**로 부탁드립니다. 미달성(회색)은 제가 자동으로 만듭니다.
📐 **16:9** · 🎨 배경 마젠타 · 📎 기존 `icons_ui2.png` 1장 · 글자 없음 (숫자 40 하나만 예외)

### 79-1 · 업적 아이콘 6종 · `ach_1.png` (3×2)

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
(반영 v2.0.120: 74 바닥 드랍 9종 → 몬스터·상자 드랍이 바닥용 그림으로 · 75 공단 간판 → 공단은 네온 없는 판 · 77 위험 건물 바닥 6종 → 가게 종류에 맞춰 · 78 UI 아이콘 6종 → 코드 아이콘 대체 · 79 업적 아이콘 18종 → `docs/steam/achievements/` (256px · 회색 버전 포함))

---

## 82. ✅ v2.1.19 반영 — 전투 이펙트 9종 · 3×3 · 📐 **16:9** · `vfx_3.png` (v2.1.17 예정)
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

## 83. ✅ v2.1.19 반영 — 보스 체력바 틀 + 보스 배지 · 📐 **16:9** · `boss_ui.png` (v2.1.17 예정)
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

## 84. ✅ v2.1.19 반영 — 캠프 NPC 초상화 6장 · 3×2 · 📐 **16:9** · `portraits.png` (v2.1.17 예정)
대화창에 NPC 얼굴이 없어 글자만 나옵니다. 지금 NPC 그림(작은 전신)을 그대로 얼굴 클로즈업으로 키웁니다 — **얼굴 · 옷 · 소품이 지금 그림과 같아야** 합니다.
📎 같이 첨부할 그림: [`npc_existing.png`](refs/npc_existing.png) — 위 줄 왼쪽부터 **암시장 상인 박씨 · 생존자 대장 한씨 · 의무병 이씨**, 아래 줄 **정비공 최씨 · 작전 장교 윤씨 · 창고 관리인 정씨**
```
Using the attached image as the exact character reference (six camp characters: top row left to right: a middle-aged black market dealer in a dark gray long coat and flat cap with pouches and a small green radio; an old white-bearded camp captain in a navy blue uniform and peaked cap with a rifle strap; a young female medic with short black hair in a pale gray coat with a red cross patch and a canvas bag; bottom row left to right: a mechanic in an orange coverall and cap holding a wrench; a young army operations officer in an olive uniform and green beret holding a paper map; an elderly storekeeper with glasses in a green puffer vest and gray beanie holding a clipboard), create ONE image with exactly 6 separate square portrait paintings arranged in a 3 by 2 grid with wide empty magenta space between them. Each portrait is a head-and-shoulders bust of the matching character from the reference, turned slightly toward the right, keeping the exact same face, hair, hat, clothes and props, in a perfect square frame filled with a dark muted olive-gray concrete wall background. Same size for all six, face in the upper middle of each square, a faint warm rim light from the left. Detailed dark pixel art, gritty post-apocalyptic style, the same pixel style as the reference. Solid flat #FF00FF magenta between the squares. Leave the bottom-right corner empty. No text, no numbers, no name labels, no border. Do not use pink or magenta on the characters.
```
✅ 확인할 것: 6명이 **지금 NPC와 같은 사람**으로 보이는지(모자 · 옷색 · 소품) / 정사각형 6개가 서로 안 붙었는지.
💾 처리 (제가): 6장을 잘라 대화창 · 말풍선 옆에 표시.

---

## 85. ✅ v2.1.19 반영 — 타이틀 키아트 새로 (새 장비 입은 모습) · 📐 **16:9** · `key_art_new.png` · 가공 없음 (v2.1.17 예정 · **마지막에**)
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

## 86. ✅ v2.1.19 반영 — 날씨 · 공기 오버레이 3종 · 각각 📐 **16:9** · `fx_rain.png` · `fx_fog.png` · `fx_dust.png` (v2.1.17 예정)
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

---

## 87. ✅ v2.1.21 반영 — 가게 소품 C · 편의점 · 약국 · 은행 · 파출소 · 3×3 · 📐 **16:9** · `props_shop3.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a Korean convenience store checkout counter with a dead cash register and a tall cigarette display cabinet behind it; a ramen corner counter with a hot water dispenser and a microwave on top; a long pharmacy counter with a glass display front showing small medicine boxes; a tall pharmacy wall shelf packed with small medicine boxes and bottles; a bank number-ticket kiosk on a short pedestal with a small screen; a heavy round bank vault door in a steel frame, half open; a police holding cell section made of vertical steel bars with a barred door; a police officer desk with a monitor, a desk lamp and a radio charger; a row of three tall grey metal lockers, one door open. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```
✅ 확인: 9개가 칸마다 따로 있는지 / 계산대 · 사물함이 사람 키(1.75m)와 비교해 자연스러운 크기인지 (사물함은 사람보다 조금 큼) / 글자 · 상표 없음

---

## 88. ✅ v2.1.21 반영 — 가게 소품 D · 미용실 · 세탁소 · 카페 · 3×3 · 📐 **16:9** · `props_shop4.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a hair salon shampoo station with a reclining chair and a black wash basin; a small waiting sofa for two with a magazine on it; a hair product display shelf with bottles; a dry cleaner hanging clothes conveyor rack with plastic-covered shirts; a steam pressing table with an iron; a large commercial front-loading washer and dryer stacked; a cafe glass display case with a few stale pastries; a cafe two-seat sofa booth with a small table; a narrow cafe window bar table with two tall stools. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```

---

## 89. ✅ v2.1.21 반영 — 가게 소품 E · 전자상가 · 서점 · 병원 · 노래방 · 학원 · 3×3 · 📐 **16:9** · `props_shop5.png` (v2.1.21 예정)
```
Match the art style of the attached images (one in-game screenshot of shop interiors and one existing shop prop sheet); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf or locker 2.0 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate indoor furniture objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. In order, left to right, top to bottom: a phone store display table with several dark smartphones on stands; a wall unit holding six dead flat TV screens in two rows; a glass electronics showcase with cameras and earphones inside; a bookstore low display table stacked with books (pyeongdae); a wooden reading table with two chairs and an open book; a hospital curtain divider on a rolling metal frame, half drawn; a doctor's consultation desk with a monitor and a small examination stool; a karaoke room wall unit with a large dark TV screen, a song machine and two microphones; a cram school row of small wooden student lockers with numbered blank tags. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters on signs, no logos or brand marks. Do not use pink or magenta on the objects.
```
💾 처리 (제가): 세 장을 잘라 등록 → `SHOP_LAYOUT`(가게별 배치)의 계산대 · 벽 가구 · 방 가구 자리에 넣고, 크기를 사람 키 기준으로 맞춤.

## 90. ✅ v2.1.25 반영 — 먹을거리 · 마실거리 아이콘 8종 · 3×3 · 📐 **16:9** · `icons_food.png` (v2.1.23 허기 · 목마름)

v2.1.23 에서 허기 · 목마름이 들어갔습니다. 지금은 **코드로 그린 임시 아이콘**이라 그림으로 바꿉니다. 가방 · 벨트 · 바닥에 떨어진 아이템 · 왼쪽 위 허기/목마름 막대에 쓰여서 **작게(30~50px) 보여도 알아볼 수 있게** 굵은 실루엣 · 한 물체만 부탁드립니다.
🎨 배경 마젠타 · 📎 같이 첨부할 그림: [`icons_items.png`](refs/icons_items.png) (기존 소모품 아이콘 · 화풍 맞추기용) · 글자 없음

```
Match the art style of the attached image (an existing item icon sheet); use it only as a style reference, do not copy its layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, worn, dusty and abandoned, post-apocalyptic Seoul. Create ONE image with a 3 by 3 grid of 8 separate item icons, each ONE bold chunky object centered in its own equal cell with wide empty space between them, front-facing three-quarter view, thick dark outline and simple shading, readable at 40 pixels. In order, left to right, top to bottom: a dented tin food can with a plain red paper label; a Korean instant cup noodle with a paper lid half peeled open; a Korean triangle rice ball wrapped in clear plastic with a dark seaweed strip; a clear plastic water bottle with a blue cap, half full; a slim tall energy drink can with a bright lime green lightning stripe; a chocolate bar in a torn brown wrapper; a sports drink plastic bottle with pale blue liquid and a white cap; a military ration pouch in olive drab with a plain stencil band. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks, no ground, no shadow. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/icons_food.png` 로 올려 주세요.)
💾 처리 (제가): 잘라서 아이콘 등록 → 통조림 · 컵라면 · 삼각김밥 · 생수 · 에너지 음료는 바로 그림으로 바뀜. 초코바 · 이온 음료 · 전투식량도 v2.1.24 에서 아이템으로 이미 들어가 있어 바로 그림으로 바뀜.

## 91. ✅ v2.1.25 반영 — 식사 효과 음식 아이콘 5종 · 3×2 · 📐 **16:9** · `icons_food2.png` (v2.1.24)

v2.1.24 에서 먹으면 **작은 버프(식사 효과)**가 붙는 편의점 음식이 들어갔습니다. 90절과 같은 방식 · 같은 화풍으로, 작게(30~50px) 보여도 알아보게 굵은 실루엣 · 한 물체만 부탁드립니다.
🎨 배경 마젠타 · 📎 같이 첨부할 그림: [`icons_items.png`](refs/icons_items.png) (기존 소모품 아이콘 · 화풍 맞추기용) · 90절 결과물이 있으면 그것도 같이 첨부하면 더 잘 맞습니다 · 글자 없음

```
Match the art style of the attached images (existing item icon sheets); use them only as style references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, worn, dusty and abandoned, post-apocalyptic Seoul. Create ONE image with a 3 by 2 grid of 5 separate item icons, each ONE bold chunky object centered in its own equal cell with wide empty space between them, front-facing three-quarter view, thick dark outline and simple shading, readable at 40 pixels. In order, left to right, top to bottom: a Korean convenience store lunch box in a black plastic tray with a clear lid, showing white rice, a fried cutlet and green side dishes; a puffy bag of shrimp-flavored crackers with a plain orange wrapper, a few crackers spilling out; a Korean fish cake hot bar on a wooden stick, golden brown; a small round banana-flavored milk bottle, pale yellow, with a short neck and a foil top; a short steel can of coffee with a plain brown and cream label. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks, no ground, no shadow. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/icons_food2.png` 로 올려 주세요.)
💾 처리 (제가): 잘라서 아이콘 등록 → 편의점 도시락 · 새우 과자 · 핫바 · 바나나 우유 · 캔커피가 코드 아이콘 대신 그림으로 바뀜.

## 94. ✅ v2.1.29 반영 — 실내 바닥 잡동사니 9종 (위에서 본 바닥 무늬) · 3×3 · 📐 **16:9** · `dc_floor2.png`

가게 · 건물 바닥이 깨끗하게 비어 보여서 **바닥에 흩어진 것들**을 깔아 생활감 · 폐허 느낌을 줍니다. 밟고 지나갈 수 있는 납작한 무늬입니다.
📎 같이 첨부할 그림: [`shot_dg_interior.png`](refs/shot_dg_interior.png) · [`tex_ground_seoul.png`](refs/tex_ground_seoul.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat floor decals seen from directly above (top-down, flat on the ground, no height), each centered in its own equal cell with wide empty space between them, irregular natural edges that fade out softly. In order, left to right, top to bottom: scattered paper receipts and flyers; a torn snack bag with crumbs and spilled chips; broken glass bottle shards in a small dark puddle; a dropped plastic shopping basket on its side with a few cans; a fallen closed umbrella with a wet streak; scattered coins and plastic cards; a trail of dirty muddy boot footprints; two knocked over paper coffee cups with a spilled brown stain; a toppled flower pot with spilled soil and a wilted plant. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/dc_floor2.png` 로 올려 주세요.)
💾 처리 (제가): 가게 종류에 맞춰 바닥에 흩뿌림 (편의점은 영수증 · 과자 봉지, 카페는 커피컵 …).

## 95. ✅ v2.1.29 반영 — 실내 작은 소품 9종 (서 있는 것) · 3×3 · 📐 **16:9** · `props_shop6.png`

큰 가구 사이 빈 곳을 채울 **작은 소품**입니다. 가게가 훨씬 꽉 차 보입니다.
📎 같이 첨부할 그림: [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) · [`shot_shops_new.png`](refs/shot_shops_new.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate small indoor objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf 2.0 meters. In order, left to right, top to bottom: an office water cooler with a blue bottle on top (1.2 meters); a tall potted ficus plant in a cracked pot (1.5 meters); a red fire extinguisher on a small floor stand (0.6 meters); an umbrella stand with three umbrellas (0.8 meters); a round indoor metal trash bin overflowing (0.7 meters); a folding A-frame sidewalk menu board, blank (1.0 meter); a knocked over small metal shelf with goods spilling out (lying on the floor); a stack of plastic shopping baskets (0.6 meters); a messy pile of flattened cardboard boxes tied with string (0.5 meters). Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/props_shop6.png` 로 올려 주세요.)
💾 처리 (제가): 가게마다 빈 구석 · 벽 앞 · 입구 옆에 1~3개씩.

## 96. ✅ v2.1.29 반영 — 실내 벽 장식 9종 (벽에 붙는 것) · 3×3 · 📐 **16:9** · `wall_decor.png`

실내 벽이 밋밋해서 **벽에 붙은 것들**을 답니다. 벽 앞면에 붙여 그리므로 **정면에서 납작하게** 그려 주세요.
📎 같이 첨부할 그림: [`shot_dg_interior.png`](refs/shot_dg_interior.png) · [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate wall-mounted objects, each centered in its own equal cell with wide empty space between them, drawn flat and front-facing as if hanging on a wall, slightly worn. In order, left to right, top to bottom: a restaurant menu board with blank colored rows (no letters); a round analog wall clock with a cracked glass; a cork bulletin board covered in pinned blank papers; a framed faded poster of a mountain landscape; a torn advertisement poster with only shapes and color blocks; a green emergency exit sign with a running figure pictogram (no letters); a red wall fire hose cabinet with a small window; a wall-mounted air conditioner unit with a stain; a small CCTV camera on a wall bracket. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/wall_decor.png` 로 올려 주세요.)
💾 처리 (제가): 실내 벽에 다는 기능을 새로 만들어 가게 종류별로 배치 (분식집 메뉴판 · 학원 게시판 …).

## 97. ✅ v2.1.29 반영 — 캠프 식당 소품 9종 · 3×3 · 📐 **16:9** · `props_kitchen.png`

허기 · 목마름이 들어가서 **캠프에 식당(취사장)**을 만들 준비입니다. 나중에 「캠프 식당 업그레이드 → 출격 전 식사 버프」로 이어집니다.
📎 같이 첨부할 그림: [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) · [`npc_existing.png`](refs/npc_existing.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate survivor camp kitchen objects, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), seen from the front-left so the front faces down-left. Scale rule (very important, keep real-life proportions): an adult survivor is about 1.75 meters tall; a counter is 1.0 meter tall, a desk 0.75 meters, a chair seat 0.45 meters, a tall shelf 2.0 meters. In order, left to right, top to bottom: a large steel cooking pot on a gas burner with steam (1.0 meter); a makeshift serving counter made of planks with metal trays and ladles (1.0 meter); a long wooden dining table with two benches (0.75 meters); a stacked pile of rice sacks (0.8 meters); a pallet of stacked plastic water bottles wrapped in film (1.0 meter); a metal shelf with cans, jars and dried food (1.8 meters); a wooden rack with hanging dried fish and peppers (1.6 meters); a blue plastic water tank with a tap (1.2 meters); a raised wooden garden planter box with green vegetables (0.6 meters). Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no letters, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/props_kitchen.png` 로 올려 주세요.)
💾 처리 (제가): 캠프 한쪽에 취사장 구역 · 다음 단계로 「캠프 식당」 시설과 출격 전 식사 버프.

## 92. ✅ v2.1.30 반영 — 장 표지 일러스트 9장 · 한 장에 하나 · 📐 **16:9** · `ch_1.png` ~ `ch_9.png`

미션 창 위쪽과 **새 장이 시작될 때 화면 가득** 보여 줄 그림입니다. 이야기에 몰입감을 크게 올려 줍니다. 한 장씩 따로 만들어 주세요 (9번).
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · 글자 없음 (장 제목은 게임이 씀)


### 92 · 제1장 · 첫 발걸음 · `ch_1.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a lone survivor with a backpack climbing out of a collapsed subway entrance at dawn into a ruined Myeongdong shopping street, a distant cathedral spire on a hill. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제2장 · 약탈자의 거리 · `ch_2.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a narrow Jongno back alley at night barricaded with burnt cars and shop shutters, raider silhouettes with makeshift weapons around an oil drum fire, red paper lanterns. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제3장 · 기계의 눈 · `ch_3.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: an abandoned Yongsan military checkpoint with sandbags and razor wire, a damaged surveillance drone hovering with a single red lens, searchlight beams in fog. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제4장 · 방사능 지대 · `ch_4.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: the Yeouido financial district under a sickly green haze, glass towers with shattered windows, a survivor in a gas mask holding a ticking radiation counter. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제5장 · 강남의 그림자 · `ch_5.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: Gangnam boulevard at night, giant dead LED billboards, armored private military soldiers with riot shields marching in formation through rain. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제6장 · 바벨의 탑 · `ch_6.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: looking up at an enormous half-collapsed skyscraper piercing low storm clouds, broken floors glowing with faint orange fires, tiny survivor at its base. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제7장 · 강을 건너는 것들 · `ch_7.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: the Han River at dusk with broken bridge spans, mutated creatures wading through the dark water toward the shore, swan paddle boats wrecked on the bank. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제8장 · 서쪽으로 가는 길 · `ch_8.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: an industrial port road heading west, rusted cranes and stacked shipping containers, a small convoy of survivors pushing carts under a pale setting sun. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 92 · 제9장 · 붉은 등불 골목 · `ch_9.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a maze of old market alleys lit by countless red lanterns, a hooded figure waiting at the end, smoke and neon reflections on wet stones. Leave the top-left third slightly darker and calm so a title can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

(받으면 `art_raw/new/ch_1.png` ~ `ch_9.png` 로 올려 주세요. 일부만 먼저 올려도 됩니다.)
💾 처리 (제가): 장이 바뀔 때 전체 화면 표지 · 미션 창 머리 그림으로 등록.

## 93. ✅ v2.1.30 반영 — 출격 지역 카드 8장 · 4×2 · 📐 **16:9** · `map_cards.png`

출격 지역 고르는 화면에 쓸 **지역 그림 카드**입니다. 지금은 글자만 있어서 심심합니다.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 4 by 2 grid of 8 separate landscape postcard panels, each a small rectangular scene with a thin dark frame, separated by wide magenta gaps (at least 40 pixels) so they never touch. In order, left to right, top to bottom: ruined Myeongdong shopping street with a cathedral on a hill; Jongno old alleys with a traditional city gate; Yongsan military base with watchtowers and a jeep; Yeouido glass towers under green haze; Gangnam boulevard with giant dead billboards at night; Jamsil amusement park with a broken ferris wheel and a tall tower; the Han River with broken bridges at dusk; Namdong industrial harbor with cranes and containers. Each panel is a mini cinematic scene at the same wide 16:9 shape. Solid flat #FF00FF magenta background between panels. No text, no letters, no numbers, no logos.
```
(받으면 `art_raw/new/map_cards.png` 로 올려 주세요.)
💾 처리 (제가): 잘라서 출격 지역 고르는 화면의 각 지역 버튼 배경으로.

## 98. ✅ v2.1.30 반영 — 로딩 · 이동 화면 배경 3장 · 한 장에 하나 · 📐 **16:9** · `bg_load1.png` ~ `bg_load3.png`

출격 · 귀환할 때 잠깐 나오는 화면 배경입니다 (지금은 검은 화면). 한 장씩 따로 만들어 주세요.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · 글자 없음


### 98 · `bg_load1.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, quiet atmospheric mood, strong silhouettes: a small group of armed survivors walking in single file through a dark subway tunnel, flashlights cutting through dust, rails underfoot. Keep the lower third darker and calm so tips text can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 98 · `bg_load2.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, quiet atmospheric mood, strong silhouettes: the survivor camp inside a city hall subway station at night, tents, string lights, people around a cooking fire, guards on a platform. Keep the lower third darker and calm so tips text can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

### 98 · `bg_load3.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, quiet atmospheric mood, strong silhouettes: a survivor resting against a wall on a rooftop at dusk, looking over a ruined Seoul skyline, a radio crackling beside them, rain clouds approaching. Keep the lower third darker and calm so tips text can be placed there. Keep the bottom-right corner plain dark. No text, no letters, no numbers, no logos, no UI.
```

(받으면 `art_raw/new/bg_load1.png` ~ `bg_load3.png` 로 올려 주세요.)
💾 처리 (제가): 출격 · 귀환 화면 배경으로 돌아가며 + 도움말 한 줄.

## 99. ✅ v2.1.36 반영 — UI 패널 · 틀 세트 · 3×3 · 📐 **16:9** · `ui_panels.png`

지금 UI(가방 · 능력치 · 설정 창 등)는 **코드로 그린 단색 상자**라서 밋밋합니다. 그림 틀로 바꿉니다. 칸마다 **빈 가운데가 있는 틀**(가운데는 마젠타로 비워 둠)이라야 늘려 쓸 수 있습니다.
📎 같이 첨부할 그림: [`ui_current_inventory.png`](refs/ui_current_inventory.png) (지금 모습) · [`ui_current_stats.png`](refs/ui_current_stats.png) · [`icons_ui2.png`](refs/icons_ui2.png) (그림 화풍) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat UI frame pieces for a dark survival game menu, each centered in its own equal cell with wide empty space between them, drawn flat and perfectly front-facing (no perspective), each with a clearly EMPTY center filled with solid #FF00FF magenta so it can be stretched. In order, left to right, top to bottom: a large rectangular window frame made of dark riveted worn metal with a thin orange inner line and four reinforced corners; a large rectangular window frame made of aged cream paper with torn dark brown borders and tape at the corners (survivor notebook look); a horizontal window title bar strip in dark metal with a small hazard stripe at the left end; a small square tooltip frame in thin dark metal with a single orange corner mark; an inventory panel frame with a subtle grid-ready inner rim in dark steel; a tab strip: one inactive tab (dark, low contrast) and one active tab (lighter, orange top edge) side by side; a long thin horizontal divider line made of worn metal with a small bolt in the middle; a decorative corner ornament piece (single corner, dark metal with an orange rivet); a round close button with an X made of two crossed worn metal bars. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects. Corner pieces must be square and symmetrical, edges straight and tileable.
```
(받으면 `art_raw/new/ui_panels.png` 로 올려 주세요.)
💾 처리 (제가): 잘라서 9분할 틀로 모든 창에 입힘.


## 100. ✅ v2.1.36 반영 — UI 버튼 · 막대 틀 · 3×3 · 📐 **16:9** · `ui_buttons.png`

버튼과 체력 · 회피 · 경험치 막대의 틀입니다.
📎 같이 첨부할 그림: [`ui_current_stats.png`](refs/ui_current_stats.png) · [`shot_camp_now.png`](refs/shot_camp_now.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat UI pieces for a dark survival game, each centered in its own equal cell with wide empty space between them, flat and perfectly front-facing, readable at small size. In order, left to right, top to bottom: a wide rectangular primary button in rusty red painted metal with a worn edge and a dark outline (normal state, blank face); the same primary button pressed in, darker; a wide rectangular secondary button in dark steel with an orange thin edge (normal, blank face); the same secondary button highlighted with an orange glow edge; a long empty horizontal health bar frame (dark metal rim, empty dark glass inside, tiny rivets); a medium empty horizontal stamina bar frame, slimmer; a thin empty experience bar frame, very slim; a tiny round hunger indicator frame and a tiny round thirst indicator frame side by side; a small square toggle checkbox: unchecked and checked side by side. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/ui_buttons.png` 로 올려 주세요.)
💾 처리 (제가): 버튼 · 막대에 입힘 (막대 속 색은 제가 채움).


## 101. ✅ v2.1.36 반영 — UI 슬롯 · 희귀도 틀 · 3×3 · 📐 **16:9** · `ui_slots.png`

가방 칸 · 벨트 칸 · 장비 칸과 아이템 **희귀도 틀**(일반 · 고급 · 희귀 · 영웅 · 전설 · 신화)입니다.
📎 같이 첨부할 그림: [`ui_current_inventory.png`](refs/ui_current_inventory.png) · [`icons_items.png`](refs/icons_items.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat inventory slot frames, each a SQUARE frame with an EMPTY dark center filled with solid #FF00FF magenta, each centered in its own equal cell with wide empty space between them, flat and front-facing, readable at 48 pixels. In order, left to right, top to bottom: a plain empty inventory slot frame in dark steel; a selected slot frame with a bright orange highlight edge and corner brackets; a locked slot frame with a small padlock in the corner; common grade frame in grey metal; uncommon grade frame with a green edge; rare grade frame with a blue edge; epic grade frame with a purple edge and small corner ornaments; legendary grade frame with a gold edge, ornate corners and a faint glow; mythic grade frame with a white and cyan edge, fine ornate corners and a bright glow. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/ui_slots.png` 로 올려 주세요.)
💾 처리 (제가): 가방 · 벨트 · 장비 칸과 아이템 등급 표시에 입힘.


## 102. ✅ v2.1.36 반영 — 시작 화면 키 아트 v2 · 가로 · 📐 **16:9** · `title2.png`

지금 시작 화면은 **슬롯 장부가 그림을 가립니다**. 장부가 놓일 **가운데 아래**를 비우고 인물과 탑은 양옆에 둔 구도로 새로 부탁드립니다.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) (지금 키 아트 — 같은 세계 · 같은 인물) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 key art illustration in the same pixel art style and the same world as the attached image: ruined Seoul at dusk, a lone armed survivor with a backpack seen from behind-left standing on the LEFT third on a cracked rooftop edge, and on the RIGHT third a huge half-collapsed skyscraper wrapped in dark vines with a faint cyan glow at its top. The CENTER and the BOTTOM-CENTER (about 40 percent of the image width and the lower 45 percent of the height) must be a calm, dark, low-detail area of smoke and distant city haze so a menu panel can be placed there. Strong silhouettes, orange fires in the far distance, rain-wet atmosphere. Keep the top-center darker and plain for a game logo. No text, no letters, no numbers, no logos, no UI.
```
(받으면 `art_raw/new/title2.png` 로 올려 주세요.)


## 103. ✅ v2.1.36 반영 — 시작 화면 키 아트 v2 · 세로(폰) · 📐 **9:16 세로** · `title2_tall.png`

폰을 세로로 들고 보는 사람용입니다. 위쪽에 로고 자리, 아래쪽 절반은 메뉴 자리.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE tall vertical 9:16 key art illustration in the same pixel art style and world as the attached image: in the UPPER half, a huge half-collapsed skyscraper wrapped in dark vines with a faint cyan glow at its top towering over ruined Seoul at dusk, with a lone armed survivor with a backpack small in the lower-left of that upper half, seen from behind on a cracked rooftop. The LOWER 45 percent of the image is a calm dark low-detail area of smoke and rain haze so menu buttons can be placed there. Keep the very top 12 percent darker and plain for a game logo. No text, no letters, no numbers, no logos, no UI.
```
(받으면 `art_raw/new/title2_tall.png` 로 올려 주세요.)

## 106. ✅ 받음 · 정리 완료 (art_raw/done/steam/shots) — 스팀 상점 스크린샷용 장면 5컷 · 📐 **16:9** · `shot_1.png` ~ `shot_5.png` (한 장씩 따로)

스팀 상점 페이지 맨 앞에 걸 **게임 장면 느낌의 일러스트**입니다 (실제 게임 화면 캡처도 같이 쓰되, 첫인상용). 글자 · 인터페이스 없이.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · [`shot_camp_now.png`](refs/shot_camp_now.png)


### 106-1 · 전투 — 명동 거리 · `shot_1.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 isometric-leaning illustration in the same pixel art style as the attached images, a dramatic in-game-looking scene: a survivor firing an assault rifle in a ruined Myeongdong shopping street at dusk, muzzle flash, infected zombies and a mutated dog charging from the left, burnt cars, neon signs flickering, shell casings in the air. Strong lighting contrast, readable silhouettes, game-screenshot composition with the main action in the center. No text, no letters, no numbers, no logos, no UI.
```

### 106-2 · 파밍 — 가게 안 · `shot_2.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 isometric-leaning illustration in the same pixel art style as the attached images, a dramatic in-game-looking scene: a survivor searching a dark ruined convenience store interior with a flashlight, open supply crate glowing faintly, scattered snacks and cups on the floor, shelves with dim goods, a faint silhouette of an infected at the far end. Strong lighting contrast, readable silhouettes, game-screenshot composition with the main action in the center. No text, no letters, no numbers, no logos, no UI.
```

### 106-3 · 캠프 — 밤 · `shot_3.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 isometric-leaning illustration in the same pixel art style as the attached images, a dramatic in-game-looking scene: the underground survivor camp at night around a small fire: tents, string lights, people eating at a long table, a medic tent with a red cross, guards on the platform, warm orange glow against cold blue shadows. Strong lighting contrast, readable silhouettes, game-screenshot composition with the main action in the center. No text, no letters, no numbers, no logos, no UI.
```

### 106-4 · 보스전 · `shot_4.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 isometric-leaning illustration in the same pixel art style as the attached images, a dramatic in-game-looking scene: a huge mutated brute boss with exposed ribs and chained shields facing a lone survivor in a ruined plaza, dust and sparks, the survivor small in the foreground, dramatic low-angle composition. Strong lighting contrast, readable silhouettes, game-screenshot composition with the main action in the center. No text, no letters, no numbers, no logos, no UI.
```

### 106-5 · 탈출 — 헬기 · `shot_5.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 isometric-leaning illustration in the same pixel art style as the attached images, a dramatic in-game-looking scene: a survivor running toward a glowing green extraction marker on a rooftop at dawn, an old military helicopter descending with searchlights, pursued by distant infected silhouettes, loot backpack heavy on the back. Strong lighting contrast, readable silhouettes, game-screenshot composition with the main action in the center. No text, no letters, no numbers, no logos, no UI.
```

(받으면 `art_raw/new/shot_1.png` ~ `shot_5.png` 로 올려 주세요. 제가 스팀 규격 크기로 맞춰 `steam/` 폴더에 둡니다.)

## 115. ✅ v2.1.52 반영 — 세력 표식 · 9종 · 3×3 · 📐 **16:9** · `faction_marks.png`

한 구역에 들어서자마자 **누구의 영역인지** 알 수 있게 벽 · 상자에 붙이는 표식입니다 (변이체 · 약탈자 · 블랙선 · 옛 군 방어 시스템).
📎 같이 첨부할 그림: [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat wall and crate decals, each centered in its own equal cell with wide empty space between them, drawn flat and perfectly front-facing as if painted on a wall (no perspective). Row 1, mutants: large parallel claw gouge marks scratched into concrete with dark dried blood; a glossy dark slime trail and puddle smear with small dripping streaks; a cluster of pale pulsing egg sacs with veins stuck to a wall corner. Row 2, raiders (human scavenger gang): a crude spray-painted skull with crossed arrows in red; rows of tally marks scratched on a wall with a rusty chain hanging; a spray-painted arrow and a crossed-out circle warning mark in orange. Row 3: a military stencil on a wooden crate: a plain black circle with a white sun-disc symbol inside (a private military company mark, no letters); the same black sun-disc mark large on the side of a grey steel shipping container panel; a faded old army sign: a star in a circle with yellow-black diagonal hazard stripes. No readable text in any decal. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/faction_marks.png`)

## 116. ✅ v2.1.52 반영 — 세력 구역 소품 · 9종 · 3×3 · 📐 **16:9** · `faction_props.png`

종로(약탈자) · 용산(군 방어 시스템) · 강남(블랙선) 구역을 꾸미는 소품입니다. 쿼터뷰 시점입니다.
📎 같이 첨부할 그림: [`props_shop_existing.jpg`](refs/props_shop_existing.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate environment props, each centered in its own equal cell with wide empty space between them, isometric 3/4 top-down view (camera about 35 degrees above), consistent real-world scale. Row 1, raider territory: a barricade made of stacked car doors, wooden pallets and barbed wire; a raider lookout post: a small scaffold platform with a tarp and a rusty bucket; a market stall made of a shopping cart and scrap sheet roofing hung with chains and trophies. Row 2, old military defense system: a concrete checkpoint barrier with a rusted boom gate arm and a faded star symbol; an automated sentry gun post on a tripod with a red light, dormant; a broken military supply crate pile with torn camouflage netting. Row 3, private military company: a grey steel shipping container with a black sun-disc mark, doors slightly open; a mobile equipment cart with sealed grey transport cases and a dim blue light; a toppled armored transport pallet with scattered empty sample cases. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/faction_props.png`)

## ✅ 118. 헬멧 뒷모습 8종 (→ 120 대각 그림으로 바뀜) · 4×2 · 📐 **16:9** · `helmets_back8.png`

위를 겨눌 때(뒷모습) 헬멧을 앞모습 그림으로 씌우고 있어서, 방독면 · 바이저 헬멧은 뒤통수에 고글 · 마스크가 보입니다. 같은 헬멧을 **뒤에서 본 모습**으로 한 장에 8개. 순서 · 색 · 크기는 첫 번째 첨부 그림과 똑같이.
📎 같이 첨부할 그림: [`helmets_front8.png`](refs/helmets_front8.png) (지금 헬멧 앞모습 8종 · 순서 · 색 기준) · [`player_back_ref.png`](refs/player_back_ref.png) (뒷모습 몸 · 머리 각도 기준) · 글자 없음
```
Match the art style of the attached images exactly (use them as style, color and scale references). The first attached image shows 8 helmets from the FRONT, in a 4 by 2 grid. Draw the SAME 8 helmets seen from BEHIND, in the same order, same colors, same materials, same size and same thick dark pixel outline, so each one fits the back of the head of the character in the second attached image (seen from behind and slightly above, three-quarter rear view). Detailed dark pixel art, gritty post-apocalyptic Seoul, worn and dusty. Create ONE image with a 4 by 2 grid of 8 separate helmets, each centered in its own equal cell with wide empty space between them. Top row left to right: 1. olive green steel combat helmet, rear view with the back rim and chin strap ends; 2. black tactical helmet, rear view with side rails, a rear velcro patch and the adjustment dial; 3. brown leather-and-steel gas mask helmet, rear view showing the rubber head straps crossing the back of the head and the side of the round filter, no goggles and no face visible; 4. smooth dark grey exoskeleton helmet, rear view with panel seams and a small rear vent, no visor visible. Bottom row left to right: 5. olive military helmet with rails, rear view with a counterweight battery pouch and the night vision mount seen from behind; 6. yellow hazmat hood, rear view showing the hood folds, a seam and duct tape at the neck, no face window visible; 7. grey full-face riot visor helmet with a thin yellow stripe running over the top to the back, rear view, no visor visible; 8. blue-grey heavy bomb disposal helmet with the thick padded olive neck collar seen from behind, rear view, no face window visible. No faces, no eyes, no visors, no goggles, no lenses on any helmet: only the back of each helmet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground, no head or body inside the helmets. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/helmets_back8.png` · 게임에선 위를 겨눌 때만 이 그림을 씀)
(✅ v2.1.59 적용 — `assets/helmets_back.png` · 위를 겨눌 때 이 그림)

## ✅ 120. 헬멧 뒷모습 대각(뒤 3/4) 8종 · 4×2 · 📐 **16:9** · `helmets_back34.png`

118번 뒷모습은 정확히 뒤에서 본 그림인데, 캐릭터 뒷모습은 **오른쪽 위를 보며 대각으로 돌아선 3/4 뒷모습**이라 각도가 안 맞습니다. 같은 헬멧을 캐릭터 뒷모습과 같은 대각 각도로 다시 8개 (118을 대신함).
📎 같이 첨부할 그림 **3장 (이 순서대로)**: ① [`helmets_front8.png`](refs/helmets_front8.png) (앞모습 8종 · 순서 · 색 기준) · ② [`helmets_back8.png`](refs/helmets_back8.png) (뒤쪽 모양 기준 · 118 결과) · ③ [`player_back_ref.png`](refs/player_back_ref.png) (캐릭터 뒷모습 · 머리 각도 기준) · 글자 없음
```
Match the art style of the attached images exactly (use them as style, color and scale references). The first attached image shows 8 helmets from the FRONT and the second attached image shows the same 8 helmets from straight BEHIND, both in a 4 by 2 grid in the same order. The characters in the third attached image are seen from behind and slightly above, turned diagonally so they face the upper RIGHT corner (three-quarter rear view: we see the back of the head and a little of the left side, the face is hidden). Draw the SAME 8 helmets at exactly that three-quarter rear angle, turned toward the upper right, so each helmet fits on the heads in the third image. The back details (straps, pouches, collars, stripes, panel seams) must match the second image and the colors and materials must match the first image. The front of each helmet points away from the viewer toward the upper right, so only a thin edge of a visor, goggle or mask may show on the far right side, never the face opening. Same order, same proportions and same thick dark pixel outline. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn and dusty. Create ONE image with a 4 by 2 grid of 8 separate helmets, each centered in its own equal cell with wide empty space between them. Top row left to right: 1. olive green steel combat helmet; 2. black tactical helmet with side rails, rear velcro patch and adjustment dial; 3. brown leather-and-steel gas mask helmet with rubber straps crossing the back; 4. smooth dark grey exoskeleton helmet with panel seams and a rear vent. Bottom row left to right: 5. olive military helmet with rails and a rear battery pouch; 6. yellow hazmat hood with folds and duct tape at the neck; 7. grey full-face riot helmet with a thin yellow stripe running over the top to the back; 8. blue-grey heavy bomb disposal helmet with a thick padded olive neck collar. Empty helmets only: no head, no face, no skin, no hair, no chin straps hanging down. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/helmets_back34.png` · 위를 겨눌 때 118 대신 이 그림)
(✅ v2.1.60 적용 — `assets/helmets_back.png` · 118을 대신함)

## ✅ 119. 헬멧 옆모습(오른쪽 3/4) 8종 · 4×2 · 📐 **16:9** · `helmets_side8.png`

몸 그림은 오른쪽을 살짝 보는 3/4 옆모습인데, 헬멧은 정면 그림이라 머리에 붙인 티가 납니다. 같은 헬멧을 **몸과 같은 각도(오른쪽으로 살짝 돌린 3/4)**로 8개. 왼쪽을 볼 때는 게임에서 좌우로 뒤집어 씀. 순서 · 색은 첫 번째 첨부 그림과 똑같이.
📎 같이 첨부할 그림 **3장 (이 순서대로)**: ① [`helmets_front8.png`](refs/helmets_front8.png) (앞모습 8종 · 순서 · 색 기준) · ② [`helmets_back8.png`](refs/helmets_back8.png) (뒷모습 8종 · 뒤쪽 모양 기준) · ③ [`player_side_ref.png`](refs/player_side_ref.png) (몸 · 머리 각도 기준) · 글자 없음
```
Match the art style of the attached images exactly (use them as style, color and scale references). The first attached image shows 8 helmets from the FRONT and the second attached image shows the same 8 helmets from the BACK, both in a 4 by 2 grid in the same order. Draw the SAME 8 helmets turned to a three-quarter view facing to the RIGHT side of the image, seen slightly from above, at exactly the same angle as the heads of the characters in the third attached image, so each helmet fits on those heads. The front details must match the first image and the back details (straps, pouches, collars, stripes) must match the second image. Same order, same colors, same materials, same proportions and same thick dark pixel outline. The face opening, goggles, visors and masks point toward the right side of the image; the back of each helmet is on the left side. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn and dusty. Create ONE image with a 4 by 2 grid of 8 separate helmets, each centered in its own equal cell with wide empty space between them, all facing right. Top row left to right: 1. olive green steel combat helmet; 2. black tactical helmet with side rails and a small flashlight; 3. brown leather-and-steel gas mask helmet with round glowing goggles and a side filter; 4. smooth dark grey exoskeleton helmet with a thin glowing cyan visor slit. Bottom row left to right: 5. olive military helmet with rails and a night vision device; 6. yellow hazmat hood with a round face window and a gas mask; 7. grey full-face riot helmet with a dark visor and a thin yellow stripe over the top; 8. blue-grey heavy bomb disposal helmet with a flat visor and a thick padded olive neck collar. Empty helmets only: no head, no face, no skin, no chin straps hanging down. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/helmets_side8.png` · 오른쪽 · 왼쪽을 볼 때 이 그림, 위를 겨눌 때는 118 뒷모습, 아이콘은 지금 정면 그림 그대로)
(✅ v2.1.62 적용 — `assets/helmets_side.png` · 앞 · 옆 · 아래를 볼 때 이 그림)

## ✅ 121. 전술 헬멧 새로 · 앞 · 옆 · 뒤 3장 · 1×3 · 📐 **16:9** · `helmet_tac3.png`

지금 전술 헬멧은 새까맣고 앞뒤로 납작해서 게임 크기에선 검은 모자처럼 뭉개집니다. 전술 조끼(모래 · 코요테 갈색)와 어울리는 **둥근 하이컷 헬멧**으로 새로. 한 장에 같은 헬멧을 세 각도로 (가방 아이콘 = 앞, 옆을 볼 때 = 3/4 옆, 위를 겨눌 때 = 대각 뒤).
📎 같이 첨부할 그림 **4장 (이 순서대로)**: ① [`helmets_front8.png`](refs/helmets_front8.png) (앞모습 화풍 · 2번째가 지금 전술 헬멧) · ② [`helmets_side8.png`](refs/helmets_side8.png) (3/4 옆모습 각도 · 화풍) · ③ [`helmets_back34.png`](refs/helmets_back34.png) (대각 뒷모습 각도 · 화풍) · ④ [`player_tactical_ref.png`](refs/player_tactical_ref.png) (전술 조끼 차림 · 색 기준) · 글자 없음
```
Match the art style of the attached images exactly (use them as style, color and scale references, do not copy their layout). Detailed dark pixel art with a thick dark outline, gritty post-apocalyptic Seoul, worn and dusty. Design ONE new tactical high-cut ballistic helmet and draw it THREE times, in a single row of 3 separate equal cells with wide empty space between them. The helmet: a rounded, tall dome shape (clearly round like a real combat helmet, not flat and not like a cap or beanie), high-cut sides with the ear cutouts showing, coyote tan and muted brown color that matches the plate carrier vest of the character in the fourth attached image, scuffed paint, side rails with a few dark bolts, a small dark night-vision mounting plate on the front, two small velcro patches, a thin dark harness strap inside the rim, no chin strap hanging down, no flashlight, no goggles, no visor. Keep the details big and simple enough to stay readable when the helmet is shrunk to about 26 pixels wide: strong light-to-dark shading on the dome, clear dark rim and rail lines. Cell 1 (left): front three-quarter view like the helmets in the first attached image (used as an inventory icon). Cell 2 (middle): three-quarter view facing to the RIGHT side of the image, seen slightly from above, at exactly the same angle as the helmets in the second attached image. Cell 3 (right): three-quarter REAR view turned toward the upper right, seen from behind and slightly above, at exactly the same angle as the helmets in the third attached image, showing the back of the helmet with a small rear velcro patch and the adjustment dial. Same size and same colors in all three cells. Empty helmet only: no head, no face, no hair, no skin. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the object.
```
(받으면 `art_raw/new/helmet_tac3.png` · 전술 헬멧 아이콘 · 옆모습 · 뒷모습을 한 번에 교체)
(✅ v2.1.64 적용 — `assets/helmet_tac.png` · 아이콘 · 옆 · 뒤 모두)

## ✅ 112. 새 스킬 3종 — 아이콘 + 효과 · 📐 **16:9** · `skills3_icons.png` · `skills3_vfx.png`

패치 A 의 새 스킬(연막탄 · 전기 덫 · 지원 포격)용입니다. 그림이 오면 스킬을 게임에 넣습니다.
📎 같이 첨부할 그림: [`icons_skills_existing.png`](refs/icons_skills_existing.png) (지금 스킬 아이콘 — 같은 화풍) · [`vfx1_existing.png`](refs/vfx1_existing.png) · 글자 없음

### 112-1 · 스킬 아이콘 3개 · `skills3_icons.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a single row of 3 separate square game skill icons, each centered in its own equal cell with wide empty space between them, flat and front-facing, readable at 48 pixels, same icon style, thick dark outline and a flat dark rounded-square background inside each icon like the attached skill icons. Left to right: 1. a smoke grenade canister releasing a grey smoke cloud; 2. a ground shock trap with two metal prongs and a blue-white electric arc between them; 3. an artillery shell falling from the sky with a small red target ring below it. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/skills3_icons.png`)

### 112-2 · 효과 3×3 · `skills3_vfx.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate game effect sprites, each centered in its own equal cell with wide empty space between them, flat top-down isometric feel, soft glow edges, semi-transparent look on the magenta. Row 1 (smoke cloud, three growth stages): a small grey smoke puff, a medium billowing grey smoke cloud, a large wide dense grey smoke cloud. Row 2 (electric ground trap): an armed metal shock trap lying on the ground with a faint blue light, the trap with a bright blue-white electric arc between its prongs (frame A), the same trap with a different jagged arc and small sparks (frame B). Row 3 (artillery strike): a thin red circular target marker ring on the ground, an artillery shell with a short fire trail falling straight down, a big orange-white ground explosion with dust and smoke. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/skills3_vfx.png`)
(✅ v2.1.65 적용 — 연막탄 · 전기 덫 · 지원 포격 · `assets/icons_skills3.png` · `assets/vfx_skills3.png`)

## ✅ 117. 가방 아이콘 4종 · 1×4 · 📐 **16:9** · `bags4.png`

가방이 장비(파밍 요소)가 되어 단계별 아이콘이 필요합니다 (지금은 모두 같은 배낭 그림). 외형(캐릭터에 메는 모습)은 아직 안 넣습니다.
📎 같이 첨부할 그림: [`icons_items.png`](refs/icons_items.png) (아이템 아이콘 화풍 · 크기 감) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a single row of 4 separate square item icons of bags, each centered in its own equal cell with wide empty space between them, flat and front-facing three-quarter view like inventory icons, thick dark outline, readable at 48 pixels, same icon style as the attached item icons, increasing quality from left to right. 1. a small patched cloth drawstring sack bag in faded tan canvas; 2. a medium olive-green duffel bag with a zipper and two carry handles, slightly worn; 3. a large military rucksack in olive drab with pouches, buckles and a rolled sleeping mat on top; 4. a large black-and-grey tactical backpack with MOLLE webbing, many pouches, a hydration tube and one small orange accent strap. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/bags4.png`)
(✅ v2.1.65 적용 — `assets/icons_bags.png` · 가방 단계별 아이콘)

## ✅ 122. 프롤로그 일러스트 5장 · 한 장에 하나 · 📐 **16:9** · `prol_1.png` ~ `prol_5.png`

새 게임을 시작하면 나오는 프롤로그 5장면의 배경 그림입니다. 아래쪽 1/3에 이야기 글이 올라가니 아래를 어둡게. 한 장씩 따로 만들어 주세요 (5번).
📎 같이 첨부할 그림 (매번 같은 2장): [`key_art.jpg`](refs/key_art.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg) · 글자 없음

### 122-1 · 대붕괴의 밤 · `prol_1.png`
(게임 글: 2029년 여름, 서울 지하 연구소에서 무언가가 새어 나왔다.)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: Seoul at night in the year of the outbreak, seen from a high rooftop: the city skyline with apartment towers and Namsan tower, a sickly green glow and thick smoke rising from a collapsed underground research facility in the city center, sirens and red emergency lights on the streets, a few helicopters with searchlights, no people close up. Keep the bottom third of the image darker and calm so two lines of story text can be placed there. No text, no letters, no numbers, no logos, no UI.
```

### 122-2 · 다리가 끊긴 날 · `prol_2.png`
(게임 글: 도시는 사흘 만에 무너졌다. 군은 한강 다리를 끊고 떠났다.)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a broken Han River bridge at dusk, its middle section blown apart and fallen into the dark water, abandoned cars and buses jammed on the bridge, a military helicopter flying away into the distance, a crowd of shambling infected silhouettes at the broken edge. Keep the bottom third of the image darker and calm so two lines of story text can be placed there. No text, no letters, no numbers, no logos, no UI.
```

### 122-3 · 시청역 캠프 · `prol_3.png`
(게임 글: 20년 뒤, 살아남은 사람들은 지하철역에 모여 산다.)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: the underground City Hall subway station turned into a survivor camp twenty years later: tents and tarps on the platform, string lights and oil lamps, a cooking fire with a steaming pot, laundry lines, a few survivors sitting and talking, a guard with a rifle standing near the dark tunnel mouth, warm light against cold concrete. Keep the bottom third of the image darker and calm so two lines of story text can be placed there. No text, no letters, no numbers, no logos, no UI.
```

### 122-4 · 지상으로 · `prol_4.png`
(게임 글: 나는 지상에 나가는 사람이다.)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a lone scavenger with a large backpack and a rifle climbing up the stairs of a subway exit into the ruined street at grey dawn, seen from behind and below, overgrown cracked asphalt, rusted cars, collapsed shop signs, a cold wind blowing dust, a sense of danger and loneliness. Keep the bottom third of the image darker and calm so two lines of story text can be placed there. No text, no letters, no numbers, no logos, no UI.
```

### 122-5 · 한씨의 부탁 · `prol_5.png`
(게임 글: 대장 한씨가 나를 불렀다.)
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per object. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style, full scene with a dramatic composition and strong silhouettes, readable when shown small: a camp leader in his fifties with a weathered face, a short grey beard and an old military jacket, leaning over a table with a hand-drawn paper map of Seoul under a single hanging lamp inside the subway station office, a field radio and a cup of coffee on the table, the scavenger standing on the other side of the table seen from behind, warm lamp light and deep shadows. Keep the bottom third of the image darker and calm so two lines of story text can be placed there. No text, no letters, no numbers, no logos, no UI.
```

(받으면 `art_raw/new/prol_1.png` ~ `prol_5.png` 로 올려 주세요. 일부만 먼저 올려도 됩니다 — 없는 장면은 기존 그림으로 대신 보여 줌)
(✅ v2.1.67 적용 — `assets/prol_1~5.webp` · Gemini ✦ 표식 지움)

## ✅ 123. 근접 타격 이펙트 8종 (도끼 · 블레이드) · 2×4 · 📐 **16:9** · `melee_vfx8.png`

지금 근접 공격 궤적은 코드로 그린 초승달이라 「코드 느낌」이 남아 있습니다 (v2.1.81에서 무기별 색 · 두께 · 박자는 맞춰 둠). 이 그림이 오면 휘두르기 · 마무리 일격 · 맞은 자리를 그림으로 바꿉니다. 게임에서 방향에 맞춰 돌리고 늘려 씁니다.
📎 같이 첨부할 그림: [`vfx1_existing.png`](refs/vfx1_existing.png) · [`vfx2_existing.png`](refs/vfx2_existing.png) (지금 전투 이펙트 — 같은 화풍 · 크기 감) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per effect. Detailed dark pixel art, gritty post-apocalyptic Seoul. Create ONE image with a 2 rows by 4 columns grid of 8 separate melee attack effect sprites, each centered in its own equal cell with wide empty space between them, soft glowing edges, semi-transparent look, seen from a 3/4 top-down isometric camera so round shapes look like flattened ellipses. Every curved slash is drawn as an arc around an imaginary character standing to the LEFT of the arc, sweeping from bottom to top, with the leading tip at the top being the brightest and thickest and the tail at the bottom fading out. Row 1 (a heavy fire axe, warm white and orange): 1. a thick heavy crescent swing trail with motion-blur streaks and a few dust flecks and sparks along the outer edge; 2. a full 360-degree spinning slash ring, a thick swirling trail around an empty center, as a flattened ellipse; 3. a heavy ground impact burst with cracked concrete chunks, dust and a flat shockwave ring, as a flattened ellipse; 4. a hit effect: a small burst of orange sparks, metal chips and a bright flash. Row 2 (a high-frequency energy blade, white core with cyan glow): 5. a thin razor-sharp crescent slash trail with a bright white core, cyan glow and fine electric particles; 6. a straight piercing thrust: a long narrow horizontal beam of cyan light with a sharp pointed tip on the RIGHT and two faint afterimage streaks; 7. an X-shaped crossing double slash flash; 8. a hit effect: a small burst of cyan electric sparks and a bright flash. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground, no characters, no weapons. Do not use pink or magenta on the effects.
```
(받으면 `art_raw/new/melee_vfx8.png`)
(✅ v2.1.82 적용 — `assets/vfx_melee.png` · 휘두르기 · 회전 베기 · 바닥 충격 · 찌르기 · X 섬광 · 맞은 자리)

## ✅ 124. 착용 모습 빈칸 메우기 (v2.1.80 전수 점검에서 남은 것) · 한 장에 하나 · 📐 **16:9**

방어구 × 무기 160장 점검에서 코드로는 못 맞춘 4가지입니다. 모두 **첨부 그림 2~3장**이 중요해요 (첫 번째 = 그 방어구 차림, 두 번째 = 무기 · 자세).

### 124-1 · 방탄 조끼 + 산탄총 · `player_vest_shotgun.png`
지금은 조끼 없는 후드 차림 산탄총 그림을 대신 씀.
📎 첨부 순서: ① [`ref_vest_body.png`](refs/ref_vest_body.png) (조끼 차림) ② [`ref_shotgun_pose.png`](refs/ref_shotgun_pose.png) (산탄총 · 자세)
```
Use the FIRST attached image as the exact reference for the character and his outfit (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image only as the reference for the weapon, the pose and the animation (copy the weapon's shape, color and size exactly, but NOT the clothes). Create ONE sprite sheet image of the character from the first image holding a black pump-action shotgun with a wooden pump grip, held with both hands at hip-to-chest height: the stock against the right side of the body, the left hand on the pump, the barrel pointing straight to the RIGHT and level with the ground. The shotgun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while holding the shotgun forward; row 2: 6 frames of a walk cycle while keeping the shotgun forward; row 3: 3 frames of firing: a strong recoil kick that pushes the shoulders back, then racking the pump grip back and forward, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the shotgun; row 5: 5 frames of a death animation, dropping the shotgun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 124-2 · 전술 조끼 + 도끼 · `player_tactical_heavy.png`
지금은 윗옷이 후드티 (바지는 v2.1.80에서 색만 맞춤).
📎 첨부 순서: ① [`ref_tactical_body.png`](refs/ref_tactical_body.png) (전술 조끼 차림) ② [`ref_axe_pose.png`](refs/ref_axe_pose.png) (도끼 · 자세)
```
Use the FIRST attached image as the exact reference for the character and his outfit (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image only as the reference for the weapon, the pose and the animation (copy the weapon's shape, color and size exactly, but NOT the clothes). He wears a plain black t-shirt under the tan plate carrier, khaki cargo pants with knee pads and brown boots, exactly as in the first image (NOT a hoodie, NOT jeans). Create ONE sprite sheet image of the character from the first image holding a big red fire axe with a long wooden handle in both hands, the axe exactly as long and as large as in the second image, in a ready stance with the axe head raised near the right shoulder. The axe stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a walk cycle holding the axe ready; row 3: 4 frames of one big horizontal swing to the RIGHT: wind-up behind the shoulder, fast swing forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the axe; row 5: 5 frames of a death animation, dropping the axe, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 124-4 · 도끼 · 블레이드 든 뒷모습 (방어구 5종 · 5번 생성)
**왜:** 지금 도끼나 블레이드를 들고 화면 위쪽을 보면, 뒷모습 그림이 없어서 캐릭터가 앞을 보는 그림으로 나옵니다 (총은 뒷모습이 있음).

**어떻게:** 아래 프롬프트 **하나**를 그대로 쓰고, **첨부 그림 ①만 바꿔서 5번** 만듭니다. 한 장 안에 도끼 든 뒷모습(1 · 2줄)과 블레이드 든 뒷모습(3 · 4줄)이 같이 들어갑니다.

| 순서 | 첨부 ① (방어구 뒷모습) | 첨부 ② | 첨부 ③ | 받은 그림 이름 |
|---|---|---|---|---|
| 1번째 | [`ref_back_none.png`](refs/ref_back_none.png) | [`ref_axe_pose.png`](refs/ref_axe_pose.png) | [`ref_blade_pose.png`](refs/ref_blade_pose.png) | `player_back_melee.png` |
| 2번째 | [`ref_back_vest.png`](refs/ref_back_vest.png) | 같음 | 같음 | `player_vest_back_melee.png` |
| 3번째 | [`ref_back_tactical.png`](refs/ref_back_tactical.png) | 같음 | 같음 | `player_tactical_back_melee.png` |
| 4번째 | [`ref_back_military.png`](refs/ref_back_military.png) | 같음 | 같음 | `player_military_back_melee.png` |
| 5번째 | [`ref_back_exo.png`](refs/ref_back_exo.png) | 같음 | 같음 | `player_exo_back_melee.png` |

방호 · 블랙선 · 처리반은 만들 필요 없음 (4번째 군용 그림에서 색만 바꿔 만듦).
```
Use the FIRST attached image as the exact reference for the character and his outfit seen FROM BEHIND (same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image as the reference for the red fire axe and the THIRD attached image as the reference for the cyan glowing high-frequency sword (copy their shape, color and size exactly). Create ONE sprite sheet image of him seen FROM BEHIND, his back turned to the camera, facing away and slightly to the upper RIGHT, so we see the back of his head, his back and the backpack. Rows: row 1: 4 frames of idle breathing seen from behind, holding the red fire axe in both hands in front of him, the axe head raised over his right shoulder; row 2: 6 frames of a walk cycle walking away toward the upper right, holding the axe the same way; row 3: 4 frames of idle breathing seen from behind, holding the cyan glowing sword in his right hand, the blade pointing forward and down to the upper right, away from the camera; row 4: 6 frames of a walk cycle walking away toward the upper right, holding the sword the same way. Same size in every frame, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above, behind him). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border, no slash effect. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/` 에 위 파일 이름으로)
(✅ v2.1.82 적용 — 124-1 · 124-2 · 124-4 (뒷모습 5종 + 방호 · 블랙선 · 처리반은 색 바꿈). 124-3 은 아직 대기 → `04_new_pending.md`)

## ✅ 114. 세력별 새 적 6종 · 한 종류에 1장 · 📐 **16:9** · `enemy_<이름>.png`

이야기 정리(패치 D)로 지역마다 **누구의 구역인지** 한눈에 알게 하려는 적입니다. 모두 같은 형식(서 있기 4 · 걷기 6 · 공격 4 · 맞기 2 · 쓰러지기 5).
📎 같이 첨부할 그림: [`enemy_existing.png`](refs/enemy_existing.png) (지금 적 몇 종 — 같은 화풍 · 크기 감) · 글자 없음

### 114-1 · 약탈자 사냥꾼 (종로) · `enemy_hunter.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of a human raider hunter: a lean man in patched leather and a tattered hooded poncho, a scrap-metal shoulder guard, a crossbow slung on his back and a long hunting knife, a rat-skull charm on his belt, grimy face wrapped in a cloth. In the attack rows he shoots a crossbow forward then reloads. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 114-2 · 약탈자 방패수 (종로 · 시장 입구) · `enemy_riot_raider.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of a human raider shield-bearer: a bulky man in layered scrap armor made from car doors and road signs, a large improvised riot shield made of a street sign and welded metal held in front, a spiked bat in the other hand, a battered motorcycle helmet. In the attack rows he bashes forward with the shield then swings the bat. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 114-3 · 경비 로봇 (용산) · `enemy_guardbot.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of an old military security robot: a stocky four-legged walker with a boxy armored body, a rotating sensor head with a single red lens, a small gun turret on its back, faded army-green paint with scratches, exposed cables and a worn white unit number, mechanical and stiff. It is a machine, no blood. In the attack rows it rotates the head and fires bursts from the turret; the death rows show it sparking, collapsing and smoking. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 114-4 · 블랙선 저격수 (강남) · `enemy_sniper.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of a private military company sniper: a man in a dark-grey tactical suit with a light plate carrier, a black balaclava and tinted goggles, a long scoped sniper rifle, a small Black Sun style circular badge on the shoulder, calm and precise. In the attack rows he raises the rifle, aims steadily and fires with a muzzle flash, then works the bolt. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 114-5 · 분열체 (변이체 · 명동 · 잠실) · `enemy_splitter.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of a mutant splitter: a swollen pale infected human whose torso is split open into several wet pulsing fleshy sacs with small twitching limbs growing out, torn clothes, uneven posture, dark red veins. In the attack rows it bursts one sac that throws out a small crawling larva-like creature; the death rows show the body bursting into pieces. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
### 114-6 · 포식자 (변이체 · 한강 · 잠실) · `enemy_pouncer.png`
```
Match the art style of the attached images. Create ONE sprite sheet image of a mutant pouncer: a fast low predator that used to be a human, skinny with elongated hind legs and long arms, grey-purple skin stretched over bones, a jaw that opens too wide, running on all fours, crouching before leaps. In the attack rows it crouches then leaps forward with claws extended; the death rows show it twitching and collapsing. Rows: row 1: 4 frames of idle; row 2: 6 frames of walking; row 3: 4 frames of attacking; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/enemy_<이름>.png`)
(✅ v2.1.51 적용 — 약탈자 사냥꾼 · 약탈자 방패수 · 경비 로봇 · 블랙선 저격수 · 분열체 · 포식자 · `tools/art/cut_enemy.py`)

## ✅ 124-3. 군용 강화복 + 도끼 (124 중 남은 것) · 📐 **16:9** · `player_military_heavy.png`

지금은 도끼가 작은 손도끼 모양. 이 한 장이 오면 방호 · 블랙선 · 처리반 도끼 그림은 같은 도구로 색만 바꿔 만듭니다.
📎 첨부 순서: ① [`ref_military_body.png`](refs/ref_military_body.png) (군용 강화복 차림) ② [`ref_axe_pose.png`](refs/ref_axe_pose.png) (도끼 · 자세)
```
Use the FIRST attached image as the exact reference for the character and his outfit (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image only as the reference for the weapon, the pose and the animation (copy the weapon's shape, color and size exactly, but NOT the clothes). Create ONE sprite sheet image of the character from the first image holding a big red fire axe with a long wooden handle in both hands, the axe exactly as long and as large as in the second image (a full-size fire axe, the handle almost as long as his legs, NOT a small hatchet), in a ready stance with the axe head raised near the right shoulder. The axe stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a walk cycle holding the axe ready; row 3: 4 frames of one big horizontal swing to the RIGHT: wind-up behind the shoulder, fast swing forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the axe; row 5: 5 frames of a death animation, dropping the axe, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
(✅ v2.1.83 적용 — 방호 · 블랙선 · 처리반 도끼는 recolor_armor.py 로 색 바꿈)
