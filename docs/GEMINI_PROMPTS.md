# Gemini 프롬프트 (v1.19) — 아트 종류별 한 번에 복붙

**프롬프트 1개 = 그림 1장 = 가공 1번.** 회색 상자를 통째로 복사해 Gemini에 붙여넣으세요.
그림이 없는 것은 지금의 코드 그림을 그대로 쓰고, 등록한 것부터 하나씩 바뀝니다. 한꺼번에 다 만들 필요 없습니다.

---

## 0. 시작 전에 (중요)

### 그림체를 하나로 맞추는 법
1. **콘셉트 아트를 매번 첨부하세요** (처음에 보여주신 "최종 이 느낌" 그림). 모든 프롬프트 맨 앞에 아래 한 줄이 들어 있습니다.
   `Match the art style of the attached concept image.` — 첨부를 안 하면 이 줄은 지워도 됩니다.
2. **플레이어(1번) 결과가 마음에 들 때까지 여기서 충분히 고르세요.** 이후 다른 캐릭터를 만들 때 플레이어 그림도 같이 첨부하면 크기·명암이 맞춰집니다.
3. 모든 프롬프트의 그림체 문장은 같습니다: *Detailed dark pixel art, desaturated colors with warm orange highlights.* 바꾸고 싶으면 **전부 같이** 바꾸세요.

### 가공 도구가 의존하는 규칙 (이미 프롬프트에 들어 있음)
| 규칙 | 이유 |
|---|---|
| 배경은 단색 마젠타 `#FF00FF` (보라·분홍 캐릭터는 초록 `#00FF00`) | 도구가 배경색을 지움. "투명"이라고 쓰면 가짜 체크무늬가 나옴 |
| 그림자·바닥·글자·격자선 없음 | 그림자는 게임이 그림. 바닥·글자는 프레임 인식 방해 |
| 오른쪽을 봄, 전신, 프레임 사이 넓은 간격 | 왼쪽은 게임이 뒤집어 만듦. 도구가 발 기준으로 정렬 |
| 오른쪽 아래 비우기 | Gemini ✦ 표시 자리 (도구가 지움) |

### 가로세로 비율 (v1.98.8 · Gemini 비율 설정)
| 그림 종류 | 비율 |
|---|---|
| 캐릭터 · 보스 시트 (줄마다 동작) | **16:9** |
| 소품 3×3 · 질감 3×2 격자 | **16:9** |
| 가로로 늘어선 소품 (아치 3종 등) | **16:9** |
| 랜드마크 건물 (보통) | **1:1** |
| 아주 높은 건물 (타워) | **9:16** |
| 아이콘 한 장 · 던전 카드 | **1:1** |
| 타이틀 · 엔딩 · 결과 배경 | **16:9** |
앞으로 새 프롬프트 제목에 📐 비율을 같이 적음.

### 순서
1. 회색 상자 복사 → Gemini (📎 표시가 있으면 그 그림도 첨부)
2. `tools/sprite-tool.html` 열기 → **🔧 도구 이름** 선택 → 그림 끌어다 놓기
3. **🔢 동작 순서**를 도구의 "동작 순서 지정" 칸에 붙여넣기 (Gemini가 개수를 다르게 그렸으면 세어서 숫자만 고치기)
4. **PNG 다운로드** → `assets/` 폴더 → 도구 아래 칸의 코드를 `js/assets.js`에 붙여넣기 → 게임 새로고침

---

## 만드는 순서 (체감이 큰 것부터)

| 순서 | 아트 | 장수 | 🔧 도구 이름 | 효과 |
|---|---|---|---|---|
| ★1 | 플레이어 기본 몸 | 1 | player | 화면에 항상 있음 |
| ★2 | 무기 9종 | 1 | 무기 9종 한 장 | 손에 든 무기 **+ 인벤토리 아이콘도 자동 교체** |
| ★3 | 자주 보는 적 6종 | 6 | zombie · dog · raider · brute · drone · merc | 전투 화면의 대부분 |
| 4 | 플레이어 방어구 몸 | 4 | player_vest · _tactical · _military · _exo | 장비 바꿀 때 모습 변화 |
| 5 | 헬멧 4종 | 1 | 헬멧 4종 한 장 | 머리 + 아이콘 자동 교체 |
| 6 | 캠프 NPC 6명 | 6 | merchant · captain · medic · mechanic · deploy · stash | 거점 분위기 |
| 7 | 후반 적 6종 | 6 | subject · spitter · sentry · shield · stalker · boss | 연구소·강남·잠실·타이탄 |
| 8 | 랜드마크 6채 | 6 | cathedral · bosingak · base · tower63 · coex · lotte | 맵마다 상징 건물 |
| 9 | 보스 전용 17종 (선택) | 17 | glutton … chimera | 없으면 기본 적을 키워서 씀 |
| 10 | 타이틀 키아트 | 1 | (가공 없음) | 첫 화면 |
| 11 | **무기를 든 플레이어 몸** (v1.7.7 · 근접 v1.7.9) | 2~20 | player_long · player_pistol · player_vest_long … | 손과 총이 붙어 보임 |
| 12 | **소품 · 맵 꾸미기** (v1.18) | 5 | v1.18 거리 소품 · 차량 · 맵 오브젝트 · 캠프 소품 · 잔해·옥상 장식 | 거리·캠프·사건 오브젝트가 전부 그림으로 |
| 13 | **건물 외벽 · 옥상 질감** (v1.19) | 2 | v1.19 건물 외벽 질감 · 옥상 질감 | 모든 일반 건물의 벽·창문·1층 상가·옥상이 그림으로 |

> 아이콘: 무기·헬멧은 2·5번을 등록하면 자동으로 그 그림이 됩니다. 방어구·소모품·탄약·스킬 아이콘은 17번(v1.35.1)으로 바꿀 수 있습니다. 메뉴 아이콘은 코드 아이콘 그대로.

---

## 1. 플레이어 기본 몸 · 🔧 **player** · 🔢 `idle 4, walk 6, hit 2, death 5`
📎 콘셉트 아트 · 💾 결과 그림은 2·4번에서 첨부용으로 씁니다
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a young male survivor in ruined post-apocalyptic Seoul: short dark hair, bare head, worn dark gray hoodie, plain dark pants, dirty sneakers, a small backpack. No armor, no vest, no helmet, no weapon. In every standing frame both empty hands are raised forward at chest height as if holding an invisible rifle. Rows: row 1: 4 frames of idle breathing; row 2: 6 frames of a walk cycle; row 3: 2 frames of getting hit and flinching backward; row 4: 5 frames of a death animation, falling down and lying on the ground. The same character in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

---

## 2. 무기 9종 (1장) · 🔧 **무기 9종 한 장 (3×3)**
📎 콘셉트 아트 · 순서가 중요합니다 (왼쪽 위부터 오른쪽으로, 줄 바꿈)
```
Match the art style of the attached concept image. Create ONE image showing exactly 9 separate weapons arranged in a neat 3 by 3 grid with wide empty space between them. Order from left to right, top row first: 1. a rusty steel pipe club with tape on the handle, 2. an M1911 pistol, 3. a red fire axe with a long wooden handle; middle row: 4. an MP5 submachine gun, 5. a pump-action shotgun with a wooden stock, 6. a Korean K2 assault rifle; bottom row: 7. a high-frequency sci-fi sword with a faint cyan glowing edge, 8. a bolt-action sniper rifle with a scope, 9. a light machine gun with a bipod and ammo box. Every weapon in pure side view, horizontal, handle or stock on the left and muzzle or blade tip pointing to the RIGHT, centered in its own grid cell, all drawn at a consistent real-world scale. Chunky readable shapes with light edge highlights, readable even when small. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No hands, no people, no text, no numbers, no labels, no grid lines, no shadow, no border.
```

---

## 3. 자주 보는 적 (적마다 1장) · 🔢 모두 `idle 4, walk 6, attack 4, hit 2, death 5` (드론만 다름)
📎 콘셉트 아트 + (있으면) 1번 플레이어 그림 — 크기·명암 맞춤용

### 3-1. 감염자 · 🔧 **zombie**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of an infected zombie: pale gray-green rotting skin, bloody wounds, torn office shirt and jeans, hunched posture, arms reaching forward, glowing red eyes. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 3-2. 변이견 · 🔧 **dog**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a mutated feral dog: hairless gray-brown hide, exposed muscles and ribs, glowing yellow eyes, oversized jaws with teeth, four legs, seen from the side. Rows: row 1: 4 frames of idle growling; row 2: 6 frames of a running cycle; row 3: 4 frames of crouching low then leaping forward to bite; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling on its side. The same dog in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the creature.
```

### 3-3. 약탈자 · 🔧 **raider**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a raider scavenger: red bandana mask over the face, scrap metal shoulder armor, dirty brown leather jacket, holding a pistol. Rows: row 1: 4 frames of idle holding the pistol; row 2: 6 frames of a walk cycle holding the pistol; row 3: 4 frames of aiming and firing the pistol with recoil, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling down and lying on the ground. The same raider in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 3-4. 변이 거한 · 🔧 **brute**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge hulking mutant brute, twice the size of a human: gray-brown cracked skin, bony growths on the shoulders and back, massive arms with clawed hands, small head, torn pants. Rows: row 1: 4 frames of idle heavy breathing; row 2: 6 frames of a heavy stomping walk; row 3: 4 frames of raising both fists high then smashing the ground; row 4: 2 frames of getting hit and staggering; row 5: 5 frames of a death animation, falling forward and lying on the ground. The same brute in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink, purple or magenta on the character.
```

### 3-5. 경비 드론 · 🔧 **drone** · 🔢 `idle 4, attack 4, hit 2, death 5`
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a military security quadcopter drone: dark gray armored body, four rotors, a single red sensor eye, a small machine gun mounted underneath, hovering in the air. Rows: row 1: 4 frames of hovering with spinning rotors; row 2: 4 frames of firing its machine gun, no muzzle flash; row 3: 2 frames of getting hit, sparking and tilting; row 4: 5 frames of smoking and crashing to the ground. The same drone in every frame, same size, all facing right, wide empty gaps between frames. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the drone.
```

### 3-6. 블랙선 용병 (강남) · 🔧 **merc**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a private military contractor soldier: black tactical uniform and plate carrier, black helmet with a dark visor, small yellow shoulder patch, holding a compact black assault rifle, professional and disciplined posture. Rows: row 1: 4 frames of idle with the rifle held low; row 2: 6 frames of a tactical walk with the rifle; row 3: 4 frames of shouldering the rifle and firing a short burst with recoil, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling down and lying on the ground. The same soldier in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

---

## 4. 플레이어 방어구 몸 (4장) · 🔢 4장 모두 `idle 4, walk 6, hit 2, death 5`
📎 4장 모두 **1번 플레이어 결과 그림을 첨부** (같은 사람으로 그려지게)

### 4-1. 방탄 조끼 · 🔧 **player_vest**
```
Using the attached character as the exact reference (same face, same hair, same body, same backpack, bare head), create ONE sprite sheet image of him now wearing a worn olive bulletproof vest over the dark gray hoodie. No helmet, no weapon. In every standing frame both empty hands are raised forward at chest height. Rows: row 1: 4 frames of idle breathing; row 2: 6 frames of a walk cycle; row 3: 2 frames of getting hit and flinching backward; row 4: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view, detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border.
```

### 4-2. 전술 조끼 · 🔧 **player_tactical**
```
Using the attached character as the exact reference (same face, same hair, same body, same backpack, bare head), create ONE sprite sheet image of him now wearing a tan tactical plate carrier vest with many pouches, cargo pants and knee pads. No helmet, no weapon. In every standing frame both empty hands are raised forward at chest height. Rows: row 1: 4 frames of idle breathing; row 2: 6 frames of a walk cycle; row 3: 2 frames of getting hit and flinching backward; row 4: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view, detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border.
```

### 4-3. 군용 강화복 · 🔧 **player_military**
```
Using the attached character as the exact reference (same face, same hair, same body, bare head), create ONE sprite sheet image of him now wearing olive-green military combat armor with shoulder pads, armored gloves and combat boots. No helmet, no weapon. In every standing frame both empty hands are raised forward at chest height. Rows: row 1: 4 frames of idle breathing; row 2: 6 frames of a walk cycle; row 3: 2 frames of getting hit and flinching backward; row 4: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view, detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border.
```

### 4-4. 외골격 슈트 · 🔧 **player_exo**
```
Using the attached character as the exact reference (same face, same hair, bare head), create ONE sprite sheet image of him now wearing a bulky gray metallic powered exoskeleton suit with hydraulic joints on the arms and legs and a small glowing cyan core on the chest. No helmet, no weapon. In every standing frame both empty hands are raised forward at chest height. Rows: row 1: 4 frames of idle breathing; row 2: 6 frames of a walk cycle; row 3: 2 frames of getting hit and flinching backward; row 4: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view, detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border.
```

---

## 5. 헬멧 4종 (1장) · 🔧 **헬멧 4종 한 장 (1×4)**
📎 콘셉트 아트 · 순서: 왼쪽부터 방탄모 → 전술 헬멧 → 방독면 → 외골격
```
Match the art style of the attached concept image. Create ONE image showing exactly 4 separate helmets in a single horizontal row with wide empty space between them. Order from left to right: 1. a simple olive military ballistic helmet, 2. a black tactical helmet with side rails and a small mounted flashlight, 3. a full-face gas mask helmet with two round glowing lenses and a filter canister, 4. a sleek metallic exoskeleton helmet with a glowing cyan visor slit. Helmets only: no heads, no faces, no people. Each helmet in isometric 3/4 view facing right, as if worn by a character looking right, all the same size. Chunky readable shapes. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no labels, no shadow, no border.
```

---

## 6. 캠프 NPC (NPC마다 1장) · 🔢 6장 모두 `idle 4`
📎 콘셉트 아트 + 1번 플레이어 그림 (크기 맞춤)

### 6-1. 암시장 상인 박씨 · 🔧 **merchant**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of a middle-aged Korean black market trader in ruined Seoul: long dark coat full of pockets, bags and goods hanging from the shoulders, flat cap, cunning smile. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 6-2. 생존자 대장 한씨 · 🔧 **captain**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of an older Korean veteran survivor leader: gray beard, military cap, worn navy officer jacket, a radio on the chest, rifle slung on the back, arms crossed. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 6-3. 의무병 이씨 · 🔧 **medic**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of a young Korean field medic woman: dirty white coat with a red cross armband, medical bag on the side, short hair, surgical mask around the neck. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 6-4. 정비공 최씨 · 🔧 **mechanic**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of a Korean mechanic: grease-stained orange overalls, welding goggles on the forehead, tool belt, holding a large wrench. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 6-5. 작전 장교 윤씨 (출격 지도) · 🔧 **deploy**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of a Korean military operations officer: olive field uniform, beret, headset around the neck, holding an open folded paper map in both hands and studying it. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 6-6. 창고 관리인 정씨 · 🔧 **stash**
```
Match the art style of the attached concept image. Create ONE horizontal sprite strip of exactly 4 frames of an idle breathing animation of an elderly Korean storehouse keeper: thick padded vest, knitted beanie, reading glasses, a big ring of keys on the belt, holding a clipboard. The same character in every frame, same size, facing right, wide empty gaps between frames, feet on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

