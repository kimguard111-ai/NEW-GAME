# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 패치 A · D 용 새 그림 프롬프트 112~116 — 스킬 · 무기 · 세력별 적 · 표식 · 소품)


## 125. 새 총 6종 · 2×3 · 📐 **16:9** · `weapons_new6.png`

손에 든 모습은 **지금 있는 몸 그림을 빌려 쓰고 총 부분만 코드로 색을 바꿉니다** (2026-12-24 사용자 제안 · 시험 통과). 아이콘은 길이와 색만 손에 든 모습과 맞추고 **모양은 과감하게 다르게** 받습니다 (첫 시안은 지금 총과 너무 비슷해서 사용자가 다시 요청). 113번(10종)의 총 6종은 모양이 많이 달라 이것으로 대신합니다.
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
Use the attached image ONLY as a reference for the art style: detailed dark pixel art, thin black outlines, worn metal, same level of detail. Do NOT copy the shapes of the attached guns. Do not draw the character.

Create ONE image showing exactly 6 separate guns in a neat grid of 2 rows by 3 columns. Every gun must have a clearly different, instantly recognizable silhouette, different from each other and different from the four guns in the attached image. These are guns kept alive for twenty years by survivors in the ruins of Seoul: repaired by hand, with cloth wraps, tape, welded plates and mismatched parts, but still believable and serious, not science fiction. Order from left to right, top row first:
1. REVOLVER: oversized hunting revolver with a very long, thick, square-sided barrel, a big fat cylinder, bare worn STEEL-SILVER metal, grip wrapped in dark brown leather strips.
2. HEAVY PISTOL: a big angular hand cannon with a tall wedge-shaped SAND-TAN slide, a chunky ported muzzle brake at the front, an extended magazine sticking out below the black grip.
3. HEAVY SUBMACHINE GUN: a short blocky box-shaped body in dull OLIVE-GREEN, a fat perforated barrel shroud, a long straight stick magazine in front of the trigger, a thin folding wire stock, a cloth strap wrapped around the body.
4. BATTLE RIFLE: a long old wooden rifle, WARM BROWN WOODEN full stock and thick wooden handguard, black metal, a strongly curved large magazine, a gas tube above the barrel, a tall front sight, no carry handle on top, tape around the stock.
5. MARKSMAN RIFLE: a very long slim rifle, SAND-TAN skeleton stock with a cheek pad, a large long black scope, a long heavy barrel with a muzzle brake, a folded bipod under the front, a short straight magazine, a torn camouflage cloth wrapped around the middle.
6. DOUBLE-BARREL SHOTGUN: two thick black barrels stacked one above the other so both are clearly visible from the side, a large engraved STEEL-SILVER receiver with two exposed hammers, a dark wooden stock with a row of red shells strapped to it. No pump handle.

Every gun in pure side view, perfectly horizontal, stock or grip on the left and muzzle pointing to the RIGHT. Each gun is completely inside its own grid cell with a wide empty margin on all sides; nothing touches or is cut off by the edge of the image. Colors are muted, dusty and scratched, never bright. Chunky readable shapes that stay readable when small. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no brand marks, no character, no hands, no grid lines, no border, no shadow. Do not use pink or magenta on the guns.
```
(받으면 `art_raw/new/weapons_new6.png`)

## 113. 새 무기 10종 · 2×5 · 📐 **16:9** · `weapons_new10.png`

무기 종류를 늘립니다. 지금 무기 그림은 옆모습 한 장이라, 그림이 오면 **무기 아이콘과 손에 쥐는 그림을 둘 다** 이 한 장에서 만듭니다 (캐릭터 작업과 무관하게 넣을 수 있음).
📎 같이 첨부할 그림: [`weapons_existing.png`](refs/weapons_existing.png) (지금 무기 — 같은 화풍 · 크기 감) · [`icons_items.png`](refs/icons_items.png) · 글자 없음
```
Match the art style of the attached images (use them only as style and scale references, do not copy their layout). Palette rules: dark desaturated grey-blue base, warm orange lamp highlights, at most ONE small accent color. Detailed dark pixel art, gritty post-apocalyptic Seoul, worn, dusty and abandoned. Create ONE image showing exactly 10 separate weapons arranged in a neat 2 rows by 5 columns grid with wide empty space between them. Order from left to right, top row first: 1. a .357 revolver with a long barrel and wooden grip, 2. a heavy chrome-and-black hand cannon pistol, 3. a scoped semi-automatic marksman rifle with a wooden stock, 4. a compact bullpup assault rifle, 5. a Kalashnikov-style assault rifle with a curved magazine and wooden handguard; bottom row: 6. a sawed-off double-barrel shotgun, 7. a long machete with a taped handle, 8. a heavy iron crowbar, 9. a homemade crossbow with a loaded bolt and scrap-metal parts, 10. a bulky improvised flamethrower with a fuel tank on a strap. Every weapon in pure side view, horizontal, handle or stock on the left and muzzle or blade tip pointing to the RIGHT, centered in its own grid cell, all drawn at a consistent real-world scale. Chunky readable shapes with light edge highlights, readable even when small. Each weapon at about the same pixel length as the attached weapons. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no grid lines, no border, no shadow, no ground. Do not use pink or magenta on the objects.
```
(받으면 `art_raw/new/weapons_new10.png`)
