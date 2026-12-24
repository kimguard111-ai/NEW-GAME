# Gemini 프롬프트 (v1.19) — 아트 종류별 한 번에 복붙

**프롬프트 1개 = 그림 1장 = 가공 1번.** 회색 상자를 통째로 복사해 Gemini에 붙여넣으세요.
그림이 없는 것은 지금의 코드 그림을 그대로 쓰고, 등록한 것부터 하나씩 바뀝니다. 한꺼번에 다 만들 필요 없습니다.

---

> **정리 (v2.0.92)**: 길어진 문서를 4개 파일로 나눴습니다. 절 번호는 그대로이고, 이 문서는 **공통 규칙 · 만드는 순서 · 목차**만 둡니다.

> **작업 흐름 (앞으로 이렇게)**
> 1. **프롬프트** — 새 그림이 필요하면 프롬프트를 써서 `prompts/04_new_pending.md` 에 넣음 (목차 상태 = ⏳ 만들어 올릴 차례)
> 2. **지금 만들 것** — 사용자는 `04_new_pending.md` 한 파일만 보고 순서대로 Gemini 로 만듦
> 3. **올리기** — 완성한 그림을 GitHub `art_raw/new/` 에 올림 (파일 이름은 절에 적힌 이름)
> 4. **정리** — 등록이 끝나면 그 절을 `04_new_pending.md` 에서 `01_characters` / `02_world` 로 옮기고, 목차 상태를 ✅ 반영됨 으로 바꾸고, 원본은 `art_raw/done/` 으로 옮김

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

## 목차 (절 번호 → 어느 파일)

| 파일 | 내용 |
|---|---|
| [`prompts/01_characters.md`](prompts/01_characters.md) | 캐릭터 · 적 · 동료 · 무기 · 방어구 · 외형 · 절 1~7,9,11,20~24,33,34,52,53,56,57 |
| [`prompts/02_world.md`](prompts/02_world.md) | 소품 · 건물 · 바닥 · 칸막이 · 지역 특색 · 던전 · 절 8,10,12~19,25~32,35~51,54,55,63~67 |
| [`prompts/03_incheon_deferred.md`](prompts/03_incheon_deferred.md) | 인천 편 (출시 후 천천히 · 파트2 잠금 중) · 절 58~62 |
| [`prompts/04_new_pending.md`](prompts/04_new_pending.md) | 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록) · 절 68~72 |
| [`prompts/05_sfx_pending.md`](prompts/05_sfx_pending.md) | **효과음** 50종 (맞는 소리 · 발소리 · 줍기 · 적 · 창) · 절 S01~S50 · 올릴 곳 `sound_raw/new/` |