---

## 7. 후반 적 (적마다 1장) · 🔢 따로 적힌 것 외에는 `idle 4, walk 6, attack 4, hit 2, death 5`
📎 콘셉트 아트 + 1번 플레이어 그림

### 7-1. 탈주 실험체 (연구소) · 🔧 **subject**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of an escaped lab test subject: very pale gray skin, shaved head with surgical scars, torn white hospital gown, broken restraint straps on the wrists, long sharp fingernail claws, glowing red eyes, fast and feral. Rows: row 1: 4 frames of idle twitching; row 2: 6 frames of a fast crouched run; row 3: 4 frames of a quick slashing claw attack; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same creature in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 7-2. 산성 실험체 (연구소) · 🔧 **spitter**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a bloated acid-spitting mutant: swollen sickly green body, a large glowing green acid sac on the throat, torn lab clothes, green drool. Rows: row 1: 4 frames of idle with the throat sac pulsing; row 2: 6 frames of a slow waddling walk; row 3: 4 frames of leaning back then spitting a glob of acid forward in an arc; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, bursting and collapsing. The same mutant in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 7-3. 보안 포탑 (연구소) · 🔧 **sentry** · 🔢 `idle 4, attack 4, hit 2, death 5`
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a stationary laboratory security turret: a squat gray metal base bolted to the floor, a rotating armored head with a twin-barrel gun and a single red sensor light, warning stripes on the base. It never walks. Rows: row 1: 4 frames of idle, the head slowly scanning left and right; row 2: 4 frames of firing a burst from the twin barrels with recoil, no muzzle flash; row 3: 2 frames of getting hit, sparks; row 4: 5 frames of breaking down, smoking and the head slumping. The same turret in every frame, same size, aimed to the right, wide empty gaps between frames, base of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the turret.
```

### 7-4. 방패 돌격병 (강남) · 🔧 **shield**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a riot shield trooper of a private military company: black heavy armor and helmet with a visor, holding a large dark gray ballistic riot shield with a small viewing window in front of the body on the right side, a short baton in the other hand. Rows: row 1: 4 frames of idle behind the raised shield; row 2: 6 frames of a slow heavy advance with the shield forward; row 3: 4 frames of a shield bash, shoving the shield forward; row 4: 2 frames of getting hit and the shield lowering; row 5: 5 frames of a death animation, dropping the shield and falling. The same trooper in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 7-5. 은신 변이체 (잠실) · 🔧 **stalker** · ⚠ 보라색 캐릭터라 **초록 배경**
> 게임이 투명하게 처리하므로 그림은 **잘 보이게** 그리면 됩니다.
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a tall thin stalker mutant predator: dark violet-gray translucent-looking skin, elongated limbs and fingers with long claws, eyeless face with a wide mouth, faint glowing violet spots along the spine. Rows: row 1: 4 frames of idle crouching and swaying; row 2: 6 frames of a fast low prowling run; row 3: 4 frames of crouching then leaping forward with claws extended; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same creature in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #00FF00 green background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use bright green on the character.
```

### 7-6. 방사능 군주 타이탄 (여의도 레이드 보스) · 🔧 **boss**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a giant radioactive mutant boss, three times human size: dark green scarred skin, glowing bright green radioactive veins and cracks, armored bony plates, huge claws, glowing yellow eyes. Rows: row 1: 4 frames of a menacing idle with veins pulsing; row 2: 6 frames of a heavy walk; row 3: 4 frames of a massive claw swipe attack; row 4: 2 frames of getting hit and roaring; row 5: 5 frames of a death animation, collapsing to its knees and falling. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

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

## 9. 보스 전용 그림 (선택) · 🔢 모두 `idle 4, walk 6, attack 4, hit 2, death 5`
등록하지 않으면 기본 적 그림을 크게 키워 씁니다. 📎 콘셉트 아트 + (있으면) 기본 적 그림 (예: 먹보 → 감염자 그림)

| 🔧 이름 | 누구 | 어디 | 기본 그림 |
|---|---|---|---|
| glutton | 네임드 「먹보」 | 명동 1장 | zombie |
| panther | 네임드 「흑표」 | 종로 2장 | raider |
| argos | 네임드 「아르고스」 | 용산 3장 | drone |
| raven | 네임드 「레이븐」 | 강남 5장 | merc |
| babel | 네임드 「바벨」 | 잠실 6장 (최종) | brute |
| redfang · viper · goliath · hawk · shade | 필드 보스 | 명동·종로·용산·강남·잠실 | dog · raider · brute · merc · stalker |
| warden · butcher · cerberus · colony · anvil · queen | 어설트 거점 보스 | 성당·보신각·기지·63빌딩·코엑스·롯데타워 | brute · raider · drone · brute · shield · brute |
| chimera | 연구소 보스 「키메라」 | 지하 연구소 | brute |

### 9-1. 먹보 · 🔧 **glutton**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a grotesque bloated giant zombie, very fat swollen belly, green-yellow pus boils, tiny head, stubby arms, acid vomit dripping from the mouth. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of vomiting a stream of green acid forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-2. 흑표 · 🔧 **panther**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a raider gang leader: black panther pelt cloak, spiked shoulder armor, black face paint, holding a sawed-off shotgun. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of firing the shotgun with recoil, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same leader in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-3. 아르고스 · 🔧 **argos** · 🔢 `idle 4, attack 4, hit 2, death 5`
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a large autonomous combat drone: heavy black armored hexagonal body, six rotors, a big glowing red central eye, twin missile pods on the sides, hovering. Rows: row 1: 4 frames of hovering; row 2: 4 frames of launching missiles from its pods, no explosion; row 3: 2 frames of getting hit, sparking; row 4: 5 frames of smoking and crashing to the ground. The same drone in every frame, same size, all facing right, wide empty gaps between frames. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the drone.
```

### 9-4. 레이븐 · 🔧 **raven**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of the commander of a private military company: long black armored officer coat, black tactical helmet with a raven-beak shaped visor, black feathers on the shoulder armor, a radio headset, holding a black assault rifle with one hand and a signal flare in the other. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of raising the flare to call an airstrike then firing the rifle, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same commander in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-5. 바벨 (최종 보스) · 🔧 **babel** · ⚠ 보라색이라 **초록 배경**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of the final boss, a towering mutant overlord three times human size: dark purple-black chitin armor plates, a crown of bony spikes on the head, many thin tendrils from the back, glowing violet eyes and veins, long scythe-like claws. Rows: row 1: 4 frames of a menacing idle with tendrils swaying; row 2: 6 frames of a heavy slow walk; row 3: 4 frames of raising both claws then slamming the ground; row 4: 2 frames of getting hit and roaring; row 5: 5 frames of a death animation, collapsing to its knees and falling. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #00FF00 green background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use bright green on the character.
```

### 9-6. 붉은 이빨 · 🔧 **redfang**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a giant mutated wolf-dog, size of a bear, red-tinted hairless hide, rows of oversized teeth, bony spikes along the spine, four legs, seen from the side. Rows: row 1: 4 frames of idle; row 2: 6 frames of a running cycle; row 3: 4 frames of a charging bite lunge; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling on its side. The same beast in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the creature.
```

### 9-7. 독사 · 🔧 **viper**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a raider warlord: green snake-scale leather coat, gas mask with snake fangs painted on it, ammo belts, holding an assault rifle. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of firing the rifle in a wide sweep, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same warlord in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-8. 골리앗 · 🔧 **goliath**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a gigantic lab-experiment mutant, three times human size: pale gray skin with surgical stitches, metal braces bolted to its arms and spine, broken restraint chains hanging from the wrists. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of a two-handed ground slam; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same mutant in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-9. 매 (강남 필드 보스) · 🔧 **hawk**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of an elite private military sniper: gray-black ghillie-style tactical cloak, black helmet with a glowing yellow monocular scope over one eye, holding a long black sniper rifle. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of aiming and firing the sniper rifle with strong recoil, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same sniper in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-10. 그림자 (잠실 필드 보스) · 🔧 **shade** · ⚠ **초록 배경**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge alpha stalker predator, twice human size: dark violet-black skin, extremely long thin limbs, a hunched back with bony ridges, eyeless head with a split jaw, long blade-like claws, faint violet glow along the spine. Rows: row 1: 4 frames of idle crouching; row 2: 6 frames of a fast low prowl; row 3: 4 frames of a lunging double claw strike; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same creature in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #00FF00 green background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use bright green on the character.
```

