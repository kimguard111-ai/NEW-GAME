# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---

> **만드는 순서 (추천)**: ① **80-1** (조끼 몸 1장 — 먼저 이것만 만들어 올려 주세요. 마음에 드는지 게임에서 보고 정합니다) → ② **81** (헬멧 2종 1장) → ③ **80-2** (①이 통과하면 무기별 11장). 한 장씩 올려 주셔도 됩니다 (올린 것부터 등록).
>
> **왜 이 순서?** 지금 Lv1~9 방탄 조끼는 검은 후드티 위에 어두운 올리브 조끼라 후드티 한 벌처럼 보입니다(후드티는 그대로 두고 조끼를 밝게 해서 구분)(레벨 올려도 모습이 안 바뀌어 보임). Lv20 군용 강화복은 단계 전용 헬멧이 없어 Lv10 검은 헬멧을 쓰고, Lv40 블랙선 전투복은 전체가 검정이라 어두운 바닥에서 윤곽이 묻힙니다. (블랙선 **몸**은 군용 강화복 그림에서 색만 바꿔 만든 것이라 그림 없이 제가 색 대비를 올립니다 — 헬멧만 그림이 필요)

---

## 80. 방탄 조끼(Lv1~9) 몸 다시 그리기 · 후드티는 그대로(검정) + 조끼를 밝고 크게 (v2.1.6 예정)
🔧 도구: `tools/art/tool.js` (이름은 기존과 같게 **player_vest** · player_vest_long … ) · 🔢 **원본 시트와 같은 칸 수** (`idle 4, walk 8, hit 2, death 5` — 무기 든 몸은 그림마다 다름)
💾 처리: 기존 `assets/player_vest*.png` 를 같은 이름으로 교체 (제가 합니다). **몸·머리·가방·후드티(검정)는 그대로, 조끼만 바뀝니다.** (맨몸일 때와 같은 후드티라 조끼를 입어도 옷이 달라 보이지 않음)

### 80-1 ★ · 맨손 몸 1장 · 📐 **16:9** · 🔧 **player_vest**
📎 같이 첨부할 그림 (이 순서로 2장):
 1. [`armor_vest_current_magenta.png`](refs/armor_vest_current_magenta.png) — **지금 조끼 몸 시트** (칸 위치 · 동작 그대로 따라 그리게 함)
 2. [`icons_gear_existing.png`](refs/icons_gear_existing.png) — 맨 왼쪽 **올리브 조끼 아이콘**(주머니 · 지퍼)을 따라 그리게 함
```
Redraw the first attached sprite sheet exactly: keep the same character, the same number of rows and frames in each row, the same poses and the same frame positions. Keep the same face, the same short dark hair, the same bare head, the same backpack, the same black pants and shoes, and keep the same dark charcoal hoodie underneath exactly as it is (do NOT lighten the hoodie). Change ONLY the vest worn over the hoodie: make it much BRIGHTER and bigger so it stands out clearly against the dark hoodie: a worn but fairly bright olive-green utility ballistic vest (a lighter, more saturated olive than the current dull dark one, like the olive vest in the second attached image) with a front zipper, two large chest pockets, a lower pouch on each side, thick shoulder straps, scuffs and faded patches, a thin pale-orange reinforcement cord edge around the armholes and the bottom hem, and light khaki-colored straps and buckles. The vest should cover most of the torso so it reads as the main shape of the upper body. Keep his head bare (no helmet, no mask) and his hands empty and raised forward at chest height as in the first sheet. Same detailed dark pixel art style, desaturated colors with warm orange highlights, isometric 3/4 top-down view, all facing the same way as in the attached sheet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
✅ 확인할 것: 후드티는 **지금처럼 검정 그대로**, 조끼는 **밝은 올리브색으로 가슴이 크게** 보이는지 (후드티가 회색이 되면 다시 생성) / 칸 수·자세가 원본과 같은지 / 얼굴·머리가 그대로인지.

### 80-2 · 무기 든 몸 11장 (80-1 이 통과한 뒤에) · 📐 **16:9** · 🔧 player_vest_long · _pistol · _smg · _shotgun · _lmg · _heavy · _blade · _back · _blaster · _f20 · _ox20
📎 같이 첨부할 그림 (이 순서로 2장 · **장마다 새 대화**):
 1. 80-1 에서 **마음에 든 결과 그림**
 2. 그 무기의 기존 시트 (폴더 [`armor_vest_weapons/`](refs/armor_vest_weapons/) — 이름이 무기와 같음)
    [long](refs/armor_vest_weapons/player_vest_long_magenta.png) · [pistol](refs/armor_vest_weapons/player_vest_pistol_magenta.png) · [smg](refs/armor_vest_weapons/player_vest_smg_magenta.png) · [shotgun](refs/armor_vest_weapons/player_vest_shotgun_magenta.png) · [lmg](refs/armor_vest_weapons/player_vest_lmg_magenta.png) · [heavy](refs/armor_vest_weapons/player_vest_heavy_magenta.png) · [blade](refs/armor_vest_weapons/player_vest_blade_magenta.png) · [back](refs/armor_vest_weapons/player_vest_back_magenta.png) · [blaster](refs/armor_vest_weapons/player_vest_blaster_magenta.png) · [f20](refs/armor_vest_weapons/player_vest_f20_magenta.png) · [ox20](refs/armor_vest_weapons/player_vest_ox20_magenta.png)
```
Redraw the SECOND attached sprite sheet exactly: keep the same character, the same number of rows and frames in each row, the same poses, the same weapon in his hands and the same frame positions. Only change the vest so that it matches the vest of the character in the FIRST attached image exactly: the same brighter, bigger olive-green utility ballistic vest with front zipper, large chest pockets, side pouches, light khaki straps and buckles and a pale-orange cord edge. Keep the dark charcoal hoodie underneath exactly as it is in the second sheet (do NOT lighten it). Keep his head bare (no helmet, no mask) with the same face and hair as in the second sheet, and keep the weapon exactly as drawn. Same detailed dark pixel art style, desaturated colors with warm orange highlights, isometric 3/4 top-down view, all facing the same way as in the second sheet. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
> 💡 11장이 부담되면 **자주 쓰는 것부터**: long(장총) · pistol(권총) · smg(기관단총) · shotgun · back(위로 겨눌 때). 나머지는 기존 그림이 남아 있어서(조끼가 어두운 채로) 나중에 올려도 됩니다. 단, 총 바꿀 때 옷 색이 바뀌어 보이는 게 거슬리면 한 번에 하는 게 낫습니다.

