# 스팀(PC) 출시 준비

## 구조
- `desktop/` = Electron 껍데기. 웹 게임(`index.html · js · css · assets`)을 `desktop/app/` 로 복사해서 `app://game/` 주소로 엶 (저장소 주소가 늘 같음)
- `js/desktop.js` = 앱 안에서만 동작: 세이브(`seoul2049-*`)를 `userData/saves.json` 에도 복사 · 브라우저 저장소가 비면 파일에서 되살림. 웹·폰에서는 아무 일도 안 함
- F11 = 전체 화면 토글 · 창 기본 1280×720 · 메뉴 막대 없음 · 외부 링크는 기본 브라우저로

## 내 컴퓨터(윈도우)에서 실행해 보기
```
cd desktop
npm install
npm start          # 게임 파일 복사 + 창 열기
npm run dist       # desktop/dist/win-unpacked/ 에 exe 폴더 생성 (스팀에 올리는 것)
```
※ 윈도우용 exe 는 윈도우 PC에서 빌드하는 게 가장 안전 (리눅스에서는 wine 필요)

## 남은 일 (사용자 · 스팀 쪽)
1. Steamworks 파트너 가입 + 앱 등록비 $100 + 세금 · 입금 정보
2. 스토어 페이지: 캡슐 이미지(여러 크기) · 스크린샷 5장↑ · 트레일러 · 설명 · 태그 — 출시 최소 2주 전 공개
3. Steamworks SDK 연결(업적 · 클라우드): 앱 ID 가 나온 뒤 `steamworks.js` 로 연결 (아직 안 함)
4. 한국 등급분류 필요 여부 확인 (스팀 배포 기준)

## 수익 계획
본편 무료 + 인천 확장 DLC(유료) + 외형 판매. 스팀판은 광고 보상형을 쓰지 않음 (MONEY 스위치는 꺼진 채)