### 9-11. 파수꾼 · 🔧 **warden**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge mutant brute guarding a ruined cathedral: cracked stone-gray skin, a broken church bell fused to one arm like a shield, tattered priest robes. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of swinging the bell arm in a heavy smash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same brute in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-12. 도살자 · 🔧 **butcher**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a raider executioner: bloody butcher apron over scrap armor, metal executioner hood, holding a pistol and a cleaver. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of firing the pistol, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same executioner in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-13. 케르베로스 · 🔧 **cerberus**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a three-headed military defense robot dog made of armored steel plates, three red sensor heads, a gun turret on its back, four mechanical legs. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of firing the back turret, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same robot in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-14. 군체 · 🔧 **colony**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a towering radioactive hive mutant, three times human size, made of many fused bodies, glowing green tumors and veins, several arms and mouths. Rows: row 1: 4 frames of idle; row 2: 6 frames of a walk cycle; row 3: 4 frames of lashing out with multiple arms; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling and lying on the ground. The same mutant in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-15. 모루 (코엑스 거점 보스) · 🔧 **anvil**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a massive heavy-weapons riot trooper: huge bulky black armor like a walking tank, a thick steel tower shield bolted to the left arm, a rotary minigun on the right arm, a small glowing yellow visor slit. Rows: row 1: 4 frames of idle behind the shield; row 2: 6 frames of a slow heavy stomping walk; row 3: 4 frames of slamming the shield into the ground then firing the minigun, no muzzle flash; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, falling forward and lying on the ground. The same trooper in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-16. 여왕 (롯데타워 거점 보스) · 🔧 **queen**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a huge mutant brood queen, three times human size: swollen glowing egg sac abdomen, insect-like dark carapace, a tall crested head, four long clawed arms, dripping green acid. Rows: row 1: 4 frames of idle with the egg sac pulsing; row 2: 6 frames of a slow crawling walk; row 3: 4 frames of spraying acid forward and lashing with claws; row 4: 2 frames of getting hit and shrieking; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 9-17. 키메라 (지하 연구소 보스) · 🔧 **chimera**
```
Match the art style of the attached concept image. Create ONE sprite sheet image of the final lab experiment, a chimera mutant three times human size: flayed raw red muscles partly covered with pale stitched skin, one arm a huge bony claw and the other a tentacle, shattered glass and tubes from a containment tank still stuck in its back, glowing green eyes. Rows: row 1: 4 frames of idle breathing heavily; row 2: 6 frames of a lurching walk; row 3: 4 frames of a sweeping claw strike; row 4: 2 frames of getting hit and roaring; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

---

## 10. 타이틀 키아트 (1장) · 가공 없음 · **가로 16:9**
📎 콘셉트 아트 · 저장: `assets/title.png` → `js/assets.js`의 `title: null`을 `title: 'title.png'`로 바꾸기
> 게임 제목·메뉴는 게임이 위에 올리므로 **글자 없이**, 화면 **가운데 위쪽과 아래쪽을 비워** 두세요.
```
Match the art style of the attached concept image. Create ONE wide 16:9 cinematic key art image for a post-apocalyptic action RPG set in Seoul in the year 2049. A lone survivor with a backpack and a rifle stands on a broken rooftop on the left third of the image, seen from behind, looking over the ruined Seoul skyline at night: the broken N Seoul Tower on a dark hill, collapsed skyscrapers, a ruined glass supertall tower on the far horizon with a blinking red light, scattered fires and a few flickering Korean neon signs in the streets below, falling ash, a faint green radioactive glow near the river. Moody dark blue night sky with warm orange firelight. Keep the upper center and the bottom area darker and empty for the game title and menu. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no logo, no watermark, no border.
```

---

## 11. 무기를 든 플레이어 몸 (v1.7.7) · 🔢 모두 `idle 4, walk 6, attack 3, hit 2, death 5`

빈손 몸 + 무기를 따로 붙이는 방식은 손과 총이 따로 놀아 보입니다. **총을 든 몸**을 그려 두면 게임이 그 그림을 쓰고 무기를 따로 붙이지 않습니다.

| 그룹 | 쓰는 무기 | 그림 속 총 |
|---|---|---|
| **long** (장총) | 기관단총 · 산탄총 · 돌격소총 · 저격소총 · 기관총 | 검은 돌격소총 하나로 통일 |
| **pistol** (권총) | 권총 | 검은 권총 |
| **heavy** (둔기) | 쇠파이프 · 소방 도끼 | 빨간 소방 도끼 (v1.7.9) |
| **blade** (칼) | 고주파 블레이드 | 푸른 날 블레이드 (v1.7.9) |

- 방어구마다 2장(장총·권총)씩 필요합니다. **올라온 것부터 바로 적용**되고, 없는 조합은 지금 방식으로 보입니다.
- 추천 순서: **기본 몸 장총 → 기본 몸 권총** → 자주 입는 방어구 → 나머지
- 📎 **반드시 같은 방어구의 빈손 몸 그림을 첨부**하세요 (art_raw의 `Player.png`, `player_best1~4.png`). 얼굴·옷·크기가 똑같아야 장비를 바꿀 때 어색하지 않습니다.
- 총은 **항상 수평으로 오른쪽을 겨눈 자세**입니다 (왼쪽은 게임이 뒤집음). 위·아래 조준은 게임이 총알 방향으로 처리합니다.
- 헬멧은 게임이 머리에 씌우므로 **맨머리**로 그립니다.

| 🔧 도구 이름 = art_raw 파일 이름 | 방어구 | 📎 첨부할 빈손 몸 |
|---|---|---|
| `player_long` · `player_pistol` | 없음 (후드) | `Player.png` |
| `player_vest_long` · `player_vest_pistol` | 방탄 조끼 | `player_best1.png` |
| `player_tactical_long` · `player_tactical_pistol` | 전술 조끼 | `player_best2.png` |
| `player_military_long` · `player_military_pistol` | 군용 강화복 | `player_best3.png` |
| `player_exo_long` · `player_exo_pistol` | 외골격 | `player_best4.png` |
| (근접) `player_heavy` · `player_blade` · `player_vest_heavy` · `player_vest_blade` … | 위와 같은 순서 | 위와 같음 |

### 11-1. 장총 든 몸 · 🔧 **player_long** (방어구 버전은 이름만 바꿔 같은 프롬프트)
📎 해당 방어구의 빈손 몸 그림 + 콘셉트 아트
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a black assault rifle with both hands in a firing stance: the stock tucked into the right shoulder, the left hand on the front grip, the barrel pointing straight to the RIGHT and level with the ground. The rifle stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while aiming the rifle forward; row 2: 6 frames of a walk cycle while keeping the rifle aimed forward; row 3: 3 frames of firing the rifle with a small recoil kick, no muzzle flash, no bullets; row 4: 2 frames of getting hit and flinching backward while still holding the rifle; row 5: 5 frames of a death animation, dropping the rifle, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 11-2. 권총 든 몸 · 🔧 **player_pistol** (방어구 버전은 이름만 바꿔 같은 프롬프트)
📎 해당 방어구의 빈손 몸 그림 + 콘셉트 아트
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a black M1911 pistol with both hands in a firing stance, arms extended forward at chest height, the pistol pointing straight to the RIGHT and level with the ground. The pistol stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while aiming the pistol forward; row 2: 6 frames of a walk cycle while keeping the pistol aimed forward; row 3: 3 frames of firing the pistol with a small recoil kick of the hands, no muzzle flash, no bullets; row 4: 2 frames of getting hit and flinching backward while still holding the pistol; row 5: 5 frames of a death animation, dropping the pistol, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 11-3. 둔기(도끼) 든 몸 · 🔧 **player_heavy** · 🔢 `idle 4, walk 6, attack 4, hit 2, death 5`
📎 해당 방어구의 빈손 몸 그림 + 콘셉트 아트 · 방어구 버전: `player_vest_heavy` · `player_tactical_heavy` · `player_military_heavy` · `player_exo_heavy`
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a red fire axe with a long wooden handle in both hands, in a ready stance with the axe head raised near the right shoulder. The axe stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a walk cycle holding the axe ready; row 3: 4 frames of one big horizontal swing to the RIGHT: wind-up behind the shoulder, fast swing forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the axe; row 5: 5 frames of a death animation, dropping the axe, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 11-4. 블레이드 든 몸 · 🔧 **player_blade** · 🔢 `idle 4, walk 6, attack 4, hit 2, death 5`
📎 해당 방어구의 빈손 몸 그림 + 콘셉트 아트 · 방어구 버전: `player_vest_blade` · `player_tactical_blade` · `player_military_blade` · `player_exo_blade`
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a long high-frequency sci-fi sword with a black handle and a faint cyan glowing blade in his right hand, in a low ready stance with the blade pointing forward to the RIGHT. The sword stays in his hand in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a fast walk cycle holding the sword ready; row 3: 4 frames of one quick horizontal slash to the RIGHT: draw back, fast slash forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the sword; row 5: 5 frames of a death animation, dropping the sword, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

> 결과가 이상할 때: 총이 비스듬하면 "barrel perfectly horizontal" 을, 사람이 바뀌면 빈손 몸 그림을 다시 첨부했는지 확인하세요. 행이 섞이거나 공격·피격이 한 줄에 그려져도 괜찮습니다 (가공할 때 세어서 맞춥니다).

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

## 20. 동료 · 캠프 사람들 · 캠프 꾸미기 (v1.49.1) — ✅ v1.49.3 반영
동료 3명과 캠프 사람들은 지금 **플레이어 그림의 색만 바꿔** 쓰고 있어 나와 구분이 잘 안 됩니다. 캠프가 커질 때 생기는 꾸미기 4종은 코드로 그린 도형입니다.
- 순서: **20-1 ~ 20-3 (동료 3명)** → 20-4 · 20-5 (캠프 사람들) → 20-6 (캠프 꾸미기)
- 📎 **콘셉트 아트 + 플레이어 그림(`Player.png`)을 함께 첨부**하세요 — 같은 화풍 · 같은 크기(키)로 맞추기 위해서입니다. 단, **얼굴·옷은 플레이어와 확실히 다르게.**
- 올리는 곳: `art_raw/new/` (파일 이름은 표대로)

| 장 | 파일 이름 | 내용 | 줄 (프레임) |
|---|---|---|---|
| 20-1 ★ | `comp_assault.png` | 박 상병 (돌격 · 소총) | idle 4 · walk 6 · attack 3 · hit 2 · death 5 |
| 20-2 ★ | `comp_sniper.png` | 윤 저격수 (저격총) | 같음 |
| 20-3 ★ | `comp_medic.png` | 서 간호사 (권총 · 구급가방) | 같음 |
| 20-4 | `resident_a.png` | 캠프 사람 남자 (작업복) | idle 4 · walk 6 |
| 20-5 | `resident_b.png` | 캠프 사람 여자 · 노인 (두 사람을 한 장에 위아래로) | idle 4 · walk 6 (사람마다 2줄) |
| 20-6 | `camp_growth.png` | 캠프 꾸미기 4종 (2×2 격자) | — |

### 20-1 ★ · `comp_assault.png` — 박 상병
```
Match the art style and character size of the attached reference images. Create ONE sprite sheet of a NEW character (clearly different from the attached player): a young South Korean army sergeant survivor, short buzz-cut black hair, a worn olive-green military combat uniform with rolled sleeves, a dark green plate carrier vest with magazine pouches, a faded red-and-yellow sergeant rank patch on the chest, olive helmet clipped to his belt (bare head), black combat boots. He holds a black K2 assault rifle with both hands, the barrel pointing straight to the RIGHT, level. Rows: row 1: 4 frames of idle breathing while holding the rifle ready; row 2: 6 frames of a walk cycle keeping the rifle forward; row 3: 3 frames of firing with a small recoil, no muzzle flash, no bullets; row 4: 2 frames of getting hit and flinching; row 5: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 20-2 ★ · `comp_sniper.png` — 윤 저격수
```
Match the art style and character size of the attached reference images. Create ONE sprite sheet of a NEW character (clearly different from the attached player): a lean South Korean woman sniper in her thirties, long black hair tied in a low ponytail, a hooded brown ghillie-style poncho with frayed burlap strips over a dark tactical jacket, fingerless gloves, a small scope pouch on the hip. She holds a long black bolt-action sniper rifle with both hands, the long barrel pointing straight to the RIGHT, level. Rows: row 1: 4 frames of idle breathing while holding the rifle low and ready; row 2: 6 frames of a walk cycle carrying the rifle forward; row 3: 3 frames of aiming and firing one heavy shot with a strong recoil, no muzzle flash, no bullets; row 4: 2 frames of getting hit and flinching; row 5: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 20-3 ★ · `comp_medic.png` — 서 간호사
```
Match the art style and character size of the attached reference images. Create ONE sprite sheet of a NEW character (clearly different from the attached player): a South Korean nurse survivor in her twenties, short bob black hair, a dirty pale-blue nurse scrub top under an open grey cardigan, a white armband with a red cross on the left arm, a large red medical bag slung across her body, dark trousers and sneakers. She holds a small black pistol in her right hand pointing straight to the RIGHT, level. Rows: row 1: 4 frames of idle breathing with the pistol held low; row 2: 6 frames of a walk cycle; row 3: 3 frames of firing the pistol with a small recoil, no muzzle flash, no bullets; row 4: 2 frames of getting hit and flinching; row 5: 5 frames of a death animation, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 20-4 · `resident_a.png` — 캠프 사람 (남자)
```
Match the art style and character size of the attached reference images. Create ONE sprite sheet of an unarmed civilian survivor living in an underground subway-station camp: a middle-aged South Korean man, messy grey-streaked hair, a faded navy work jumper with patched knees, a knitted beanie, a canvas tool belt, worn rubber boots. No weapon. Rows: row 1: 4 frames of idle standing and breathing, hands relaxed; row 2: 6 frames of a calm walk cycle. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 20-5 · `resident_b.png` — 캠프 사람 (여자 · 노인)
```
Match the art style and character size of the attached reference images. Create ONE sprite sheet with TWO different unarmed civilian survivors living in an underground camp, stacked vertically. Character A (rows 1 and 2): a South Korean woman in her forties, hair tied up with a cloth scarf, a faded floral apron over a thick brown sweater, sleeves rolled up. Character B (rows 3 and 4): an old South Korean man with white hair and a slight stoop, a padded grey vest over a beige shirt, holding a short wooden walking stick. No weapons. Rows: row 1: 4 frames of character A idle; row 2: 6 frames of character A walking; row 3: 4 frames of character B idle; row 4: 6 frames of character B walking slowly with the stick. Same size in every frame (both adults the same height as the reference), all facing right, wide empty gaps between frames and between the two characters, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the characters.
```

### 20-6 · `camp_growth.png` — 캠프 꾸미기 4종 (2×2 격자)
캠프 사람이 늘 때 생기는 것들입니다. 전구는 게임이 불빛을 얹으므로 **꺼진 전구**로 그립니다.
```
Match the art style of the attached concept image. Create ONE square image divided into a 2 by 2 grid of separate isometric props for a survivor camp inside a ruined Seoul subway station, each prop centered in its own cell with its base at the bottom of the cell, wide empty space around each prop, nothing touching between cells. Top-left: a laundry line strung between two short metal poles with a few faded shirts and towels hanging on it. Top-right: a small vegetable garden in old wooden crates and plastic buckets with green lettuce, scallions and chili plants. Bottom-left: a string of unlit light bulbs hanging between two leaning wooden poles, the bulbs dark and not glowing. Bottom-right: a handmade camp flag on a tall rusty pipe pole, a tattered white cloth with a simple painted dark-red circle symbol, fluttering slightly. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. No shadows on the ground, no ground tiles, no text, no letters, no grid lines, no border. Do not use pink or magenta on the props.
```

> **결과가 이상할 때** — 동료가 플레이어와 너무 닮으면: 프롬프트 앞에 `Do NOT copy the attached player's face, hair or clothes; only match the drawing style and size.` 를 붙여 다시. 줄(프레임) 수가 틀리면 그 장만 다시 · 총이 왼쪽을 보면 다시 (오른쪽 기준, 왼쪽은 게임이 뒤집음).

