# 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

(절 번호는 `docs/GEMINI_PROMPTS.md` 의 목차와 같습니다. 공통 규칙은 그쪽 「0. 시작 전에」)

> **첨부 그림**: 절마다 `📎 같이 첨부할 그림` 링크가 있습니다. 파일은 `docs/prompts/refs/` 에 모아 뒀고, GitHub 에서 파일을 열어 **Download(다운로드)** 하면 됩니다. 폰이면 그림을 길게 눌러 저장하세요.

---

---

> **지금 만들 것은 81 하나뿐입니다** (헬멧 2종 1장). 조끼(80)는 그림 없이 색 보정으로 끝냈어요.
>
> **왜 81?** Lv20 군용 강화복은 단계 전용 헬멧이 없어 Lv10 검은 헬멧을 쓰고, Lv40 블랙선 바이저는 검은 몸 위에서 윤곽이 묻힙니다. (블랙선 **몸**은 군용 강화복 그림에서 색만 바꾼 것이라 그림 없이 제가 색 대비를 올립니다)

---

## 80. 방탄 조끼(Lv1~9) — ✅ 그림 필요 없음 (v2.1.6 · 제가 색 보정으로 처리)
올리브 조끼 부분만 밝게 바꿔 12장 모두 적용했습니다 (후드티·피부·가방은 그대로). 도구: `tools/art/recolor_vest.py`. 게임에서 보시고 더 밝게/덜 밝게 말씀해 주세요.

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
