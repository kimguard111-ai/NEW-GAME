# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---


---

# (아래는 지금 진행 중인 플레이어 캐릭터 프롬프트 108~109)


## 108. 플레이어 캐릭터 새 디자인 · 일러스트 속 주인공 그대로 · 2×5 · 📐 **16:9** · `player_design.png`

지금 플레이어는 머리가 크고 얼굴이 둥글어 어려 보입니다 (약 4~4.5등신). 전환 그림 · 타이틀 일러스트에 나오는 **그 주인공(성인 · 약 7등신 · 올리브색 전술 배낭 · 어두운 야전 재킷 · 소총)**이 게임 속에서도 그대로 걸어 다니게 합니다. 이 시트는 **돌려 보기(턴어라운드) 확인 단계**입니다 — 느낌이 맞으면 방향별 서 있기 · 걷기 시트를 따로 주문합니다 (그 전에 96장을 새로 만들지는 않습니다).
📎 같이 첨부할 그림: [`illust_protagonist_ch1.png`](refs/illust_protagonist_ch1.png) · [`illust_protagonist_title.png`](refs/illust_protagonist_title.png) (**이 사람이 목표 — 얼굴 · 머리 · 배낭 · 옷 · 체형 모두**) · [`player_current_closeup.png`](refs/player_current_closeup.png) (지금 모습 — 크기와 시점 참고만, 비율은 따라 하지 말 것) · [`npc_existing.png`](refs/npc_existing.png) (게임 안 사람 크기 · 비율 참고) · 글자 없음
```
The first two attached images are illustrations of the game's protagonist: use that exact character as the design source (same face, short messy dark-brown hair, dark charcoal-olive field jacket with a small shoulder patch, olive-drab tactical backpack with a rolled sleeping mat on top and a water bottle on the side, utility belt with pouches, dark cargo trousers with knee pads, brown worn combat boots, black assault rifle). The third image shows the current in-game sprite (use it only for camera angle and pixel-art rendering style; do NOT copy its childlike proportions). The fourth image shows the in-game scale of adults. Create ONE image with a grid of 2 rows by 5 columns showing 10 separate full-body figures of this same character, each centered in its own equal cell with wide empty space between them, identical scale in every cell. Columns left to right are five facing directions: front (facing the camera), front three-quarter facing down-left, pure side view facing left, back three-quarter facing up-left, back (facing away). Row 1: standing relaxed ready pose, holding the rifle in both hands pointing down-left across the body (for the back views the rifle is held the same way, seen from behind). Row 2: the same five views in a mid-stride walking pose, the left leg forward, arms swinging slightly, rifle held the same way. Realistic ADULT proportions of about 7 heads tall: small head, long legs, broad shoulders, defined hands, mature weathered determined face with a little stubble, NOT chibi and NOT childlike. Keep the backpack clearly visible in every view because it is the main silhouette. Add one small bright orange accent on the character (a small orange patch on the shoulder and a strip of orange tape on the rifle stock) so the silhouette stays readable on beige and grey floors. Dark detailed pixel art matching the mood of the attached images, thick dark outline, readable at 120 pixels tall, the camera is slightly above (isometric three-quarter top-down view, about 35 degrees). Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_design.png` 로 올려 주세요.)
💾 다음 단계 (제가): ① 마음에 드는지 확인 → ② 방향별 서 있기 · 걷기 시트 프롬프트 작성 → ③ 몸과 총을 분리하는 구조(몸은 방향별, 총은 겨누는 방향으로 돌림)로 코드를 바꿔 시험 → ④ 느낌이 맞으면 방어구를 한 벌씩 추가.

## 109. 플레이어 몸 기본형 (무기 없음) · 2×5 · 📐 **16:9** · `player_body.png`