---

## 21. 총마다 다른 몸 그림 (v1.49.2) — 산탄총부터 · ✅ 산탄총 5종 v1.49.12
지금은 기관단총·산탄총·소총·저격총·기관총을 들면 캐릭터가 **모두 같은 검은 돌격소총**을 들고 있습니다 (11절의 `long` 몸). 가방·무기 창 그림은 총마다 따로 있지만 손에 든 모습은 같음.
- 이제 **총 이름으로 된 몸 그림이 있으면 그걸 씁니다** — 올리는 즉시 적용, 없는 조합은 지금처럼 돌격소총 몸.
- 데모 범위(Lv1~10)에서 쓰는 건 **산탄총(Lv5 · 2장 보상)** 뿐이라 산탄총부터. 저격총(Lv12) · 기관총(Lv16)은 데모 뒤에 같은 방식으로.
- 데모에서 입는 방어구: 없음(후드) · 방탄 조끼 · 전술 조끼 (군용 강화복은 Lv10) → **산탄총 4장이면 데모는 끝**

| 장 | 파일 이름 | 방어구 | 📎 첨부할 몸 |
|---|---|---|---|
| 21-1 ★ | `player_shotgun.png` | 없음 (후드) | `Player.png` (또는 `player_long` 결과) |
| 21-2 ★ | `player_vest_shotgun.png` | 방탄 조끼 | `player_best1.png` |
| 21-3 | `player_tactical_shotgun.png` | 전술 조끼 | `player_best2.png` |
| 21-4 | `player_military_shotgun.png` | 군용 강화복 | `player_best3.png` |
| (데모 뒤) | `player_…_sniper.png` · `player_…_lmg.png` | 같은 순서 | 같음 |

### 21-1 ★ · 산탄총 든 몸 · `player_shotgun.png` (방어구 버전은 첨부 그림만 바꿔 같은 프롬프트)
📎 해당 방어구의 빈손 몸 그림 + 콘셉트 아트
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a black pump-action shotgun with a wooden pump grip, held with both hands at hip-to-chest height: the stock against the right side of the body, the left hand on the pump, the short thick barrel pointing straight to the RIGHT and level with the ground. The shotgun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while holding the shotgun forward; row 2: 6 frames of a walk cycle while keeping the shotgun forward; row 3: 3 frames of firing: a strong recoil kick that pushes the shoulders back, then racking the pump grip back and forward, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the shotgun; row 5: 5 frames of a death animation, dropping the shotgun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### (데모 뒤) 저격총 · 기관총 — 위 프롬프트에서 총 부분만 바꿔 씀
- 저격총 `player_…_sniper.png`: `holding a long black bolt-action sniper rifle with a large scope, the stock tucked into the right shoulder, the long barrel pointing straight to the RIGHT` · 3번째 줄: `3 frames of firing one heavy shot with a strong recoil, then working the bolt`
- 기관총 `player_…_lmg.png`: `holding a heavy black light machine gun with a box magazine underneath and a folded bipod, carried at the hip with both hands, the barrel pointing straight to the RIGHT` · 2번째 줄: `6 frames of a slow heavy walk cycle` · 3번째 줄: `3 frames of continuous firing with a shaking recoil`

---

## 22. 총기 부품 아이콘 (v1.50) · 한 장에 여러 개 (격자) — ✅ v1.49.12 반영
총에 끼우는 부품 12종. 부품은 **가방 · 작업대 · 총 상세 창의 아이콘으로만** 보입니다 (손에 든 총 그림은 그대로 — 부품 조합마다 몸 그림을 그릴 수 없어서).
- 아이콘은 **작게(30~50px) 보이므로** 굵은 실루엣 · 한 물체만 · 배경 없이 · 칸 가운데 (17절 아이콘과 같은 규칙)
- 방향: 약간 위에서 본 3/4 · **물체의 앞(총구 쪽)이 오른쪽**
- 📎 콘셉트 아트 + `icons_items.png` (기존 아이콘과 화풍을 맞추려고)
- 올리는 곳: `art_raw/new/` (파일 이름은 표대로)

| 장 | 격자 | 파일 이름 | 내용 |
|---|---|---|---|
| 22-1 ★ | 3×3 | `icons_attach1.png` | 조준경 3 · 총구 3 · 손잡이 3 |
| 22-2 ★ | 3×1 | `icons_attach2.png` | 탄창 3 |

부품 설계 (아이콘 순서와 같음 · 수치는 만들면서 조정)
| 칸 | 부품 | 효과 (안) | 끼울 수 있는 총 |
|---|---|---|---|
| 조준경 | 도트 조준경 | 조준 속도 ↑ · 조준 퍼짐 조금 ↓ | 기관단총 · 산탄총 · 소총 · 기관총 |
| 조준경 | 2배 조준경 | 조준 퍼짐 ↓ · 조준 시야 ↑ | 소총 · 기관총 · 저격총 |
| 조준경 | 4배 저격 조준경 | 조준 퍼짐 크게 ↓ · 조준 시야 크게 ↑ · 조준 이동 더 느림 | 소총 · 저격총 |
| 총구 | 소음기 | 총소리로 적이 몰려오는 거리 ↓ · 피해 조금 ↓ | 권총 · 기관단총 · 소총 · 저격총 |
| 총구 | 보정기 | 연사 반동(퍼짐 증가) ↓ | 기관단총 · 소총 · 기관총 |
| 총구 | 산탄 조임쇠 | 산탄 퍼짐 ↓ (멀리서도 맞음) | 산탄총 |
| 손잡이 | 수직 손잡이 | 연사 반동 ↓ | 기관단총 · 소총 · 기관총 · 산탄총 |
| 손잡이 | 앵글 손잡이 | 조준 중 이동 속도 ↑ · 조준 속도 ↑ | 기관단총 · 소총 · 산탄총 |
| 손잡이 | 레이저 | 그냥 쏘기(조준 안 하고) 퍼짐 ↓ | 모든 총 |
| 탄창 | 확장 탄창 | 장탄 +50% · 재장전 조금 느림 | 권총 · 기관단총 · 소총 · 저격총 |
| 탄창 | 쌍탄창 | 재장전 빠름 (한 번 걸러 아주 빠름) | 기관단총 · 소총 |
| 탄창 | 드럼 탄창 | 장탄 +100% · 이동 조금 느림 · 재장전 느림 | 기관단총 · 소총 · 기관총 · 산탄총 |

### 22-1 ★ · 조준경 · 총구 · 손잡이 9종 · `icons_attach1.png`
📎 콘셉트 아트 + `icons_items.png`
```
Match the art style of the attached images. Create ONE image with a 3 by 3 grid of 9 separate inventory item icons of firearm attachments for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, seen from a slight top-down three-quarter angle with the front of each part pointing to the RIGHT, with a bold clear silhouette that stays readable at very small size. In order, left to right, top to bottom: 1) a small compact red dot sight with a short tube and a tiny red dot glowing on the lens; 2) a medium prism rifle scope with a short thick body and a dull green lens; 3) a long black sniper scope with large lenses at both ends and two turret knobs on top; 4) a long matte black cylindrical gun suppressor with fine grooves; 5) a short black muzzle compensator with three cut slots on top; 6) a short stubby shotgun choke tube with a knurled ring; 7) a vertical tactical foregrip, a black rubber handle standing straight down from a short rail clamp; 8) an angled foregrip, a low black wedge-shaped grip on a short rail clamp; 9) a small boxy black laser sight module with a red lens on the front and a thin red beam just starting. Worn, scratched, some tape and rust like scavenged gear. No guns, no people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

### 22-2 ★ · 탄창 3종 · `icons_attach2.png`
📎 콘셉트 아트 + `icons_items.png`
```
Match the art style of the attached images. Create ONE image with a 3 by 1 grid (one row) of 3 separate inventory item icons of rifle magazines for a post-apocalyptic survival game, each a single object centered in its own equal cell with wide empty space around it, seen from a slight top-down three-quarter angle, with a bold clear silhouette that stays readable at very small size. In order, left to right: 1) a long curved black extended rifle magazine, clearly longer than a normal one; 2) two curved rifle magazines taped together side by side upside down with worn gray duct tape (jungle style); 3) a round black drum magazine with a short feed neck on top. Worn, scratched, scavenged look. No guns, no people, no hands. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no border, no grid lines. Do not use pink or magenta on the objects.
```

---

## 23. 등 모습 몸 (위로 겨눌 때) (v1.50.2) — ✅ v1.50.4 5종 완성 · 🔢 5장 모두 `idle 4, walk 6`
지금은 위로 겨눠도 몸이 옆을 보고 총알만 위로 나가 어색합니다. **등 모습 몸 그림이 있으면, 위로 겨눌 때 그 몸 + 총을 몸 뒤로 세워 붙입니다** (올리는 즉시 적용, 없는 방어구는 지금처럼 옆모습).
- 총은 **그리지 않습니다** — 게임이 총 그림을 조준 방향으로 붙이므로 **맨손** · 두 손을 앞(화면 위쪽)으로 들어 가슴 높이에서 무언가 쥔 자세
- 카메라를 등지고 **오른쪽 위로 비스듬히** 서 있는 모습 (왼쪽 위는 게임이 뒤집어 씀) · 뒤통수와 등 · 배낭이 보임
- 📎 해당 방어구의 옆모습 몸 그림 + 콘셉트 아트 (같은 사람 · 같은 크기로)
- 올리는 곳: `art_raw/new/` (파일 이름은 표대로)

| 장 | 파일 이름 | 방어구 | 📎 첨부할 몸 |
|---|---|---|---|
| 23-1 ★ | `player_back.png` | 없음 (후드) | `Player.png` |
| 23-2 ★ | `player_vest_back.png` | 방탄 조끼 | `player_best1.png` |
| 23-3 ★ | `player_tactical_back.png` | 전술 조끼 | `player_best2.png` |
| 23-4 | `player_military_back.png` | 군용 강화복 | `player_best3.png` |
| 23-5 | `player_exo_back.png` | 외골격 슈트 | `player_best4.png` |

### 23-1 ★ · 등 모습 · `player_back.png` (방어구 버전은 첨부 그림만 바꿔 같은 프롬프트)
📎 해당 방어구의 옆모습 몸 그림 + 콘셉트 아트
```
Using the attached character as the exact reference (same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him seen FROM BEHIND, his back turned to the camera, facing away and slightly to the upper RIGHT, so we see the back of his head, his back and the backpack. Both empty hands are raised forward in front of his chest as if holding a rifle pointed away from the camera, but there is NO weapon in his hands. Rows: row 1: 4 frames of idle breathing seen from behind; row 2: 6 frames of a walk cycle walking away from the camera toward the upper right. Same size in every frame, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above, behind him). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No weapon, no helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