---

## 81. 단계 헬멧 보강 · Lv20 군용 전투 헬멧 신규 + 블랙선 바이저 다시 · 📐 **16:9** · `helmets3.png` (1×2)
📎 같이 첨부할 그림 (이 순서로 3장):
 1. [`helmets_existing.png`](refs/helmets_existing.png) — 기존 헬멧 4종 (크기 · 각도 · 화풍 기준)
 2. [`helmets2_existing.png`](refs/helmets2_existing.png) — 단계 헬멧 3종 (맨 가운데가 지금 **블랙선 바이저**)
 3. [`armor_military_current_magenta.png`](refs/armor_military_current_magenta.png) — 이 헬멧을 쓸 **군용 강화복**(올리브 · 갈색 · 주황 포인트)
```
Match the art style of the attached images (the first two images show the existing helmets in this game: use exactly the same size, angle and pixel style; the third image shows the olive-green military combat armor that helmet 1 will be worn with). Create ONE image showing exactly 2 separate helmets in a single horizontal row with wide empty space between them. Order from left to right: 1. a heavy military combat helmet clearly more advanced than the simple olive ballistic helmet in the first image: a dark olive-drab shell with a reinforced ridge on top, steel-gray armored ear and cheek guards, a small flip-up night-vision monocular mounted on the front with a dull green lens, a short rail on each side, and a thick olive chin strap with a buckle; 2. a sleek corporate mercenary helmet like the existing black visor helmet in the second image but with MORE CONTRAST so it does not disappear against a dark background: a gunmetal-gray matte shell with lighter steel-gray edge highlights, a smooth curved dark visor with a glowing amber-orange tint along its lower edge, a thin bright yellow stripe running over the top, and a small light-gray armored jaw guard. Helmets only: no heads, no faces, no people. Each helmet in isometric 3/4 view facing right, as if worn by a character looking right, all the same size. Chunky readable shapes. Detailed dark pixel art, gritty post-apocalyptic style. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no numbers, no labels, no shadow, no border. Do not use pink or magenta on the helmets.
```
✅ 확인할 것: ① 은 방탄모(맨 첫 헬멧)보다 **한눈에 더 튼튼해 보이는지** · ② 는 **검정이 아니라 회색(건메탈)** 이라 어두운 바닥에서도 윤곽이 보이는지.
💾 등록은 제가: ① `milHelm` 「군용 전투 헬멧」 Lv20 신규 등록(군용 강화복 단계 짝 · 드랍 · 상점 · 도감) · ② 블랙선 바이저 그림 교체.