108 에서 고른 디자인 그대로, **무기만 뺀 몸**입니다. 무기는 따로 겨누는 방향으로 돌려 붙이므로 몸은 **빈 손으로 무기를 쥔 듯한 자세**여야 합니다. (가슴을 가리는 것이 없어야 방어구 모양이 보임)
📎 같이 첨부할 그림: **Gemini 가 108 로 만든 그 그림 (수염 없앤 버전) — 첨부 1번**(같은 대화에서 이어서 하면 가장 좋음) · [`illust_protagonist_ch1.png`](refs/illust_protagonist_ch1.png) · [`npc_existing.png`](refs/npc_existing.png) · 글자 없음
```
Use the character in the first attached image exactly as designed (same face, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots, small orange shoulder patch; clean-shaven face with no beard and no stubble), same pixel art style, same camera angle and same adult 7-head proportions. Redraw it WITHOUT any weapon and without anything held. Create ONE image with a grid of 2 rows by 5 columns showing 10 separate full-body figures, each centered in its own equal cell with wide empty space between them, identical scale in every cell, all feet standing on the same invisible baseline. Columns left to right are five facing directions: front (facing the camera), front three-quarter facing down-left, pure side view facing left, back three-quarter facing up-left, back (facing away). Row 1: standing ready pose, both forearms raised in front of the chest as if gripping an invisible rifle, hands loosely closed in fists at chest height, elbows bent, nothing in the hands, the torso and chest area clearly visible and not covered by arms. Row 2: standing relaxed pose, both arms hanging naturally at the sides, hands open, nothing in the hands. Keep the backpack clearly visible in every view. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall, the camera is slightly above (isometric three-quarter top-down view, about 35 degrees). Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow, no weapon. Do not use pink or magenta on the character. The face must stay clean-shaven with no beard and no stubble, exactly like the first attached image.
```
(받으면 `art_raw/new/player_body.png` 로 올려 주세요.)
💾 다음 단계 (제가): ① 서 있기 · 걷기 프레임 시트 프롬프트 ② 방어구 몸통 변형 시트 프롬프트 (같은 자세 · 실루엣이 다른 것) ③ 코드: 몸은 방향별 · 무기는 겨누는 방향으로 회전.

## 110. 플레이어 옆모습 걷기 시험 · 1×6 · 📐 **16:9** · `player_walk_side.png`

109 에서 받은 몸으로 **걷기 6프레임이 한 사람처럼 이어지는지** 시험합니다. 이게 되면 나머지 4방향도 같은 방법으로 뽑습니다.
📎 같이 첨부할 그림: **109 로 받은 그림 (같은 대화에서 이어서 하면 가장 좋음)** — 위 줄 셋째 칸(왼쪽을 보는 옆모습)이 기준
```
Use the character in the attached image exactly as designed, specifically the pure side view facing left in the top row (same face, clean-shaven, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots, small orange shoulder patch), same pixel art style, same adult 7-head proportions, same camera angle. Create ONE image with a single row of 6 separate full-body figures of this character in pure side view facing left, forming a smooth 6-frame walking cycle in this order: contact with the left leg forward, passing with the body slightly lowered, high point with the right leg lifting, contact with the right leg forward, passing with the body slightly lowered, high point with the left leg lifting. Both forearms stay raised in front of the chest as if gripping an invisible rifle, hands loosely closed, nothing in the hands, with only a small natural bob; the backpack stays attached and bounces slightly with the steps. No weapon. Every figure is exactly the same size and the same design, standing on the same invisible baseline, each centered in its own equal cell with wide empty space between figures, evenly spaced in one horizontal row. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_walk_side.png` 로 올려 주세요.)
💾 확인할 것: 6칸 모두 같은 옷 · 같은 크기 · 같은 발 높이인지 / 다리 움직임이 걷는 것처럼 이어지는지 / 배낭이 어긋나지 않는지.

## 111. 플레이어 걷기 나머지 4방향 · 각 1×6 · 📐 **16:9** · 4번 따로 뽑기

옆모습(110)이 합격해서 같은 방식으로 나머지 4방향을 뽑습니다. **방향마다 따로 한 번씩** 뽑아 주세요 (한 번에 4개를 요청하면 흐트러집니다).
📎 같이 첨부할 그림 (3장, 매번 같음): ① 109 몸 기본형 그림 ② **옆모습 걷기 결과** (`art_raw/done/player/walk_side/raw.png`) ③ 수염 없는 주인공 시트(기준 디자인)
주황 패치는 **일부러 뺐습니다** (방향마다 위치가 어긋나는 문제 방지).