| 절 | 내용 | 상태 | 파일 |
|---|---|---|---|
| 1 | 1. 플레이어 기본 몸 | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 2 | 2. 무기 9종 (1장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 3 | 3. 자주 보는 적 (적마다 1장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 4 | 4. 플레이어 방어구 몸 (4장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 5 | 5. 헬멧 4종 (1장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 6 | 6. 캠프 NPC (NPC마다 1장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 7 | 7. 후반 적 (적마다 1장) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 8 | 8. 랜드마크 (건물마다 1장) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 9 | 9. 보스 전용 그림 (선택) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 10 | 10. 타이틀 키아트 (1장) · 가공 없음 · **가로 16:9** | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 11 | 11. 무기를 든 플레이어 몸 (v1.7.7) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 12 | 12. 소품 · 맵 꾸미기 (v1.18) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 13 | 13. 건물 외벽 · 옥상 질감 (v1.19) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 14 | 14. 건물 내부 꾸미기 (v1.25) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 15 | 15. 외벽 다양화 (v1.31.1) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 16 | 16. 바닥 · 터렛 · 남은 것 (v1.31.2) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 17 | 17. 아이콘 (v1.35.1) · 한 장에 여러 개 (격자) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 18 | 18. 외벽 다시 (세로 3:5) · 한 장에 3개 (v1.35.1) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 19 | 19. 간판 (v1.46) · 글자 없는 간판 판 → 글자는 게임이 씀 | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 20 | 20. 동료 · 캠프 사람들 · 캠프 꾸미기 (v1.49.1) — ✅ v1.49.3 반영 | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 21 | 21. 총마다 다른 몸 그림 (v1.49.2) — 산탄총부터 · ✅ 산탄총 5종 v1.49.12 | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 22 | 22. 총기 부품 아이콘 (v1.50) · 한 장에 여러 개 (격자) — ✅ v1.49.12 반영 | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 23 | 23. 등 모습 몸 (위로 겨눌 때) (v1.50.2) — ✅ v1.50.4 5종 완성 | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 24 | 24. 신화 무기 3종 (v1.53) — 게임에는 들어가 있음 · **그림이 오면 드랍을 켬** (`MYTH_LIVE`) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 25 | 25. 서울 거리 2 — 탈것 · 거리 시설 (v1.56, 2단계) · 한 장에 9개 (3×3) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 26 | 26. 지역마다 다른 건물 외벽 (v1.56, 3단계) · 한 장에 3개 (18절과 같은 방식) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 27 | 27. 옥상 질감 2 (v1.56, 3단계) · `tex_roof2.png` · 3개 (13-2와 같은 방식) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 28 | 28~32. 서울다움 추가 (v1.56 · 사용량 쉬는 동안 만들 그림) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 33 | 33. 기관단총 든 몸 (v1.57) ★ — 1장에서 처음 받는 총 | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 34 | 34. 기관총 든 몸 (v1.60) — LM-49 기관총 (후반 무기) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 35 | 35~38. 완성도 아트 (v1.70 점검 · 출시 전) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 40 | 40~43. 연구소 · 캠프 시설 · 캠프 바닥 (v1.76 점검) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 44 | 44. 스카이타워 (v1.78 · 두 번째 도전 던전) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 45 | 45. 도전 던전 출입구 4종 · `props_dunexit.png` (2×2) | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 46 | 46~50. 완성도 아트 2차 (v1.82 점검) — ✅ v1.83 9장 모두 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 51 | 51. v2.0 한강 다리 (Lv30~34 · 7장) — 🔒 지금은 잠겨 있음 · ✅ v1.98.7 51-1~51-5 반영 ( | 🔒 잠금 중 | [`02_world.md`](prompts/02_world.md) |
| 52 | 52. v2.0 장비 단계 — 몸은 색 바꾸기 (✅ 자동) · **단계마다 헬멧 + 아이콘 1장만** | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 53 | 53. 어설트 「배수 펌프장 탈환전」 거점 보스 (v1.98.23 · v2.0 과 같이 열림) | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 54 | 54. 지역마다 특색 소품 (v2.0.10 후속) · 한 장에 9개 (3×3) · 6장 | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 55 | 55. 연구소 · 스카이타워 · 한강 특색 소품 (v2.0.11 후속) · 한 장에 9개 (3×3) · 3장 | 옛 절 (대부분 반영됨) | [`02_world.md`](prompts/02_world.md) |
| 56 | 56. 외형(스킨) 세트 1차 — 머리 장식 9종 · `heads_cosmetic.png` (v2.0.30 후속 · 한 장에  | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 57 | 57. 지역별 감염자 외형 변종 (v2.0.33 후속) · 6장 · 성능은 그대로, 겉모습만 | 옛 절 (대부분 반영됨) | [`01_characters.md`](prompts/01_characters.md) |
| 58 | 58. 인천 편 콘셉트 아트 (분위기 기준 그림) · v3.0 준비 · 5장 | ⏸ 보류 (출시 후) | [`03_incheon_deferred.md`](prompts/03_incheon_deferred.md) |
| 59 | 59. 인천 편 랜드마크 4장 (설계서 단계 1) · 정사각형 | ⏸ 보류 (출시 후) | [`03_incheon_deferred.md`](prompts/03_incheon_deferred.md) |
| 60 | 60. 남동공단 · 소래포구 지역 소품 9종 · `props_namdong.png` (3×3) · 54절과 같은 방식 | ⏸ 보류 (출시 후) | [`03_incheon_deferred.md`](prompts/03_incheon_deferred.md) |
| 61 | 61. 남동공단 · 소래포구 질감 3장 (외벽 · 바닥 · 옥상) · v3.0 · 59·60절 다음 | ⏸ 보류 (출시 후) | [`03_incheon_deferred.md`](prompts/03_incheon_deferred.md) |
| 62 | 62. 차이나타운 그림 4장 (랜드마크 · 소품 · 외벽 · 바닥/옥상) · v3.0 · 61절과 같은 방식 | ⏸ 보류 (출시 후) | [`03_incheon_deferred.md`](prompts/03_incheon_deferred.md) |
| 63 | 63. 서울 첫인상 패키지 (최종 정리 · 63·64절을 이걸로 대체) · 아트 10장 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 64 | 64. 건물 안 칸막이 그림 (v2.0.71 · 얇은 칸막이용) · 3종 · `tex_partition.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 65 | 65. 가게 안 소품 · 종류별 전용 소품 18종 · 2장 (3×3 × 2) · v2.0.78 예정 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 66 | 66. 전 맵 공통 소품 · 길거리 18종 · 2장 (3×3 × 2) · `props_common1.png` `props_co | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 67 | 67. 바닥 얼룩 · 흔적 데칼 9종 · `decals_common.png` (3×3) | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 68 | 68. 간판 판 변형 · 빈 판 14종 (글자는 코드가 씀) · 3장 · v2.0.92 예정 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 69 | 69. 현수막 · 포스터 · 전단지 빈 판 · `banner_blank.png` (3×3 · v2.0.92 예정) | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 70 | 70. 전투 이펙트 확장 · 2장 (3×3) · `vfx_2.png` · `vfx_3.png` · v2.0.92 예정 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 71 | 71. 문 · 창문 · 셔터 변형 · `facade_parts.png` (3×3 · v2.0.93 예정) | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 72 | 72. 스토어 키 아트 · 캡슐 · `key_art.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 73 | 73. 쉘터(시청역 지하 벙커) 전용 그림 · 소품 · 칸막이 · 바닥 흔적 · 4장 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 74 | 74. 바닥에 놓인 드랍 9종 · `drops_ground.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 75 | 75. 남동공단 간판 빈 판 · 2장 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 76 | 76. 무너진 무역센터 다시 그리기 · `coex.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 77 | 77. 위험 건물 내부 바닥 6종 · `tex_dg_floor.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 78 | 78. 남은 UI 아이콘 6종 · `icons_ui4.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 79 | 79. Steam 업적 아이콘 18종 · 3장 · `ach_1~3.png` | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 80 | 80. 방탄 조끼(Lv1~9) 몸 — 그림 없이 색 보정으로 해결 (v2.1.6) | ✅ 반영됨 | [`04_new_pending.md`](prompts/04_new_pending.md) |
| 81 | 81. 단계 헬멧 보강 · Lv20 군용 전투 헬멧 + 블랙선 바이저 · `helmets3.png` — ✅ v2.1.9 반영 | ✅ 반영됨 | [`01_characters.md`](prompts/01_characters.md) |
| 82 | 82. 전투 이펙트 9종 · `vfx_3.png` (3×3) — ✅ v2.1.19 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 83 | 83. 보스 체력바 틀 + 보스 배지 · `boss_ui.png` — ✅ v2.1.19 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 84 | 84. 캠프 NPC 초상화 6장 · `portraits.png` — ✅ v2.1.19 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 85 | 85. 타이틀 키아트 새로 (새 장비) · `key_art_new.png` — ✅ v2.1.19 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 86 | 86. 날씨 · 공기 오버레이 3종 (비 · 안개 · 먼지) · 검정 배경 — ✅ v2.1.19 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 87 | 87. 가게 소품 C · 편의점 · 약국 · 은행 · 파출소 · `props_shop3.png` — ✅ v2.1.21 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 88 | 88. 가게 소품 D · 미용실 · 세탁소 · 카페 · `props_shop4.png` — ✅ v2.1.21 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 89 | 89. 가게 소품 E · 전자상가 · 서점 · 병원 · 노래방 · 학원 · `props_shop5.png` — ✅ v2.1.21 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 90 | 90. 먹을거리 · 마실거리 아이콘 8종 · `icons_food.png` — ✅ v2.1.25 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 91 | 91. 식사 효과 음식 아이콘 5종 · `icons_food2.png` — ✅ v2.1.25 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 92 | 92. 장 표지 일러스트 9장 · `ch_1~9.png` — ✅ v2.1.30 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 93 | 93. 출격 지역 카드 8장 · `map_cards.png` — ✅ v2.1.30 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 94 | 94. 실내 바닥 잡동사니 9종 · `dc_floor2.png` — ✅ v2.1.29 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 95 | 95. 실내 작은 소품 9종 · `props_shop6.png` — ✅ v2.1.29 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 96 | 96. 실내 벽 장식 9종 · `wall_decor.png` — ✅ v2.1.29 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 97 | 97. 캠프 식당 소품 9종 · `props_kitchen.png` — ✅ v2.1.29 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 98 | 98. 로딩 · 이동 화면 배경 3장 · `bg_load1~3.png` — ✅ v2.1.30 반영 | ✅ 반영됨 | [`02_world.md`](prompts/02_world.md) |
| 99 | 99. UI 패널 · 틀 세트 · `ui_panels.png` | ✅ v2.1.36 | [`02_world.md`](prompts/02_world.md) |
| 100 | 100. UI 버튼 · 막대 틀 · `ui_buttons.png` | ✅ v2.1.36 | [`02_world.md`](prompts/02_world.md) |
| 101 | 101. UI 슬롯 · 희귀도 틀 · `ui_slots.png` | ✅ v2.1.36 | [`02_world.md`](prompts/02_world.md) |
| 102 | 102. 시작 화면 키 아트 v2 가로 · `title2.png` | ✅ v2.1.36 | [`02_world.md`](prompts/02_world.md) |
| 103 | 103. 시작 화면 키 아트 v2 세로 · `title2_tall.png` | ✅ v2.1.36 | [`02_world.md`](prompts/02_world.md) |
| 104 | 104. NPC 표정 세트 A · `npc_expr_a.png` — ❌ 취소 (필요 없음) | ❌ 취소 | — |
| 105 | 105. NPC 표정 세트 B · `npc_expr_b.png` — ❌ 취소 (필요 없음) | ❌ 취소 | — |
| 106 | 106. 스팀 상점 스크린샷용 장면 5컷 · `shot_1~5.png` | ✅ 받음 (art_raw/done/steam/shots) | [`02_world.md`](prompts/02_world.md) |
| 107 | 107. 예고편용 컷 10장 · `trailer_1~10.png` | ⏸ 보류 (프롬프트 삭제 · 받은 2~6번은 보관) | — |
| 108 | 108. 플레이어 새 디자인 (일러스트 속 주인공 · 2×5 돌려 보기) · `player_design.png` | ⏸ 보류 (플레이어 캐릭터 작업 — 프롬프트 삭제) | — |
| 109 | 109. 플레이어 몸 기본형 (무기 없음 · 2×5) · `player_body.png` | ⏸ 보류 (플레이어 캐릭터 작업 — 프롬프트 삭제 · 받은 그림은 art_raw/done/player 보관) | — |
| 110 | 110. 플레이어 옆모습 걷기 시험 (1×6) · `player_walk_side.png` | ⏸ 보류 (플레이어 캐릭터 작업 — 프롬프트 삭제 · 받은 그림은 art_raw/done/player 보관) | — |
| 111 | 111. 플레이어 걷기 나머지 4방향 (정면 · 앞 대각 · 뒤 대각 · 뒤) · `player_walk_*.png` | ⏸ 보류 (플레이어 캐릭터 작업 — 프롬프트 삭제 · 받은 그림은 art_raw/done/player 보관) | — |
| 112 | 112. 새 스킬 3종 아이콘 · 효과 · `skills3_icons.png` · `skills3_vfx.png` | ✅ v2.1.65 | [`02_world.md`](prompts/02_world.md) |
| 113 | 113. 새 무기 10종 (2×5) · `weapons_new10.png` | 받음 (2026-12-19) · 적용 보류 | [`04_new_pending.md`](prompts/04_new_pending.md) |
| 114 | 114. 세력별 새 적 6종 · `enemy_*.png` | ✅ v2.1.51 | [`02_world.md`](prompts/02_world.md) |
| 115 | 115. 세력 표식 9종 · `faction_marks.png` | ✅ v2.1.52 | [`02_world.md`](prompts/02_world.md) |
| 116 | 116. 세력 구역 소품 9종 · `faction_props.png` | ✅ v2.1.52 | [`02_world.md`](prompts/02_world.md) |
| 117 | 117. 가방 아이콘 4종 (1×4) · `bags4.png` | ✅ v2.1.65 | [`02_world.md`](prompts/02_world.md) |
| 118 | 118. 헬멧 뒷모습 8종 (4×2) · `helmets_back8.png` | ✅ v2.1.59 → 120으로 교체 | [`02_world.md`](prompts/02_world.md) |
| 119 | 119. 헬멧 옆모습(오른쪽 3/4) 8종 (4×2) · `helmets_side8.png` | ✅ v2.1.62 | [`02_world.md`](prompts/02_world.md) |
| 120 | 120. 헬멧 뒷모습 대각(뒤 3/4) 8종 (4×2) · `helmets_back34.png` | ✅ v2.1.60 | [`02_world.md`](prompts/02_world.md) |
| 121 | 121. 전술 헬멧 새로 · 앞 · 옆 · 뒤 (1×3) · `helmet_tac3.png` | ✅ v2.1.64 | [`02_world.md`](prompts/02_world.md) |
| 122 | 122. 프롤로그 일러스트 5장 · `prol_1~5.png` | ✅ v2.1.67 | [`02_world.md`](prompts/02_world.md) |
| 123 | 123. 근접 타격 이펙트 8종 (도끼 · 블레이드) (2×4) · `melee_vfx8.png` | ✅ v2.1.82 | [`02_world.md`](prompts/02_world.md) |
| 124 | 124. 착용 모습 빈칸: 조끼+산탄총 · 전술+도끼 · 근접 뒷모습 5종 · `player_*` | ✅ v2.1.82 · 124-3 v2.1.83 | [`02_world.md`](prompts/02_world.md) |
| 125 | 125. 고렙 새 총 (2×3) · `weapons_new6.png` | ✅ v2.1.131 (저격총은 사용자 요청으로 뺌) | [`04_new_pending.md`](prompts/04_new_pending.md) |
| S01~S50 | 효과음 50종 (1차 S01~S20 먼저) · `*.wav` | ⏳ 대기 | [`05_sfx_pending.md`](prompts/05_sfx_pending.md) |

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
