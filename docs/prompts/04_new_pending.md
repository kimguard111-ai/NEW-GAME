# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 로드맵 1단계 — 첫인상 · 스팀 상점 · 프롬프트 99~107)
(자세한 순서와 이유는 `docs/QUALITY_ROADMAP.md` 3절. **UI 스킨(99~101)이 가장 효과가 크니 먼저** 만들어 주세요. 모양이 마음에 안 들면 한 장씩 다시 뽑아도 됩니다 — 제가 잘라서 UI에 입힙니다.)


## 99. UI 패널 · 틀 세트 · 3×3 · 📐 **16:9** · `ui_panels.png`

지금 UI(가방 · 능력치 · 설정 창 등)는 **코드로 그린 단색 상자**라서 밋밋합니다. 그림 틀로 바꿉니다. 칸마다 **빈 가운데가 있는 틀**(가운데는 마젠타로 비워 둠)이라야 늘려 쓸 수 있습니다.
📎 같이 첨부할 그림: [`ui_current_inventory.png`](refs/ui_current_inventory.png) (지금 모습) · [`ui_current_stats.png`](refs/ui_current_stats.png) · [`icons_ui2.png`](refs/icons_ui2.png) (그림 화풍) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat UI frame pieces for a dark survival game menu, each centered in its own equal cell with wide empty space between them, drawn flat and perfectly front-facing (no perspective), each with a clearly EMPTY center filled with solid #FF00FF magenta so it can be stretched. In order, left to right, top to bottom: a large rectangular window frame made of dark riveted worn metal with a thin orange inner line and four reinforced corners; a large rectangular window frame made of aged cream paper with torn dark brown borders and tape at the corners (survivor notebook look); a horizontal window title bar strip in dark metal with a small hazard stripe at the left end; a small square tooltip frame in thin dark metal with a single orange corner mark; an inventory panel frame with a subtle grid-ready inner rim in dark steel; a tab strip: one inactive tab (dark, low contrast) and one active tab (lighter, orange top edge) side by side; a long thin horizontal divider line made of worn metal with a small bolt in the middle; a decorative corner ornament piece (single corner, dark metal with an orange rivet); a round close button with an X made of two crossed worn metal bars. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects. Corner pieces must be square and symmetrical, edges straight and tileable.
```
(받으면 `art_raw/new/ui_panels.png` 로 올려 주세요.)
💾 처리 (제가): 잘라서 9분할 틀로 모든 창에 입힘.


## 100. UI 버튼 · 막대 틀 · 3×3 · 📐 **16:9** · `ui_buttons.png`

버튼과 체력 · 회피 · 경험치 막대의 틀입니다.
📎 같이 첨부할 그림: [`ui_current_stats.png`](refs/ui_current_stats.png) · [`shot_camp_now.png`](refs/shot_camp_now.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat UI pieces for a dark survival game, each centered in its own equal cell with wide empty space between them, flat and perfectly front-facing, readable at small size. In order, left to right, top to bottom: a wide rectangular primary button in rusty red painted metal with a worn edge and a dark outline (normal state, blank face); the same primary button pressed in, darker; a wide rectangular secondary button in dark steel with an orange thin edge (normal, blank face); the same secondary button highlighted with an orange glow edge; a long empty horizontal health bar frame (dark metal rim, empty dark glass inside, tiny rivets); a medium empty horizontal stamina bar frame, slimmer; a thin empty experience bar frame, very slim; a tiny round hunger indicator frame and a tiny round thirst indicator frame side by side; a small square toggle checkbox: unchecked and checked side by side. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/ui_buttons.png` 로 올려 주세요.)
💾 처리 (제가): 버튼 · 막대에 입힘 (막대 속 색은 제가 채움).


## 101. UI 슬롯 · 희귀도 틀 · 3×3 · 📐 **16:9** · `ui_slots.png`