## 24. 신화 무기 3종 (v1.53) — 게임에는 들어가 있음 · **그림이 오면 드랍을 켬** (`MYTH_LIVE`)
지금은 같은 계열 그림을 빌려 씁니다 (블래스터 = 산탄총 아이콘 · F-20 · OX-20 = 소총 아이콘 · 손에 든 모습은 돌격소총 몸). **고유 그림이 오면 이 총들만 손에 든 모습이 달라집니다.**
- 우선순위: ① 아이콘 3개 (한 장) → ② 후드(방어구 없음) 몸 3장 → ③ 방어구별 몸 (자주 입는 것부터)
- 손에 든 몸은 21절 산탄총 몸 프롬프트를 그대로 쓰고 **총 설명 부분만** 아래 문장으로 바꿈 · 📎 첨부도 21절과 같음
- 올리는 곳: `art_raw/new/` (파일 이름은 표대로)

| 총 | 아이콘 이름 | 몸 파일 (후드 · 조끼 …) | 총 설명 (21절 프롬프트의 총 부분을 이걸로) |
|---|---|---|---|
| 래피드 블래스터 | `blaster` | `player_blaster.png` · `player_vest_blaster.png` … | **24-2 프롬프트 따로** (이터널시티 Lqt/S2 느낌 · 📎 그 아이콘 그림을 같이 첨부) |
| F-20 불펍 소총 | `f20` | `player_f20.png` · `player_vest_f20.png` … | **24-3 프롬프트** (F2000 느낌 · 📎 참고 사진 첨부) |
| OX-20 복합소총 | `ox20` | `player_ox20.png` · `player_vest_ox20.png` … | **24-4 프롬프트** (OICW 느낌 · 📎 참고 사진 첨부) |

### 24-1 ★ · 아이콘 3개 · `illegal_icons.png` (22절처럼 한 장에 격자)
```
Create ONE image with exactly 3 separate weapon icons arranged in a single row with wide empty space between them, on a plain solid magenta (#FF00FF) background, gritty hand-painted post-apocalyptic game item icon style, each weapon seen from the side pointing RIGHT, no text, no shadows on the background:
1) a short, chunky, boxy futuristic automatic shotgun: a big blocky light-silver upper housing like a metal brick on top, a dark gunmetal lower body, a short thick square muzzle shroud at the front, a pistol grip with a box magazine just in front of it, a tiny red indicator light, no stock or only a stubby one
2) a compact futuristic bullpup assault rifle with a smooth rounded dark-olive polymer body and a built-in optical scope
3) a large boxy futuristic combat rifle with a fat grenade-launcher barrel above the rifle barrel, dark grey with orange markings
```

### 24-2 ★ · 래피드 블래스터 (이터널시티 Lqt/S2 느낌) — 아이콘 · 손에 든 몸
📎 참고 그림(게임 속 아이콘 캡처)을 **같이 첨부** · 몸은 해당 방어구 빈손 몸 그림 + 콘셉트 아트도 첨부
- 그대로 베끼지 말고 "느낌"만 (모양 특징: 짧고 뭉툭 · 위쪽 커다란 은색 사각 덩어리 · 아래 어두운 몸통 · 앞쪽 짧고 굵은 사각 총구 덮개)

아이콘 (한 장만 따로 만들 때)
```
Using the attached weapon picture only as a loose style reference (do not copy it exactly), create ONE game item icon of a short, chunky, boxy futuristic automatic shotgun seen from the side, pointing RIGHT: a big blocky light-silver upper housing shaped like a metal brick sitting on top of the gun, a dark gunmetal lower body, a short thick square muzzle shroud at the front with small vent slots, a pistol grip with a box magazine just in front of it, a tiny red indicator light on the side, no stock or only a stubby one. Overall shape compact and heavy, about 2.5 times longer than tall. Gritty hand-painted post-apocalyptic game icon style, worn metal with scratches, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background, no shadow, no text, no border. Leave the bottom-right corner empty.
```

손에 든 몸 (`player_blaster.png` · 방어구 버전은 첨부 몸만 바꿔 같은 프롬프트 → `player_exo_blaster.png` …)
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), and the attached weapon picture only as a loose reference for the gun's shape, create ONE sprite sheet image of him now holding a short, chunky, boxy futuristic automatic shotgun: a big blocky light-silver upper housing on top, a dark gunmetal lower body, a short thick square muzzle shroud, a pistol grip with a box magazine in front of it. He holds it with both hands at hip-to-chest height, the right hand on the pistol grip, the left hand under the front of the gun, the short muzzle pointing straight to the RIGHT and level with the ground. The gun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while holding the gun forward; row 2: 6 frames of a walk cycle while keeping the gun forward; row 3: 3 frames of rapid automatic firing with a shaking recoil, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the gun; row 5: 5 frames of a death animation, dropping the gun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 24-3 ★ · F-20 불펍 소총 (F2000 느낌)
📎 아이콘: 게임 소총 아이콘(그림체) + F2000 사진(모양) · 몸: 해당 방어구 빈손 몸 + 콘셉트 아트 + **완성된 F-20 아이콘**
아이콘
```
Match the art style of the FIRST attached weapon image exactly (same painting style, same thin dark outlines, same level of detail, same realistic worn-metal look). Use the SECOND attached photo only as a loose shape reference (do not copy it exactly, no logos, no text). Create ONE game item icon of a futuristic bullpup assault rifle with a smooth, rounded, one-piece dark charcoal polymer body: a long flat sloping top with a low built-in optical sight hump near the front, a large closed loop hand guard at the front that forms a big trigger-guard opening, the magazine placed BEHIND the pistol grip near the long rear stock, and a short thin barrel with a small flash hider sticking out of the front, seen from the side, pointing RIGHT. Worn and scratched with a little orange rust, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background, no shadow, no text, no border. Leave the bottom-right corner empty.
```
손에 든 몸 (`player_f20.png` · 방어구 버전은 첨부 몸만 바꿔 같은 프롬프트)
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), and the attached weapon picture only as a loose reference for the gun's shape, create ONE sprite sheet image of him now holding a futuristic bullpup assault rifle with a smooth, rounded, one-piece dark charcoal polymer body: a long flat sloping top with a low built-in optical sight hump near the front, a large closed loop hand guard at the front that forms a big trigger-guard opening, the magazine placed BEHIND the pistol grip near the long rear stock, and a short thin barrel with a small flash hider sticking out of the front. The stock is tucked into his right shoulder, both hands on the gun, aimed forward, the barrel pointing straight to the RIGHT and level with the ground. The gun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while aiming the gun forward; row 2: 6 frames of a walk cycle while keeping the gun aimed forward; row 3: 3 frames of firing with a short sharp recoil, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the gun; row 5: 5 frames of a death animation, dropping the gun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 24-4 ★ · OX-20 복합소총 (OICW 느낌)
📎 아이콘: 게임 소총 아이콘(그림체) + OICW 사진(모양) · 몸: 해당 방어구 빈손 몸 + 콘셉트 아트 + **완성된 OX-20 아이콘**
아이콘
```
Match the art style of the FIRST attached weapon image exactly (same painting style, same thin dark outlines, same level of detail, same realistic worn-metal look). Use the SECOND attached photo only as a loose shape reference (do not copy it exactly, no logos, no text). Create ONE game item icon of a large, boxy, futuristic two-barrel combat rifle: a slim rifle with a short barrel and a curved magazine in front of the pistol grip at the FRONT-BOTTOM, a much thicker grenade-launcher body above and behind it ending in a big flat rear stock with a wide box magazine behind the grip, and a large rectangular electronic fire-control sight box with small knobs mounted on top, dark grey and olive with a few faded yellow markings, seen from the side, pointing RIGHT. Worn and scratched with a little orange rust, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background, no shadow, no text, no border. Leave the bottom-right corner empty.
```
손에 든 몸 (`player_ox20.png` · 방어구 버전은 첨부 몸만 바꿔 같은 프롬프트)
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), and the attached weapon picture only as a loose reference for the gun's shape, create ONE sprite sheet image of him now holding a large, boxy, futuristic two-barrel combat rifle: a slim rifle with a short barrel and a curved magazine in front of the pistol grip at the FRONT-BOTTOM, a much thicker grenade-launcher body above and behind it ending in a big flat rear stock with a wide box magazine behind the grip, and a large rectangular electronic fire-control sight box with small knobs mounted on top, dark grey and olive with a few faded yellow markings. The stock is tucked into his right shoulder, both hands on the gun, aimed forward, the barrel pointing straight to the RIGHT and level with the ground. The gun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while aiming the gun forward; row 2: 6 frames of a walk cycle while keeping the gun aimed forward; row 3: 3 frames of firing with a short sharp recoil, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the gun; row 5: 5 frames of a death animation, dropping the gun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```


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


## 33. 기관단총 든 몸 (v1.57) ★ — 1장에서 처음 받는 총
지금 기관단총을 들면 돌격소총 든 몸(`player_long`)이 나옴 → 기관단총 몸이 있으면 바로 바뀜 (21절 산탄총과 같은 방식 · 올리는 즉시 적용)
| 장 | 파일 이름 | 방어구 | 📎 첨부할 몸 |
|---|---|---|---|
| 33-1 ★ | `player_smg.png` | 없음 (후드) | `Player.png` |
| 33-2 ★ | `player_vest_smg.png` | 방탄 조끼 | `player_best1.png` |
| 33-3 | `player_tactical_smg.png` | 전술 조끼 | `player_best2.png` |
| 33-4 | `player_military_smg.png` | 군용 강화복 | `player_best3.png` |
| 33-5 | `player_exo_smg.png` | 외골격 | `player_best4.png` |
📎 해당 방어구 빈손 몸 + 기관단총 아이콘 (가방 화면의 기관단총 그림 캡처 — 같은 총으로 나오게) · 방어구 버전은 첨부 몸만 바꿔 같은 프롬프트
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a compact black submachine gun with a short barrel, a straight magazine under the grip and a folding stock, held with both hands at chest height, the right hand on the pistol grip and the left hand on the short handguard, the barrel pointing straight to the RIGHT and level with the ground. The submachine gun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while holding the gun forward; row 2: 6 frames of a walk cycle while keeping the gun forward; row 3: 3 frames of rapid firing with a small shaking recoil, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the gun; row 5: 5 frames of a death animation, dropping the gun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

