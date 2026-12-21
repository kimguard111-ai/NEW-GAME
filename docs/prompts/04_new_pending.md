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

## 124-3. 군용 강화복 + 도끼 (124 중 남은 것) · 📐 **16:9** · `player_military_heavy.png`

지금은 도끼가 작은 손도끼 모양. 이 한 장이 오면 방호 · 블랙선 · 처리반 도끼 그림은 같은 도구로 색만 바꿔 만듭니다.
📎 첨부 순서: ① [`ref_military_body.png`](refs/ref_military_body.png) (군용 강화복 차림) ② [`ref_axe_pose.png`](refs/ref_axe_pose.png) (도끼 · 자세)
```
Use the FIRST attached image as the exact reference for the character and his outfit (same face, same hair, same body, same clothes and armor, same backpack, same size, bare head). Use the SECOND attached image only as the reference for the weapon, the pose and the animation (copy the weapon's shape, color and size exactly, but NOT the clothes). Create ONE sprite sheet image of the character from the first image holding a big red fire axe with a long wooden handle in both hands, the axe exactly as long and as large as in the second image (a full-size fire axe, the handle almost as long as his legs, NOT a small hatchet), in a ready stance with the axe head raised near the right shoulder. The axe stays in his hands in every frame except the death frames. Rows: row 1: 4 frames of idle breathing in the ready stance; row 2: 6 frames of a walk cycle holding the axe ready; row 3: 4 frames of one big horizontal swing to the RIGHT: wind-up behind the shoulder, fast swing forward, follow-through, return to ready (no motion blur, no slash effect); row 4: 2 frames of getting hit and flinching backward while still holding the axe; row 5: 5 frames of a death animation, dropping the axe, falling down and lying on the ground. Keep the head and face steady and upright in every frame. Same size in every frame, all facing right, wide empty gaps between frames, feet of each row on the same line. Isometric 3/4 top-down view (camera about 35 degrees above). Detailed dark pixel art, desaturated colors with warm orange highlights. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No helmet, no shadow, no ground, no text, no numbers, no grid lines, no border. Do not use pink or magenta on the character.
```
