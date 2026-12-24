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
3. Steamworks SDK 연결: **업적은 코드 완료(v2.1.0)** — 앱 ID 후 등록만 (`docs/STEAM_ACHIEVEMENTS.md`) · 클라우드는 자동 클라우드 설정만 (아래)
4. 한국 등급: 구글 플레이 등급을 스팀판에도 쓰는 쪽이 유력 → 게임위에 확인 (`docs/PATCH_ROADMAP.md`)
5. AI 사용 공개 문구: 준비됨 (`docs/steam/STORE_TEXT.md`)

## 수익 계획
**(2026-12-23 방향)** 스팀판은 **만 원 이하 유료**가 목표. 정확한 값은 출시 전에 정함. 능력치에 영향을 주는 것은 팔지 않음. 외형(스킨)은 잠가 두었고 스팀에서 팔지는 나중에 정함 · 광고 보상형은 쓰지 않음 (MONEY 스위치는 꺼진 채).
- 웹 · 앱은 지금 전부 무료 → 스팀 상점 페이지를 열 때 앞부분만 무료 체험으로. 하던 사람의 저장은 지우지 않음
- (지난 결정 · v2.0.71: 본편 무료 + 외형 판매만 → 위 방향으로 바뀜)

## 윈도우에서 새로 받을 때 (처음부터)
```
cd C:\Dev
git clone https://github.com/kimguard111-ai/NEW-GAME.git city-of-ruins
cd city-of-ruins
git checkout claude/hangang-test
cd desktop
npm install
npm start            # 게임 창이 뜨면 정상
npm run dist         # (관리자 PowerShell) desktop\dist\win-unpacked 에 exe 생성
```
- `npm install` 뒤 `Electron failed to install correctly` 가 나오면: 받아 둔 압축 파일을 직접 풀기
  ```
  $z = (Get-ChildItem -Recurse "$env:LOCALAPPDATA\electron\Cache" -Filter "electron-v33.4.11-win32-x64.zip" | Select-Object -First 1).FullName
  Expand-Archive -Force $z node_modules\electron\dist
  Set-Content -NoNewline -Path node_modules\electron\path.txt -Value "electron.exe"
  ```
  (원인: 아주 최신 Node.js 와 압축 해제 도구가 안 맞음. Node.js 22 LTS 를 쓰면 보통 생기지 않음)
- `npm run dist` 가 `Cannot create symbolic link` 로 실패하면 **관리자 권한 PowerShell** 로 실행 (또는 윈도우 설정 → 개발자 모드 켜기)
- 앱 서명 키 파일(`*.keystore`, `*.jks`, `signing-key-info.txt`)은 저장소에 올리지 않음 → 코드 폴더 밖(`C:\Dev\keys`)에 따로 보관

## 더블클릭으로 실행 (PowerShell 없이)
- `run-game.bat` : 더블클릭 → 처음엔 패키지 설치 후 게임 창 실행 (Electron 설치 오류도 자동 복구)
- `update.bat` : 더블클릭 → 최신 코드 받기 (끝나면 run-game.bat 실행)
- `build-exe.bat` : **오른쪽 클릭 → 관리자 권한으로 실행** → `desktop\dist\win-unpacked` 에 exe 생성 (그 안의 exe 는 더블클릭만으로 실행됨)
- `run-game-test.bat` : **테스트판** 실행 (만렙 테스트 계정 버튼 · 인천 편 열림 · 저장은 진짜와 따로)

## 클라우드 세이브 (Steam 자동 클라우드)
- PC 앱은 세이브를 사용자 데이터 폴더의 `saves.json` 한 파일로 저장합니다 (Windows: `%APPDATA%/City of Ruins - Extraction/saves.json` — Electron 은 `productName` 을 폴더 이름으로 씀 · 설치판에서 한 번 확인).
- Steamworks → 앱 관리 → 클라우드 → **자동 클라우드** 에서 루트 `WinAppDataRoaming` · 하위 경로 `City of Ruins - Extraction` · 패턴 `saves.json` 한 줄을 추가하면 코드 없이 동기화됩니다.
- `productName` 을 바꾸면 폴더 이름도 바뀌므로 출시 전에 이름을 확정하세요.