## 34. 기관총 든 몸 (v1.60) — LM-49 기관총 (후반 무기)
지금 기관총을 들면 돌격소총 든 몸(`player_long`)에 총만 바뀜 → 기관총 몸이 있으면 바로 바뀜 (33절 기관단총과 같은 방식 · 올리는 즉시 적용)
| 장 | 파일 이름 | 방어구 | 📎 첨부할 몸 |
|---|---|---|---|
| 34-1 | `player_lmg.png` | 없음 (후드) | `Player.png` |
| 34-2 | `player_vest_lmg.png` | 방탄 조끼 | `player_best1.png` |
| 34-3 ★ | `player_tactical_lmg.png` | 전술 조끼 | `player_best2.png` |
| 34-4 ★ | `player_military_lmg.png` | 군용 강화복 | `player_best3.png` |
| 34-5 ★ | `player_exo_lmg.png` | 외골격 | `player_best4.png` |
📎 해당 방어구 빈손 몸 + 기관총 아이콘 (가방 화면의 LM-49 기관총 그림 캡처 — 같은 총으로 나오게) · 방어구 버전은 첨부 몸만 바꿔 같은 프롬프트
★ = 기관총은 후반(Lv20 근처) 무기라 실제로 들고 다닐 때 입는 방어구부터
```
Using the attached character as the exact reference (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head), create ONE sprite sheet image of him now holding a heavy black light machine gun with a long barrel, a folded bipod under the front of the barrel, a carrying handle on top and a box magazine under the gun with a short ammo belt, held low at hip height with both hands, the right hand on the pistol grip and the left hand under the handguard supporting the weight, the barrel pointing straight to the RIGHT and level with the ground. The gun looks heavy and he leans back slightly to hold it. The machine gun stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing while holding the gun forward; row 2: 6 frames of a slow heavy walk cycle while keeping the gun forward; row 3: 3 frames of continuous firing with a strong shaking recoil, no muzzle flash, no bullets, no shells in the air; row 4: 2 frames of getting hit and flinching backward while still holding the gun; row 5: 5 frames of a death animation, dropping the gun, falling down and lying on the ground. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
> 결과가 이상할 때: 총이 화면 밖으로 잘리면 "leave wide space on the right of every frame" 추가 · 탄띠가 프레임마다 달라도 괜찮음 · 한 칸에 사람이 둘 이상 그려지면 그 장은 다시 생성 (방패 돌격병이 이것 때문에 맞을 때 갈라져 보였음)

---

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

## 52. v2.0 장비 단계 — 몸은 색 바꾸기 (✅ 자동) · **단계마다 헬멧 + 아이콘 1장만**
장비 단계: 방탄 조끼 Lv1 → 전술 조끼 10 → 군용 강화복 20 → **방호 강화복 30** → 블랙선 전투복 40 → 처리반 강화복 50 → 외골격 60 (최종). 그림이 오기 전엔 군용 강화복 몸에 색만 바꿔 씀.
📎 **군용 강화복 몸 시트(`assets/player_military*.png`)를 마젠타 배경에 깐 것을 그대로 첨부** → 같은 동작 · 같은 칸에 옷만 바꿔 그림 (가공이 쉬움). 장마다 새 대화.

> ⛔ **52-1 은 안 해도 됨** (v1.98.8): 몸은 `tools/art/recolor_armor.py` 가 군용 강화복 그림에서 갑옷 색만 바꿔 만듦 (방호 노랑 · 블랙선 흑연 · 처리반 강철). 아래는 기록용.

### 52-1 · 몸 시트 12장 · 📐 **16:9** · 🔧 player_hazmat · player_hazmat_long · _pistol · _smg · _shotgun · _lmg · _heavy · _blade · _back · _blaster · _f20 · _ox20
```
Redraw the attached sprite sheet exactly: keep the same character, the same number of rows and frames in each row, the same poses, the same weapon in his hands and the same frame positions. Only change his outfit to a heavy chemical protection suit: a dirty yellow-olive rubberized hazmat suit with thick folds, gray duct tape sealing the wrists and ankles, a small round filter canister strapped to the chest, a slim air pack on the back, black rubber gloves and black rubber boots, scuffs and grime. Keep his head bare (no helmet, no mask, no hood): the same face and hair as in the attached sheet. Same detailed dark pixel art style, desaturated colors with warm orange highlights, isometric 3/4 top-down view, all facing the same way as in the attached sheet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```

### 52-2 · 방호 후드 헬멧 + 방호복 아이콘 · 📐 **1:1** · `hazmat_gear.png`
```
Match the art style of the attached concept image. Create ONE image with 2 separate items side by side with a wide empty gap between them: 1. a hazmat hood helmet seen from the front-right at a 3/4 angle: a dirty yellow-olive rubber hood with a large clear round face visor and a twin-filter respirator under the visor, gray tape at the neck seal, only the empty head gear (no head or face inside); 2. an inventory icon of the same hazmat suit folded neatly with its round chest filter canister on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no text, no logos. Do not use pink or magenta on the items.
```

---

### 52-3 ★ · 헬멧 3종 한 장 (1×3) · 📐 **16:9** · `helmets2.png` — 방호 후드 → 블랙선 바이저 → 처리반 헬멧
📎 콘셉트 아트 + `assets/helmets.png` (기존 헬멧 — 크기 · 각도 맞추기)
```
Match the art style of the attached images (the second image shows the existing helmets in this game: use the same size, angle and pixel style). Create ONE image showing exactly 3 separate helmets in a single horizontal row with wide empty space between them. Order from left to right: 1. a chemical protection hood helmet: a dirty mustard-yellow rubberized hood with a large round clear face visor and a twin-filter respirator under the visor, gray tape around the neck seal; 2. a sleek black corporate mercenary helmet with a smooth curved dark visor across the face and a thin yellow stripe running over the top; 3. a heavy bomb-disposal helmet: a thick steel-gray dome with a flat armored glass face plate and a tall padded neck guard collar. Helmets only: no heads, no faces, no people. Each helmet in isometric 3/4 view facing right, as if worn by a character looking right, all the same size. Chunky readable shapes. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no labels, no shadow, no border. Do not use pink or magenta on the helmets.
```

### 52-4 ★ · 갑옷 아이콘 3종 한 장 (1×3) · 📐 **16:9** · `icons_armor2.png` — 방호 강화복 → 블랙선 전투복 → 처리반 강화복
📎 콘셉트 아트 + `assets/icons_gear.png` (기존 아이콘 — 각도 · 화풍 맞추기)
```
Match the art style of the attached images (the second image shows the existing inventory icons in this game: use the same angle, size and pixel style). Create ONE image showing exactly 3 separate inventory item icons in a single horizontal row with wide empty space between them, each a single armor chest piece seen from a slight top-down three-quarter angle with a bold clear silhouette readable at very small size. Order from left to right: 1. a combat armor vest with shoulder guards, coated in dirty mustard-yellow chemical protection rubber, a small round filter canister on the chest; 2. a sleek matte black corporate combat armor vest with sharp plates and thin yellow edge stripes; 3. a heavy steel-gray bomb-disposal armor vest with thick layered chest plates and a high padded collar. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no labels, no shadow, no border. Do not use pink or magenta on the items.
```

---

## 53. 어설트 「배수 펌프장 탈환전」 거점 보스 (v1.98.23 · v2.0 과 같이 열림)

### 53-1 ✅ (v1.98.24 반영) · 물귀신 어미 「흑수」 · 🔧 **heuksu** · 📐 **1:1** · 🔢 `idle 4, walk 6, attack 4, hit 2, death 5`
📎 콘셉트 아트 첨부 · 지금은 물귀신 변이체(drowned) 그림을 ×2.7 로 키워 임시로 씀 (기어 다니는 그림이라 보스치고 작아 보임)
**다른 한강 보스와 구분:** 수문장 = 철판 갑옷 거한 · 거머리 = 서 있는 벌레 · **흑수 = 검은 물을 뒤집어쓴 거대한 어미 물귀신 (새끼를 낳음)**. 몸은 **창백한 청회색 + 검은 머리카락 덩어리**, 위험 표시(눈 · 입 안)는 **주황**.
```
Match the art style of the attached concept image. Create ONE sprite sheet image of a giant mother river-ghost mutant, three times human size: a huge bloated drowned woman-like monster rising half out of the water on long thin arms, pale blue-gray swollen waterlogged skin, an enormous mass of long wet black hair pouring down over her face and back like black water, only a wide jagged mouth and two small glowing orange eyes visible through the hair, a swollen belly with several small drowned infant-sized mutants clinging to it, torn rotten fishing net and river weeds tangled around her, black water constantly dripping from the hair, hunched upright posture leaning forward on her long arms. Rows: row 1: 4 frames of idle swaying with the hair dripping; row 2: 6 frames of a heavy lurching walk forward on her long arms; row 3: 4 frames of rearing up and slamming both arms down to the ground; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing forward and melting into a puddle of black hair. The same monster in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated teal and mud-brown colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
**등록할 때:** `new` 폴더에 `heuksu.png` 로 올려 주면 제가 잘라서 `js/assets.js` 에 넣고 `ASSAULTS.pump.boss.art` 를 `heuksu` 로 바꿈 (크기도 ×2.7 → 그림에 맞게).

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

## 56. 외형(스킨) 세트 1차 — 머리 장식 9종 · `heads_cosmetic.png` (v2.0.30 후속 · 한 장에 9개 · 3×3)
**성능은 하나도 안 바뀌는 순수 외형**입니다. 몸 그림은 방어구 단계 × 무기별 12장이 구워져 있어 스킨마다 몸을 새로 그리면 너무 많아서, **머리 위에 얹는 장식**(이미 헬멧이 쓰는 겹침 방식)으로 갑니다. 색 염색 · 총알 궤적 색은 그림 없이 코드로 만듭니다.
📐 **16:9** · 🎨 배경 단색 마젠타 `#FF00FF` · 📎 `assets/helmets.png`(기존 헬멧 — 크기 · 각도 · 화풍 맞추기) + 콘셉트 아트 · 글자 · 상표 · 로고 없음

| 칸 | 장식 | 느낌 |
|---|---|---|
| 1 | 털모자 | 빛바랜 회색 털모자, 반사 띠 한 줄 |
| 2 | 반다나 + 선글라스 | 붉은 두건, 이마 위로 올린 금 간 선글라스 |
| 3 | 복면 | 검은 니트 복면, 눈 구멍 |
| 4 | 야구 모자 | 바랜 모자를 뒤로 씀, 앞면은 빈 판 |
| 5 | 안전모 + 랜턴 | 노란 안전모, 이마의 헤드랜턴 |
| 6 | 여우 가면 | 금 간 플라스틱 여우 가면을 머리 위로 밀어 올림 |
| 7 | 밀짚모자 | 낡은 챙 넓은 밀짚모자 (농부) |
| 8 | 비행모 + 고글 | 가죽 비행모, 이마 위 고글 |
| 9 | 베레모 | 계급장 없는 짙은 녹색 베레모 |

### 56-1 · 머리 장식 9종 · `heads_cosmetic.png`
```
Match the art style of the attached concept image, and use the same size, viewing angle and pixel style as the existing helmets in the second attached image. Create ONE image showing exactly 9 separate head accessories arranged in a neat 3 by 3 grid with wide empty space between them, on a solid flat magenta (#FF00FF) background. Each item is shown alone as if worn on an invisible head, seen from a slight top-down three-quarter angle, with a bold clear silhouette that stays readable at very small size. All are worn, dirty and patched in a post-apocalyptic ruined Seoul style, with no text, no logos and no brand marks. In order, left to right, top to bottom: 1. a faded gray wool beanie with one thin reflective stripe; 2. a dirty red bandana tied around the head with a pair of cracked sunglasses pushed up on the forehead; 3. a black knit balaclava with an eye opening; 4. a faded baseball cap worn backwards with a blank front panel; 5. a yellow construction hard hat with a small headlamp on the front; 6. a cracked plastic fox mask pushed up on top of the head; 7. a worn wide-brim straw farmer hat; 8. a brown leather aviator cap with goggles pushed up on the forehead; 9. a dark green military beret with no insignia.
```

**등록할 때:** `art_raw/new/heads_cosmetic.png` 로 올려 주세요. 9개를 잘라 `js/assets.js` 의 `ART.heads` 에 넣고, 외형 고르기 창은 코드로 만듭니다 (맘에 안 드는 칸은 비워 두면 건너뜀).

## 57. 지역별 감염자 외형 변종 (v2.0.33 후속) · 6장 · 성능은 그대로, 겉모습만
피드백 「지역마다 특색이 없다」의 후속. 지금은 모든 지역이 같은 감염자 그림을 씁니다. **가장 자주 마주치는 감염자**를 지역마다 다른 사람으로 바꾸면 한눈에 지역이 달라 보입니다. 능력치 · 동작 · 칸 수는 원래 감염자와 같고(코드가 그림만 바꿔 끼움), 한강은 이미 「물귀신」이 있어서 뺐습니다.
📐 **16:9** · 🎨 배경 단색 마젠타 `#FF00FF` · 📎 **콘셉트 아트 + `assets/zombie.png`**(기존 감염자 시트 — 크기 · 칸 구성 · 동작 맞추기) · 🔢 모두 `idle 4, walk 6, attack 4, hit 2, death 5` · 글자 · 상표 · 로고 없음

| 장 | 파일 이름 | 지역 | 누구 |
|---|---|---|---|
| 57-1 | `zombie_myeongdong.png` | 명동 | 관광객 감염자 |
| 57-2 | `zombie_jongno.png` | 종로 | 포차 상인 감염자 |
| 57-3 | `zombie_yongsan.png` | 용산 | 군복 감염자 |
| 57-4 | `zombie_yeouido.png` | 여의도 | 방송국 스태프 감염자 |
| 57-5 | `zombie_gangnam.png` | 강남 | 정장 감염자 |
| 57-6 | `zombie_jamsil.png` | 잠실 | 놀이공원 마스코트 감염자 |

**등록할 때:** `art_raw/new/` 에 파일 이름대로 올려 주세요. 제가 `tools/art/tool.js` 로 칸을 맞춰 `js/assets.js` 에 등록하고, 지역에 들어가면 그 지역 감염자가 이 그림으로 보이게 연결합니다 (엘리트 · 네임드 표시는 그대로). 6장이 다 안 와도 온 것만 먼저 적용돼요.

### 57-1 · 명동 · 관광객 감염자 · `zombie_myeongdong.png`
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie of a rotting tourist: pale gray-green skin, a faded bucket hat, a small backpack with a torn strap, a camera strap around the neck, a ripped shopping bag still hanging from one hand, a wrinkled windbreaker and shorts, glowing red eyes, hunched posture, arms reaching forward. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

### 57-2 · 종로 · 포차 상인 감염자 · `zombie_jongno.png`
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie of a rotting street-food stall vendor: pale gray-green skin, a stained white apron over a quilted jacket, a folded towel tied around the head, rubber boots, a bent metal ladle in one hand, glowing red eyes, hunched posture, arms reaching forward. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