가방 칸 · 벨트 칸 · 장비 칸과 아이템 **희귀도 틀**(일반 · 고급 · 희귀 · 영웅 · 전설 · 신화)입니다.
📎 같이 첨부할 그림: [`ui_current_inventory.png`](refs/ui_current_inventory.png) · [`icons_items.png`](refs/icons_items.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate flat inventory slot frames, each a SQUARE frame with an EMPTY dark center filled with solid #FF00FF magenta, each centered in its own equal cell with wide empty space between them, flat and front-facing, readable at 48 pixels. In order, left to right, top to bottom: a plain empty inventory slot frame in dark steel; a selected slot frame with a bright orange highlight edge and corner brackets; a locked slot frame with a small padlock in the corner; common grade frame in grey metal; uncommon grade frame with a green edge; rare grade frame with a blue edge; epic grade frame with a purple edge and small corner ornaments; legendary grade frame with a gold edge, ornate corners and a faint glow; mythic grade frame with a white and cyan edge, fine ornate corners and a bright glow. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/ui_slots.png` 로 올려 주세요.)
💾 처리 (제가): 가방 · 벨트 · 장비 칸과 아이템 등급 표시에 입힘.


## 102. 시작 화면 키 아트 v2 · 가로 · 📐 **16:9** · `title2.png`

지금 시작 화면은 **슬롯 장부가 그림을 가립니다**. 장부가 놓일 **가운데 아래**를 비우고 인물과 탑은 양옆에 둔 구도로 새로 부탁드립니다.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) (지금 키 아트 — 같은 세계 · 같은 인물) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 key art illustration in the same pixel art style and the same world as the attached image: ruined Seoul at dusk, a lone armed survivor with a backpack seen from behind-left standing on the LEFT third on a cracked rooftop edge, and on the RIGHT third a huge half-collapsed skyscraper wrapped in dark vines with a faint cyan glow at its top. The CENTER and the BOTTOM-CENTER (about 40 percent of the image width and the lower 45 percent of the height) must be a calm, dark, low-detail area of smoke and distant city haze so a menu panel can be placed there. Strong silhouettes, orange fires in the far distance, rain-wet atmosphere. Keep the top-center darker and plain for a game logo. No text, no letters, no numbers, no logos, no UI.
```
(받으면 `art_raw/new/title2.png` 로 올려 주세요.)


## 103. 시작 화면 키 아트 v2 · 세로(폰) · 📐 **9:16 세로** · `title2_tall.png`

폰을 세로로 들고 보는 사람용입니다. 위쪽에 로고 자리, 아래쪽 절반은 메뉴 자리.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE tall vertical 9:16 key art illustration in the same pixel art style and world as the attached image: in the UPPER half, a huge half-collapsed skyscraper wrapped in dark vines with a faint cyan glow at its top towering over ruined Seoul at dusk, with a lone armed survivor with a backpack small in the lower-left of that upper half, seen from behind on a cracked rooftop. The LOWER 45 percent of the image is a calm dark low-detail area of smoke and rain haze so menu buttons can be placed there. Keep the very top 12 percent darker and plain for a game logo. No text, no letters, no numbers, no logos, no UI.
```
(받으면 `art_raw/new/title2_tall.png` 로 올려 주세요.)


## 104. NPC 표정 세트 A · 한씨 · 윤씨 · 이씨 · 3×3 · 📐 **16:9** · `npc_expr_a.png`

대화창 초상에 **표정**을 늘립니다 (지금은 한 가지). 한 줄이 한 사람, 열은 순서대로 **평상 · 걱정(놀람) · 웃음(안도)**. 얼굴 · 옷 · 머리는 **기존 인물 그림(첨부)과 같게**.
📎 같이 첨부할 그림: [`npc_existing.png`](refs/npc_existing.png) (지금 인물 모습) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate bust portraits (head and shoulders, facing slightly toward the viewer), each centered in its own equal cell with wide empty space between them, same framing and same size in every cell, thick dark outline, readable at 128 pixels. It shows three recurring camp characters, one per row, in this order top to bottom: the survivor camp leader Han (older man, weathered face, worn dark coat), the operations officer Yun (stern woman officer in a dark military jacket and cap), the camp medic Lee (young woman in a stained white coat with a red cross armband). Keep each character's face, hair, clothes and colors IDENTICAL to the attached reference image. In each row the three columns are, left to right: a neutral calm expression; a worried or alarmed expression; a relieved smiling expression. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/npc_expr_a.png` 로 올려 주세요.)
💾 처리 (제가): 이야기 대사의 분위기에 맞춰 표정이 바뀌게 연결.


## 105. NPC 표정 세트 B · 정씨 · 최씨 · 박씨 · 3×3 · 📐 **16:9** · `npc_expr_b.png`

대화창 초상에 **표정**을 늘립니다 (지금은 한 가지). 한 줄이 한 사람, 열은 순서대로 **평상 · 걱정(놀람) · 웃음(안도)**. 얼굴 · 옷 · 머리는 **기존 인물 그림(첨부)과 같게**.
📎 같이 첨부할 그림: [`npc_existing.png`](refs/npc_existing.png) (지금 인물 모습) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate bust portraits (head and shoulders, facing slightly toward the viewer), each centered in its own equal cell with wide empty space between them, same framing and same size in every cell, thick dark outline, readable at 128 pixels. It shows three recurring camp characters, one per row, in this order top to bottom: the warehouse keeper Jeong (heavy-set man with a ledger and a flat cap), the mechanic Choi (wiry man with grease-stained overalls and a welding goggle on his forehead), the radio operator Park (thin person with large headphones around the neck). Keep each character's face, hair, clothes and colors IDENTICAL to the attached reference image. In each row the three columns are, left to right: a neutral calm expression; a worried or alarmed expression; a relieved smiling expression. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos or brand marks. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/npc_expr_b.png` 로 올려 주세요.)
💾 처리 (제가): 이야기 대사의 분위기에 맞춰 표정이 바뀌게 연결.


