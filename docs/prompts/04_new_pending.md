# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 패치 A · D 용 새 그림 프롬프트 112~116 — 스킬 · 무기 · 세력별 적 · 표식 · 소품)


## 125. 새 총 6종 · 2×3 · 📐 **16:9** · `weapons_new6.png`

손에 든 모습은 **지금 있는 몸 그림을 빌려 쓰고 총 부분만 코드로 색을 바꿉니다** (2026-12-24 사용자 제안 · 시험 통과). 그래서 아이콘도 지금 총과 거의 같은 모양에 색만 뚜렷이 다르게 받습니다. 113번(10종)의 총 6종은 모양이 많이 달라 이것으로 대신합니다.
📎 같이 첨부할 그림: [`weapons_held_ref.png`](refs/weapons_held_ref.png) (위: 손에 든 모습 · 아래: 지금 총)

| 새 총 | 빌려 쓰는 몸 | 손에 든 총 색 |
|---|---|---|
| 리볼버 | 권총 | 은색 |
| 중형 권총 | 권총 | 모래색 |
| 중형 기관단총 | 기관단총 | 올리브 |
| 전투소총 | 돌격소총 | 앞 손잡이만 나무색 |
| 지정사수소총 | 돌격소총 | 모래색 |
| 쌍열 산탄총 | 산탄총 | 몸통 은색 |
```
Match the art style of the attached image exactly: same detailed dark pixel art, same thin black outlines, same level of detail, same worn-metal look. The attached image shows a character holding four guns (top) and the item art of those same four guns (bottom). Use it as the reference for style, scale and overall silhouette. Do not draw the character.

Create ONE image showing exactly 6 separate guns in a neat grid of 2 rows by 3 columns with wide empty space between them. Each new gun must keep almost the same overall outline, length and proportions as the attached gun named for it, so that it still looks right in the character's hands. Only the details and the colors change. Order from left to right, top row first:
1. REVOLVER, same size and outline as the attached pistol: a heavy double-action revolver, bare worn STEEL-SILVER metal, dark brown grip.
2. HEAVY PISTOL, same outline as the attached pistol but slightly thicker: a large semi-automatic pistol with a SAND-TAN slide and frame, black grip.
3. HEAVY SUBMACHINE GUN, same outline as the attached submachine gun: a chunky polymer submachine gun in dull OLIVE-GREEN with a black magazine.
4. BATTLE RIFLE, same outline as the attached rifle: black metal receiver, WARM BROWN WOODEN handguard and stock, slightly curved black magazine.
5. MARKSMAN RIFLE, same outline as the attached rifle with a slightly longer barrel: SAND-TAN body, black barrel, a short black scope on top.
6. DOUBLE-BARREL SHOTGUN, same length and outline as the attached shotgun: two side-by-side black barrels, worn STEEL-SILVER receiver, brown wooden stock and forend.

Every gun in pure side view, perfectly horizontal, stock or grip on the left and muzzle pointing to the RIGHT, centered in its own grid cell. Colors are muted, dusty and scratched, never bright. Chunky readable shapes that stay readable when small. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no brand marks, no character, no hands, no grid lines, no border, no shadow. Do not use pink or magenta on the guns.
```
(받으면 `art_raw/new/weapons_new6.png`)

## 113. 새 무기 10종 · 2×5 · 📐 **16:9** · `weapons_new10.png`

무기 종류를 늘립니다. 지금 무기 그림은 옆모습 한 장이라, 그림이 오면 **무기 아이콘과 손에 쥐는 그림을 둘 다** 이 한 장에서 만듭니다 (캐릭터 작업과 무관하게 넣을 수 있음).
📎 같이 첨부할 그림: [`weapons_existing.png`](refs/weapons_existing.png) (지금 무기 — 같은 화풍 · 크기 감) · [`icons_items.png`](refs/icons_items.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image showing exactly 10 separate weapons arranged in a neat 2 rows by 5 columns grid with wide empty space between them. Order from left to right, top row first: 1. a .357 revolver with a long barrel and wooden grip, 2. a heavy chrome-and-black hand cannon pistol, 3. a scoped semi-automatic marksman rifle with a wooden stock, 4. a compact bullpup assault rifle, 5. a Kalashnikov-style assault rifle with a curved magazine and wooden handguard; bottom row: 6. a sawed-off double-barrel shotgun, 7. a long machete with a taped handle, 8. a heavy iron crowbar, 9. a homemade crossbow with a loaded bolt and scrap-metal parts, 10. a bulky improvised flamethrower with a fuel tank on a strap. Every weapon in pure side view, horizontal, handle or stock on the left and muzzle or blade tip pointing to the RIGHT, centered in its own grid cell, all drawn at a consistent real-world scale. Chunky readable shapes with light edge highlights, readable even when small. Each weapon at about the same pixel length as the attached weapons. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/weapons_new10.png`)