### 57-3 · 용산 · 군복 감염자 · `zombie_yongsan.png`
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie of a rotting soldier: pale gray-green skin, a torn olive camouflage uniform with a dented empty helmet strap hanging, an empty ammo pouch belt, dog tags around the neck, scuffed combat boots, glowing red eyes, hunched posture, arms reaching forward. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

### 57-4 · 여의도 · 방송국 스태프 감염자 · `zombie_yeouido.png`
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie of a rotting broadcast crew member: pale gray-green skin, a headset hanging off one ear, a vest with many pockets, tangled black cables wrapped around the arms, a crushed clipboard in one hand, glowing red eyes, hunched posture, arms reaching forward. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

### 57-5 · 강남 · 정장 감염자 · `zombie_gangnam.png`
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie of a rotting office-district businessman: pale gray-green skin, a torn dark suit with a loosened tie, one shoe missing, an expensive-looking briefcase dragging by one finger, glowing red eyes, hunched posture, arms reaching forward. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same zombie in every frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

### 57-6 · 잠실 · 놀이공원 마스코트 감염자 · `zombie_jamsil.png` (v2 — 토끼 머리가 벗겨지지 않게)
⚠ 첫 시도에서 **공격 동작 몇 칸에서 토끼 머리가 사라지고 맨머리가 나오는** 문제가 있었습니다. 아래는 「머리는 몸의 일부처럼 고정, 절대 안 벗겨짐」을 못 박은 판입니다. 같은 문제가 또 나오면 프롬프트 맨 끝에 `The bunny head must stay on in all 20 frames; if any frame shows a bare human head, redraw that frame with the bunny head.` 를 덧붙이세요.
```
Match the art style of the attached concept image, and use exactly the same size, pose layout and row structure as the attached existing zombie sprite sheet. Create ONE sprite sheet image of an infected zombie amusement-park mascot performer wearing a faded, torn, generic cartoon bunny mascot costume. The big bunny head is permanently fused to the costume like a helmet: it is a solid, fully enclosed head with one drooping torn ear, a cracked muzzle, and hollow dark glowing red eye holes. The head NEVER comes off and NEVER shows any human skin or face in any frame, including the attack and death rows. The body wears a stained striped vest, oversized worn-out three-fingered gloves and big worn shoes, hunched posture, arms reaching forward. The costume must not resemble any real brand mascot. Rows: row 1: 4 frames of idle swaying; row 2: 6 frames of a slow shambling walk; row 3: 4 frames of raising both arms then a claw attack lunging forward; row 4: 2 frames of getting hit; row 5: 5 frames of a death animation, collapsing and lying on the ground. The same character with the same bunny head in every single frame, same size, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border, no logos or brand marks. Do not use pink or magenta on the character.
```

## 58. 인천 편 콘셉트 아트 (분위기 기준 그림) · v3.0 준비 · 5장
설계서는 `docs/INCHEON.md`. **게임에 들어가는 그림이 아니라**, 이후 모든 인천 편 프롬프트(랜드마크 · 소품 · 질감 · 적 · 보스)에 **함께 첨부할 분위기 기준 그림**입니다. 먼저 이 5장을 만들고, 마음에 들 때까지 고르세요. 마음에 든 5장을 `art_raw/new/` 에 올려 주시면 제가 그 색 · 분위기를 기준으로 다음 프롬프트들을 씁니다.
📐 **16:9** · 📎 기존 콘셉트 아트 + 그림체 기준으로 `assets/title.png` 또는 서울 지역 그림 한 장 첨부 · 글자 · 상표 · 로고 없음 · 배경색 규칙 없음 (풍경이라 마젠타 안 씀)
⚠ **송도는 실제 아울렛의 이름 · 로고 · 간판을 쓰지 않습니다.** 「파스텔 유럽풍 쇼핑 마을 + 시계탑」이라는 분위기만 그리고, 간판은 모두 빈 판 (게임이 글씨를 얹음). 차이나타운도 한자 · 글자 없이.

| 장 | 파일 이름 | 지역 |
|---|---|---|
| 58-1 | `concept_namdong.png` | 남동공단 · 소래포구 (공장 지대 + 포구 · Lv40~44) |
| 58-2 | `concept_chinatown.png` | 인천 차이나타운 (붉은 등불 골목 · Lv44~48) |
| 58-3 | `concept_incheonport.png` | 인천항 · 월미도 (항만 · 놀이공원 부두 · Lv48~52) |
| 58-4 | `concept_songdo.png` | 송도 프리미엄 아울렛 단지 (쇼핑 마을 · Lv52~56) |
| 58-5 | `concept_airport.png` | 인천공항 **도전 던전** (터미널 · 수하물 · 화물 · 격납고 · 관제탑 · Lv56~) — 실내 던전 분위기 기준 |

### 58-1 · 남동공단 · 소래포구 (공장 지대 + 포구 · Lv40~44) · `concept_namdong.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, like a strategy game view) of a ruined industrial complex that meets a small fishing harbor on the west coast. The inner half: rows of low derelict chemical, dyeing and metal workshops with rusted corrugated walls, big storage tanks and tangled pipes, a tall brick smokestack, toxic green-yellow puddles seeping across the road with faint fumes. The outer half: a tiny fish-market pier with blank-signed wooden stalls and overturned crates, drying racks, a grid of salt pans and tidal mudflats reflecting the sky, and an old rusted narrow railway bridge crossing a tidal creek. Rusty orange and dull steel-gray palette with a few sickly green accents and warm orange fires in barrels. Include a few survivors' makeshift camps and barricades far in the distance. Detailed dark pixel art, desaturated colors with warm orange highlights, moody dusk lighting. No text, no numbers, no logos or brand marks, no characters in the foreground, no border.
```

### 58-2 · 인천 차이나타운 (붉은 등불 골목 · Lv44~48) · `concept_chinatown.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, like a strategy game view) of a ruined old Chinatown quarter of a port city: a large traditional Chinese-style ceremonial gate (paifang) with a tiled roof standing over the main street, narrow alleys of low tile-roofed restaurants and shops with blank signboards, strings of faded red paper lanterns hanging across the alleys, bamboo steamers and cooking woks left outside, overgrown moss on the roof tiles, red and dark-green palette with warm orange lantern glow, a distant harbor mast between the roofs. All signboards are blank with no writing. Include a few survivors' makeshift camps and barricades far in the distance. Detailed dark pixel art, desaturated colors with warm orange highlights, moody dusk lighting. No text, no numbers, no logos or brand marks, no characters in the foreground, no border.
```

### 58-3 · 인천항 · 월미도 (항만 · 놀이공원 부두 · Lv48~52) · `concept_incheonport.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: rusty orange-red. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, like a strategy game view) of a ruined harbor on the west coast: rows of stacked faded shipping containers in broken piles, a huge tilted container gantry crane, an amusement-park Ferris wheel and carousel half-sunk at the pier, murky green-blue water with rusted ships, a foggy sea horizon, teal and rust colors with warm orange lantern lights. Include a few survivors' makeshift camps and barricades far in the distance. Detailed dark pixel art, desaturated colors with warm orange highlights, moody dusk lighting. No text, no numbers, no logos or brand marks, no characters in the foreground, no border.
```

### 58-4 · 송도 프리미엄 아울렛 단지 (쇼핑 마을 · Lv52~56) · `concept_songdo.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: pale pastel pink. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, like a strategy game view) of a ruined open-air premium outlet shopping village: a pastel European-style village of two-story shop buildings with arched windows and covered walkways, a central plaza with a tall clock tower, cracked fountains, rows of empty shop windows with toppled mannequins, overturned shopping carts piled in the large parking lots at the edges, faded banners with no writing, cold pastel colors gone gray and dusty with sickly green vines, a few warm orange emergency lights. The buildings are generic and must not resemble any real brand, logo or sign. Include a few survivors' makeshift camps and barricades far in the distance. Detailed dark pixel art, desaturated colors with warm orange highlights, moody dusk lighting. No text, no numbers, no logos or brand marks, no characters in the foreground, no border.
```

### 58-5 · 인천공항 도전 던전 (터미널 · 수하물 · 화물 · 격납고 · 관제탑 · Lv56~) · `concept_airport.png`
이 그림은 야외가 아니라 **실내 던전 분위기** 기준입니다 (연구소 · 스카이타워처럼 층마다 바닥 · 벽 · 소품이 따로 옵니다).
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: emergency red. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide isometric 3/4 top-down concept scene (camera about 35 degrees above, like a strategy game view) cut-away of the inside of a ruined international airport, shown as a stacked cross-section of floors: a big arrivals hall with a broken baggage carousel and abandoned suitcases, a security checkpoint corridor with metal detector gates and overturned trays, a cargo terminal with tall container shelves and forklifts, a huge aircraft hangar with a generic airliner nose and maintenance robots, and a control tower room with dead radar screens at the top. Cold gray concrete and glass, dim emergency lights with warm orange highlights, a faint blue glow of a malfunctioning central computer. All signs are blank, no airline logos. Detailed dark pixel art, desaturated colors with warm orange highlights, moody lighting. No text, no numbers, no logos or brand marks, no characters in the foreground, no border.
```

**올릴 때 알려 주세요**: 5장 중 마음에 드는 것(또는 다시 뽑을 것)과 바꾸고 싶은 느낌 (예: 「공항은 더 어둡게」). 확정되면 다음은 **랜드마크 5장 + 남동공단 소품**입니다.

## 59. 인천 편 랜드마크 4장 (설계서 단계 1) · 정사각형
📎 **첨부 2장** (프롬프트 안에 색·크기 규칙이 이미 들어 있어 그대로 복사하면 됨): ① `docs/incheon/` 의 **그 지역 콘셉트 아트**(아래 표) ② 기존 랜드마크 한 장(예: `assets/` 의 성당 · 펌프장) — 크기 · 각도 맞추기 · 📐 **1:1** · 🎨 배경 단색 마젠타 · 글자 · 상표 · 로고 없음
결과는 `art_raw/new/` 에 파일 이름대로 올려 주세요. 제가 `js/assets.js` 의 `landmarks` 에 등록합니다. (공항 도전 던전의 출격 카드는 나중에)

| 장 | 파일 이름 | 첨부할 콘셉트 | 대상 |
|---|---|---|---|
| 59-1 | `landmark_sorae.png` | `concept_namdong.png` | 소래철교 (남동공단 · 소래포구 랜드마크) |
| 59-2 | `landmark_paifang.png` | `concept_chinatown.png` | 패루 (차이나타운 랜드마크) |
| 59-3 | `landmark_crane.png` | `concept_incheonport.png` | 컨테이너 크레인 (인천항 · 월미도 랜드마크) |
| 59-4 | `landmark_outlet.png` | `concept_songdo.png` | 시계탑 광장 (송도 아울렛 랜드마크) |

### 59-1 · 소래철교 (남동공단 · 소래포구 랜드마크) · `landmark_sorae.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image of a single short section of an old rusted narrow-gauge steel truss railway bridge over a muddy tidal creek: two weathered stone-and-concrete piers, rusted riveted steel trusses with a sagging span, rotten wooden sleepers and bent rails, a small corrugated-metal signal hut at one end with a dead lantern, mud and salt crust at the base, a few fishing nets and crates piled near the abutment, a faint warm orange lamp. The structure stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the structure: no street, no ground, no river, no people, no shadow, no text, no numbers, no logos or brand marks. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 59-2 · 패루 (차이나타운 랜드마크) · `landmark_paifang.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image of a single large traditional Chinese-style ceremonial gate (paifang) with a three-bay tiled roof, thick faded red pillars on stone bases, mossy dark roof tiles with upturned eaves, a blank weathered panel in the center, overgrown vines, strings of faded red paper lanterns still hanging from the roof corners glowing warm orange, a few barricade planks at the base. All panels are blank with no writing. The structure stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the structure: no street, no ground, no river, no people, no shadow, no text, no numbers, no logos or brand marks. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 59-3 · 컨테이너 크레인 (인천항 · 월미도 랜드마크) · `landmark_crane.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: rusty orange-red. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image of a single huge tilted rusted container gantry crane on a concrete quay, its tall steel legs and long boom bent and leaning, hanging cables, a rusted operator cabin high up with broken windows, a pile of broken stacked shipping containers at its feet, a few warm orange lantern lights near the base. The structure stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the structure: no street, no ground, no river, no people, no shadow, no text, no numbers, no logos or brand marks. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

