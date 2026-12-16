# 프롬프트 · 캐릭터 · 적 · 동료 · 무기 · 방어구 · 외형

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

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

---

## 81. ✅ v2.1.9 반영 — 단계 헬멧 보강 · Lv20 군용 전투 헬멧 신규 + 블랙선 바이저 다시 · 📐 **16:9** · `helmets3.png` (1×2)
📎 같이 첨부할 그림 (이 순서로 3장):
 1. [`helmets_existing.png`](refs/helmets_existing.png) — 기존 헬멧 4종 (크기 · 각도 · 화풍 기준)
 2. [`helmets2_existing.png`](refs/helmets2_existing.png) — 단계 헬멧 3종 (맨 가운데가 지금 **블랙선 바이저**)
 3. [`armor_military_current_magenta.png`](refs/armor_military_current_magenta.png) — 이 헬멧을 쓸 **군용 강화복**(올리브 · 갈색 · 주황 포인트)
```
Match the art style of the attached images (the first two images show the existing helmets in this game: use exactly the same size, angle and pixel style; the third image shows the olive-green military combat armor that helmet 1 will be worn with). Create ONE image showing exactly 2 separate helmets in a single horizontal row with wide empty space between them. Order from left to right: 1. a heavy military combat helmet clearly more advanced than the simple olive ballistic helmet in the first image: a dark olive-drab shell with a reinforced ridge on top, steel-gray armored ear and cheek guards, a small flip-up night-vision monocular mounted on the front with a dull green lens, a short rail on each side, and a thick olive chin strap with a buckle; 2. a sleek corporate mercenary helmet like the existing black visor helmet in the second image but with MORE CONTRAST so it does not disappear against a dark background: a gunmetal-gray matte shell with lighter steel-gray edge highlights, a smooth curved dark visor with a glowing amber-orange tint along its lower edge, a thin bright yellow stripe running over the top, and a small light-gray armored jaw guard. Helmets only: no heads, no faces, no people. Each helmet in isometric 3/4 view facing right, as if worn by a character looking right, all the same size. Chunky readable shapes. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no labels, no shadow, no border. Do not use pink or magenta on the helmets.
```
✅ 확인할 것: ① 은 방탄모(맨 첫 헬멧)보다 **한눈에 더 튼튼해 보이는지** · ② 는 **검정이 아니라 회색(건메탈)** 이라 어두운 바닥에서도 윤곽이 보이는지.
💾 등록은 제가: ① `milHelm` 「군용 전투 헬멧」 Lv20 신규 등록(군용 강화복 단계 짝 · 드랍 · 상점 · 도감) · ② 블랙선 바이저 그림 교체.
