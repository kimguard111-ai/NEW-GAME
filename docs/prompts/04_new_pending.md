# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

---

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

## 69. 현수막 · 포스터 · 전단지 빈 판 · `banner_blank.png` (3×3 · v2.0.92 예정)

현수막과 전단지도 지금은 코드로 그려서 단조롭습니다. **글자 없는 천 · 종이**를 9종 받으면 글자는 코드가 얹습니다.
📐 16:9 · 🎨 마젠타 · 글자 · 로고 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency green. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate BLANK hanging cloth banners and paper posters, each centered in its own equal cell with wide empty space between them, each shown as a FLAT FRONT ORTHOGRAPHIC view with absolutely NO text, NO letters, NO symbols and NO logos (surfaces are left empty so text can be added later). In order, left to right, top to bottom: a long horizontal fabric banner sagging with torn grommets, off-white; a long horizontal banner in faded red with one side detached and hanging; a long horizontal banner in faded blue wrinkled by wind; a tall vertical cloth banner on two poles, torn at the bottom; a rectangular paper poster half peeled off a wall with curled corners; a stack of three overlapping posters in different faded pastel colors; a small flyer sheet with a torn corner and tape marks; a cluster of four small flyers pinned unevenly; a large cardboard notice board with a torn paper sheet stuck on it. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos.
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
