# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 패치 A · D 용 새 그림 프롬프트 112~116 — 스킬 · 무기 · 세력별 적 · 표식 · 소품)


## 112. 새 스킬 3종 — 아이콘 + 효과 · 📐 **16:9** · `skills3_icons.png` · `skills3_vfx.png`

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

## 117. 가방 아이콘 4종 · 1×4 · 📐 **16:9** · `bags4.png`

가방이 장비(파밍 요소)가 되어 단계별 아이콘이 필요합니다 (지금은 모두 같은 배낭 그림). 외형(캐릭터에 메는 모습)은 아직 안 넣습니다.
📎 같이 첨부할 그림: [`icons_items.png`](refs/icons_items.png) (아이템 아이콘 화풍 · 크기 감) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image with a single row of 4 separate square item icons of bags, each centered in its own equal cell with wide empty space between them, flat and front-facing three-quarter view like inventory icons, thick dark outline, readable at 48 pixels, same icon style as the attached item icons, increasing quality from left to right. 1. a small patched cloth drawstring sack bag in faded tan canvas; 2. a medium olive-green duffel bag with a zipper and two carry handles, slightly worn; 3. a large military rucksack in olive drab with pouches, buckles and a rolled sleeping mat on top; 4. a large black-and-grey tactical backpack with MOLLE webbing, many pouches, a hydration tube and one small orange accent strap. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/bags4.png`)

## 121. 전술 헬멧 새로 · 앞 · 옆 · 뒤 3장 · 1×3 · 📐 **16:9** · `helmet_tac3.png`

지금 전술 헬멧은 새까맣고 앞뒤로 납작해서 게임 크기에선 검은 모자처럼 뭉개집니다. 전술 조끼(모래 · 코요테 갈색)와 어울리는 **둥근 하이컷 헬멧**으로 새로. 한 장에 같은 헬멧을 세 각도로 (가방 아이콘 = 앞, 옆을 볼 때 = 3/4 옆, 위를 겨눌 때 = 대각 뒤).
📎 같이 첨부할 그림 **4장 (이 순서대로)**: ① [`helmets_front8.png`](refs/helmets_front8.png) (앞모습 화풍 · 2번째가 지금 전술 헬멧) · ② [`helmets_side8.png`](refs/helmets_side8.png) (3/4 옆모습 각도 · 화풍) · ③ [`helmets_back34.png`](refs/helmets_back34.png) (대각 뒷모습 각도 · 화풍) · ④ [`player_tactical_ref.png`](refs/player_tactical_ref.png) (전술 조끼 차림 · 색 기준) · 글자 없음
```
Match the art style of the attached images exactly (use them as style, color and scale references, do not copy their layout). Detailed dark pixel art with a thick dark outline, gritty post-apocalyptic Seoul, worn and dusty. Design ONE new tactical high-cut ballistic helmet and draw it THREE times, in a single row of 3 separate equal cells with wide empty space between them. The helmet: a rounded, tall dome shape (clearly round like a real combat helmet, not flat and not like a cap or beanie), high-cut sides with the ear cutouts showing, coyote tan and muted brown color that matches the plate carrier vest of the character in the fourth attached image, scuffed paint, side rails with a few dark bolts, a small dark night-vision mounting plate on the front, two small velcro patches, a thin dark harness strap inside the rim, no chin strap hanging down, no flashlight, no goggles, no visor. Keep the details big and simple enough to stay readable when the helmet is shrunk to about 26 pixels wide: strong light-to-dark shading on the dome, clear dark rim and rail lines. Cell 1 (left): front three-quarter view like the helmets in the first attached image (used as an inventory icon). Cell 2 (middle): three-quarter view facing to the RIGHT side of the image, seen slightly from above, at exactly the same angle as the helmets in the second attached image. Cell 3 (right): three-quarter REAR view turned toward the upper right, seen from behind and slightly above, at exactly the same angle as the helmets in the third attached image, showing the back of the helmet with a small rear velcro patch and the adjustment dial. Same size and same colors in all three cells. Empty helmet only: no head, no face, no hair, no skin. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the object.
```
(받으면 `art_raw/new/helmet_tac3.png` · 전술 헬멧 아이콘 · 옆모습 · 뒷모습을 한 번에 교체)