## 106. 스팀 상점 스크린샷용 장면 5컷 · 📐 **16:9** · `shot_1.png` ~ `shot_5.png` (한 장씩 따로)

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


## 107. 예고편용 컷 10장 · 📐 **16:9** · `trailer_1.png` ~ `trailer_10.png` (한 장씩 따로)

예고편 영상에 쓸 짧은 컷들입니다. 같은 화풍으로 10장.
📎 같이 첨부할 그림: [`key_art.jpg`](refs/key_art.jpg) · [`shot_street_dark.jpg`](refs/shot_street_dark.jpg)


### 107-1 · `trailer_1.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a close-up of a survivor loading a magazine, tense eyes under a worn helmet, rain on the visor. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-2 · `trailer_2.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a wide shot of the ruined Seoul skyline with the vine-wrapped tower and a flock of birds scattering. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-3 · `trailer_3.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a flashlight beam sweeping across a dark subway tunnel revealing a crouching infected. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-4 · `trailer_4.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a dropped supply crate being pried open, golden light spilling out. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-5 · `trailer_5.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: an extraction helicopter leaving a rooftop at dawn with a lone survivor looking up. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-6 · `trailer_6.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a mutated beast bursting through a shop window in a spray of glass. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-7 · `trailer_7.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: the survivor camp at night, people looking up as a distant explosion lights the sky. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-8 · `trailer_8.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: a rainy neon street in Gangnam with armored soldiers in formation. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-9 · `trailer_9.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: an old radio crackling on a crate with a red warning light. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

### 107-10 · `trailer_10.png`
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE wide cinematic 16:9 illustration in the same pixel art style: the survivor walking away down a long empty road toward a burning horizon. Dramatic lighting, strong silhouettes, atmospheric haze. No text, no letters, no numbers, no logos, no UI.
```

(받으면 `art_raw/new/trailer_N.png` 로 올려 주세요.)

## 108. 플레이어 캐릭터 새 디자인 후보 · 3×3 · 📐 **16:9** · `player_design.png`

지금 플레이어는 **머리가 크고 얼굴이 둥글어 어려 보입니다** (약 4~4.5등신). 캠프 NPC들처럼 **성인 체형(6.5~7등신)**으로 다시 정합니다. 이 시트는 **디자인을 고르는 단계**입니다 — 마음에 드는 줄을 알려 주시면 그 디자인으로 방향별 · 걷기 그림을 만듭니다 (그 전에 96장을 새로 만들지는 않습니다).
📎 같이 첨부할 그림: [`player_current_closeup.png`](refs/player_current_closeup.png) (지금 모습 — 고쳐야 할 대상) · [`npc_existing.png`](refs/npc_existing.png) (**이 체형 · 얼굴 비율을 목표로**) · [`player_geared_closeup.png`](refs/player_geared_closeup.png) · 글자 없음
```
Match the overall gritty, dark, desaturated post-apocalyptic pixel art mood of the attached images, but redesign the character as described. Detailed dark pixel art, worn, dusty. Create ONE image with a 3 by 3 grid of 9 separate full-body character figures standing in a relaxed ready pose holding a pistol low with both hands, each centered in its own equal cell with wide empty space between them, same scale in every cell. Each ROW is one DIFFERENT design of the same game's protagonist, an adult survivor in his or her early thirties; each COLUMN is a different view of that same design, left to right: front three-quarter view facing down-left, pure side view facing right, back view. The proportions must be realistic ADULT proportions of about 7 heads tall (the head is small relative to the body, long legs, broad shoulders, defined hands), NOT chibi and NOT childlike: a mature, weathered, determined face with stubble or scars, tired eyes, real adult features. The camera is slightly above (isometric 3/4 top-down, about 35 degrees). Row 1: a lean man in a worn olive field jacket over a dark hoodie, cargo trousers, taped boots, a faded orange scarf, a medium backpack, short cropped hair. Row 2: a woman with a tied-back dark ponytail, a weathered dark green rain jacket, a bright orange armband, fingerless gloves, tactical trousers, a small backpack. Row 3: a broad-shouldered man with a shaved head, a dark grey tactical vest over a long-sleeve shirt, kneepads, a respirator hanging at the neck, a bright orange backpack strap. Every design must have one small bright orange accent so the silhouette stays readable on beige and grey floors, and must be clearly different in silhouette from the others. Thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the characters.
```
(받으면 `art_raw/new/player_design.png` 로 올려 주세요. 마음에 드는 **줄(1·2·3)**을 알려 주세요 — 섞어서 쓰자고 하셔도 됩니다.)
💾 다음 단계 (제가): 고른 디자인으로 ① 방향별(정면 · 앞 대각 · 옆 · 뒤 대각 · 뒤) 서 있기 · 걷기 시트 프롬프트를 쓰고 ② 몸과 총을 분리하는 구조(몸은 방향별, 총은 겨누는 방향으로 돌림)로 코드를 바꿔 시험 → ③ 느낌이 맞으면 방어구를 한 벌씩 추가.