### 111-1 · 정면 (카메라를 봄) · `player_walk_front.png`
```
Use the character in the attached images exactly as designed (same face, clean-shaven, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots; NO orange patch anywhere on the character), same pixel art style, same adult 7-head proportions, same camera angle, same size and same level of detail as the attached side-view walking sheet. Create ONE image with a single row of 6 separate full-body figures of this character, all in the view described next, forming a smooth 6-frame walking cycle in this order: contact with the left leg forward, passing with the body slightly lowered, high point with the right leg lifting, contact with the right leg forward, passing with the body slightly lowered, high point with the left leg lifting. VIEW: front view, the character walks toward the camera, facing the camera directly. Both forearms stay raised in front of the chest as if gripping an invisible rifle, hands loosely closed, nothing in the hands, with only a small natural bob; the backpack stays attached and bounces slightly with the steps. No weapon. Every figure is exactly the same size and the same design, standing on the same invisible baseline, each centered in its own equal cell with wide empty space between figures, evenly spaced in one horizontal row. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_walk_front.png` 로 올려 주세요.)

### 111-2 · 앞 대각 (왼쪽 아래를 봄) · `player_walk_f34.png`
```
Use the character in the attached images exactly as designed (same face, clean-shaven, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots; NO orange patch anywhere on the character), same pixel art style, same adult 7-head proportions, same camera angle, same size and same level of detail as the attached side-view walking sheet. Create ONE image with a single row of 6 separate full-body figures of this character, all in the view described next, forming a smooth 6-frame walking cycle in this order: contact with the left leg forward, passing with the body slightly lowered, high point with the right leg lifting, contact with the right leg forward, passing with the body slightly lowered, high point with the left leg lifting. VIEW: front three-quarter view, the character walks facing down-left (toward the lower-left of the image), same angle as the second figure of the first attached body sheet. Both forearms stay raised in front of the chest as if gripping an invisible rifle, hands loosely closed, nothing in the hands, with only a small natural bob; the backpack stays attached and bounces slightly with the steps. No weapon. Every figure is exactly the same size and the same design, standing on the same invisible baseline, each centered in its own equal cell with wide empty space between figures, evenly spaced in one horizontal row. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_walk_f34.png` 로 올려 주세요.)

### 111-3 · 뒤 대각 (왼쪽 위를 봄) · `player_walk_b34.png`
```
Use the character in the attached images exactly as designed (same face, clean-shaven, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots; NO orange patch anywhere on the character), same pixel art style, same adult 7-head proportions, same camera angle, same size and same level of detail as the attached side-view walking sheet. Create ONE image with a single row of 6 separate full-body figures of this character, all in the view described next, forming a smooth 6-frame walking cycle in this order: contact with the left leg forward, passing with the body slightly lowered, high point with the right leg lifting, contact with the right leg forward, passing with the body slightly lowered, high point with the left leg lifting. VIEW: back three-quarter view, the character walks facing up-left (away from the camera toward the upper-left of the image), same angle as the fourth figure of the first attached body sheet. Both forearms stay raised in front of the chest as if gripping an invisible rifle, hands loosely closed, nothing in the hands, with only a small natural bob; the backpack stays attached and bounces slightly with the steps. No weapon. Every figure is exactly the same size and the same design, standing on the same invisible baseline, each centered in its own equal cell with wide empty space between figures, evenly spaced in one horizontal row. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_walk_b34.png` 로 올려 주세요.)

### 111-4 · 뒤 (카메라에서 멀어짐) · `player_walk_back.png`
```
Use the character in the attached images exactly as designed (same face, clean-shaven, hair, olive field jacket, olive backpack with rolled mat and water bottle, utility belt with pouches, knee pads, brown boots; NO orange patch anywhere on the character), same pixel art style, same adult 7-head proportions, same camera angle, same size and same level of detail as the attached side-view walking sheet. Create ONE image with a single row of 6 separate full-body figures of this character, all in the view described next, forming a smooth 6-frame walking cycle in this order: contact with the left leg forward, passing with the body slightly lowered, high point with the right leg lifting, contact with the right leg forward, passing with the body slightly lowered, high point with the left leg lifting. VIEW: back view, the character walks away from the camera, seen from behind. Both forearms stay raised in front of the chest as if gripping an invisible rifle, hands loosely closed, nothing in the hands, with only a small natural bob; the backpack stays attached and bounces slightly with the steps. No weapon. Every figure is exactly the same size and the same design, standing on the same invisible baseline, each centered in its own equal cell with wide empty space between figures, evenly spaced in one horizontal row. Dark detailed pixel art, thick dark outline, readable at 120 pixels tall. Solid flat #FF00FF magenta background. Leave the bottom-right corner empty. No text, no letters, no numbers, no logos, no ground, no shadow. Do not use pink or magenta on the character.
```
(받으면 `art_raw/new/player_walk_back.png` 로 올려 주세요.)
