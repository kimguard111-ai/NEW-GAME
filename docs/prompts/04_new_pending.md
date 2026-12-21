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

## 123. 근접 타격 이펙트 8종 (도끼 · 블레이드) · 2×4 · 📐 **16:9** · `melee_vfx8.png`

지금 근접 공격 궤적은 코드로 그린 초승달이라 「코드 느낌」이 남아 있습니다 (v2.1.81에서 무기별 색 · 두께 · 박자는 맞춰 둠). 이 그림이 오면 휘두르기 · 마무리 일격 · 맞은 자리를 그림으로 바꿉니다. 게임에서 방향에 맞춰 돌리고 늘려 씁니다.
📎 같이 첨부할 그림: [`vfx1_existing.png`](refs/vfx1_existing.png) · [`vfx2_existing.png`](refs/vfx2_existing.png) (지금 전투 이펙트 — 같은 화풍 · 크기 감) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color per effect. Detailed dark pixel art, gritty post-apocalyptic Seoul. Create ONE image with a 2 rows by 4 columns grid of 8 separate melee attack effect sprites, each centered in its own equal cell with wide empty space between them, soft glowing edges, semi-transparent look, seen from a 3/4 top-down isometric camera so round shapes look like flattened ellipses. Every curved slash is drawn as an arc around an imaginary character standing to the LEFT of the arc, sweeping from bottom to top, with the leading tip at the top being the brightest and thickest and the tail at the bottom fading out. Row 1 (a heavy fire axe, warm white and orange): 1. a thick heavy crescent swing trail with motion-blur streaks and a few dust flecks and sparks along the outer edge; 2. a full 360-degree spinning slash ring, a thick swirling trail around an empty center, as a flattened ellipse; 3. a heavy ground impact burst with cracked concrete chunks, dust and a flat shockwave ring, as a flattened ellipse; 4. a hit effect: a small burst of orange sparks, metal chips and a bright flash. Row 2 (a high-frequency energy blade, white core with cyan glow): 5. a thin razor-sharp crescent slash trail with a bright white core, cyan glow and fine electric particles; 6. a straight piercing thrust: a long narrow horizontal beam of cyan light with a sharp pointed tip on the RIGHT and two faint afterimage streaks; 7. an X-shaped crossing double slash flash; 8. a hit effect: a small burst of cyan electric sparks and a bright flash. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground, no characters, no weapons. Do not use pink or magenta on the effects.
```
(받으면 `art_raw/new/melee_vfx8.png`)

## 124. 착용 모습 빈칸 메우기 (v2.1.80 전수 점검에서 남은 것) · 한 장에 하나 · 📐 **16:9**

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
### 124-3 · 군용 강화복 + 도끼 · `player_military_heavy.png`
지금은 도끼가 작은 손도끼 모양. 이 한 장이 오면 방호 · 블랙선 · 처리반 도끼 그림은 같은 도구로 색만 바꿔 만듭니다.
📎 첨부 순서: ① [`ref_military_body.png`](refs/ref_military_body.png) (군용 강화복 차림) ② [`ref_axe_pose.png`](refs/ref_axe_pose.png) (도끼 · 자세)
```
Use the FIRST attached image as the exact reference for the character and his outfit (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image only as the reference for the weapon, the pose and the animation (copy the weapon's shape, color and size exactly, but NOT the clothes). Create ONE sprite sheet image of the character from the first image holding a big red fire axe with a long wooden handle in both hands, the axe exactly as long and as large as in the second image (a full-size fire axe, the handle almost as long as his legs, NOT a small hatchet), in a ready stance with the axe head raised near the right shoulder. The axe stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a walk cycle holding the axe ready; row 3: 4 frames of one big horizontal swing to the RIGHT: wind-up behind the shoulder, fast swing forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the axe; row 5: 5 frames of a death animation, dropping the axe, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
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
