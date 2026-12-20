# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 패치 A · D 용 새 그림 프롬프트 112~116 — 스킬 · 무기 · 세력별 적 · 표식 · 소품)


## 113. 새 무기 10종 · 2×5 · 📐 **16:9** · `weapons_new10.png`

무기 종류를 늘립니다. 지금 무기 그림은 옆모습 한 장이라, 그림이 오면 **무기 아이콘과 손에 쥐는 그림을 둘 다** 이 한 장에서 만듭니다 (캐릭터 작업과 무관하게 넣을 수 있음).
📎 같이 첨부할 그림: [`weapons_existing.png`](refs/weapons_existing.png) (지금 무기 — 같은 화풍 · 크기 감) · [`icons_items.png`](refs/icons_items.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image showing exactly 10 separate weapons arranged in a neat 2 rows by 5 columns grid with wide empty space between them. Order from left to right, top row first: 1. a .357 revolver with a long barrel and wooden grip, 2. a heavy chrome-and-black hand cannon pistol, 3. a scoped semi-automatic marksman rifle with a wooden stock, 4. a compact bullpup assault rifle, 5. a Kalashnikov-style assault rifle with a curved magazine and wooden handguard; bottom row: 6. a sawed-off double-barrel shotgun, 7. a long machete with a taped handle, 8. a heavy iron crowbar, 9. a homemade crossbow with a loaded bolt and scrap-metal parts, 10. a bulky improvised flamethrower with a fuel tank on a strap. Every weapon in pure side view, horizontal, handle or stock on the left and muzzle or blade tip pointing to the RIGHT, centered in its own grid cell, all drawn at a consistent real-world scale. Chunky readable shapes with light edge highlights, readable even when small. Each weapon at about the same pixel length as the attached weapons. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/weapons_new10.png`)

## 114. 세력별 새 적 6종 · 한 종류에 1장 · 📐 **16:9** · `enemy_<이름>.png`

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

## 122. 프롤로그 일러스트 5장 · 한 장에 하나 · 📐 **16:9** · `prol_1.png` ~ `prol_5.png`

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