### 59-4 · 시계탑 광장 (송도 아울렛 랜드마크) · `landmark_outlet.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: pale pastel pink. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image of a single ruined outlet-mall central plaza: a tall slim clock tower pylon with a cracked clock face, a cracked fountain, bare dead trees in planters, a small wrecked playground, overturned shopping carts and a pile of scooters, two low empty shop fronts with broken glass and toppled mannequins on the sides, creeping vines, a few warm orange emergency lights. The buildings are generic and must not resemble any real brand, logo or sign. The structure stands on a square diamond-shaped footprint, viewed from the south corner, so the bottom tip of the footprint touches the bottom center of the image. Isometric 3/4 top-down view, detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Only the structure: no street, no ground, no river, no people, no shadow, no text, no numbers, no logos or brand marks. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty.
```

## 60. 남동공단 · 소래포구 지역 소품 9종 · `props_namdong.png` (3×3) · 54절과 같은 방식
📐 **16:9** · 📎 `concept_namdong.png` + 기존 소품 시트 한 장(예: `assets/props_jongno.png`) · 🎨 배경 마젠타 · 글자 · 상표 없음
연결될 자리(코드): 공단 쪽 — 오염 드럼 · 탱크 · 파이프 · 지게차 / 포구 쪽 — 어시장 상자 · 그물 건조대 · 배 · 염전 소금 더미 · 경고 표지
### 60-1 · 남동공단 · 소래포구 소품 · `props_namdong.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined industrial complex and fishing harbor (Namdong industrial park and Sorae port), each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a cluster of rusty oil drums with one leaking toxic green-yellow liquid; a large corroded chemical storage tank on a steel frame with a ladder; a short section of tangled thick pipes with a rusted valve wheel; a rusty forklift with a pallet of broken crates; a stack of wooden fish crates and a dented white cooler box; a wooden fish-drying rack with torn nets hanging; a small wooden fishing boat resting on a rusty trailer; a heap of gray salt with a rusty wheelbarrow and shovel; a bent metal warning-sign post with a blank hazard panel and a hanging chain. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

**등록할 때:** `art_raw/new/` 에 파일 이름대로 올려 주세요. 제가 9개를 잘라 등록하고, 남동공단 맵 장면(`SCENES`)과 길가 비율에 연결합니다.

## 61. 남동공단 · 소래포구 질감 3장 (외벽 · 바닥 · 옥상) · v3.0 · 59·60절 다음
📎 **첨부**: ① `art_raw/done/incheon/concept_namdong.png` ② 기존 같은 종류 그림 한 장 (외벽은 `assets/tex_dist6.png`, 바닥은 `assets/tex_street.png`, 옥상은 `assets/tex_roof2.png`)
결과는 `art_raw/new/` 에 파일 이름대로 올려 주세요. 제가 잘라서 등록하면 남동공단 맵의 **건물 벽 · 길바닥 · 지붕**이 서울 것 대신 이 그림으로 바뀝니다. (⚠ 글자 · 상표 없음)

| 장 | 파일 이름 | 내용 | 방식 |
|---|---|---|---|
| 61-1 ★ | `tex_dist10.png` | 건물 외벽 3종 (공장 · 화학 플랜트 · 어시장) | 18/26절과 같은 **세로 3:5 패널 3개** |
| 61-2 ★ | `tex_ground_namdong.png` | 바닥 3종 (공단 아스팔트 · 콘크리트 마당 · 갯벌) | 16-1과 같은 **정사각형 3개** |
| 61-3 | `tex_roof_namdong.png` | 옥상 3종 (녹슨 골함석 · 콘크리트+배관 · 파란 함석) | 27절과 같은 **정사각형 3개** |

### 61-1 ★ · 외벽 3종 · `tex_dist10.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: 1) a rusted corrugated sheet-metal factory wall with vertical ribs, riveted patches, one small dirty barred window high up and a faded yellow safety stripe along the bottom; 2) an old chemical-plant concrete and red brick wall streaked with green-yellow chemical stains and rust drips, one narrow steel-framed window with cracked glass and a pipe bracket along the side; 3) a fish-market building wall of weathered wooden planks patched with blue and green tin sheets, one wooden shutter window, hanging rope and a faded EMPTY blank sign board. Evenly lit, no cast shadows, no sky, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels.
```

### 61-2 ★ · 바닥 3종 · `tex_ground_namdong.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 1 row of 3 separate SQUARE ground texture panels for a ruined industrial harbor area, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right: 1) cracked dark industrial asphalt with oil stains, faint green-yellow chemical stains and small potholes (no lane markings); 2) a stained concrete factory yard with expansion joints, rusted metal floor plates, a few bolts and old yellow-black hazard paint worn away at the edges; 3) a wet grey-brown tidal mud flat with shallow water streaks, small shells, tiny puddles and a thin crust of white salt. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 61-3 · 옥상 3종 · `tex_roof_namdong.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: toxic yellow-green. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with 3 separate square flat rooftop textures side by side for a ruined industrial harbor area, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic, no perspective), placed in its own equal cell with wide empty space between them. Each texture must tile seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. From left to right: 1) a rusted corrugated steel factory roof with patched sheets, bolts and a few holes; 2) a flat grey concrete industrial roof with rusted pipes, small vents and green chemical streaks; 3) a corrugated blue-and-green tin market roof, faded and patched, with a few weighted stones. Evenly lit, no shadows, no objects, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the textures.
```

## 62. 차이나타운 그림 4장 (랜드마크 · 소품 · 외벽 · 바닥/옥상) · v3.0 · 61절과 같은 방식
📎 **첨부**: ① `art_raw/done/incheon/concept_chinatown.png` ② 기존 같은 종류 그림 한 장 (소품 = `assets/props_jongno.png` · 외벽 = `assets/tex_dist2.png` · 바닥 = `assets/tex_street.png`)
결과는 `art_raw/new/` 에 파일 이름대로 올려 주세요. 지금 차이나타운은 **종로 한옥 그림을 빌려 쓰는 중**이라, 이 그림이 오면 전용으로 바뀝니다. 📐 **전부 16:9** (랜드마크 59-2 는 1:1)
| 장 | 파일 이름 | 내용 |
|---|---|---|
| 59-2 ★ | `landmark_paifang.png` | 패루 (59절 프롬프트 그대로 · 1:1) |
| 62-1 ★ | `props_chinatown.png` | 지역 소품 9종 (3×3) |
| 62-2 ★ | `tex_dist11.png` | 건물 외벽 3종 (세로 3:5 패널) |
| 62-3 | `tex_ground_chinatown.png` | 바닥 3종 (정사각형) |

### 62-1 ★ · 차이나타운 소품 9종 · `props_chinatown.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 3 grid of 9 separate street objects from a ruined old Chinatown quarter of a port city, each centered in its own equal cell with wide empty space between them, every object standing upright with its base at the bottom of its cell, all in the same isometric 3/4 top-down view (camera about 35 degrees above), objects seen from the front-left so they read clearly. In order, left to right, top to bottom: a tall stack of bamboo dumpling steamer baskets on a wooden stand; a rusty cast-iron wok on a brick coal stove with a chimney pipe; a pair of faded red paper lanterns on a short wooden pole with a tangled string; a stone guardian lion statue on a square base, mossy and cracked; a wooden handcart loaded with rotten cabbages and cloth bundles; a large clay jar (kimchi-style fermentation pot) with a broken lid beside two smaller jars; a blank red-and-gold wooden shop signboard on a stand with a hanging faded cloth banner (no writing); a small incense burner shrine with candles and offering bowls; a delivery scooter with a rusted food box on the back. Detailed dark pixel art, gritty post-apocalyptic, desaturated colors with red and warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no logos or brand marks.
```

### 62-2 ★ · 차이나타운 외벽 3종 · `tex_dist11.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE wide 16:9 image containing exactly 3 separate TALL flat building wall texture panels side by side, each panel a tall rectangle with width to height ratio 3:5 that fills the full image height, separated by thin vertical solid #FF00FF magenta stripes. Each panel is a FLAT FRONT ORTHOGRAPHIC view (no perspective, no isometric angle, no depth) of exactly ONE storey and ONE narrow window bay of a building wall, designed to repeat seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame, no outline. The single window sits in the middle with plenty of wall around it. From left to right: 1) a faded dark-red painted wooden shopfront with green-and-gold carved lattice window panels and a small EMPTY blank signboard above; 2) a weathered grey brick wall with a round moon-shaped window in a green frame, rust stains, moss and a hanging dead paper lantern; 3) a cracked beige plaster wall with a red-framed arched window, peeling paint exposing brick, and a faded bamboo awning above. Evenly lit, no cast shadows, no sky, no people. Detailed dark pixel art, desaturated colors with warm orange highlights. No text, no letters, no numbers, no logos. Do not use pink or magenta inside the panels. Never draw roof tiles, eaves, a roofline or sky: the top and bottom edges must be plain wall so that floors can be stacked (no awning or tile band at the very top).
```

### 62-3 · 차이나타운 바닥 3종 · `tex_ground_chinatown.png`
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Scale rule: an adult survivor is about 1.7 meters tall; a door is 2 meters, a bench 0.5 meters, a crate 0.6 meters. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with a 3 by 1 row of 3 separate SQUARE ground texture panels for a ruined old Chinatown alley, each seen from DIRECTLY ABOVE (top-down, orthographic, no perspective, no shadows of objects), placed in its own equal cell with thin magenta gaps. Each panel fills its cell edge to edge and tiles SEAMLESSLY on all four sides. In order, left to right: 1) cracked dark asphalt of a narrow alley with faded patches, puddles and scattered paper confetti; 2) old grey stone paving slabs of a Chinese-style street, mossy in the joints, a few red-painted slabs worn away; 3) damp dark cobblestone with scattered rotten vegetable leaves, small puddles and dropped red paper scraps. Evenly lit, low contrast so characters stand out on top. Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background in the gaps. No text, no letters, no numbers, no logos, no border. Do not use pink or magenta inside the panels.
```

### 62-4 · 차이나타운 옥상 3종 · `tex_roof_chinatown.png` · 📐 16:9 (새로 추가 — 기와는 낮은 한옥 · 가게에만 쓰고, 나머지 건물은 이 옥상)
기와 지붕은 **1~2층 낮은 건물에만** 얹히도록 코드를 바꿨습니다 (3층 이상 건물 위에 기와가 얹혀 어색하던 것). 그래서 높은 건물용 평평한 옥상이 필요합니다.
```
Match the art style of the attached images (the concept image of this area and one existing in-game picture); use them only as style and scale references, do not copy their layout. Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, and at most ONE small accent color: faded red lantern. Detailed dark pixel art, worn, dusty and abandoned. Create ONE image with 3 separate square flat rooftop textures side by side for a ruined old Chinatown quarter, each a solid filled SQUARE seen from DIRECTLY ABOVE (top-down orthographic, no perspective, no tile eaves, no objects), placed in its own equal cell with wide empty space between them. Each texture must tile seamlessly: the left edge matches the right edge and the top edge matches the bottom edge, no border, no frame. From left to right: 1) a flat grey concrete roof with peeling faded red waterproof paint and water stains; 2) a corrugated tin roof with patched sheets in faded red and green, rust and a few weighted stones; 3) a flat roof of small grey clay floor tiles with moss in the joints and a few cracked tiles. Evenly lit, no shadows, no people. Solid flat #FF00FF magenta between and around the three squares. No text, no letters, no logos.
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

## 결과가 이상할 때

| 증상 | 해결 |
|---|---|
| 행이 섞임 (걷기 줄 끝에 피격 프레임 등) | 괜찮습니다. 🔢 동작 순서 칸에 **실제로 그려진 개수**를 입력 |
| 무기·헬멧이 격자에 안 맞게 흩어짐 | 다시 생성. 도구가 "빈 칸"을 알려 줌 |
| 프레임마다 다른 사람처럼 그려짐 | 다시 생성 (방어구는 1번 그림을 첨부했는지 확인) |
| 캐릭터 일부가 배경과 같이 지워짐 | 그 색이 배경과 비슷한 것. 마젠타 ↔ 초록 배경을 바꿔 다시 생성 |
| 체크무늬(가짜 투명) 배경 | 다시 생성 ("transparent"라는 단어는 넣지 않기) |
| 플레이어가 무기를 들거나 헬멧을 씀 | 다시 생성 (게임이 따로 붙이므로 빈손·맨머리여야 함) |
| 다른 그림과 그림체가 다름 | 콘셉트 아트와 1번 플레이어 그림을 **둘 다** 첨부해 다시 생성 |
| 캐릭터가 너무 작거나 큼 | 상관없음. 화면 키는 `js/assets.js`의 `height`로 맞춤 |
| 오른쪽 아래 Gemini ✦ 표시 | 도구가 자동으로 지움 |
