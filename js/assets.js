// 아트 에셋 목록 (v0.6 아트 파이프라인)
// 1) Gemini로 만든 시트를 tools/sprite-tool.html 에서 가공
// 2) 결과 PNG를 assets/ 폴더에 넣고, 도구가 보여주는 한 줄을 아래 sprites 안에 붙여넣기
// 등록되지 않았거나 파일을 못 읽으면 기존 도형 그래픽을 그대로 사용합니다.
const ART = {
  dir: 'assets/',
  title: 'title2.png', titleTall: 'title2_tall.png', /* v2.1.35 키아트 v2 (가로 · 세로) — 이전: title.png */ /* v2.1.19 85절 새 키아트 (새 장비) · 예전 그림은 art_raw/done/title/title_v1.png */ // 타이틀 키아트 (예: 'title.png'). 없으면 코드로 그린 서울 야경
  charFill: 0.78, // 가공 도구와 같은 값 (대기 자세 키 / 칸 높이)
  charScale: 0.8, // v1.21 실제 스케일: 사람 키 1.75m = 약 35단위 (1m = 20단위) — 캐릭터 그림 전체 배율
  feetPad: 4,     // 가공 도구와 같은 값 (칸 바닥 ~ 발)
  fps: { idle: 6, walk: 8, /* v1.33 10 → 8 (느려진 걸음에 맞춰) */ attack: 16, hit: 12, death: 10 },
  // 화면에 표시할 대기 자세 키 (px)
  // player_vest 등 방어구별 몸 그림은 player 키를 따름
  height: { hunter: 44, riot_raider: 48, walker: 40, sniper: 44, splitter: 48, pouncer: 36, pb: 42, player: 44, drowned: 44, zombie: 44, zombie_myeongdong: 44, zombie_jongno: 44, zombie_yongsan: 44, zombie_yeouido: 44, zombie_gangnam: 44, zombie_jamsil: 44, dog: 26, raider: 44, brute: 74, drone: 26, subject: 44, spitter: 50, sentry: 30, boss: 120, merchant: 44, captain: 44, medic: 44, mechanic: 44, deploy: 44, stash: 44,
    // v0.15 보스 전용 그림 (등록하면 기본 적 그림을 키워 쓰는 대신 이 그림 사용)
    glutton: 66, panther: 56, argos: 46, redfang: 50, viper: 58, goliath: 118, warden: 100, sumun: 100, leech: 118, butcher: 58, cerberus: 50, colony: 118, chimera: 120, merc: 44, shield: 48, stalker: 46,
    raven: 54, babel: 120, root: 124, researcher: 44, guardbot: 48, /* v1.83 */ hawk: 54, shade: 66, anvil: 62, queen: 118, heuksu: 104 /* v1.98.24 */,
    comp: 44, resident_b: 42, resident_c: 42 }, // v1.49.3 동료·캠프 주민 (resident_c 노인은 허리가 굽음)
  // 플레이어 무기 그림 (옆모습 1장, 총구/날이 오른쪽). 플레이어 몸 그림은 무기 없이 만들고 이 그림을 손에 붙임
  // 없으면 코드로 그린 총·칼을 사용
  weapons: {
    // v1.7.2 Gemini 아트 9종 한 장 (인벤토리·바닥 아이콘도 이 그림)
    pipe: { file: 'weapons.png', rect: [0, 0, 320, 46] },
    pistol: { file: 'weapons.png', rect: [328, 0, 320, 209] },
    axe: { file: 'weapons.png', rect: [656, 0, 320, 129] },
    smg: { file: 'weapons.png', rect: [984, 0, 320, 175] },
    shotgun: { file: 'weapons.png', rect: [1312, 0, 320, 68] },
    rifle: { file: 'weapons.png', rect: [1640, 0, 320, 105] },
    katana: { file: 'weapons.png', rect: [1968, 0, 320, 51] },
    sniper: { file: 'weapons.png', rect: [2296, 0, 320, 79] },
    lmg: { file: 'weapons.png', rect: [2624, 0, 320, 114] },
    blaster: { file: 'weapon_blaster.png', rect: [0, 0, 320, 109] }, // v1.55 신화
    f20: { file: 'weapon_f20.png', rect: [0, 0, 320, 154] }, // v1.55 신화
    ox20: { file: 'weapon_ox20.png', rect: [0, 0, 320, 165] }, // v1.55 신화
    revolver: { file: 'weapons_elite.png', rect: [0, 0, 320, 187] }, hpistol: { file: 'weapons_elite.png', rect: [328, 0, 320, 242] }, esmg: { file: 'weapons_elite.png', rect: [656, 0, 320, 145] }, // v2.1.131 고렙 총 5종
    machete: { file: 'weapons_melee.png', rect: [0, 0, 320, 42] }, crowbar: { file: 'weapons_melee.png', rect: [336, 0, 320, 82] }, // v2.1.140
    erifle: { file: 'weapons_elite.png', rect: [984, 0, 320, 144] }, eshot: { file: 'weapons_elite.png', rect: [1312, 0, 320, 102] },
  },
  // 화면에 그릴 무기 길이(px)와 손잡이 위치(그림 왼쪽에서 비율)
  weaponLen: { machete: 30, crowbar: 32, pipe: 30, pistol: 15, axe: 32, smg: 22, shotgun: 30, rifle: 32, katana: 38, sniper: 40, lmg: 36, blaster: 30, f20: 30, ox20: 34, revolver: 18, hpistol: 16, esmg: 27, erifle: 34, eshot: 32 },
  weaponGrip: { machete: 0.12, crowbar: 0.15, pipe: 0.15, pistol: 0.3, axe: 0.15, smg: 0.35, shotgun: 0.3, rifle: 0.32, katana: 0.12, sniper: 0.3, lmg: 0.35, blaster: 0.3, f20: 0.4, ox20: 0.32, revolver: 0.2, hpistol: 0.22, esmg: 0.42, erifle: 0.32, eshot: 0.33 },
  handY: 0.62,     // 손 높이 (플레이어 키 대비, 가슴 높이)
  handX: 0.1,      // 손이 몸 중심에서 앞으로 나온 정도 (플레이어 키 대비)
  // v1.7.7 무기를 든 몸 그림의 그룹: player[_방어구]_그룹 그림이 있으면 그 몸을 쓰고 무기를 따로 붙이지 않음 (근접 무기는 기존 방식)
  weaponGroup: { pistol: 'pistol', smg: 'long', shotgun: 'long', rifle: 'long', sniper: 'long', lmg: 'long', blaster: 'long', f20: 'long', ox20: 'long', revolver: 'pistol', hpistol: 'pistol', esmg: 'long', erifle: 'long', eshot: 'long', // v2.1.131 · v1.52 불법 무기 (고유 그림은 player_<키>)
    machete: 'blade', crowbar: 'heavy', pipe: 'heavy', axe: 'heavy', katana: 'blade' }, // v1.7.9 근접 그룹 · v1.8.0 근접은 모두 둔기(도끼) 그림으로 통일 · v1.31 블레이드는 칼 든 몸 그림
  // v1.8.1 총을 든 몸 그림 속 총구 위치 (발 기준, 플레이어 키 대비: 앞으로, 위로) — 그림에서 측정
  muzzle: { long: [0.61, 0.71], pistol: [0.42, 0.73] },
  handFromHeadNB: { x: 0.03, y: 0.30 }, // v2.1.37 새 몸(성인 7등신)은 머리에서 손까지가 짧음
  handFromHead: { x: 0.1, y: 0.46 }, // v1.7.5 손 위치 = 이번 프레임 머리 꼭대기에서 (앞으로 x, 아래로 y) × 플레이어 키
  weaponThick: 1.7, // 코드로 그린 총의 세로 과장 배율 (작은 화면에서 실처럼 가늘어 보이지 않게)
  weaponThickArt: 1.0, // v1.7.6 무기 그림의 세로 배율 (그림은 원래 비율 그대로 — 1.7배였을 때 권총이 덩어리처럼 보였음)

  // 헬멧 그림 (1장, 오른쪽을 보는 3/4 시점). 몸 그림의 프레임별 머리 위치(heads)에 씌움
  helmetsSide: { // v2.1.62 프롬프트 119: 몸 그림과 같은 오른쪽 3/4 각도 헬멧 (왼쪽을 볼 때 좌우 뒤집음) · 앞 · 옆 · 아래를 볼 때 이 그림 (아이콘은 예전 정면 그림)
    cap: { file: 'helmets_side.png', rect: [25, 50, 260, 209] }, tacHelmet: { file: 'helmet_tac.png', rect: [418, 54, 393, 302] },
    gasmask: { file: 'helmets_side.png', rect: [650, 6, 249, 298] }, exoHelm: { file: 'helmets_side.png', rect: [963, 4, 243, 302] },
    milHelm: { file: 'helmets_side.png', rect: [3, 340, 304, 249] }, hazHood: { file: 'helmets_side.png', rect: [331, 313, 268, 303] },
    bvisor: { file: 'helmets_side.png', rect: [649, 313, 252, 303] }, eodHelm: { file: 'helmets_side.png', rect: [960, 313, 249, 303] },
  },
  helmetsBack: { // v2.1.60 프롬프트 120: 캐릭터 뒷모습처럼 오른쪽 위를 보는 대각(뒤 3/4) · 왼쪽 위를 볼 때는 좌우로 뒤집음
    cap: { file: 'helmets_back.png', rect: [20, 49, 290, 232] }, tacHelmet: { file: 'helmet_tac.png', rect: [836, 46, 377, 317] },
    gasmask: { file: 'helmets_back.png', rect: [679, 20, 291, 289] }, exoHelm: { file: 'helmets_back.png', rect: [1025, 19, 259, 291] },
    milHelm: { file: 'helmets_back.png', rect: [24, 350, 281, 289], headRect: [24, 350, 281, 240] }, hazHood: { file: 'helmets_back.png', rect: [367, 335, 256, 320] },
    bvisor: { file: 'helmets_back.png', rect: [689, 348, 272, 293] }, eodHelm: { file: 'helmets_back.png', rect: [1016, 345, 278, 299] },
  },
  helmets: {
    // v1.7.4 Gemini 아트 4종 한 장 (인벤토리 아이콘도 이 그림)
    cap: { file: 'helmets.png', rect: [0, 0, 180, 208], headRect: [0, 0, 180, 130] }, // v2.1.48 headRect = 머리에 쓸 때 그림 (턱끈 고리를 잘라 얼굴을 안 가림 · 아이콘은 rect 전체)
    tacHelmet: { file: 'helmet_tac.png', rect: [16, 58, 378, 294] }, // v2.1.64 전술 헬멧 새 그림 (프롬프트 121 · 모래색 하이컷 · 예전 검은 그림은 helmets.png 에 남아 있음)
    gasmask: { file: 'helmets.png', rect: [408, 0, 188, 228] },
    exoHelm: { file: 'helmets.png', rect: [604, 0, 164, 204] },
    // v2.0 52-3 갑옷 단계 헬멧
    hazHood: { file: 'helmets2.png', rect: [4, 4, 232, 264] }, bvisor: { file: 'helmets3.png', rect: [243, 4, 195, 236] }, milHelm: { file: 'helmets3.png', rect: [446, 4, 235, 160] }, /* 머리에 쓰는 그림: 턱끈 · 볼 보호대를 잘라 얼굴을 안 가림 */ milHelmIcon: { file: 'helmets3.png', rect: [4, 4, 235, 236] }, // v2.1.9 81번: 블랙선 바이저(건메탈 · 주황 바이저) · 군용 전투 헬멧(Lv20)
     eodHelm: { file: 'helmets2.png', rect: [448, 4, 216, 264] },
  },
  // v2.0.30 외형(스킨) 머리 장식 9종 (한 장) — 성능 없는 꾸미기. k = 머리 폭 대비 크기 배율 · up = 위로 더 올림 (헬멧 폭 비율)
  heads: {
    beanie: { file: 'heads_cosmetic.png', rect: [4, 4, 181, 159], k: 1.0, up: 0 },
    bandana: { file: 'heads_cosmetic.png', rect: [189, 4, 183, 163], k: 1.0, up: 0 },
    balaclava: { file: 'heads_cosmetic.png', rect: [376, 4, 125, 184], k: 0.85, up: 0.05 },
    cap: { file: 'heads_cosmetic.png', rect: [505, 4, 233, 153], k: 1.05, up: 0 },
    hardhat: { file: 'heads_cosmetic.png', rect: [742, 4, 201, 150], k: 1.0, up: 0 },
    fox: { file: 'heads_cosmetic.png', rect: [4, 192, 126, 178], k: 0.8, up: 0.25 },
    beret: { file: 'heads_cosmetic.png', rect: [134, 192, 198, 106], k: 1.1, up: 0.05 },
    straw: { file: 'heads_cosmetic.png', rect: [336, 192, 256, 187], k: 1.3, up: 0 },
    aviator: { file: 'heads_cosmetic.png', rect: [596, 192, 160, 189], k: 0.95, up: 0 },
  },
  helmetFit: { w: 1.24, up: 0.2 }, // 헬멧 폭 = 머리 폭 × w, 머리 꼭대기보다 (헬멧 폭 × up) 만큼 위에서 시작

  // v1.18 소품 그림 (가공 도구의 「v1.18 … 소품」 한 장 모드). 등록한 것만 코드 그림 대신 그림으로 바뀜
  // 예: lamp: { file: 'props_street.png', rect: [0, 0, 120, 300] },
  // v1.47 간판 판 (글자 없는 판 · 한글은 게임이 씀) — 가로 5 · 세로 5 · 문 위 4 · 고장 3
  signs: {
    wide: { file: 'signs/sign_wide.png', rects: [[8,5,496,102],[11,113,490,97],[9,216,494,99],[10,321,493,92],[3,416,506,92],[4,516,496,53],[4,573,496,51],[4,628,496,52],[4,684,496,52],[4,740,496,51]],
      ink: ['#ff6a4a', '#2a2622', '#7af0ff', '#fff2e0', '#ffe27a', '#2a2622', '#f0dca8', '#7af0ff', '#1f1a14', '#8aff8a'], glow: ['#ff5a3a', null, '#3bd6ff', null, '#ffd23b', null, null, '#3bd6ff', null, '#5dff6a'] }, // v2.0.92 +5 (68-1)
    tall: { file: 'signs/sign_tall.png', rects: [[6,6,94,276],[109,4,92,276],[210,4,92,276],[312,4,92,278],[414,6,92,276],[4,290,100,306],[108,290,97,306],[209,290,88,280],[301,290,98,306],[403,290,100,306]],
      ink: ['#ff6a4a', '#2a2622', '#7af0ff', '#8aff8a', '#2a1c10', '#ff9a6a', '#f0dca8', '#7af0ff', '#ffe27a', '#8aff8a'], glow: ['#ff5a3a', null, '#3bd6ff', '#5dff6a', null, '#ff5a3a', null, '#3bd6ff', '#ffd23b', '#5dff6a'] }, // v2.0.92 +5 (68-2)
    door: { file: 'signs/sign_door.png', rects: [[4,4,496,66],[4,74,496,66],[4,144,496,66],[4,214,494,64]],
      ink: ['#2a1c08', '#1a2a4a', '#f2ecd8', '#f2e2c0'], bh: [1, 1, 0.6, 0.58], bo: [0, 0, 0, 0.42] }, // bh: 판 높이 비율 (3번은 아래 차양 포함)
    broken: { file: 'signs/sign_broken.png', rects: [[4,98,162,102],[175,98,162,89],[346,84,162,112]], ink: ['#9a7a5a', '#8a9aa8', '#7a6a5a'] },
    wideC: { file: 'signs/sign_wide3.png', rects: [[4,4,517,55],[4,63,517,55],[4,122,517,55],[4,181,517,55],[4,240,517,55]], ink: ['#1c2a4a', '#e8e2c4', '#2a2622', '#f0dca8', '#2a2622'] }, // v2.0.120 공단용 네온 없는 판 (75절)
    tallC: { file: 'signs/sign_tall3.png', rects: [[4,4,99,291],[107,4,100,291],[211,4,99,291],[314,4,100,291],[418,4,99,291]], ink: ['#1c2a4a', '#e8e2c4', '#2a2622', '#f0dca8', '#1f1a14'] },
  },
  props: { // v1.31 Gemini 소품 8장 (64종) — 덩어리 추출로 자른 아틀라스 · mirror = 그림이 반대 방향이라 뒤집어 씀
    // v1.79 연구소 장비 · 스카이타워 집기 · 캠프 시설 · 던전 출입구 (프롬프트 41 · 42 · 44 · 45)
    lab_tank: { file: 'props_lab.png', rect: [4, 4, 142, 252] }, lab_bench: { file: 'props_lab.png', rect: [150, 4, 194, 189] }, lab_server: { file: 'props_lab.png', rect: [348, 4, 131, 241] }, lab_cryo: { file: 'props_lab.png', rect: [483, 4, 190, 172] }, lab_cage: { file: 'props_lab.png', rect: [677, 4, 173, 191] }, lab_drums: { file: 'props_lab.png', rect: [854, 4, 163, 160] }, lab_surgery: { file: 'props_lab.png', rect: [4, 260, 181, 219] }, lab_term: { file: 'props_lab.png', rect: [189, 260, 129, 190] }, lab_term2: { file: 'props_lab.png', rect: [322, 260, 152, 203] }, lab_shelf: { file: 'props_lab.png', rect: [478, 260, 144, 123] },
    tw_desk: { file: 'props_tower.png', rect: [4, 4, 262, 226] }, tw_cabinet: { file: 'props_tower.png', rect: [270, 4, 206, 237] }, tw_meeting: { file: 'props_tower.png', rect: [480, 4, 297, 242] }, tw_cooler: { file: 'props_tower.png', rect: [781, 4, 91, 236] }, tw_plant: { file: 'props_tower.png', rect: [876, 4, 82, 176] }, tw_copier: { file: 'props_tower.png', rect: [4, 250, 195, 230] }, tw_boxes: { file: 'props_tower.png', rect: [203, 250, 229, 224] }, tw_roots: { file: 'props_tower.png', rect: [436, 250, 288, 236] }, tw_door: { file: 'props_tower.png', rect: [728, 250, 108, 242] }, tw_elev: { file: 'props_tower.png', rect: [840, 250, 149, 246] },
    cf_target: { file: 'props_campfac.png', rect: [4, 4, 103, 167] }, cf_locker: { file: 'props_campfac.png', rect: [111, 4, 104, 166] }, cf_sandbag: { file: 'props_campfac.png', rect: [219, 4, 256, 172] }, cf_booth: { file: 'props_campfac.png', rect: [479, 4, 148, 181] }, cf_bench: { file: 'props_campfac.png', rect: [631, 4, 170, 181] }, cf_drill: { file: 'props_campfac.png', rect: [805, 4, 89, 181] }, cf_crane: { file: 'props_campfac.png', rect: [898, 4, 117, 183] }, cf_crane2: { file: 'props_campfac.png', rect: [4, 191, 151, 182] }, cf_cot: { file: 'props_campfac.png', rect: [159, 191, 243, 173] }, cf_clinic: { file: 'props_campfac.png', rect: [406, 191, 261, 184] }, cf_forklift: { file: 'props_campfac.png', rect: [671, 191, 178, 180] },
    dx_lift: { file: 'props_dunexit.png', rect: [4, 4, 294, 361] }, dx_labexit: { file: 'props_dunexit.png', rect: [302, 4, 292, 367] }, dx_up: { file: 'props_dunexit.png', rect: [598, 4, 263, 365] }, dx_twexit: { file: 'props_dunexit.png', rect: [4, 375, 299, 367] },
    // v2.0.12 지역 특색 소품 · props_myeongdong.png (docs 54·55절)
    md_board: { file: 'props_myeongdong.png', rect: [4, 4, 109, 147] }, md_stall: { file: 'props_myeongdong.png', rect: [117, 4, 205, 203] }, md_flowercart: { file: 'props_myeongdong.png', rect: [326, 4, 182, 163] }, md_shutter: { file: 'props_myeongdong.png', rect: [512, 4, 170, 192] }, md_neonpole: { file: 'props_myeongdong.png', rect: [686, 4, 100, 189] }, md_luggage: { file: 'props_myeongdong.png', rect: [790, 4, 194, 132] }, md_vending: { file: 'props_myeongdong.png', rect: [4, 211, 106, 169] }, md_amp: { file: 'props_myeongdong.png', rect: [114, 211, 151, 130] }, md_bags: { file: 'props_myeongdong.png', rect: [269, 211, 156, 144] },
    // v2.0.12 지역 특색 소품 · props_jongno.png (docs 54·55절)
    jn_pocha: { file: 'props_jongno.png', rect: [4, 4, 302, 243] }, jn_gate: { file: 'props_jongno.png', rect: [310, 4, 229, 238] }, jn_lantern: { file: 'props_jongno.png', rect: [543, 4, 94, 216] }, jn_haetae: { file: 'props_jongno.png', rect: [641, 4, 149, 200] }, jn_lights: { file: 'props_jongno.png', rect: [794, 4, 217, 237] }, jn_marketstall: { file: 'props_jongno.png', rect: [4, 251, 198, 229] }, jn_antique: { file: 'props_jongno.png', rect: [206, 251, 156, 192] }, jn_stairs: { file: 'props_jongno.png', rect: [366, 251, 201, 159] }, jn_drum: { file: 'props_jongno.png', rect: [571, 251, 153, 227] },
    // v2.0.12 지역 특색 소품 · props_yongsan.png (docs 54·55절)
    ys_booth: { file: 'props_yongsan.png', rect: [4, 4, 257, 229] }, ys_barrier: { file: 'props_yongsan.png', rect: [265, 4, 294, 198] }, ys_wire: { file: 'props_yongsan.png', rect: [563, 4, 257, 207] }, ys_nest: { file: 'props_yongsan.png', rect: [4, 237, 273, 168] }, ys_crates: { file: 'props_yongsan.png', rect: [281, 237, 265, 195] }, ys_camonet: { file: 'props_yongsan.png', rect: [550, 237, 295, 233] }, ys_generator: { file: 'props_yongsan.png', rect: [4, 474, 255, 212] }, ys_jeep: { file: 'props_yongsan.png', rect: [263, 474, 300, 215] }, ys_radio: { file: 'props_yongsan.png', rect: [567, 474, 208, 157] },
    // v2.0.12 지역 특색 소품 · props_yeouido.png (docs 54·55절)
    yd_shelter: { file: 'props_yeouido.png', rect: [4, 4, 235, 244] }, yd_newsvan: { file: 'props_yeouido.png', rect: [243, 4, 253, 239] }, yd_ticker: { file: 'props_yeouido.png', rect: [500, 4, 90, 234] }, yd_tree: { file: 'props_yeouido.png', rect: [594, 4, 233, 233] }, yd_picnic: { file: 'props_yeouido.png', rect: [4, 252, 292, 190] }, yd_flag1: { file: 'props_yeouido.png', rect: [300, 252, 60, 211] }, yd_flag2: { file: 'props_yeouido.png', rect: [364, 252, 64, 206] }, yd_flag3: { file: 'props_yeouido.png', rect: [432, 252, 83, 188] }, yd_planter: { file: 'props_yeouido.png', rect: [519, 252, 277, 188] }, yd_gate: { file: 'props_yeouido.png', rect: [4, 467, 228, 215] }, yd_bikes: { file: 'props_yeouido.png', rect: [236, 467, 261, 175] },
    // v2.0.12 지역 특색 소품 · props_gangnam.png (docs 54·55절)
    gn_billboard: { file: 'props_gangnam.png', rect: [4, 4, 212, 242] }, gn_club: { file: 'props_gangnam.png', rect: [220, 4, 247, 236] }, gn_coupe: { file: 'props_gangnam.png', rect: [471, 4, 263, 162] }, gn_valet: { file: 'props_gangnam.png', rect: [738, 4, 130, 176] }, gn_clinic: { file: 'props_gangnam.png', rect: [4, 250, 185, 220] }, gn_scooters: { file: 'props_gangnam.png', rect: [193, 250, 288, 212] }, gn_led: { file: 'props_gangnam.png', rect: [485, 250, 146, 228] }, gn_tea: { file: 'props_gangnam.png', rect: [635, 250, 223, 230] }, gn_window: { file: 'props_gangnam.png', rect: [4, 484, 165, 231] },
    // v2.0.12 지역 특색 소품 · props_jamsil.png (docs 54·55절)
    js_booth: { file: 'props_jamsil.png', rect: [4, 4, 177, 233] }, js_balloon: { file: 'props_jamsil.png', rect: [185, 4, 221, 240] }, js_cotton: { file: 'props_jamsil.png', rect: [410, 4, 177, 153] }, js_horse: { file: 'props_jamsil.png', rect: [591, 4, 159, 228] }, js_turnstile: { file: 'props_jamsil.png', rect: [754, 4, 214, 235] }, js_mascot: { file: 'props_jamsil.png', rect: [4, 248, 193, 180] }, js_swanrack: { file: 'props_jamsil.png', rect: [201, 248, 219, 237] }, js_lampbench: { file: 'props_jamsil.png', rect: [424, 248, 197, 234] }, js_fireworks: { file: 'props_jamsil.png', rect: [625, 248, 177, 152] },
    // v2.0.12 지역 특색 소품 · props_lab2.png (docs 54·55절)
    lab_jars: { file: 'props_lab2.png', rect: [4, 4, 233, 244] }, lab_hazmat: { file: 'props_lab2.png', rect: [241, 4, 228, 250] }, lab_shower: { file: 'props_lab2.png', rect: [473, 4, 193, 255] }, lab_barrels: { file: 'props_lab2.png', rect: [670, 4, 214, 213] }, lab_centrifuge: { file: 'props_lab2.png', rect: [4, 263, 244, 205] }, lab_gurney: { file: 'props_lab2.png', rect: [252, 263, 256, 212] }, lab_rail: { file: 'props_lab2.png', rect: [512, 263, 285, 228] }, lab_cell: { file: 'props_lab2.png', rect: [4, 495, 232, 220] }, lab_power: { file: 'props_lab2.png', rect: [240, 495, 189, 216] },
    // v2.0.12 지역 특색 소품 · props_tower2.png (docs 54·55절)
    tw2_reception: { file: 'props_tower2.png', rect: [4, 4, 262, 139] }, tw2_vending: { file: 'props_tower2.png', rect: [270, 4, 201, 172] }, tw2_revolve: { file: 'props_tower2.png', rect: [475, 4, 178, 164] }, tw2_server: { file: 'props_tower2.png', rect: [657, 4, 133, 176] }, tw2_trophy: { file: 'props_tower2.png', rect: [794, 4, 154, 177] }, tw2_cubicles: { file: 'props_tower2.png', rect: [4, 185, 314, 170] }, tw2_ceiling: { file: 'props_tower2.png', rect: [322, 185, 240, 127] }, tw2_window: { file: 'props_tower2.png', rect: [566, 185, 125, 175] }, tw2_cocoon: { file: 'props_tower2.png', rect: [695, 185, 209, 168] },
    // v2.0.12 지역 특색 소품 · props_hangang2.png (docs 54·55절)
    hg2_angler: { file: 'props_hangang2.png', rect: [4, 4, 229, 161] }, hg2_gym: { file: 'props_hangang2.png', rect: [237, 4, 191, 170] }, hg2_noodle: { file: 'props_hangang2.png', rect: [432, 4, 263, 172] }, hg2_valve: { file: 'props_hangang2.png', rect: [699, 4, 97, 159] }, hg2_lifebuoy: { file: 'props_hangang2.png', rect: [800, 4, 85, 160] }, hg2_pontoon: { file: 'props_hangang2.png', rect: [4, 180, 278, 179] }, hg2_tent: { file: 'props_hangang2.png', rect: [286, 180, 287, 161] }, hg2_gantry: { file: 'props_hangang2.png', rect: [577, 180, 192, 170] }, hg2_boat: { file: 'props_hangang2.png', rect: [773, 180, 244, 156] },
    // props_street.png
    barrel: { file: 'props_street.png', rect: [489, 4, 84, 146] },
    bench: { file: 'props_street.png', rect: [304, 184, 168, 164], mirror: true },
    cone: { file: 'props_street.png', rect: [383, 4, 102, 130] },
    deadtree: { file: 'props_street.png', rect: [126, 4, 96, 158] },
    hydrant: { file: 'props_street.png', rect: [671, 4, 72, 137] },
    lamp: { file: 'props_lamp.png', rect: [4, 200, 313, 518], ax: 0.093 }, // v1.31.2 다시 그린 가로등 (기둥이 그림 왼쪽 → ax = 기둥 위치)
    signal: { file: 'props_street.png', rect: [476, 184, 251, 178] },
    trash: { file: 'props_street.png', rect: [226, 4, 153, 122] },
    // v1.58 props_seoul2
    truck: { file: 'props_seoul2.png', rect: [4, 4, 258, 142] }, taxi_o: { file: 'props_seoul2.png', rect: [266, 4, 265, 138] }, minibus: { file: 'props_seoul2.png', rect: [535, 4, 302, 179] }, taxi_s: { file: 'props_seoul2.png', rect: [4, 187, 270, 138] }, delivery: { file: 'props_seoul2.png', rect: [278, 187, 167, 129] }, van: { file: 'props_seoul2.png', rect: [449, 187, 270, 171] }, reefer: { file: 'props_seoul2.png', rect: [723, 187, 269, 217] }, handcart: { file: 'props_seoul2.png', rect: [4, 408, 158, 125] }, bikes: { file: 'props_seoul2.png', rect: [166, 408, 219, 152] },
    // v1.58 props_seoul3
    fishcart: { file: 'props_seoul3.png', rect: [4, 4, 189, 204] }, recycle: { file: 'props_seoul3.png', rect: [197, 4, 245, 170] }, phonebooth: { file: 'props_seoul3.png', rect: [446, 4, 110, 212] }, mailbox: { file: 'props_seoul3.png', rect: [560, 4, 78, 154] }, clothesbin: { file: 'props_seoul3.png', rect: [642, 4, 111, 166] }, vent: { file: 'props_seoul3.png', rect: [757, 4, 202, 127] }, kiosk: { file: 'props_seoul3.png', rect: [4, 220, 191, 232] }, trashpile: { file: 'props_seoul3.png', rect: [199, 220, 205, 147] }, wiretree: { file: 'props_seoul3.png', rect: [408, 220, 170, 316] },
    // v1.58 props_subway
    gates: { file: 'props_subway.png', rect: [4, 4, 308, 235] }, ticketm: { file: 'props_subway.png', rect: [316, 4, 170, 243] }, screendoor: { file: 'props_subway.png', rect: [490, 4, 240, 254] }, linemap: { file: 'props_subway.png', rect: [734, 4, 217, 258] }, chairs: { file: 'props_subway.png', rect: [4, 266, 285, 232] }, firebox: { file: 'props_subway.png', rect: [293, 266, 195, 250] }, stationkiosk: { file: 'props_subway.png', rect: [492, 266, 280, 287] }, stairs: { file: 'props_subway.png', rect: [4, 557, 342, 270] }, sandlamp: { file: 'props_subway.png', rect: [350, 557, 278, 195] },
    // v2.0 51-5b 한강 다리 소품 · 51-6 둔치 소품 (v1.98.7 바닥 판 없이 다시 받은 그림)
    br_arch: { file: 'props_bridge.png', rect: [4, 4, 310, 249] }, br_arch2: { file: 'props_bridge.png', rect: [318, 4, 257, 205] }, br_pier: { file: 'props_bridge.png', rect: [579, 4, 102, 185] }, br_lamp: { file: 'props_bridge.png', rect: [685, 4, 103, 173] }, br_lamp2: { file: 'props_bridge.png', rect: [792, 4, 106, 145] }, br_rail: { file: 'props_bridge.png', rect: [4, 257, 155, 133] }, br_bench: { file: 'props_bridge.png', rect: [163, 257, 192, 127] }, br_booth: { file: 'props_bridge.png', rect: [359, 257, 122, 175] }, br_cables: { file: 'props_bridge.png', rect: [485, 257, 64, 158] },
    br_side: { file: 'props_arch.png', rect: [4, 4, 455, 488] }, br_side2: { file: 'props_arch.png', rect: [463, 4, 428, 471] }, br_post: { file: 'props_arch.png', rect: [895, 4, 75, 174] }, // v2.0 51-5c 대교 옆 아치 (다리 방향 기울기에 맞춰 기울여 둠)
    hg_rail: { file: 'props_hangang.png', rect: [4, 4, 216, 180] }, hg_swan: { file: 'props_hangang.png', rect: [224, 4, 190, 141] }, hg_bikes: { file: 'props_hangang.png', rect: [418, 4, 220, 160] }, hg_ring: { file: 'props_hangang.png', rect: [4, 188, 92, 160] }, hg_table: { file: 'props_hangang.png', rect: [100, 188, 204, 167] }, hg_sandbag: { file: 'props_hangang.png', rect: [308, 188, 186, 113] }, hg_boat: { file: 'props_hangang.png', rect: [4, 359, 239, 148] }, hg_reeds: { file: 'props_hangang.png', rect: [247, 359, 221, 162] }, hg_stump: { file: 'props_hangang.png', rect: [472, 359, 109, 173] },
    // v1.58 props_landmark
    haechi: { file: 'props_landmark.png', rect: [4, 4, 151, 184] }, pavilion: { file: 'props_landmark.png', rect: [159, 4, 220, 206] }, gym: { file: 'props_landmark.png', rect: [383, 4, 152, 169] }, gym2: { file: 'props_landmark.png', rect: [539, 4, 162, 178] }, busshelter: { file: 'props_landmark.png', rect: [705, 4, 243, 216] }, fountain: { file: 'props_landmark.png', rect: [4, 224, 223, 146] }, parasol: { file: 'props_landmark.png', rect: [231, 224, 176, 203] }, palacewall: { file: 'props_landmark.png', rect: [464, 224, 242, 191] }, bust: { file: 'props_landmark.png', rect: [710, 224, 92, 193] }, barricades: { file: 'props_landmark.png', rect: [806, 224, 212, 184] },
    // v1.58 props_district
    carousel: { file: 'props_district.png', rect: [4, 4, 229, 231] }, coaster: { file: 'props_district.png', rect: [237, 4, 310, 220] }, swanboat: { file: 'props_district.png', rect: [551, 4, 179, 132] }, gondola: { file: 'props_district.png', rect: [734, 4, 175, 176] }, billboard: { file: 'props_district.png', rect: [4, 239, 178, 330] }, floodlight: { file: 'props_district.png', rect: [186, 239, 163, 501] }, tank: { file: 'props_district.png', rect: [353, 239, 269, 178] }, ticketbooth: { file: 'props_district.png', rect: [626, 239, 156, 198] }, riverboat: { file: 'props_district.png', rect: [4, 744, 254, 175] },
    gate: { file: 'gate.png', rect: [4, 4, 936, 557] }, overpass: { file: 'prop_overpass.png', rect: [4, 4, 1003, 523] }, // v1.58 성문 잔해 (종로) · 육교 (등록만)
    // v1.58 props_interior3
    // v2.0.92 71절 외벽 부품 (창문 · 셔터 · 문)
    fp_win_broken: { file: 'facade_parts.png', rect: [4, 4, 125, 104] }, fp_win_lit: { file: 'facade_parts.png', rect: [133, 4, 124, 104] }, fp_win_boarded: { file: 'facade_parts.png', rect: [261, 4, 125, 104] }, fp_win_ac: { file: 'facade_parts.png', rect: [390, 4, 125, 105] }, fp_shutter_open: { file: 'facade_parts.png', rect: [519, 4, 124, 108] }, fp_shutter_closed: { file: 'facade_parts.png', rect: [647, 4, 125, 108] }, fp_door_glass: { file: 'facade_parts.png', rect: [776, 4, 101, 108] }, fp_door_wood: { file: 'facade_parts.png', rect: [881, 4, 102, 108] }, fp_door_fire: { file: 'facade_parts.png', rect: [4, 116, 101, 108] },
    // v2.0.92 69절 현수막 · 포스터 · 전단지 빈 판
    bn_cloth_white: { file: 'banner_blank.png', rect: [4, 4, 224, 95] }, bn_cloth_red: { file: 'banner_blank.png', rect: [232, 4, 213, 112] }, bn_cloth_blue: { file: 'banner_blank.png', rect: [449, 4, 208, 91] }, bn_tall: { file: 'banner_blank.png', rect: [661, 4, 116, 134] }, bn_paper: { file: 'banner_blank.png', rect: [781, 4, 98, 121] }, bn_papers3: { file: 'banner_blank.png', rect: [4, 142, 164, 106] }, bn_flyer: { file: 'banner_blank.png', rect: [172, 142, 76, 96] }, bn_flyers4: { file: 'banner_blank.png', rect: [252, 142, 143, 106] }, bn_board: { file: 'banner_blank.png', rect: [399, 142, 136, 103] },
    // v2.0.88 전 맵 공통 길거리 소품 18종 · 바닥 데칼 8종 (66 · 67절)
    cm_sign: { file: 'props_common1.png', rect: [4, 4, 87, 126] }, cm_barricade: { file: 'props_common1.png', rect: [95, 4, 140, 94] }, cm_fence: { file: 'props_common1.png', rect: [239, 4, 109, 118] }, cm_barrier: { file: 'props_common1.png', rect: [352, 4, 142, 105] }, cm_trafo: { file: 'props_common1.png', rect: [498, 4, 109, 122] }, cm_trash: { file: 'props_common1.png', rect: [611, 4, 139, 95] }, cm_pole: { file: 'props_common1.png', rect: [754, 4, 146, 93] }, cm_manhole: { file: 'cm_lid.png' } /* v2.1.146 연석 없이 뚜껑만 */, cm_timetable: { file: 'props_common1.png', rect: [150, 134, 133, 119] }, cm_stroller: { file: 'props_common2.png', rect: [4, 4, 93, 122] }, cm_wheelchair: { file: 'props_common2.png', rect: [101, 4, 135, 105] }, cm_pallet: { file: 'props_common2.png', rect: [240, 4, 136, 110] }, cm_crates: { file: 'props_common2.png', rect: [380, 4, 135, 112] }, cm_cart: { file: 'props_common2.png', rect: [519, 4, 126, 123] }, cm_planter: { file: 'props_common2.png', rect: [649, 4, 128, 113] }, cm_tent: { file: 'props_common2.png', rect: [781, 4, 165, 119] }, cm_carpet: { file: 'props_common2.png', rect: [4, 131, 154, 94] }, cm_tv: { file: 'props_common2.png', rect: [162, 131, 79, 115] }, dc_crack: { file: 'decals_common.png', rect: [4, 4, 161, 84] }, dc_blood: { file: 'decals_common.png', rect: [169, 4, 132, 79] }, dc_oil: { file: 'decals_common.png', rect: [305, 4, 171, 79] }, dc_glass: { file: 'decals_common.png', rect: [480, 4, 142, 82] }, dc_ash: { file: 'decals_common.png', rect: [626, 4, 165, 78] }, dc_drain: { file: 'decals_common.png', rect: [795, 4, 160, 80] }, dc_moss: { file: 'decals_common.png', rect: [4, 92, 178, 93] }, dc_paint: { file: 'decals_common.png', rect: [186, 92, 149, 74] },
    // v2.0.78 가게 안 전용 소품 18종 (65절)
    // v2.1.21 87~89절 가게 대표 가구 27종 (props_shop3~5.png)
    sh_conv: { file: 'props_shop3.png', rect: [4, 4, 220, 225] }, sh_ramen: { file: 'props_shop3.png', rect: [228, 4, 186, 185] }, sh_pharmcnt: { file: 'props_shop3.png', rect: [418, 4, 229, 186] }, sh_pharmshelf: { file: 'props_shop3.png', rect: [651, 4, 152, 224] }, sh_ticket: { file: 'props_shop3.png', rect: [807, 4, 92, 186] }, sh_vault: { file: 'props_shop3.png', rect: [4, 233, 157, 230] }, sh_cell: { file: 'props_shop3.png', rect: [165, 233, 157, 235] }, sh_offdesk: { file: 'props_shop3.png', rect: [326, 233, 191, 196] }, sh_lockers: { file: 'props_shop3.png', rect: [521, 233, 176, 223] }, sh_shampoo: { file: 'props_shop4.png', rect: [4, 4, 198, 183] }, sh_sofa: { file: 'props_shop4.png', rect: [206, 4, 199, 175] }, sh_prodshelf: { file: 'props_shop4.png', rect: [409, 4, 110, 224] }, sh_clothrack: { file: 'props_shop4.png', rect: [523, 4, 190, 228] }, sh_press: { file: 'props_shop4.png', rect: [717, 4, 208, 192] }, sh_stackwash: { file: 'props_shop4.png', rect: [4, 236, 123, 232] }, sh_cafecase: { file: 'props_shop4.png', rect: [131, 236, 182, 207] }, sh_booth: { file: 'props_shop4.png', rect: [317, 236, 224, 182] }, sh_barstool: { file: 'props_shop4.png', rect: [545, 236, 195, 194] }, sh_phonetable: { file: 'props_shop5.png', rect: [4, 4, 238, 202] }, sh_tvwall: { file: 'props_shop5.png', rect: [246, 4, 208, 242] }, sh_showcase: { file: 'props_shop5.png', rect: [458, 4, 202, 204] }, sh_bookflat: { file: 'props_shop5.png', rect: [664, 4, 248, 186] }, sh_readtable: { file: 'props_shop5.png', rect: [4, 250, 244, 202] }, sh_curtain: { file: 'props_shop5.png', rect: [252, 250, 186, 232] }, sh_docdesk: { file: 'props_shop5.png', rect: [442, 250, 192, 204] }, sh_karaoketv: { file: 'props_shop5.png', rect: [638, 250, 149, 234] }, sh_lockerwood: { file: 'props_shop5.png', rect: [791, 250, 152, 214] },
    sh_bed: { file: 'props_shop1.png', rect: [4, 4, 126, 129] }, sh_cabinet: { file: 'props_shop1.png', rect: [134, 4, 95, 126] }, sh_bank: { file: 'props_shop1.png', rect: [233, 4, 113, 128] }, sh_police: { file: 'props_shop1.png', rect: [350, 4, 149, 121] }, sh_pc: { file: 'props_shop1.png', rect: [503, 4, 141, 128] }, sh_washer: { file: 'props_shop1.png', rect: [648, 4, 152, 126] }, sh_karaoke: { file: 'props_shop1.png', rect: [804, 4, 176, 120] }, sh_salon: { file: 'props_shop1.png', rect: [4, 137, 124, 130] }, sh_school: { file: 'props_shop1.png', rect: [132, 137, 152, 130] }, sh_books: { file: 'props_shop2.png', rect: [4, 4, 92, 135] }, sh_cafetable: { file: 'props_shop2.png', rect: [100, 4, 130, 94] }, sh_cafecounter: { file: 'props_shop2.png', rect: [234, 4, 115, 123] }, sh_food: { file: 'props_shop2.png', rect: [353, 4, 145, 122] }, sh_cooler: { file: 'props_shop2.png', rect: [502, 4, 67, 131] }, sh_mart: { file: 'props_shop2.png', rect: [573, 4, 121, 132] }, sh_cart: { file: 'props_shop2.png', rect: [698, 4, 113, 110] }, sh_boxes: { file: 'props_shop2.png', rect: [815, 4, 125, 110] }, sh_checkout: { file: 'props_shop2.png', rect: [4, 143, 138, 119] },
    // v2.1.29 작은 소품 · 캠프 식당 · 바닥 잡동사니 · 벽 장식 (프롬프트 92~98)
    sh_waterdisp: { file: 'props_shop6.png', rect: [4, 4, 82, 229] }, sh_ficus: { file: 'props_shop6.png', rect: [90, 4, 145, 233] }, sh_extinguisher: { file: 'props_shop6.png', rect: [239, 4, 75, 160] }, sh_umbstand: { file: 'props_shop6.png', rect: [318, 4, 99, 189] }, sh_trashbin: { file: 'props_shop6.png', rect: [421, 4, 113, 160] }, sh_aframe: { file: 'props_shop6.png', rect: [538, 4, 134, 185] }, sh_fallenshelf: { file: 'props_shop6.png', rect: [676, 4, 223, 172] }, sh_baskets: { file: 'props_shop6.png', rect: [4, 241, 125, 147] }, sh_cardpile: { file: 'props_shop6.png', rect: [133, 241, 173, 135] },
    ck_pot: { file: 'props_kitchen.png', rect: [4, 4, 194, 238] }, ck_counter: { file: 'props_kitchen.png', rect: [202, 4, 252, 209] }, ck_table: { file: 'props_kitchen.png', rect: [458, 4, 313, 204] }, ck_rice: { file: 'props_kitchen.png', rect: [775, 4, 228, 183] }, ck_water: { file: 'props_kitchen.png', rect: [4, 246, 210, 209] }, ck_shelf: { file: 'props_kitchen.png', rect: [218, 246, 150, 233] }, ck_fish: { file: 'props_kitchen.png', rect: [372, 246, 206, 233] }, ck_tank: { file: 'props_kitchen.png', rect: [582, 246, 170, 216] }, ck_planter: { file: 'props_kitchen.png', rect: [756, 246, 180, 123] },
    fd_receipt: { file: 'dc_floor2.png', rect: [4, 4, 269, 187] }, fd_snack: { file: 'dc_floor2.png', rect: [277, 4, 267, 183] }, fd_glass: { file: 'dc_floor2.png', rect: [548, 4, 265, 162] }, fd_basket: { file: 'dc_floor2.png', rect: [4, 195, 275, 187] }, fd_umbrella: { file: 'dc_floor2.png', rect: [283, 195, 292, 185] }, fd_coins: { file: 'dc_floor2.png', rect: [579, 195, 269, 179] }, fd_foot: { file: 'dc_floor2.png', rect: [4, 386, 234, 170] }, fd_cups: { file: 'dc_floor2.png', rect: [242, 386, 265, 165] }, fd_pot: { file: 'dc_floor2.png', rect: [511, 386, 231, 156] },
    wd_menu: { file: 'wall_decor.png', rect: [4, 4, 300, 190] }, wd_clock: { file: 'wall_decor.png', rect: [308, 4, 190, 191] }, wd_cork: { file: 'wall_decor.png', rect: [502, 4, 300, 190] }, wd_frame: { file: 'wall_decor.png', rect: [4, 199, 294, 196] }, wd_poster: { file: 'wall_decor.png', rect: [302, 199, 182, 221] }, wd_exit: { file: 'wall_decor.png', rect: [488, 199, 264, 137] }, wd_hose: { file: 'wall_decor.png', rect: [756, 199, 178, 200] }, wd_ac: { file: 'wall_decor.png', rect: [4, 424, 352, 142] }, wd_cctv: { file: 'wall_decor.png', rect: [360, 424, 178, 139] },
    // v2.0.103 쉘터(벙커) 전용 소품 9종 · 바닥 흔적 9종 (73절)
    bk_fan: { file: 'props_shelter.png', rect: [4, 4, 89, 135] }, bk_pipes: { file: 'props_shelter.png', rect: [97, 4, 128, 130] }, bk_breaker: { file: 'props_shelter.png', rect: [229, 4, 114, 140] }, bk_rations: { file: 'props_shelter.png', rect: [347, 4, 141, 115] }, bk_filter: { file: 'props_shelter.png', rect: [492, 4, 122, 131] }, bk_battery: { file: 'props_shelter.png', rect: [618, 4, 112, 138] }, bk_bags: { file: 'props_shelter.png', rect: [734, 4, 150, 99] }, bk_stove: { file: 'props_shelter.png', rect: [888, 4, 107, 111] }, bk_rack: { file: 'props_shelter.png', rect: [4, 148, 94, 126] },
    bd_rug: { file: 'decals_shelter.png', rect: [4, 4, 230, 119] }, bd_tarp: { file: 'decals_shelter.png', rect: [238, 4, 229, 118] }, bd_card: { file: 'decals_shelter.png', rect: [471, 4, 222, 114] }, bd_arrow: { file: 'decals_shelter.png', rect: [697, 4, 122, 63] }, bd_tape: { file: 'decals_shelter.png', rect: [4, 127, 207, 104] }, bd_hazard: { file: 'decals_shelter.png', rect: [215, 127, 230, 121] }, bd_steps: { file: 'decals_shelter.png', rect: [449, 127, 195, 92] }, bd_drain: { file: 'decals_shelter.png', rect: [648, 127, 169, 85] }, bd_trash: { file: 'decals_shelter.png', rect: [821, 127, 112, 57] },
    // v2.0.120 바닥에 놓인 드랍 9종 (74절)
    gd_ammo_pistol: { file: 'drops_ground.png', rect: [4, 4, 48, 35] }, gd_ammo_auto: { file: 'drops_ground.png', rect: [56, 4, 63, 40] }, gd_ammo_shell: { file: 'drops_ground.png', rect: [123, 4, 51, 31] }, gd_ammo_sniper: { file: 'drops_ground.png', rect: [178, 4, 75, 57] }, gd_cash: { file: 'drops_ground.png', rect: [257, 4, 54, 37] }, gd_medkit: { file: 'drops_ground.png', rect: [315, 4, 60, 43] }, gd_pills: { file: 'drops_ground.png', rect: [379, 4, 54, 32] }, gd_scrap: { file: 'drops_ground.png', rect: [437, 4, 60, 38] }, gd_case: { file: 'drops_ground.png', rect: [501, 4, 72, 50] },
    in_pcbang: { file: 'props_interior3.png', rect: [4, 4, 276, 215] }, in_karaoke: { file: 'props_interior3.png', rect: [284, 4, 279, 181] }, in_snackbar: { file: 'props_interior3.png', rect: [567, 4, 194, 152] }, in_ticket: { file: 'props_interior3.png', rect: [765, 4, 87, 165] }, in_wait: { file: 'props_interior3.png', rect: [856, 4, 149, 136] }, in_salon: { file: 'props_interior3.png', rect: [4, 223, 137, 194] }, in_laundry: { file: 'props_interior3.png', rect: [145, 223, 178, 198] }, in_desk: { file: 'props_interior3.png', rect: [327, 223, 166, 184] }, in_shoelocker: { file: 'props_interior3.png', rect: [497, 223, 142, 187] }, in_counter: { file: 'props_interior3.png', rect: [643, 223, 225, 189] },
    tree: { file: 'props_street.png', rect: [4, 4, 118, 176] }, tree_g: { file: 'props_tree_g.png' }, fd_track: { file: 'fd_track.png' }, /* v2.1.146 변이체 맨발 자국 (tools/art/draw_tracks.py) */ /* v2.1.145 잔디에 심은 나무: 돌 화단 없음 */
    // props_vehicle.png
    bus: { file: 'props_vehicle.png', rect: [294, 207, 380, 303], mirror: true },
    car_a: { file: 'props_vehicle.png', rect: [4, 4, 276, 173], mirror: true },
    car_b: { file: 'props_vehicle.png', rect: [284, 4, 268, 199], mirror: true },
    car_burnt: { file: 'props_vehicle.png', rect: [678, 207, 276, 173], mirror: true },
    car_c: { file: 'props_vehicle.png', rect: [556, 4, 257, 182], mirror: true },
    police: { file: 'props_vehicle.png', rect: [4, 207, 286, 179], mirror: true },
    // props_object.png
    airdrop: { file: 'props_object.png', rect: [799, 4, 166, 149] },
    bag: { file: 'props_object.png', rect: [551, 4, 115, 119] },
    dumpster: { file: 'props_object.png', rect: [271, 4, 172, 176] },
    generator: { file: 'props_object.png', rect: [146, 194, 158, 148] },
    labcase: { file: 'props_object.png', rect: [4, 4, 152, 127] },
    locker: { file: 'props_object.png', rect: [447, 4, 100, 186] },
    mine: { file: 'props_object.png', rect: [308, 194, 70, 51] },
    nest: { file: 'props_object.png', rect: [382, 194, 268, 162] },
    safe: { file: 'props_object.png', rect: [670, 4, 125, 167] },
    // props_camp.png
    campfire: { file: 'props_camp.png', rect: [375, 182, 188, 105] },
    container: { file: 'props_camp.png', rect: [567, 182, 235, 218] },
    crates: { file: 'props_camp.png', rect: [487, 4, 191, 147] },
    maptable: { file: 'props_camp.png', rect: [4, 182, 187, 151] },
    radio: { file: 'props_camp.png', rect: [285, 182, 86, 242] },
    sandbags: { file: 'props_camp.png', rect: [806, 182, 178, 160] },
    tent: { file: 'props_camp.png', rect: [4, 4, 238, 165] },
    tent_medic: { file: 'props_camp.png', rect: [246, 4, 237, 166] },
    workbench: { file: 'props_camp.png', rect: [682, 4, 172, 174] },
    // v1.49.3 캠프가 커질 때 생기는 것 (props_growth.png)
    camp_laundry: { file: 'props_growth.png', rect: [4, 4, 453, 430] }, camp_garden: { file: 'props_growth.png', rect: [461, 4, 459, 331] },
    camp_lights: { file: 'props_growth.png', rect: [4, 438, 396, 440] }, camp_flag: { file: 'props_growth.png', rect: [404, 438, 250, 463], ax: 0.13 },
    // props_deco.png
    acunit: { file: 'props_deco.png', rect: [4, 180, 134, 146] },
    antenna: { file: 'props_deco.png', rect: [142, 180, 111, 158] },
    cart: { file: 'props_deco.png', rect: [449, 180, 128, 161] },
    debris: { file: 'props_deco.png', rect: [581, 180, 227, 145] },
    rubble_a: { file: 'props_deco.png', rect: [4, 4, 270, 149] },
    rubble_b: { file: 'props_deco.png', rect: [278, 4, 199, 110] },
    slab: { file: 'props_deco.png', rect: [481, 4, 292, 172] },
    tires: { file: 'props_deco.png', rect: [257, 180, 188, 134] },
    watertank: { file: 'props_deco.png', rect: [777, 4, 117, 167] },
    // props_seoul.png
    busstop: { file: 'props_seoul.png', rect: [4, 4, 346, 267], mirror: true },
    cross: { file: 'props_seoul.png', rect: [393, 529, 88, 243] },
    pocha: { file: 'props_seoul.png', rect: [354, 4, 342, 258] },
    pole: { file: 'props_seoul.png', rect: [700, 4, 120, 521] },
    scooter: { file: 'props_seoul.png', rect: [824, 4, 170, 164] },
    subway: { file: 'props_seoul.png', rect: [4, 529, 385, 246] },
    // props_interior1.png
    in_books: { file: 'props_interior1.png', rect: [443, 4, 148, 205], mirror: true },
    in_cafe: { file: 'props_interior1.png', rect: [154, 233, 188, 161] },
    in_elec: { file: 'props_interior1.png', rect: [758, 4, 243, 225], mirror: true },
    in_food: { file: 'props_interior1.png', rect: [346, 233, 196, 149] },
    in_mart: { file: 'props_interior1.png', rect: [4, 233, 146, 204], mirror: true },
    in_pc: { file: 'props_interior1.png', rect: [677, 233, 187, 183] },
    in_pharma: { file: 'props_interior1.png', rect: [238, 4, 201, 199], mirror: true },
    in_snack: { file: 'props_interior1.png', rect: [4, 4, 230, 205], mirror: true },
    in_washer: { file: 'props_interior1.png', rect: [546, 233, 127, 166] },
    // props_interior2.png
    in_bank: { file: 'props_interior2.png', rect: [525, 4, 167, 177] },
    in_bed: { file: 'props_interior2.png', rect: [193, 323, 182, 158] },
    in_boxes: { file: 'props_interior2.png', rect: [625, 185, 155, 125] },
    in_chair: { file: 'props_interior2.png', rect: [364, 185, 126, 98] },
    in_crate: { file: 'props_interior2.png', rect: [696, 4, 153, 131] },
    in_crate_open: { file: 'props_interior2.png', rect: [4, 185, 176, 134] },
    in_debris: { file: 'props_interior2.png', rect: [784, 185, 184, 97] },
    in_hosp: { file: 'props_interior2.png', rect: [4, 4, 193, 158] },
    in_police: { file: 'props_interior2.png', rect: [363, 4, 158, 148] },
    // props_turret.png (v1.31.2 · 윗줄 3개 사용)
    turret: { file: 'props_turret.png', rect: [4, 4, 258, 231] }, turret_flame: { file: 'props_turret.png', rect: [266, 4, 271, 246] }, turret_mortar: { file: 'props_turret.png', rect: [541, 4, 256, 230] },
  },
  // v1.35.1 아이콘 그림 (프롬프트 17 · icons_gear / icons_items / icons_skills) — 키는 아이콘 이름 (vest · medkit · ammo_pistol · rapid · roll …)
  // 예: vest: { file: 'icons_gear.png', rect: [x, y, w, h] } · 없으면 코드 아이콘
  icons: {
    // v2.1.65 새 스킬 아이콘 (프롬프트 112-1)
    sk_smoke: { file: 'icons_skills3.png', rect: [2, 2, 358, 358] }, sk_trap: { file: 'icons_skills3.png', rect: [365, 2, 358, 358] }, sk_arty: { file: 'icons_skills3.png', rect: [728, 2, 358, 358] },
    // v2.1.65 가방 단계별 아이콘 (프롬프트 117): 천가방 · 더플백 · 군용 배낭 · 전술 배낭
    bag0: { file: 'icons_bags.png', rect: [58, 34, 209, 258] }, bag1: { file: 'icons_bags.png', rect: [340, 30, 298, 265] }, bag2: { file: 'icons_bags.png', rect: [673, 2, 283, 321] }, bag3: { file: 'icons_bags.png', rect: [999, 3, 284, 320] },
    // v2.1.24 먹을거리 아이콘 13종 (프롬프트 90 · 91)
    can: { file: 'icons_food.png', rect: [1, 1, 144, 214] }, ramen: { file: 'icons_food.png', rect: [145, 1, 171, 222] }, gimbap: { file: 'icons_food.png', rect: [1, 223, 232, 202] }, water: { file: 'icons_food.png', rect: [233, 223, 92, 230] }, energy: { file: 'icons_food.png', rect: [324, 223, 107, 224] }, choco: { file: 'icons_food.png', rect: [1, 452, 195, 216] }, ration: { file: 'icons_food.png', rect: [196, 452, 214, 224] }, ion: { file: 'icons_food.png', rect: [410, 452, 97, 229] },
    bento: { file: 'icons_food2.png', rect: [1, 1, 381, 274] }, snack: { file: 'icons_food2.png', rect: [1, 275, 320, 320] }, hotbar: { file: 'icons_food2.png', rect: [1, 596, 298, 301] }, milk: { file: 'icons_food2.png', rect: [299, 596, 206, 299] }, coffee: { file: 'icons_food2.png', rect: [1, 897, 198, 293] },
    // v1.71 UI 아이콘 22종 (프롬프트 37 · 메뉴 버튼 · 기록 · 업적 · 지도)
    quest: { file: 'icons_ui1.png', rect: [4,4,263,194] }, stats: { file: 'icons_ui1.png', rect: [271,4,218,219] }, bag: { file: 'icons_ui1.png', rect: [493,4,257,273] }, settings: { file: 'icons_ui1.png', rect: [754,4,246,228] }, phone: { file: 'icons_ui1.png', rect: [4,281,238,258] }, map: { file: 'icons_ui1.png', rect: [246,281,291,208] }, lock: { file: 'icons_ui1.png', rect: [541,281,180,246] }, chip: { file: 'icons_ui1.png', rect: [725,281,268,192] },
    skull: { file: 'icons_ui2.png', rect: [4,4,228,238] }, warn: { file: 'icons_ui2.png', rect: [236,4,269,233] }, star: { file: 'icons_ui2.png', rect: [509,4,149,274] }, rad: { file: 'icons_ui2.png', rect: [662,4,246,248] }, radio: { file: 'icons_ui2.png', rect: [4,282,228,276] }, box: { file: 'icons_ui2.png', rect: [236,282,292,243] }, door: { file: 'icons_ui2.png', rect: [532,282,187,269] }, shield: { file: 'icons_ui2.png', rect: [723,282,208,289] }, bounty: { file: 'icons_ui2.png', rect: [4,575,218,264] },
    tip: { file: 'icons_ui3.png', rect: [4,4,262,412] }, compass: { file: 'icons_ui3.png', rect: [270,4,408,404] }, swords: { file: 'icons_ui3.png', rect: [4,420,397,430] }, growth: { file: 'icons_ui3.png', rect: [405,420,307,323] },
    // v1.49.12 총기 부품 12종 (프롬프트 22)
    att_reddot: { file: 'icons_attach1.png', rect: [4, 4, 169, 164] }, att_scope2: { file: 'icons_attach1.png', rect: [177, 4, 224, 202] }, att_scope4: { file: 'icons_attach1.png', rect: [405, 4, 322, 246] }, att_suppressor: { file: 'icons_attach1.png', rect: [4, 254, 297, 246] }, att_comp: { file: 'icons_attach1.png', rect: [305, 254, 224, 172] }, att_choke: { file: 'icons_attach1.png', rect: [533, 254, 221, 172] }, att_vgrip: { file: 'icons_attach1.png', rect: [758, 254, 134, 282] }, att_agrip: { file: 'icons_attach1.png', rect: [4, 540, 259, 174] }, att_laser: { file: 'icons_attach1.png', rect: [267, 540, 233, 159] },
    att_extmag: { file: 'icons_attach2.png', rect: [4, 4, 185, 308] }, att_dualmag: { file: 'icons_attach2.png', rect: [193, 4, 259, 293] }, att_drum: { file: 'icons_attach2.png', rect: [456, 4, 241, 281] },
    // v2.0.120 남은 UI 아이콘 6종 (78절)
    unlock: { file: 'icons_ui4.png', rect: [4, 4, 150, 211] }, megaphone: { file: 'icons_ui4.png', rect: [158, 4, 180, 173] }, hand: { file: 'icons_ui4.png', rect: [342, 4, 140, 180] }, tv: { file: 'icons_ui4.png', rect: [486, 4, 175, 176] }, flask: { file: 'icons_ui4.png', rect: [665, 4, 125, 193] }, unknown: { file: 'icons_ui4.png', rect: [4, 219, 125, 185] },
    hazmat: { file: 'icons_armor2.png', rect: [4, 4, 250, 262] }, bsuit: { file: 'icons_armor2.png', rect: [258, 4, 233, 262] }, eod: { file: 'icons_armor2.png', rect: [495, 4, 226, 262] }, // v2.0 52-4 갑옷 단계 아이콘 (3번은 크게 나와서 셋 다 같은 크기로 맞춤)
    vest: { file: 'icons_gear.png', rect: [4, 4, 160, 208] }, tactical: { file: 'icons_gear.png', rect: [168, 4, 194, 215] }, military: { file: 'icons_gear.png', rect: [366, 4, 226, 222] }, medkit: { file: 'icons_gear.png', rect: [792, 4, 155, 155] }, exo: { file: 'icons_gear.png', rect: [4, 230, 259, 261] }, belt: { file: 'icons_gear.png', rect: [267, 230, 234, 132] }, ammo: { file: 'icons_gear.png', rect: [505, 230, 222, 233] }, scrap: { file: 'icons_gear.png', rect: [731, 230, 196, 129] },
    molotov: { file: 'icons_items.png', rect: [4, 4, 189, 246] }, flash: { file: 'icons_items.png', rect: [197, 4, 116, 231] }, mine: { file: 'icons_items.png', rect: [317, 4, 227, 174] }, stim: { file: 'icons_items.png', rect: [548, 4, 193, 204] }, ammo_pistol: { file: 'icons_items.png', rect: [745, 4, 194, 157] }, plate: { file: 'icons_items.png', rect: [4, 254, 176, 232] }, ammo_shell: { file: 'icons_items.png', rect: [184, 254, 195, 225] }, ammo_sniper: { file: 'icons_items.png', rect: [383, 254, 199, 124] }, ammo_auto: { file: 'icons_items.png', rect: [586, 254, 127, 254] },
    rapid: { file: 'icons_skills.png', rect: [4, 4, 231, 238] }, grenade: { file: 'icons_skills.png', rect: [239, 4, 231, 238] }, heal: { file: 'icons_skills.png', rect: [474, 4, 231, 238] }, adren: { file: 'icons_skills.png', rect: [4, 246, 235, 240] }, turret: { file: 'icons_skills.png', rect: [243, 246, 233, 240] }, roll: { file: 'icons_skills.png', rect: [717, 246, 235, 240] },
  },
  // 소품 그림을 화면에 놓는 크기: w = 화면 가로(px, 확대 1배 기준) · y = 그림 아래쪽을 바닥 점보다 얼마나 아래에 둘지
  propFit: { // v2.1.20 실제 크기 점검: 사람 1.75m(35단위) 기준으로 가게 소품(냉장고 2m · 계산대 1m · 침대 2m 등)이 15~25% 작던 것을 키우고, 정수기 · 서류함처럼 너무 크던 것은 줄임
    // v2.1.29 작은 소품 (실제 크기 × 1.15) · 식당 · 바닥 잡동사니 (gw = 바닥에 깔리는 가로 길이, 월드 단위) · 벽 장식은 render.js WALL_DECOR
    sh_waterdisp: { w: 11.5, y: 6 }, sh_ficus: { w: 23, y: 6 }, sh_extinguisher: { w: 8, y: 6 }, sh_umbstand: { w: 11, y: 6 }, sh_trashbin: { w: 13, y: 6 }, sh_aframe: { w: 16, y: 6 }, sh_fallenshelf: { w: 30, y: 6 }, sh_baskets: { w: 13, y: 6 }, sh_cardpile: { w: 21, y: 6 },
    ck_pot: { w: 22, y: 6 }, ck_counter: { w: 46, y: 6 }, ck_table: { w: 58, y: 6 }, ck_rice: { w: 32, y: 6 }, ck_water: { w: 34, y: 6 }, ck_shelf: { w: 24, y: 6 }, ck_fish: { w: 32, y: 6 }, ck_tank: { w: 24, y: 6 }, ck_planter: { w: 30, y: 6 },
    fd_receipt: { w: 18, y: 0, gw: 18, ns: true }, fd_snack: { w: 16, y: 0, gw: 16, ns: true }, fd_glass: { w: 22, y: 0, gw: 22, ns: true }, fd_basket: { w: 24, y: 0, gw: 24, ns: true }, fd_umbrella: { w: 28, y: 0, gw: 28, ns: true }, fd_coins: { w: 16, y: 0, gw: 16, ns: true }, fd_foot: { w: 24, y: 0, gw: 24, ns: true }, fd_cups: { w: 19, y: 0, gw: 19, ns: true }, fd_pot: { w: 21, y: 0, gw: 21, ns: true },
    // v2.0.12 지역 특색 소품
    md_board: { w: 22, y: 4 }, md_stall: { w: 66, y: 4 }, md_flowercart: { w: 52, y: 4 }, md_shutter: { w: 56, y: 4 }, md_neonpole: { w: 22, y: 4 }, md_luggage: { w: 52, y: 4 }, md_vending: { w: 30, y: 4 }, md_amp: { w: 36, y: 4 }, md_bags: { w: 40, y: 4 },
    jn_pocha: { w: 92, y: 4 }, jn_gate: { w: 66, y: 4 }, jn_lantern: { w: 22, y: 4 }, jn_haetae: { w: 36, y: 4 }, jn_lights: { w: 56, y: 4 }, jn_marketstall: { w: 58, y: 4 }, jn_antique: { w: 36, y: 4 }, jn_stairs: { w: 52, y: 4 }, jn_drum: { w: 26, y: 4 },
    ys_booth: { w: 62, y: 4 }, ys_barrier: { w: 78, y: 4 }, ys_wire: { w: 74, y: 4 }, ys_nest: { w: 74, y: 4 }, ys_crates: { w: 48, y: 4 }, ys_camonet: { w: 82, y: 4 }, ys_generator: { w: 62, y: 4 }, ys_jeep: { w: 86, y: 4 }, ys_radio: { w: 44, y: 4 },
    yd_shelter: { w: 70, y: 4 }, yd_newsvan: { w: 84, y: 4 }, yd_ticker: { w: 24, y: 4 }, yd_tree: { w: 62, y: 4 }, yd_picnic: { w: 62, y: 4 }, yd_flag1: { w: 16, y: 4 }, yd_flag2: { w: 16, y: 4 }, yd_flag3: { w: 16, y: 4 }, yd_planter: { w: 64, y: 4 }, yd_gate: { w: 60, y: 4 }, yd_bikes: { w: 58, y: 4 },
    gn_billboard: { w: 62, y: 4 }, gn_club: { w: 70, y: 4 }, gn_coupe: { w: 82, y: 4 }, gn_valet: { w: 28, y: 4 }, gn_clinic: { w: 46, y: 4 }, gn_scooters: { w: 74, y: 4 }, gn_led: { w: 28, y: 4 }, gn_tea: { w: 54, y: 4 }, gn_window: { w: 42, y: 4 },
    js_booth: { w: 40, y: 4 }, js_balloon: { w: 52, y: 4 }, js_cotton: { w: 46, y: 4 }, js_horse: { w: 34, y: 4 }, js_turnstile: { w: 54, y: 4 }, js_mascot: { w: 44, y: 4 }, js_swanrack: { w: 58, y: 4 }, js_lampbench: { w: 46, y: 4 }, js_fireworks: { w: 44, y: 4 },
    lab_jars: { w: 46, y: 4 }, lab_hazmat: { w: 46, y: 4 }, lab_shower: { w: 40, y: 4 }, lab_barrels: { w: 42, y: 4 }, lab_centrifuge: { w: 48, y: 4 }, lab_gurney: { w: 30, y: 4 }, lab_rail: { w: 54, y: 4 }, lab_cell: { w: 44, y: 4 }, lab_power: { w: 40, y: 4 },
    tw2_reception: { w: 66, y: 4 }, tw2_vending: { w: 46, y: 4 }, tw2_revolve: { w: 44, y: 4 }, tw2_server: { w: 33, y: 4 }, tw2_trophy: { w: 38, y: 4 }, tw2_cubicles: { w: 76, y: 4 }, tw2_ceiling: { w: 60, y: 4 }, tw2_window: { w: 28, y: 4 }, tw2_cocoon: { w: 50, y: 4 },
    nd_drums: { w: 36, y: 4 }, nd_tank: { w: 54, y: 4 }, nd_pipes: { w: 58, y: 4 }, nd_crates: { w: 44, y: 4 }, nd_forklift: { w: 64, y: 4 }, nd_netrack: { w: 62, y: 4 }, nd_boat: { w: 76, y: 4 }, nd_salt: { w: 56, y: 4 }, nd_sign: { w: 24, y: 4 }, // v3.0
    hg2_angler: { w: 56, y: 4 }, hg2_gym: { w: 46, y: 4 }, hg2_noodle: { w: 62, y: 4 }, hg2_valve: { w: 22, y: 4 }, hg2_lifebuoy: { w: 18, y: 4 }, hg2_pontoon: { w: 74, y: 4 }, hg2_tent: { w: 66, y: 4 }, hg2_gantry: { w: 52, y: 4 }, hg2_boat: { w: 84, y: 4 },
    // v1.79
    lab_tank: { w: 30, y: 4 }, lab_bench: { w: 44, y: 4 }, lab_server: { w: 28, y: 4 }, lab_cryo: { w: 44, y: 4 }, lab_cage: { w: 40, y: 4 }, lab_drums: { w: 32, y: 4 }, lab_surgery: { w: 44, y: 4 }, lab_term: { w: 28, y: 4 }, lab_term2: { w: 30, y: 4 }, lab_shelf: { w: 42, y: 4 }, tw_desk: { w: 46, y: 4 }, tw_cabinet: { w: 28, y: 4 }, tw_meeting: { w: 50, y: 4 }, tw_cooler: { w: 11, y: 4 }, tw_plant: { w: 16, y: 4 }, tw_copier: { w: 32, y: 4 }, tw_boxes: { w: 40, y: 4 }, tw_roots: { w: 52, y: 4 }, tw_door: { w: 36, y: 4 }, tw_elev: { w: 30, y: 4 }, cf_target: { w: 20, y: 4 }, cf_locker: { w: 28, y: 4 }, cf_sandbag: { w: 76, y: 4 }, cf_booth: { w: 58, y: 4 }, cf_bench: { w: 60, y: 4 }, cf_drill: { w: 22, y: 4 }, cf_crane: { w: 50, y: 4 }, cf_crane2: { w: 50, y: 4 }, cf_cot: { w: 54, y: 4 }, cf_clinic: { w: 92, y: 4 }, cf_forklift: { w: 48, y: 4 }, dx_lift: { w: 62, y: 4 }, dx_labexit: { w: 62, y: 4 }, dx_up: { w: 56, y: 4 }, dx_twexit: { w: 62, y: 4 },
    truck: { w: 100, y: 18 }, taxi_o: { w: 92, y: 18 }, minibus: { w: 130, y: 24 }, taxi_s: { w: 92, y: 18 }, delivery: { w: 50, y: 5 }, van: { w: 98, y: 18 }, reefer: { w: 104, y: 20 }, handcart: { w: 34, y: 5 }, bikes: { w: 46, y: 6 },
    fishcart: { w: 40, y: 6 }, recycle: { w: 40, y: 6 }, phonebooth: { w: 27, y: 4 }, mailbox: { w: 14, y: 2 }, clothesbin: { w: 22, y: 4 }, vent: { w: 40, y: 8 }, kiosk: { w: 41, y: 8 }, trashpile: { w: 40, y: 6 }, wiretree: { w: 40, y: 6 },
    gates: { w: 64, y: 8 }, ticketm: { w: 28, y: 6 }, screendoor: { w: 60, y: 8 }, linemap: { w: 52, y: 4 }, chairs: { w: 50, y: 6 }, firebox: { w: 34, y: 6 }, stationkiosk: { w: 48, y: 10 }, stairs: { w: 72, y: 12 }, sandlamp: { w: 52, y: 8 },
    br_side: { w: 259, y: 75, sh: 0.04 }, br_side2: { w: 262, y: 75, sh: 0.04 }, br_post: { w: 30, y: 3 }, // 아치 1개 = 다리 8칸
    br_arch: { w: 124, y: 8 }, br_arch2: { w: 104, y: 8 }, br_pier: { w: 40, y: 6 }, br_lamp: { w: 40, y: 2 }, br_lamp2: { w: 42, y: 2 }, br_rail: { w: 62, y: 6 }, br_bench: { w: 72, y: 6 }, br_booth: { w: 44, y: 6 }, br_cables: { w: 24, y: 2 }, hg_rail: { w: 72, y: 8 }, hg_swan: { w: 56, y: 8 }, hg_bikes: { w: 64, y: 8 }, hg_ring: { w: 22, y: 2 }, hg_table: { w: 62, y: 6 }, hg_sandbag: { w: 58, y: 6 }, hg_boat: { w: 130, y: 16 }, hg_reeds: { w: 64, y: 6 }, hg_stump: { w: 34, y: 6 }, // v2.0 한강 소품
    haechi: { w: 36, y: 6 }, pavilion: { w: 110, y: 16 }, gym: { w: 42, y: 6 }, gym2: { w: 40, y: 6 }, busshelter: { w: 84, y: 10 }, fountain: { w: 96, y: 14 }, parasol: { w: 56, y: 8 }, palacewall: { w: 88, y: 12 }, bust: { w: 20, y: 4 }, barricades: { w: 56, y: 8 },
    carousel: { w: 150, y: 20 }, coaster: { w: 190, y: 16 }, swanboat: { w: 52, y: 8 }, gondola: { w: 48, y: 8 }, billboard: { w: 80, y: 6 }, floodlight: { w: 70, y: 6 }, tank: { w: 120, y: 20 }, ticketbooth: { w: 46, y: 8 }, riverboat: { w: 150, y: 20 },
    sh_conv: { w: 41, y: 6 }, sh_ramen: { w: 34, y: 6 }, sh_pharmcnt: { w: 41, y: 6 }, sh_pharmshelf: { w: 31, y: 6 }, sh_ticket: { w: 16, y: 6 }, sh_vault: { w: 31, y: 6 }, sh_cell: { w: 32, y: 6 }, sh_offdesk: { w: 32, y: 6 }, sh_lockers: { w: 32, y: 6 }, sh_shampoo: { w: 32, y: 6 }, sh_sofa: { w: 30, y: 6 }, sh_prodshelf: { w: 20, y: 6 }, sh_clothrack: { w: 35, y: 6 }, sh_press: { w: 32, y: 6 }, sh_stackwash: { w: 21, y: 6 }, sh_cafecase: { w: 31, y: 6 }, sh_booth: { w: 40, y: 6 }, sh_barstool: { w: 30, y: 6 }, sh_phonetable: { w: 34, y: 6 }, sh_tvwall: { w: 39, y: 6 }, sh_showcase: { w: 30, y: 6 }, sh_bookflat: { w: 36, y: 6 }, sh_readtable: { w: 34, y: 6 }, sh_curtain: { w: 32, y: 6 }, sh_docdesk: { w: 30, y: 6 }, sh_karaoketv: { w: 28, y: 6 }, sh_lockerwood: { w: 26, y: 6 }, // v2.1.21 사람 1.75m 기준 실제 높이로 맞춘 폭
    cm_sign: { w: 36, y: 6 }, cm_barricade: { w: 34, y: 6 }, cm_fence: { w: 34, y: 6 }, cm_barrier: { w: 26, y: 6 }, cm_trafo: { w: 36, y: 6 }, cm_trash: { w: 28, y: 6 }, cm_pole: { w: 31, y: 6 }, cm_manhole: { w: 24, y: 6 }, cm_timetable: { w: 34, y: 6 }, cm_stroller: { w: 16, y: 6 }, cm_wheelchair: { w: 27, y: 6 }, cm_pallet: { w: 17, y: 6 }, cm_crates: { w: 23, y: 6 }, cm_cart: { w: 48, y: 6 }, cm_planter: { w: 24, y: 6 }, cm_tent: { w: 40, y: 6 }, cm_carpet: { w: 16, y: 6 }, cm_tv: { w: 16, y: 6 }, dc_crack: { w: 84, y: 0, ns: true }, dc_blood: { w: 50, y: 0, ns: true }, dc_oil: { w: 72, y: 0, ns: true }, dc_glass: { w: 58, y: 0, ns: true }, dc_ash: { w: 64, y: 0, ns: true }, dc_drain: { w: 54, y: 0, ns: true }, dc_moss: { w: 52, y: 0, ns: true }, dc_paint: { w: 44, y: 0, ns: true }, sh_bed: { w: 40, y: 6 }, sh_cabinet: { w: 32, y: 6 }, sh_bank: { w: 37, y: 6 }, sh_police: { w: 44, y: 6 }, sh_pc: { w: 41, y: 6 }, sh_washer: { w: 39, y: 6 }, sh_karaoke: { w: 48, y: 6 }, sh_salon: { w: 38, y: 6 }, sh_school: { w: 46, y: 6 }, sh_books: { w: 29, y: 6 }, sh_cafetable: { w: 42, y: 6 }, sh_cafecounter: { w: 41, y: 6 }, sh_food: { w: 46, y: 6 }, sh_cooler: { w: 23, y: 6 }, sh_mart: { w: 41, y: 6 }, sh_cart: { w: 35, y: 6 }, sh_boxes: { w: 34, y: 6 }, sh_checkout: { w: 40, y: 6 }, // v2.0.78
    bk_fan: { w: 24, y: 6 }, bk_pipes: { w: 36, y: 6 }, bk_breaker: { w: 28, y: 6 }, bk_rations: { w: 34, y: 6 }, bk_filter: { w: 34, y: 6 }, bk_battery: { w: 30, y: 6 }, bk_bags: { w: 34, y: 6 }, bk_stove: { w: 28, y: 6 }, bk_rack: { w: 30, y: 6 }, bd_rug: { w: 72, y: 0, ns: true }, bd_tarp: { w: 64, y: 0, ns: true }, bd_card: { w: 60, y: 0, ns: true }, bd_arrow: { w: 38, y: 0, ns: true }, bd_tape: { w: 78, y: 0, ns: true }, bd_hazard: { w: 46, y: 0, ns: true }, bd_steps: { w: 62, y: 0, ns: true }, bd_drain: { w: 46, y: 0, ns: true }, bd_trash: { w: 36, y: 0, ns: true }, // v2.0.103
    gd_ammo_pistol: { w: 16, y: 1, ns: true }, gd_ammo_auto: { w: 21, y: 1, ns: true }, gd_ammo_shell: { w: 17, y: 1, ns: true }, gd_ammo_sniper: { w: 25, y: 1, ns: true }, gd_cash: { w: 18, y: 1, ns: true }, gd_medkit: { w: 20, y: 1, ns: true }, gd_pills: { w: 18, y: 1, ns: true }, gd_scrap: { w: 20, y: 1, ns: true }, gd_case: { w: 24, y: 1, ns: true }, // v2.0.120
    in_pcbang: { w: 70, y: 10 }, in_karaoke: { w: 50, y: 8 }, in_snackbar: { w: 54, y: 8 }, in_ticket: { w: 22, y: 4 }, in_wait: { w: 43, y: 6 }, in_salon: { w: 33, y: 6 }, in_laundry: { w: 44, y: 6 }, in_desk: { w: 35, y: 6 }, in_shoelocker: { w: 32, y: 6 }, in_counter: { w: 48, y: 8 }, // v1.58
    gate: { w: 415, y: 100 }, /* v1.59 5칸 → 7칸 */ overpass: { w: 300, y: 30 },
    lamp: { w: 66, y: 2 }, tree: { w: 68, y: 4 }, tree_g: { w: 74, y: 2 }, fd_track: { w: 22, y: 0, gw: 22, ns: true }, deadtree: { w: 78, y: 4 }, /* v1.21 실제 스케일 */ trash: { w: 34, y: 4 }, cone: { w: 13, y: 2 }, barrel: { w: 16, y: 3 },
    hydrant: { w: 12, y: 2 }, bench: { w: 40, y: 6 }, signal: { w: 64, y: 2 },
    car_a: { w: 92, y: 18 }, car_b: { w: 96, y: 18 }, car_c: { w: 92, y: 18 }, police: { w: 92, y: 18 }, bus: { w: 210, y: 40 }, car_burnt: { w: 92, y: 18 }, /* v1.21 2칸 승용차 · 5칸 버스 */
    dumpster: { w: 38, y: 8 }, locker: { w: 28, y: 6 }, labcase: { w: 20, y: 5 }, bag: { w: 15, y: 2 }, safe: { w: 26, y: 6 }, airdrop: { w: 38, y: 8 }, generator: { w: 40, y: 8 }, nest: { w: 96, y: 12 }, mine: { w: 18, y: 3 },
    tent: { w: 86, y: 18 }, tent_medic: { w: 86, y: 18 }, crates: { w: 48, y: 10 }, workbench: { w: 56, y: 10 }, maptable: { w: 50, y: 10 }, radio: { w: 40, y: 8 }, campfire: { w: 36, y: 6 }, container: { w: 70, y: 16 }, sandbags: { w: 54, y: 8 },
    camp_laundry: { w: 92, y: 10 }, camp_garden: { w: 58, y: 14 }, camp_lights: { w: 63, y: 6 }, camp_flag: { w: 34, y: 3 }, // v1.49.3
    rubble_a: { w: 60, y: 10 }, rubble_b: { w: 56, y: 10 }, slab: { w: 64, y: 12 }, watertank: { w: 26, y: 6 }, acunit: { w: 24, y: 6 }, antenna: { w: 22, y: 2 }, tires: { w: 30, y: 5 }, cart: { w: 30, y: 5 }, debris: { w: 46, y: 8 },
    // v1.25 건물 내부 (상가마다 진열대·탁자 등 한 칸짜리 · 장식은 그림이 있을 때만 바닥에 흩어 놓음)
    in_snack: { w: 42, y: 6 }, in_pharma: { w: 44, y: 6 }, in_books: { w: 34, y: 6 }, in_elec: { w: 41, y: 6 }, in_mart: { w: 39, y: 6 }, in_cafe: { w: 44, y: 6 },
    in_food: { w: 44, y: 6 }, in_washer: { w: 26, y: 5 }, in_pc: { w: 42, y: 6 },
    in_bank: { w: 39, y: 6 }, in_hosp: { w: 39, y: 6 }, in_police: { w: 41, y: 6 }, in_crate: { w: 32, y: 5 }, in_crate_open: { w: 26, y: 5 },
    in_chair: { w: 25, y: 3 }, in_boxes: { w: 34, y: 4 }, in_debris: { w: 30, y: 4 }, in_bed: { w: 44, y: 7 },
    turret: { w: 40, y: 5 }, turret_flame: { w: 40, y: 5 }, turret_mortar: { w: 42, y: 5 }, /* v1.31.2 포탑 */
    pole: { w: 30, y: 2 }, busstop: { w: 72, y: 10 }, pocha: { w: 74, y: 12 }, scooter: { w: 30, y: 4 }, subway: { w: 84, y: 14 }, cross: { w: 22, y: 2 }, /* v1.22 서울 거리 소품 */
  },

  // v1.19 건물 질감 (가공 도구의 「v1.19 건물 외벽 / 옥상 질감」). 외벽 = 건물 한 칸 × 한 층의 정면 그림, 옥상 = 위에서 본 바닥
  // 등록하면 건물 벽·옥상에 기울여 붙임 (없으면 코드로 그린 벽·창문)
  tex: { // v1.31 Gemini 질감 4장 — 외벽 6종 + 변형 5종 · 옥상 3종 · 실내 바닥 6종
    // v1.79 연구소 · 스카이타워 · 캠프 바닥/벽 (프롬프트 40 · 43 · 44)
    lab_f_steel: { file: 'tex_lab_floor.png', rect: [9, 94, 326, 318] }, lab_f_tile: { file: 'tex_lab_floor.png', rect: [350, 94, 324, 318] }, lab_f_grate: { file: 'tex_lab_floor.png', rect: [690, 94, 325, 318] },
    lab_w_concrete: { file: 'tex_lab_wall.png', rect: [9, 7, 326, 558] }, lab_w_white: { file: 'tex_lab_wall.png', rect: [348, 7, 328, 558] }, lab_w_bulk: { file: 'tex_lab_wall.png', rect: [690, 7, 325, 558] },
    tw_f_carpet: { file: 'tex_tower_floor.png', rect: [8, 40, 326, 326] }, tw_f_lobby: { file: 'tex_tower_floor.png', rect: [348, 40, 326, 326] }, tw_f_roots: { file: 'tex_tower_floor.png', rect: [690, 120, 326, 326] },
    tw_w_glass: { file: 'tex_tower_wall.png', rect: [8, 7, 326, 561] }, tw_w_office: { file: 'tex_tower_wall.png', rect: [347, 6, 330, 561] }, tw_w_roots: { file: 'tex_tower_wall.png', rect: [690, 6, 326, 562] },
    cp_tile: { file: 'tex_camp.png', rect: [8, 7, 326, 368] }, cp_tarp: { file: 'tex_camp.png', rect: [350, 8, 324, 367] }, cp_pallet: { file: 'tex_camp.png', rect: [690, 8, 325, 367] }, cp_rubber: { file: 'tex_camp.png', rect: [9, 390, 325, 368] }, cp_concrete: { file: 'tex_camp.png', rect: [350, 390, 325, 369] }, cp_gravel: { file: 'tex_camp.png', rect: [690, 390, 326, 369] },
    // v1.35.1 외벽은 tex_tall1~6 (세로 3:5) 로 바뀜 — 아래 키들은 그 그림을 가리킴
    // tex_facade.png
    f_apartment: { file: 'tex_tall1.png', rect: [3, 3, 332, 566] },
    f_brick: { file: 'tex_tall1.png', rect: [346, 3, 332, 566] },
    f_office: { file: 'tex_tall1.png', rect: [690, 3, 331, 566] },
    f_glass: { file: 'tex_tall2.png', rect: [3, 3, 332, 566] },
    f_burnt: { file: 'tex_tall2.png', rect: [346, 3, 332, 566] },
    f_shop: { file: 'tex_facade.png', rect: [661, 283, 317, 266] },
    // tex_facade2.png
    f_apartment2: { file: 'tex_tall2.png', rect: [689, 3, 332, 566] },
    f_brick2: { file: 'tex_tall3.png', rect: [3, 3, 330, 566] }, // v1.58 다시 그린 tex_tall3
    f_office2: { file: 'tex_tall3.png', rect: [347, 3, 330, 566] },
    f_glass2: { file: 'tex_tall3.png', rect: [691, 3, 330, 566] },
    f_burnt2: { file: 'tex_tall4.png', rect: [3, 3, 332, 566] },
    // tex_roof.png
    // v1.58 지역 외벽 (프롬프트 26절) — 패널 3개씩 · 오른쪽 분홍이 남은 건 잘라냄
    d1_signs: { file: 'tex_dist1.png', rect: [3, 3, 330, 566] }, d1_tile: { file: 'tex_dist1.png', rect: [347, 3, 330, 566] }, d1_hotel: { file: 'tex_dist1.png', rect: [691, 3, 282, 566] },
    d2_hanok: { file: 'tex_dist2.png', rect: [3, 3, 330, 566] }, d2_tile60: { file: 'tex_dist2.png', rect: [347, 3, 330, 566] }, d2_jewel: { file: 'tex_dist2.png', rect: [691, 3, 330, 566] },
    d3_elec: { file: 'tex_dist3.png', rect: [3, 3, 330, 566] }, d3_basewall: { file: 'tex_dist3.png', rect: [347, 3, 330, 566] }, d3_quarters: { file: 'tex_dist3.png', rect: [691, 3, 330, 566] },
    d4_granite: { file: 'tex_dist4.png', rect: [3, 3, 330, 566] }, d4_broadcast: { file: 'tex_dist4.png', rect: [347, 3, 330, 566] }, d4_riverapt: { file: 'tex_dist4.png', rect: [691, 3, 330, 566] },
    d5_clinic: { file: 'tex_dist5.png', rect: [3, 3, 330, 566] }, d5_officetel: { file: 'tex_dist5.png', rect: [347, 3, 330, 566] }, d5_glassstone: { file: 'tex_dist5.png', rect: [691, 3, 330, 566] },
    d6_aptside: { file: 'tex_dist6.png', rect: [3, 3, 330, 566] }, d6_corridor: { file: 'tex_dist6.png', rect: [347, 3, 330, 566] }, d6_mallshop: { file: 'tex_dist6.png', rect: [691, 3, 280, 566] },
    // v1.58 옥상 2 (27절): 기와 · 초록 방수페인트 · 함석 — 정사각으로 잘라 씀 (세 번째 아래 분홍 상자 피함)
    r_giwa: { file: 'tex_roof2.png', rect: [3, 3, 330, 330] }, r_green: { file: 'tex_roof2.png', rect: [350, 40, 324, 324] }, r_tin: { file: 'tex_roof2.png', rect: [692, 3, 328, 328] },
    // v1.58 바닥 2 (30절): 점자블록 보도 · 붉은 보도블록 · 버스전용차로 · 주차장 · 한강공원 길 · 횡단보도
    // v2.0 51-5a 한강 다리 바닥 (render.js bridgeTex): 중앙 노란 겹선 · 차선 · 전망 쉼터 보도블록 · 이음쇠 · 끊긴 끝 · 진흙 진입로
    b_center: { file: 'tex_bridge.png', rect: [7, 7, 298, 264] }, b_lane: { file: 'tex_bridge.png', rect: [315, 7, 297, 264] }, b_deck: { file: 'tex_bridge.png', rect: [622, 7, 287, 263] },
    b_joint: { file: 'tex_bridge.png', rect: [7, 281, 299, 264] }, b_broken: { file: 'tex_bridge.png', rect: [316, 281, 298, 264] }, b_mud: { file: 'tex_bridge.png', rect: [624, 281, 299, 264] },
    g_tactile: { file: 'tex_street2.png', rect: [3, 3, 330, 277] }, g_redbrick: { file: 'tex_street2.png', rect: [347, 3, 330, 277] }, g_buslane: { file: 'tex_street2.png', rect: [690, 3, 331, 277] },
    g_parking: { file: 'tex_street2.png', rect: [3, 292, 330, 277] }, g_parkpath: { file: 'tex_street2.png', rect: [347, 292, 330, 277] }, g_crosswalk: { file: 'tex_street2.png', rect: [690, 292, 331, 277] },
    r_concrete: { file: 'tex_roof.png', rect: [7, 7, 330, 342] },
    r_gravel: { file: 'tex_roof.png', rect: [347, 7, 330, 342] },
    r_tar: { file: 'tex_roof.png', rect: [687, 7, 330, 341] },
    // tex_floor.png
    fl_tile: { file: 'tex_floor.png', rect: [7, 7, 269, 273] },
    fl_wood: { file: 'tex_floor.png', rect: [286, 7, 264, 274] },
    fl_lino: { file: 'tex_floor.png', rect: [560, 7, 274, 274] },
    fl_carpet: { file: 'tex_floor.png', rect: [7, 291, 270, 275] },
    fl_marble: { file: 'tex_floor.png', rect: [287, 291, 265, 275] },
    fl_concrete: { file: 'tex_floor.png', rect: [562, 291, 280, 274] },
    // tex_street.png (v1.31.2 바닥 · 4×4칸에 나눠 펼침) — 아스팔트는 가장자리 차선을 잘라 냄
    gr_asphalt: { file: 'tex_street.png', rect: [28, 8, 198, 262] }, gr_sidewalk: { file: 'tex_street.png', rect: [263, 5, 243, 269] }, gr_grass: { file: 'tex_street.png', rect: [518, 5, 243, 269] },
    gr_grass2: { file: 'tex_street.png', rect: [773, 5, 244, 269] }, gr_dirt: { file: 'tex_street.png', rect: [7, 286, 244, 270] }, gr_water: { file: 'tex_street.png', rect: [263, 286, 243, 270] },
    gr_plaza: { file: 'tex_street.png', rect: [519, 286, 242, 270] },
    // tex_vines.png (v1.31.2 · 가운데 칸만)
    f_vines: { file: 'tex_vines.png', rect: [178, 2, 668, 1020] },
    // tex_ground.png (v1.31.2)
    g_shutter: { file: 'tex_ground.png', rect: [7, 5, 191, 268] }, g_glass: { file: 'tex_ground.png', rect: [212, 4, 190, 269] }, g_awning: { file: 'tex_ground.png', rect: [417, 5, 190, 268] },
    g_awning2: { file: 'tex_ground.png', rect: [622, 5, 190, 268] }, g_realty: { file: 'tex_ground.png', rect: [827, 5, 189, 267] }, g_salon: { file: 'tex_ground.png', rect: [7, 286, 191, 270] },
    g_grille: { file: 'tex_ground.png', rect: [211, 286, 191, 270] }, g_salon2: { file: 'tex_ground.png', rect: [417, 286, 190, 270] }, g_karaoke: { file: 'tex_ground.png', rect: [622, 287, 191, 269] },
    g_empty: { file: 'tex_ground.png', rect: [826, 286, 191, 270] },
    // tex_facade3.png (v1.31.2)
    f_tile: { file: 'tex_tall4.png', rect: [346, 3, 331, 566] }, f_villa: { file: 'tex_tall4.png', rect: [689, 3, 332, 566] }, f_corridor: { file: 'tex_tall5.png', rect: [3, 3, 332, 566] },
    f_signframe: { file: 'tex_tall5.png', rect: [346, 3, 332, 566] }, f_motel: { file: 'tex_tall5.png', rect: [689, 3, 332, 566] }, f_military: { file: 'tex_tall6.png', rect: [3, 3, 333, 566] },
    f_stone: { file: 'tex_tall6.png', rect: [345, 3, 333, 566] }, f_scaffold: { file: 'tex_tall6.png', rect: [689, 3, 332, 566] },
    // tex_shopfront1.png (v1.31.2)
    sf_conv: { file: 'tex_shopfront1.png', rect: [3, 3, 330, 333] }, sf_pharma: { file: 'tex_shopfront1.png', rect: [346, 3, 331, 333] }, sf_bank: { file: 'tex_shopfront1.png', rect: [692, 3, 329, 334] },
    sf_cafe: { file: 'tex_shopfront1.png', rect: [3, 351, 330, 329] }, sf_hosp: { file: 'tex_shopfront1.png', rect: [347, 351, 330, 329] }, sf_mart: { file: 'tex_shopfront1.png', rect: [692, 351, 329, 329] },
    // tex_shopfront2.png (v1.31.2)
    sf_academy: { file: 'tex_shopfront3.png', rect: [4, 4, 574, 572] }, // v1.71 학원 (프롬프트 39)
    sf_pc: { file: 'tex_shopfront2.png', rect: [3, 3, 329, 334] }, sf_police: { file: 'tex_shopfront2.png', rect: [346, 3, 332, 333] }, sf_food: { file: 'tex_shopfront2.png', rect: [692, 3, 329, 334] },
    sf_elec: { file: 'tex_shopfront2.png', rect: [3, 351, 329, 329] }, sf_books: { file: 'tex_shopfront2.png', rect: [347, 351, 331, 329] }, sf_laundry: { file: 'tex_shopfront2.png', rect: [692, 351, 329, 329] },
  },
  // 지역마다 쓰는 외벽 (zone 번호 → 후보). 1층은 f_shop. 강남 유리 고층은 항상 f_glass
  // v1.25 실내 바닥 질감 (가공 도구 「v1.25 실내 바닥 질감 6종」 → tex 안에 붙여넣기). 2×2칸에 한 장을 펼침
  // 상가 이름 → 소품 그림 · 바닥 질감 · 장식 (없는 그림은 지금처럼 코드로 그림)
  shopArt: {
    편의점: { obj: 'in_snack', floor: 'fl_tile', deco: 'in_counter', front: 'sf_conv' }, 약국: { obj: 'sh_cabinet', floor: 'fl_lino', front: 'sf_pharma' }, 마트: { obj: 'sh_mart', floor: 'fl_tile', front: 'sf_mart' },
    서점: { obj: 'sh_books', floor: 'fl_wood', front: 'sf_books' }, 전자상가: { obj: 'in_elec', floor: 'fl_tile', front: 'sf_elec' }, 카페: { obj: 'sh_cafetable', floor: 'fl_wood', front: 'sf_cafe' },
    분식집: { obj: 'sh_food', floor: 'fl_concrete', deco: 'in_snackbar', front: 'sf_food' }, 은행: { obj: 'sh_bank', floor: 'fl_marble', deco: ['in_ticket', 'in_wait'], front: 'sf_bank' }, 병원: { obj: 'sh_bed', floor: 'fl_lino', deco: ['in_bed', 'in_wait'], front: 'sf_hosp' },
    파출소: { obj: 'sh_police', floor: 'fl_marble', front: 'sf_police' }, PC방: { obj: 'sh_pc', floor: 'fl_carpet', deco: 'in_pcbang', front: 'sf_pc' }, 세탁소: { obj: 'sh_washer', floor: 'fl_concrete', deco: 'in_laundry', front: 'sf_laundry' },
    노래방: { obj: 'sh_karaoke', floor: 'fl_carpet', front: 'g_karaoke' }, 미용실: { obj: 'sh_salon', floor: 'fl_tile', deco: 'in_wait', front: 'g_salon' }, 학원: { obj: 'sh_school', floor: 'fl_lino', deco: 'in_shoelocker', front: 'sf_academy' }, // v1.58 실내 3 (32절)
  },
  // v1.31.1 지역마다 외벽 후보 — 그림이 없는 키는 건너뜀 (f_tile·f_villa… 는 v1.31.1 프롬프트 15-2)
  texZones: { 0: ['f_apartment', 'f_brick', 'f_apartment2', 'f_villa', 'f_tile'], // v1.58 d1_~d6_ = 지역 외벽 (26절)
    1: ['f_brick', 'f_apartment', 'f_office', 'f_brick2', 'f_apartment2', 'f_signframe', 'f_tile', 'f_motel', 'd1_signs', 'd1_tile', 'd1_hotel'],
    2: ['f_brick', 'f_apartment', 'f_brick2', 'f_apartment2', 'f_tile', 'f_villa', 'f_vines', 'f_signframe', 'd2_hanok', 'd2_hanok', 'd2_tile60', 'd2_jewel'],
    3: ['f_office', 'f_burnt', 'f_apartment', 'f_office2', 'f_military', 'f_scaffold', 'f_signframe', 'd3_elec', 'd3_basewall', 'd3_quarters'], // v1.40.2 f_burnt2(무너진 벽 구멍)는 건물 전체에 줄지어 기괴해서 뺌
    4: ['f_office', 'f_glass', 'f_burnt', 'f_office2', 'f_stone', 'f_scaffold', 'd4_granite', 'd4_broadcast', 'd4_riverapt'],
    6: ['f_glass', 'f_office', 'f_glass2', 'f_office2', 'f_stone', 'd5_clinic', 'd5_officetel', 'd5_glassstone'],
    7: ['f_apartment', 'f_burnt', 'f_brick', 'f_apartment2', 'f_corridor', 'f_villa', 'f_vines', 'd6_aptside', 'd6_corridor', 'd6_mallshop'] },
  // v1.31.1 일반 건물 1층 상가: 칸·면마다 이 중 하나 (f_shop + 프롬프트 15-1의 9종)
  groundSet: ['f_shop', 'g_shutter', 'g_glass', 'g_awning', 'g_awning2', 'g_phone', 'g_grille', 'g_salon', 'g_salon2', 'g_realty', 'g_karaoke', 'g_empty'], // v1.31 변형(…2) 섞어 반복 줄이기

  // 랜드마크 건물 그림 (가공 도구의 "랜드마크" 항목으로 가공). 없으면 코드로 그린 건물 사용
  vfx: { // v1.83 48절 전투 이펙트 (vfx_1.png 가로 아틀라스 · 칸마다 자기 크기)
    // v2.1.65 새 스킬 이펙트 (프롬프트 112-2): 연막 3단계 · 덫 (꺼짐 · 번쩍 A · B) · 포격 (표식 · 포탄 · 폭발)
    sm1: { file: 'vfx_skills3.png', rect: [72, 82, 164, 143] }, sm2: { file: 'vfx_skills3.png', rect: [345, 56, 234, 196] }, sm3: { file: 'vfx_skills3.png', rect: [631, 40, 278, 228] },
    // v2.1.82 근접 타격 이펙트 (프롬프트 123 · tools/art/cut_sheet.py): 도끼 궤적 · 회전 · 바닥 충격 · 맞은 자리 / 블레이드 궤적 · 찌르기 · X 섬광 · 맞은 자리
    mv_axe_arc: { file: 'vfx_melee.png', rect: [26, 21, 255, 266] }, mv_axe_spin: { file: 'vfx_melee.png', rect: [314, 61, 296, 186] }, mv_axe_ground: { file: 'vfx_melee.png', rect: [618, 63, 303, 182] }, mv_axe_hit: { file: 'vfx_melee.png', rect: [999, 81, 157, 146] },
    mv_blade_arc: { file: 'vfx_melee.png', rect: [70, 332, 168, 260] }, mv_blade_thrust: { file: 'vfx_melee.png', rect: [314, 413, 295, 97] }, mv_blade_x: { file: 'vfx_melee.png', rect: [650, 343, 239, 238] }, mv_blade_hit: { file: 'vfx_melee.png', rect: [1007, 392, 142, 140] },
    trap0: { file: 'vfx_skills3.png', rect: [10, 344, 287, 235] }, trapA: { file: 'vfx_skills3.png', rect: [318, 344, 287, 235] }, trapB: { file: 'vfx_skills3.png', rect: [626, 332, 287, 260] },
    arty_ring: { file: 'vfx_skills3.png', rect: [21, 693, 265, 153] }, arty_shell: { file: 'vfx_skills3.png', rect: [388, 626, 147, 288] }, arty_boom: { file: 'vfx_skills3.png', rect: [618, 649, 303, 241] },
    // v2.1.19 82절 전투 이펙트 2 (vfx_4.png): 피 웅덩이 · 피 튐 · 핏안개 · 피 자국 · 전기 · 금속 불꽃 · 산성 · 먼지 고리 · 살점
    vblood_pool: { file: 'vfx_4.png', rect: [4, 4, 247, 137] }, vblood_spray: { file: 'vfx_4.png', rect: [255, 4, 241, 183] }, vblood_mist: { file: 'vfx_4.png', rect: [500, 4, 246, 214] }, vblood_streak: { file: 'vfx_4.png', rect: [750, 4, 249, 144] }, velec: { file: 'vfx_4.png', rect: [4, 222, 237, 226] }, vsparks: { file: 'vfx_4.png', rect: [245, 222, 238, 223] }, vacid: { file: 'vfx_4.png', rect: [487, 222, 213, 163] }, vdust: { file: 'vfx_4.png', rect: [704, 222, 280, 190] }, vgibs: { file: 'vfx_4.png', rect: [4, 452, 194, 181] },
    mz_pistol: { file: 'vfx_2.png', rect: [4, 4, 102, 76] }, mz_rifle: { file: 'vfx_2.png', rect: [110, 4, 148, 84] }, mz_shotgun: { file: 'vfx_2.png', rect: [262, 4, 134, 108] }, mz_smg: { file: 'vfx_2.png', rect: [400, 4, 123, 85] }, hit_concrete: { file: 'vfx_2.png', rect: [527, 4, 125, 105] }, hit_metal: { file: 'vfx_2.png', rect: [656, 4, 121, 110] }, ricochet: { file: 'vfx_2.png', rect: [781, 4, 195, 97] }, casing: { file: 'vfx_2.png', rect: [980, 4, 59, 52] }, boom_ring: { file: 'vfx_2.png', rect: [1043, 4, 171, 102] }, deb_concrete: { file: 'vfx_3.png', rect: [4, 4, 164, 133] }, deb_wood: { file: 'vfx_3.png', rect: [172, 4, 146, 122] }, deb_glass: { file: 'vfx_3.png', rect: [322, 4, 143, 123] }, blood_s: { file: 'vfx_3.png', rect: [469, 4, 108, 82] }, blood_l: { file: 'vfx_3.png', rect: [581, 4, 158, 109] }, acid_splash: { file: 'vfx_3.png', rect: [743, 4, 145, 115] }, dust_puff: { file: 'vfx_3.png', rect: [892, 4, 147, 112] }, smoke_col: { file: 'vfx_3.png', rect: [1043, 4, 72, 112] }, ember: { file: 'vfx_3.png', rect: [1119, 4, 110, 111] }, // v2.0.92 70절 전투 이펙트 확장 (vfx_2 · vfx_3)
    flash: { file: 'vfx_1.png', rect: [0, 0, 107, 84] }, ball: { file: 'vfx_1.png', rect: [111, 0, 230, 167] }, ring: { file: 'vfx_1.png', rect: [345, 0, 220, 166] }, scorch: { file: 'vfx_1.png', rect: [571, 0, 220, 113] },
    acid: { file: 'vfx_1.png', rect: [795, 0, 207, 118] }, fire: { file: 'vfx_1.png', rect: [1006, 0, 171, 209] }, smoke: { file: 'vfx_1.png', rect: [1181, 0, 174, 173] }, blood: { file: 'vfx_1.png', rect: [1359, 0, 121, 65] },
  },
  landmarks: {
    // v1.7.3 Gemini 아트 6채
    cathedral: { file: 'cathedral.png' },
    bosingak: { file: 'bosingak.png' },
    base: { file: 'base.png' },
    tower63: { file: 'tower63.png' },
    coex: { file: 'coex.png' },
    lotte: { file: 'lotte.png' },
    pump: { file: 'pump.png' }, // v2.0 51-2 한강 배수 펌프장
  },
  sprites: {
    // 예시 (도구가 만들어 주는 형식):
    // zombie: { file: 'zombie.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 6] } },

    // v2.1.37 새 주인공 몸 (5방향 · 무기 없음 · 오른쪽 보는 기준 · 걷기 6칸) — render.js 의 NEW_BODY 가 조준 방향으로 고름
    pb_front: { file: 'pb_front.png', cell: 128, w: 192, anims: { idle: [0, 1, [1]], walk: [0, 6] }, headW: 21, heads: { idle: [[0,-103],[0,-102],[0,-104],[0,-103],[0,-102],[0,-104]], walk: [[0,-103],[0,-102],[0,-104],[0,-103],[0,-102],[0,-104]] } },
    pb_f34: { file: 'pb_f34.png', cell: 128, w: 192, anims: { idle: [0, 1, [1]], walk: [0, 6] }, headW: 23, heads: { idle: [[0,-100],[0,-100],[-1,-102],[1,-101],[0,-100],[-1,-104]], walk: [[0,-100],[0,-100],[-1,-102],[1,-101],[0,-100],[-1,-104]] } },
    pb_side: { file: 'pb_side.png', cell: 128, w: 192, anims: { idle: [0, 1, [1]], walk: [0, 6] }, headW: 19, heads: { idle: [[4,-102],[8,-101],[4,-104],[2,-102],[8,-101],[4,-103]], walk: [[4,-102],[8,-101],[4,-104],[2,-102],[8,-101],[4,-103]] } },
    pb_b34: { file: 'pb_b34.png', cell: 128, w: 192, anims: { idle: [0, 1, [1]], walk: [0, 6] }, headW: 19, heads: { idle: [[0,-103],[-2,-104],[-1,-103],[0,-102],[-1,-104],[-1,-103]], walk: [[0,-103],[-2,-104],[-1,-103],[0,-102],[-1,-104],[-1,-103]] } },
    pb_back: { file: 'pb_back.png', cell: 128, w: 192, anims: { idle: [0, 1, [1]], walk: [0, 6] }, headW: 18, heads: { idle: [[-1,-103],[-1,-101],[-1,-103],[-1,-103],[-1,-101],[-1,-104]], walk: [[-1,-103],[-1,-101],[-1,-103],[-1,-103],[-1,-101],[-1,-104]] } },
    // v1.7.2 Gemini 아트 (art_raw → 가공 도구): 기본 몸 + 방어구 4종
    player: { file: 'player.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] }, headW: 19, heads: { idle: [[4,-100],[4,-100],[4,-100],[4,-100]], walk: [[5,-97],[-1,-97],[0,-95],[2,-94],[3,-95],[-2,-95],[2,-95],[0,-93]], hit: [[-4,-99],[13,-95]], death: [[3,-100],[-36,-86],[-49,-79],[-52,-56],[-36,-51]] } },
    player_vest: { file: 'player_vest.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] }, headW: 20, heads: { idle: [[3,-102],[3,-99],[3,-102],[3,-99]], walk: [[4,-95],[-1,-98],[-1,-95],[2,-95],[2,-95],[-2,-95],[2,-95],[-1,-95]], hit: [[-3,-99],[13,-102]], death: [[4,-100],[-34,-84],[-49,-80],[-52,-57],[-35,-50]] } },
    player_tactical: { file: 'player_tactical.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] }, headW: 19, heads: { idle: [[4,-100],[3,-100],[4,-101],[4,-101]], walk: [[5,-94],[-1,-97],[-1,-95],[2,-94],[3,-95],[-2,-96],[2,-95],[0,-95]], hit: [[-4,-98],[14,-105]], death: [[3,-100],[-35,-86],[-49,-79],[-52,-57],[-36,-51]] } },
    player_military: { file: 'player_military.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] }, headW: 19, heads: { idle: [[4,-100],[3,-100],[4,-100],[4,-101]], walk: [[5,-96],[-1,-99],[-1,-95],[3,-95],[3,-97],[-2,-96],[2,-95],[-1,-95]], hit: [[-5,-99],[13,-95]], death: [[3,-100],[-37,-89],[-52,-83],[-47,-51],[-36,-51]] } },
    player_exo: { file: 'player_exo.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] }, headW: 19, heads: { idle: [[4,-100],[4,-101],[5,-101],[4,-100]], walk: [[5,-96],[-1,-99],[-2,-95],[3,-96],[4,-95],[-3,-96],[2,-95],[-1,-95]], hit: [[-9,-99],[14,-96]], death: [[11,-96],[-41,-88],[-53,-77],[-52,-58],[-54,-55]] } },
    // v1.7.3 Gemini 아트: 적 12종 · NPC 3명
    zombie: { file: 'zombie.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5, [0, 2, 3, 4]] } },
    // v2.0.33 지역별 감염자 외형 (능력치 · 동작은 같음 — foeKey 가 지역에 맞는 그림을 고름)
    zombie_myeongdong: { file: 'zombie_myeongdong.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    zombie_yeouido: { file: 'zombie_yeouido.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    zombie_gangnam: { file: 'zombie_gangnam.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    zombie_jamsil: { file: 'zombie_jamsil.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    zombie_jongno: { file: 'zombie_jongno.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    zombie_yongsan: { file: 'zombie_yongsan.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    dog: { file: 'dog.png', cell: 128, w: 256, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    // v2.1.51 세력별 새 적 6종 (Gemini · tools/art/cut_enemy.py)
    hunter: { file: 'hunter.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    riot_raider: { file: 'riot_raider.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    walker: { file: 'walker.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    sniper: { file: 'sniper.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    splitter: { file: 'splitter.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    pouncer: { file: 'pouncer.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    raider: { file: 'raider.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6, [0, 2, 3, 4, 5]] } },
    brute: { file: 'brute.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    drone: { file: 'drone.png', cell: 128, w: 224, anims: { idle: [0, 4], attack: [1, 4], hit: [2, 2], death: [3, 6] } },
    merc: { file: 'merc.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    subject: { file: 'subject.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    spitter: { file: 'spitter.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    sentry: { file: 'sentry.png', cell: 128, w: 192, anims: { idle: [0, 8], attack: [1, 8], hit: [2, 2], walk: [3, 4], death: [4, 6] } },
    shield: { file: 'shield.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 10, [2, 3, 4, 5, 6, 7, 8, 9]], attack: [2, 4, [1, 2, 3]], hit: [3, 2], death: [4, 5] } }, // v1.60 걷기 1~2칸 · 공격 1칸에 작은 사람 2~3명이 겹쳐 그려져 있어 뺌 (맞을 때 셋으로 갈라져 보이던 것)
    stalker: { file: 'stalker.png', cell: 128, w: 256, anims: { idle: [0, 4], walk: [1, 10], attack: [2, 4], hit: [3, 2, [0, 0]], death: [4, 5, [3, 2, 4, 1, 0]] } },
    boss: { file: 'boss.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 5], hit: [3, 2], death: [4, 6] } },
    deploy: { file: 'deploy.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    medic: { file: 'medic.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    merchant: { file: 'merchant.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    // v1.49.3 동료 3명 (돌격은 공격 줄 없음 → 대기 자세가 사격 자세) · 캠프 주민 3명 (작업복 아저씨 · 앞치마 아주머니 · 지팡이 할아버지)
    comp_assault: { file: 'comp_assault.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 2], death: [3, 5] } },
    comp_sniper: { file: 'comp_sniper.png', cell: 128, w: 192, anims: { idle: [0, 3], walk: [1, 5], attack: [2, 3], hit: [3, 2], death: [4, 6] } },
    comp_medic: { file: 'comp_medic.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 5], attack: [2, 5], hit: [3, 2], death: [4, 6] } },
    resident_a: { file: 'resident_a.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8] } },
    resident_b: { file: 'resident_b.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 4] } },
    resident_c: { file: 'resident_c.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 4] } },
    // v1.7.4 Gemini 아트: NPC 3명 · 보스 먹보·흑표
    captain: { file: 'captain.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    mechanic: { file: 'mechanic.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    stash: { file: 'stash.png', cell: 128, w: 192, anims: { idle: [0, 4] } },
    glutton: { file: 'glutton.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 5], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    panther: { file: 'panther.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    // v1.7.8 무기를 든 몸 (장총 long · 권총 pistol) × 방어구 5종
    player_exo_long: { file: 'player_exo_long.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], death: [3, 6] }, headW: 19, heads: { idle: [[3,-97],[3,-101],[3,-97],[3,-101]], walk: [[3,-95],[-4,-99],[-2,-99],[2,-99],[3,-99],[-1,-95],[2,-95],[2,-95]], attack: [[2,-96],[15,-94],[0,-96]], death: [[-1,-98],[-18,-90],[-27,-84],[-11,-69],[-52,-56],[-24,-63]] } },
    player_exo_pistol: { file: 'player_exo_pistol.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[5,-98],[5,-94],[4,-98],[5,-98]], walk: [[5,-94],[-2,-97],[-2,-94],[2,-97],[3,-97],[-3,-94],[2,-94],[-1,-97]], attack: [[3,-92],[7,-94],[3,-96]], hit: [[16,-100],[4,-90]], death: [[10,-92],[-36,-87],[-49,-76],[-1,-63],[1,-60]] } },
    player_long: { file: 'player_long.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 6] }, headW: 21, heads: { idle: [[5,-99],[5,-99],[5,-99],[6,-99]], walk: [[4,-97],[-3,-93],[-3,-93],[-1,-98],[0,-94],[-1,-97]], attack: [[3,-96],[3,-96],[25,-96],[4,-101]], hit: [[16,-90],[-4,-94]], death: [[-62,-71],[-55,-95],[1,-84],[-30,-67],[-36,-52],[23,-49]] } },
    player_military_long: { file: 'player_military_long.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 3], death: [4, 5] }, headW: 19, heads: { idle: [[3,-98],[3,-102],[3,-102],[3,-98]], walk: [[1,-94],[-2,-94],[-3,-94],[1,-94],[0,-94],[-2,-94],[-5,-94],[-2,-91]], attack: [[1,-99],[-3,-90],[0,-94]], hit: [[1,-98],[-3,-92],[-11,-94]], death: [[-1,-100],[-37,-92],[-43,-68],[-7,-65],[11,-59]] } },
    player_military_pistol: { file: 'player_military_pistol.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-98],[3,-94],[4,-99],[4,-98]], walk: [[2,-94],[0,-97],[-1,-94],[0,-94],[2,-97],[-2,-97],[2,-97],[2,-94]], attack: [[0,-98],[13,-95],[-4,-96]], hit: [[8,-97],[11,-93]], death: [[19,-97],[-47,-87],[-60,-84],[-19,-64],[7,-57]] } },
    player_pistol: { file: 'player_pistol.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 20, heads: { idle: [[4,-99],[5,-103],[5,-99],[6,-103]], walk: [[3,-95],[-2,-95],[0,-99],[2,-92],[4,-99],[-2,-96],[-3,-99],[3,-95]], attack: [[13,-103],[6,-98],[5,-98]], hit: [[1,-98],[22,-106]], death: [[-29,-94],[-49,-90],[-23,-54],[-3,-62],[14,-55]] } },
    player_tactical_long: { file: 'player_tactical_long.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 3], hit: [3, 2], death: [4, 5, [0, 1, 2, 3, 3]] }, headW: 19, heads: { idle: [[4,-97],[4,-101],[4,-97],[4,-97]], walk: [[5,-91],[-1,-94],[-2,-94],[3,-95],[3,-95],[-3,-94],[2,-95]], attack: [[2,-94],[1,-94],[1,-97]], hit: [[-16,-91],[18,-88]], death: [[-23,-92],[-31,-90],[-32,-80],[-10,-66],[-75,-51]] } },
    // v1.49.8 산탄총 든 몸 (프롬프트 21절) · v1.49.12 군용 강화복까지 5종
    player_shotgun: { file: 'player_shotgun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-100],[3,-95],[4,-100],[4,-100]], walk: [[6,-101],[-2,-101],[-3,-101],[-2,-101],[-1,-97],[0,-92],[-2,-101]], attack: [[-13,-93],[6,-102],[5,-102]], hit: [[-12,-102],[-13,-107]], death: [[2,-108],[-48,-95],[-50,-82],[-4,-53],[4,-51]] } },
    // v1.61 기관단총·기관총 든 몸 (프롬프트 33·34절) — heldBody 가 player[_방어구]_smg / _lmg 를 바로 씀 · 전술 기관단총 죽음 6번째 칸은 잘려서 뺌
    player_smg: { file: 'player_smg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-98],[4,-98],[4,-103],[4,-103]], walk: [[5,-93],[0,-96],[-2,-96],[0,-96],[3,-97],[-3,-96],[2,-93],[1,-93]], attack: [[2,-95],[-1,-96],[-1,-95]], hit: [[-3,-94],[14,-97]], death: [[-6,-96],[-48,-89],[-43,-80],[-51,-58],[-35,-51]] } },
    player_vest_smg: { file: 'player_vest_smg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 1], attack: [3, 2], death: [4, 5] }, headW: 18, heads: { idle: [[5,-95],[5,-98],[5,-98],[5,-98]], walk: [[3,-93],[-1,-89],[1,-86],[2,-89],[3,-89],[-2,-93],[1,-89],[0,-89]], hit: [[-2,-88]], attack: [[8,-84],[23,-86]], death: [[5,-93],[-33,-80],[-45,-74],[-48,-54],[-33,-47]] } },
    player_tactical_smg: { file: 'player_tactical_smg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 6, [0, 1, 2, 3, 4]] }, headW: 18, heads: { idle: [[4,-102],[3,-98],[4,-102],[3,-98]], walk: [[2,-88],[-2,-88],[-4,-88],[-1,-88],[1,-88],[-4,-92],[0,-88],[-3,-88]], attack: [[1,-87],[6,-85],[6,-79]], hit: [[5,-82],[4,-82]], death: [[4,-91],[-33,-80],[-17,-74],[-46,-52],[-29,-43],[-13,-35]] } },
    player_military_smg: { file: 'player_military_smg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], hit: [2, 1], attack: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[3,-98],[3,-98],[3,-98],[3,-98]], walk: [[3,-91],[4,-91],[-3,-91],[2,-91],[1,-91],[-3,-91],[-1,-91],[0,-91]], hit: [[3,-93]], attack: [[5,-89],[3,-90]], death: [[8,-92],[-32,-77],[-45,-73],[-48,-53],[-33,-46]] } },
    player_exo_smg: { file: 'player_exo_smg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 18, heads: { idle: [[7,-98],[6,-98],[6,-98],[6,-98]], walk: [[3,-94],[-3,-98],[-1,-98],[2,-94],[2,-94],[-2,-98],[0,-94],[2,-94]], attack: [[4,-96],[5,-81],[2,-94]], hit: [[-5,-97],[9,-97]], death: [[12,-91],[-37,-83],[-49,-74],[-41,-46],[-50,-53]] } },
    player_lmg: { file: 'player_lmg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 2], hit: [3, 2], death: [4, 5] }, headW: 20, heads: { idle: [[5,-98],[5,-98],[5,-98],[5,-98]], walk: [[8,-95],[4,-92],[6,-90],[6,-90],[2,-94],[3,-94],[1,-94]], attack: [[1,-94],[1,-97]], hit: [[-16,-91],[-17,-91]], death: [[3,-104],[-23,-92],[-39,-77],[-7,-59],[-35,-48]] } },
    player_vest_lmg: { file: 'player_vest_lmg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 4], attack: [2, 2], hit: [3, 3], death: [4, 4] }, headW: 19, heads: { idle: [[3,-98],[2,-98],[2,-98],[3,-94]], walk: [[2,-96],[0,-100],[-3,-96],[3,-92]], attack: [[4,-96],[3,-100]], hit: [[-5,-96],[-16,-94],[-18,-99]], death: [[-44,-74],[-67,-57],[2,-61],[5,-57]] } },
    player_tactical_lmg: { file: 'player_tactical_lmg.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 3], hit: [3, 2], death: [4, 6] }, headW: 20, heads: { idle: [[4,-102],[4,-102],[3,-102],[4,-102]], walk: [[6,-94],[6,-98],[-3,-98],[0,-98],[5,-98],[6,-94]], attack: [[8,-113],[-8,-100],[-8,-100]], hit: [[24,-98],[-7,-98]], death: [[-11,-101],[-47,-94],[-46,-91],[-7,-95],[-17,-69],[-34,-48]] } },
    player_military_lmg: { file: 'player_military_lmg.png', cell: 128, w: 192, anims: { idle: [0, 4], attack: [1, 3], walk: [2, 6], hit: [3, 2], death: [4, 6] }, headW: 19, heads: { idle: [[4,-98],[4,-98],[4,-98],[4,-98]], attack: [[2,-95],[21,-88],[-10,-88]], walk: [[3,-96],[3,-92],[1,-99],[0,-92],[2,-92],[3,-92]], hit: [[9,-97],[-16,-90]], death: [[-14,-93],[-34,-87],[-33,-62],[-18,-67],[8,-52],[6,-50]] } },
    player_exo_lmg: { file: 'player_exo_lmg.png', cell: 128, w: 192, anims: { idle: [0, 4], attack: [1, 2], walk: [2, 6], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-98],[1,-98],[1,-98],[1,-98]], attack: [[3,-98],[-1,-96]], walk: [[1,-98],[-2,-98],[-4,-98],[-1,-98],[1,-94],[2,-98]], hit: [[-3,-97],[17,-89]], death: [[10,-101],[-5,-98],[-44,-85],[-10,-66],[-61,-51]] } },
    player_vest_shotgun: { file: 'player_vest_shotgun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 20, heads: { idle: [[3,-97],[3,-97],[3,-99],[3,-97]], walk: [[1,-96],[4,-101],[2,-96],[2,-97],[-1,-99],[3,-99]], attack: [[-9,-93],[7,-94],[2,-96]], hit: [[8,-94],[11,-90]], death: [[-17,-96],[-2,-82],[-4,-65],[-4,-53],[-4,-55]] } }, // v2.1.82 새 그림 (프롬프트 124)
    player_tactical_shotgun: { file: 'player_tactical_shotgun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-99],[4,-99],[4,-99],[4,-99]], walk: [[6,-95],[1,-94],[0,-95],[4,-100],[5,-100],[-2,-103],[3,-95],[1,-95]], attack: [[-5,-92],[-9,-97],[7,-101]], hit: [[-17,-92],[-18,-91]], death: [[5,-108],[-49,-92],[-63,-79],[-53,-56],[-37,-52]] } },
    player_military_shotgun: { file: 'player_military_shotgun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[6,-99],[6,-99],[7,-99],[5,-99]], walk: [[6,-96],[1,-91],[-1,-91],[3,-92],[4,-92],[-2,-100],[3,-92],[0,-92]], attack: [[7,-94],[2,-93],[6,-90],[10,-99]], hit: [[2,-94],[9,-99]], death: [[7,-98],[-37,-89],[-43,-81],[-52,-58],[-36,-51]] } },
    player_exo_shotgun: { file: 'player_exo_shotgun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[2,-98],[2,-98],[2,-98],[3,-98]], walk: [[3,-94],[-5,-97],[-5,-96],[1,-96],[1,-96],[-5,-94],[-1,-91],[-3,-96]], attack: [[2,-95],[2,-87],[0,-95]], hit: [[-5,-95],[-9,-92]], death: [[9,-93],[-28,-90],[-51,-75],[-20,-61],[-8,-62]] } }, // v1.75 머리 위치 픽셀로 다시 (방독면이 반쯤 벗겨져 보이던 것)
    player_blaster: { file: 'player_blaster.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[4,-104],[4,-98],[4,-98],[4,-98]], walk: [[5,-95],[-1,-97],[0,-92],[4,-97],[3,-92],[-3,-95],[3,-92],[1,-92]], attack: [[8,-89],[5,-87],[4,-94]], hit: [[-12,-91],[-15,-93]], death: [[12,-107],[-37,-99],[-66,-86],[-59,-61],[-39,-53]] } }, // v1.55 신화 무기 몸
    player_vest_blaster: { file: 'player_vest_blaster.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[4,-98],[4,-98],[4,-98],[4,-93]], walk: [[5,-95],[0,-97],[1,-97],[4,-97],[4,-92],[-2,-95],[3,-92],[1,-92]], attack: [[2,-88],[8,-89],[7,-88]], hit: [[-12,-91],[-16,-87]], death: [[11,-94],[-35,-95],[-63,-82],[-59,-62],[-39,-53]] } }, // v1.55 신화 무기 몸
    player_tactical_blaster: { file: 'player_tactical_blaster.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[5,-98],[6,-98],[6,-104],[6,-104]], walk: [[4,-92],[-5,-96],[3,-92],[-2,-92],[3,-92],[-1,-92],[3,-92],[0,-92]], attack: [[3,-93],[-6,-87],[2,-93]], hit: [[18,-95],[15,-89]], death: [[26,-97],[-63,-89],[-57,-88],[-59,-62],[-40,-54]] } }, // v1.55 신화 무기 몸
    player_military_blaster: { file: 'player_military_blaster.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[7,-98],[7,-98],[7,-93],[8,-98]], walk: [[5,-89],[3,-86],[-3,-89],[-2,-90],[4,-89],[-2,-89],[5,-90],[-2,-89]], attack: [[7,-90],[5,-90],[7,-87]], hit: [[13,-91],[9,-93]], death: [[-42,-90],[-44,-86],[-54,-84],[-62,-69],[-50,-53]] } }, // v1.55 신화 무기 몸
    player_exo_blaster: { file: 'player_exo_blaster.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-97],[4,-97],[4,-97],[3,-98]], walk: [[2,-89],[-6,-95],[-6,-95],[0,-95],[0,-95],[-6,-95],[-1,-95],[-4,-93]], attack: [[-1,-95],[-1,-89],[-2,-104]], hit: [[-8,-97],[-1,-97]], death: [[10,-111],[-52,-101],[-60,-87],[-60,-66],[-60,-62],[13,-30]] } }, // v1.55 신화 무기 몸 // v1.75 머리 위치 픽셀로 다시 (방독면이 반쯤 벗겨져 보이던 것)
    player_f20: { file: 'player_f20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[5,-98],[5,-103],[4,-98],[4,-103]], walk: [[3,-90],[-3,-94],[0,-90],[2,-90],[3,-90],[-2,-94],[3,-94],[2,-94]], attack: [[-1,-98],[-2,-94],[2,-93]], hit: [[-5,-96],[-9,-91]], death: [[4,-98],[-35,-87],[-46,-73],[-52,-55],[-35,-48]] } }, // v1.55 신화 무기 몸
    player_vest_f20: { file: 'player_vest_f20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 18, heads: { idle: [[5,-98],[6,-98],[5,-93],[5,-98]], walk: [[3,-94],[-6,-94],[-1,-94],[2,-94],[3,-94],[-2,-94]], attack: [[5,-93],[7,-94],[6,-89]], hit: [[11,-93],[13,-91]], death: [[14,-104],[-39,-94],[-48,-83],[-55,-56],[-38,-52]] } }, // v1.55 신화 무기 몸
    player_tactical_f20: { file: 'player_tactical_f20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 3], death: [4, 5] }, headW: 17, heads: { idle: [[4,-94],[4,-98],[4,-98],[5,-98]], walk: [[6,-95],[-1,-98],[-1,-94],[5,-95],[5,-94],[-1,-95],[3,-95],[5,-91]], attack: [[12,-93],[6,-94],[7,-93]], hit: [[9,-97],[1,-98],[-2,-90]], death: [[-7,-97],[-32,-88],[-42,-75],[-52,-56],[-35,-48]] } }, // v1.55 신화 무기 몸
    player_military_f20: { file: 'player_military_f20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [2, 2], death: [3, 5] }, headW: 16, heads: { idle: [[4,-98],[5,-98],[4,-98],[4,-98]], walk: [[4,-93],[-1,-93],[-2,-93],[3,-93],[4,-89],[-3,-93],[2,-93],[3,-89]], attack: [[12,-92],[8,-92],[8,-92]], hit: [[12,-92],[8,-92]], death: [[-17,-97],[-52,-92],[-69,-89],[-55,-59],[-49,-53]] } }, // v1.55 신화 무기 몸
    player_exo_f20: { file: 'player_exo_f20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[3,-97],[2,-102],[3,-97],[2,-94]], walk: [[2,-95],[-7,-102],[-8,-102],[2,-91],[4,-107],[-7,-95]], attack: [[5,-93],[6,-90],[4,-92]], hit: [[2,-103],[-1,-91]], death: [[18,-104],[-51,-93],[-59,-82],[-57,-60],[-58,-57]] } }, // v1.55 신화 무기 몸 // v1.75 머리 위치 픽셀로 다시 (방독면이 반쯤 벗겨져 보이던 것)
    player_ox20: { file: 'player_ox20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[5,-98],[5,-103],[6,-98],[6,-103]], walk: [[5,-91],[0,-94],[-2,-94],[3,-90],[3,-90],[-3,-94],[2,-90]], attack: [[12,-96],[7,-90],[9,-95]], hit: [[-3,-93],[-4,-92]], death: [[5,-101],[-33,-82],[-59,-77],[-53,-57],[-35,-48]] } }, // v1.55 신화 무기 몸
    player_vest_ox20: { file: 'player_vest_ox20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 17, heads: { idle: [[4,-98],[5,-98],[4,-93],[4,-98]], walk: [[3,-93],[-3,-93],[-1,-89],[2,-93],[-2,-93],[-3,-93],[3,-93],[1,-93]], attack: [[19,-92],[3,-92],[12,-87]], hit: [[4,-98],[10,-94]], death: [[13,-104],[-37,-89],[-56,-86],[-61,-64],[-41,-56]] } }, // v1.55 신화 무기 몸
    player_tactical_ox20: { file: 'player_tactical_ox20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 3], death: [4, 5] }, headW: 17, heads: { idle: [[4,-98],[5,-106],[3,-103],[3,-98]], walk: [[6,-93],[-3,-93],[-2,-92],[4,-93],[4,-94],[-3,-101],[-2,-101],[2,-93]], attack: [[-1,-81],[-4,-93],[2,-94]], hit: [[-5,-98],[14,-93],[7,-98]], death: [[-1,-103],[-35,-84],[-51,-77],[-52,-55],[-37,-51]] } }, // v1.55 신화 무기 몸
    player_military_ox20: { file: 'player_military_ox20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 3], hit: [2, 2], death: [3, 6, [0, 2, 3, 4, 5]] }, headW: 17, heads: { idle: [[5,-98],[6,-103],[8,-103],[7,-98]], walk: [[6,-91],[0,-94],[-2,-87],[4,-91],[5,-91],[-1,-94],[1,-91]], attack: [[-3,-94],[5,-94],[5,-98]], hit: [[-3,-94],[5,-94]], death: [[-15,-92],[-31,-47],[-34,-87],[-44,-73],[-50,-53],[-35,-50]] } }, // v1.55 신화 무기 몸
    player_exo_ox20: { file: 'player_exo_ox20.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [2, 2], death: [3, 5] }, headW: 19, heads: { idle: [[3,-98],[0,-104],[2,-101],[1,-96]], walk: [[0,-89],[-5,-92],[-5,-91],[0,-91],[1,-94],[-6,-91],[-1,-89],[-3,-91]], attack: [[-4,-95],[9,-92],[5,-90]], hit: [[-4,-95],[9,-92]], death: [[-23,-86],[-36,-83],[-51,-76],[-48,-53],[-52,-53]] } }, // v1.55 신화 무기 몸 // v1.75 머리 위치 픽셀로 다시 (방독면이 반쯤 벗겨져 보이던 것)
    // v1.50.3 등 모습 (위로 겨눌 때 · 프롬프트 23) · v1.50.4 전술 조끼까지 5종
    player_back: { file: 'player_back.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8] }, headW: 19, heads: { idle: [[-1,-98],[-1,-98],[-1,-101],[-1,-101]], walk: [[0,-93],[-1,-93],[8,-93],[7,-96],[9,-93],[10,-93],[4,-91],[5,-91]] } },
    player_vest_back: { file: 'player_vest_back.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8] }, headW: 19, heads: { idle: [[0,-99],[-1,-99],[0,-99],[0,-104]], walk: [[0,-104],[0,-98],[2,-95],[2,-101],[4,-100],[2,-95],[3,-95],[2,-95]] } },
    player_tactical_back: { file: 'player_tactical_back.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8] }, headW: 19, heads: { idle: [[-3,-99],[-2,-92],[-3,-99],[-1,-101]], walk: [[3,-95],[0,-95],[-1,-95],[3,-92],[4,-92],[-2,-95],[3,-92],[-2,-100]] } },
    player_military_back: { file: 'player_military_back.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 19, heads: { idle: [[-4,-100],[-4,-100],[-4,-100],[-4,-100]], walk: [[-2,-101],[-3,-101],[2,-97],[1,-97],[-4,-103],[4,-103]] } },
    player_exo_back: { file: 'player_exo_back.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8] }, headW: 19, heads: { idle: [[-3,-100],[-3,-100],[-3,-100],[-2,-104]], walk: [[3,-89],[0,-92],[-2,-96],[2,-96],[4,-93],[-3,-96],[2,-89],[-1,-96]] } },
    player_tactical_pistol: { file: 'player_tactical_pistol.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], death: [3, 5] }, headW: 19, heads: { idle: [[4,-98],[3,-98],[3,-102],[3,-102]], walk: [[2,-93],[-2,-93],[-2,-90],[1,-94],[2,-94],[-1,-94],[1,-94],[3,-94]], attack: [[1,-97],[8,-92],[1,-95]], death: [[7,-97],[-24,-88],[-54,-82],[-29,-65],[14,-56]] } },
    player_vest_long: { file: 'player_vest_long.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[5,-94],[6,-97],[6,-101],[6,-97]], walk: [[3,-91],[-1,-92],[1,-95],[2,-91],[4,-95],[-1,-92],[1,-95],[3,-95]], attack: [[3,-94],[5,-92],[2,-98]], hit: [[-11,-95],[-9,-90]], death: [[-4,-87],[-41,-81],[-58,-71],[-26,-83],[11,-57]] } },
    player_vest_pistol: { file: 'player_vest_pistol.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], death: [3, 5] }, headW: 20, heads: { idle: [[3,-98],[3,-98],[3,-102],[3,-98]], walk: [[4,-94],[-2,-97],[-1,-94],[2,-94],[2,-94],[-2,-94],[2,-94],[0,-94]], attack: [[-3,-98],[16,-95],[2,-92]], death: [[12,-77],[-49,-91],[-52,-70],[-53,-59],[-43,-50]] } },
    // v1.8.0 Gemini 아트: 보스 7종 · 둔기 든 몸 3종
    argos: { file: 'argos.png', cell: 128, w: 288, anims: { idle: [0, 4], attack: [1, 4], hit: [2, 2], death: [3, 5] } },
    babel: { file: 'babel.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 3], hit: [3, 2, [0, 0]], death: [4, 6] } },
    goliath: { file: 'goliath.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 4], hit: [3, 2], death: [4, 6, [0, 1, 2, 3, 4]] } },
    hawk: { file: 'hawk.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    raven: { file: 'raven.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    redfang: { file: 'redfang.png', cell: 128, w: 256, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    viper: { file: 'viper.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    player_heavy: { file: 'player_heavy.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 5], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[5,-102],[4,-98],[4,-98],[4,-102]], walk: [[2,-94],[-2,-94],[1,-94],[2,-97],[2,-97],[1,-94],[0,-94],[-1,-94]], attack: [[-10,-94],[7,-91],[5,-93],[9,-89],[23,-94]], hit: [[13,-95],[11,-94]], death: [[11,-94],[9,-90],[-52,-73],[-53,-54],[-35,-50]] } },
    player_vest_heavy: { file: 'player_vest_heavy.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] }, headW: 20, heads: { idle: [[4,-98],[4,-98],[3,-98],[3,-102]], walk: [[5,-94],[-2,-97],[-1,-94],[2,-94],[2,-97],[-1,-94],[2,-94],[-1,-94]], attack: [[-9,-84],[-15,-96],[-14,-95],[6,-92]], hit: [[11,-96],[15,-89]], death: [[8,-105],[-29,-91],[-38,-80],[9,-56],[9,-56]] } },
    player_tactical_heavy: { file: 'player_tactical_heavy.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] }, headW: 20, heads: { idle: [[2,-99],[2,-99],[12,-102],[2,-102]], walk: [[-1,-95],[0,-97],[9,-93],[9,-97],[1,-100],[-1,-95]], attack: [[-21,-93],[12,-95],[8,-96],[11,-100]], hit: [[5,-95],[9,-93]], death: [[-9,-96],[-6,-75],[-13,-59],[-12,-45],[-12,-44]] } }, // v2.1.82 새 그림 (프롬프트 124)
    // v1.31 Gemini 그림 2차: 보스 8종 · 블레이드 든 몸 5종 · 둔기 든 몸(군용·외골격) 2종
    anvil: { file: 'anvil.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    butcher: { file: 'butcher.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 5], attack: [2, 5], hit: [3, 2], death: [4, 5] } },
    cerberus: { file: 'cerberus.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    chimera: { file: 'chimera.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    // v1.83 46 · 49절: 스카이타워 보스 「뿌리」 · 던전 전용 적 2종
    root: { file: 'root.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    researcher: { file: 'researcher.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    guardbot: { file: 'guardbot.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    colony: { file: 'colony.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6] } },
    queen: { file: 'queen.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    shade: { file: 'shade.png', cell: 128, w: 307, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 4] } },
    drowned: { file: 'drowned.png', cell: 128, w: 224, anims: { idle: [0, 4], walk: [1, 4], attack: [2, 4], hit: [3, 2], death: [4, 6] } }, // v2.0 51-1 물귀신 (걷기 = 기어 오는 4장)
    warden: { file: 'warden.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } },
    sumun: { file: 'sumun.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } }, // v2.0 51-3 한강 수문장
    leech: { file: 'leech.png', cell: 128, w: 307, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } }, // v2.0 51-4 거머리
    heuksu: { file: 'heuksu.png', cell: 128, w: 243, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] } }, // v1.98.24 53-1 어설트 보스 흑수
    player_blade: { file: 'player_blade.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[4,-104],[4,-99],[4,-95],[4,-99]], walk: [[6,-99],[1,-98],[0,-95],[4,-99],[5,-104],[-2,-98],[1,-99],[1,-95]], attack: [[-11,-99],[-9,-100],[-10,-96],[5,-96]], hit: [[-1,-97],[12,-95]], death: [[-28,-99],[-33,-92],[-44,-82],[-13,-59],[6,-59]] } },
    player_vest_blade: { file: 'player_vest_blade.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 5], hit: [3, 2], death: [4, 6] }, headW: 18, heads: { idle: [[4,-99],[3,-99],[3,-104],[3,-104]], walk: [[3,-95],[1,-98],[-1,-90],[2,-90],[2,-95],[-2,-98],[1,-90],[-1,-95]], attack: [[-18,-106],[18,-97],[-20,-92],[10,-92],[40,-98]], hit: [[-4,-97],[-1,-95]], death: [[5,-98],[-28,-92],[-27,-80],[-53,-56],[7,-58],[-36,-48]] } },
    player_tactical_blade: { file: 'player_tactical_blade.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 4], hit: [3, 2], death: [4, 6] }, headW: 18, heads: { idle: [[4,-99],[4,-99],[4,-104],[4,-99]], walk: [[6,-95],[1,-94],[0,-95],[3,-95],[4,-100],[-3,-98],[3,-95],[1,-100]], attack: [[7,-100],[21,-96],[34,-96],[12,-96]], hit: [[-4,-97],[24,-89]], death: [[-4,-102],[-53,-89],[-40,-82],[-25,-66],[0,-58],[-3,-58]] } },
    player_military_blade: { file: 'player_military_blade.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 7], attack: [2, 4], hit: [3, 2], death: [4, 6] }, headW: 18, heads: { idle: [[3,-99],[3,-99],[3,-99],[3,-99]], walk: [[6,-95],[1,-94],[-1,-98],[4,-100],[4,-95],[-2,-94],[3,-95]], attack: [[-17,-102],[-19,-95],[10,-96],[10,-96]], hit: [[-13,-99],[21,-90]], death: [[6,-103],[-52,-91],[-24,-84],[-55,-60],[-3,-56],[-3,-55]] } },
    player_exo_blade: { file: 'player_exo_blade.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 5], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[3,-99],[3,-99],[3,-99],[3,-95]], walk: [[4,-98],[-2,-98],[-3,-107],[1,-98],[2,-102],[-6,-98],[1,-107],[-1,-95]], attack: [[-25,-104],[8,-95],[26,-100],[8,-100],[5,-100]], hit: [[-12,-97],[-7,-100]], death: [[11,-97],[-26,-91],[-19,-85],[-19,-66],[-14,-61]] } }, // v1.75 머리 위치 픽셀로 다시 (방독면이 반쯤 벗겨져 보이던 것)
    player_military_heavy: { file: 'player_military_heavy.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6], attack: [2, 4], hit: [3, 2], death: [4, 5] }, headW: 19, heads: { idle: [[5,-100],[5,-99],[5,-99],[5,-100]], walk: [[4,-99],[0,-93],[2,-98],[2,-96],[0,-96],[4,-99]], attack: [[1,-93],[8,-92],[8,-96],[3,-102]], hit: [[-11,-97],[8,-96]], death: [[-9,-97],[-20,-83],[-5,-68],[3,-52],[-18,-39]] } }, // v2.1.83 새 그림 (프롬프트 124-3 · 큰 소방 도끼) · 머리 위치는 얼굴로 직접 잼 (도구가 도끼 머리를 잡음) · v2.1.89 다른 그림과 같은 기준(머리 꼭대기 -2px)으로 다시 잼 — 6px 높아 헬멧 밑으로 턱이 보이던 것
    player_exo_heavy: { file: 'player_exo_heavy.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 8], attack: [2, 5], hit: [3, 2], death: [4, 5] }, headW: 18, heads: { idle: [[4,-104],[3,-99],[4,-99],[5,-99]], walk: [[6,-98],[0,-94],[-1,-91],[3,-98],[4,-98],[-3,-94],[2,-95],[1,-95]], attack: [[-15,-97],[-1,-103],[2,-101],[2,-97],[2,-97]], hit: [[5,-96],[5,-98]], death: [[12,-97],[-30,-87],[-25,-79],[-22,-70],[-20,-66]] } },
  },
};
// v2.0 갑옷 단계 몸 그림: 군용 강화복 몸(무기별 12장)에서 목 아래 갑옷 색만 바꾼 그림 (tools/art/recolor_armor.py — 새로 그리지 않음)
// 방호 강화복 Lv30 = 화학 방호 노랑 · 블랙선 전투복 Lv40 = 흑연 + 노란 모서리 · 처리반 강화복 Lv50 = 강철 회색 / 칸 · 동작 · 머리 위치는 군용 강화복과 같음
// v2.1.82 근접 무기 든 뒷모습 (프롬프트 124-4): 한 장에 도끼(1 · 2줄) + 블레이드(3 · 4줄) → 두 몸 그림으로 나눠 등록 · 머리 위치는 블레이드 줄 값(도끼 줄은 도끼 머리를 사람 머리로 잡기도 함)
ART.sprites.player_back_axe = { file: 'player_back_melee.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 19, heads: { idle: [[0,-104],[0,-104],[0,-108],[0,-108]], walk: [[3,-103],[3,-106],[3,-103],[4,-106],[4,-106],[4,-106]] } };
ART.sprites.player_back_blade = { file: 'player_back_melee.png', cell: 128, w: 192, anims: { idle: [2, 4], walk: [3, 6] }, headW: 19, heads: { idle: [[0,-104],[0,-104],[0,-108],[0,-108]], walk: [[3,-103],[3,-106],[3,-103],[4,-106],[4,-106],[4,-106]] } };
ART.sprites.player_vest_back_axe = { file: 'player_vest_back_melee.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 18, heads: { idle: [[-1,-101],[0,-97],[0,-101],[0,-97]], walk: [[-1,-98],[2,-95],[5,-98],[4,-95],[4,-98],[2,-95]] } };
ART.sprites.player_vest_back_blade = { file: 'player_vest_back_melee.png', cell: 128, w: 192, anims: { idle: [2, 4], walk: [3, 6] }, headW: 18, heads: { idle: [[-1,-101],[0,-97],[0,-101],[0,-97]], walk: [[-1,-98],[2,-95],[5,-98],[4,-95],[4,-98],[2,-95]] } };
ART.sprites.player_tactical_back_axe = { file: 'player_tactical_back_melee.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 19, heads: { idle: [[-1,-99],[-1,-99],[-1,-99],[0,-99]], walk: [[-1,-97],[0,-97],[0,-97],[1,-98],[0,-100],[1,-97]] } };
ART.sprites.player_tactical_back_blade = { file: 'player_tactical_back_melee.png', cell: 128, w: 192, anims: { idle: [2, 4], walk: [3, 6] }, headW: 19, heads: { idle: [[-1,-99],[-1,-99],[-1,-99],[0,-99]], walk: [[-1,-97],[0,-97],[0,-97],[1,-98],[0,-100],[1,-97]] } };
ART.sprites.player_military_back_axe = { file: 'player_military_back_melee.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 19, heads: { idle: [[-1,-96],[-1,-96],[-1,-96],[-1,-100]], walk: [[-3,-98],[2,-95],[-1,-98],[3,-99],[-2,-98],[2,-95]] } };
ART.sprites.player_military_back_blade = { file: 'player_military_back_melee.png', cell: 128, w: 192, anims: { idle: [2, 4], walk: [3, 6] }, headW: 19, heads: { idle: [[-1,-96],[-1,-96],[-1,-96],[-1,-100]], walk: [[-3,-98],[2,-95],[-1,-98],[3,-99],[-2,-98],[2,-95]] } };
ART.sprites.player_exo_back_axe = { file: 'player_exo_back_melee.png', cell: 128, w: 192, anims: { idle: [0, 4], walk: [1, 6] }, headW: 19, heads: { idle: [[-3,-99],[-3,-99],[-3,-99],[-3,-99]], walk: [[-2,-99],[-1,-96],[1,-96],[-1,-98],[1,-95],[1,-95]] } };
ART.sprites.player_exo_back_blade = { file: 'player_exo_back_melee.png', cell: 128, w: 192, anims: { idle: [2, 4], walk: [3, 6] }, headW: 19, heads: { idle: [[-3,-99],[-3,-99],[-3,-99],[-3,-99]], walk: [[-2,-99],[-1,-96],[1,-96],[-1,-98],[1,-95],[1,-95]] } };
// v2.1.108 방어구 없는 근접 뒷모습(player_back_melee.png)만 머리가 크고 몸이 넓게 그려져 앞모습 · 총 든 뒷모습보다 확 커 보임 → 가로 ×0.8 · 전체 ×0.94 (가로 합계 ×0.75) · 헬멧 폭도 맞춤
for (const k of ['player_back_axe', 'player_back_blade']) Object.assign(ART.sprites[k], { fit: 0.94, fitX: 0.8, headW: 16 });
for (const nk of ['hazmat', 'bsuit', 'eod'])
  for (const k of Object.keys(ART.sprites)) if (k === 'player_military' || k.startsWith('player_military_')) { const n = k.replace('military', nk); if (!ART.sprites[n]) ART.sprites[n] = { ...ART.sprites[k], file: ART.sprites[k].file.replace('military', nk) }; }
// v2.1.52 세력 표식(벽 장식) · 세력 구역 소품 — tools/art/cut_faction.py
Object.assign(ART.props, {
  fm_claw: { file: 'marks_faction.png', rect: [2, 2, 134, 134] },
  fm_slime: { file: 'marks_faction.png', rect: [138, 2, 130, 118] },
  fm_eggs: { file: 'marks_faction.png', rect: [270, 2, 134, 134] },
  fm_skull: { file: 'marks_faction.png', rect: [406, 2, 114, 116] },
  fm_tally: { file: 'marks_faction.png', rect: [522, 2, 134, 134] },
  fm_arrow: { file: 'marks_faction.png', rect: [658, 2, 120, 68] },
  fm_crate: { file: 'marks_faction.png', rect: [780, 2, 134, 134] },
  fm_sun: { file: 'marks_faction.png', rect: [2, 138, 134, 134] },
  fm_star: { file: 'marks_faction.png', rect: [138, 138, 134, 114] },
  fp_rd_barricade: { file: 'props_faction.png', rect: [2, 2, 152, 122] },
  fp_rd_lookout: { file: 'props_faction.png', rect: [156, 2, 117, 157] },
  fp_rd_stall: { file: 'props_faction.png', rect: [275, 2, 142, 144] },
  fp_mil_checkpoint: { file: 'props_faction.png', rect: [419, 2, 142, 114] },
  fp_mil_sentry: { file: 'props_faction.png', rect: [563, 2, 102, 122] },
  fp_mil_crates: { file: 'props_faction.png', rect: [667, 2, 140, 114] },
  fp_bs_container: { file: 'props_faction.png', rect: [809, 2, 152, 136] },
  fp_bs_cart: { file: 'props_faction.png', rect: [2, 161, 117, 130] },
  fp_bs_cases: { file: 'props_faction.png', rect: [121, 161, 138, 128] },
});
// v2.1.71 무전실 시설 그림 (코드로 그린 접시 · 철탑 · 레이더 대신): 큰 안테나는 같은 그림을 크게
ART.props.cf_antenna = { file: 'props_deco.png', rect: [142, 180, 111, 158] }; ART.propFit.cf_antenna = { w: 46, y: 2 };
Object.assign(ART.propFit, { fp_rd_barricade: { w: 37.4, y: 8 }, fp_rd_lookout: { w: 62.6, y: 8 }, fp_rd_stall: { w: 55.2, y: 8 }, fp_mil_checkpoint: { w: 37.4, y: 8 }, fp_mil_sentry: { w: 26.8, y: 8 }, fp_mil_crates: { w: 36.8, y: 8 }, fp_bs_container: { w: 67.1, y: 8 }, fp_bs_cart: { w: 28.8, y: 8 }, fp_bs_cases: { w: 28.0, y: 8 } });
// v2.1.40 방어구 단계 구분: 외골격 · 블랙선 · 처리반이 비슷한 회색이라 헷갈림 → 색만 코드로 바꿈 (그림은 그대로 · 같은 몸에 filter)
for (const key of Object.keys(ART.sprites)) {
  if (/^player_bsuit(_|$)/.test(key)) { ART.sprites[key].filter = 'brightness(0.62) contrast(1.2) saturate(0.6)'; ART.sprites[key].keepGlow = true; } // 블랙선 전투복 = 검정 · v2.1.80 블레이드 날 같은 청록 빛은 원래 색 (render.js Tint.keepGlow)
  else if (/^player(_(back|back_axe|back_blade|blade|blaster|f20|heavy|lmg|long|ox20|pistol|shotgun|smg))?$/.test(key)) ART.sprites[key].filter = 'sepia(0.22) hue-rotate(26deg) saturate(1.15) brightness(0.92)'; // v2.1.45 방어구 없는 기본 차림: 후드티 · 가방을 일러스트 속 주인공처럼 어두운 올리브 야전복 톤으로 (얼굴은 원래 색)
  else if (/^player_vest(_|$)/.test(key)) ART.sprites[key].filter = 'contrast(1.15) saturate(1.3) brightness(1.08)'; // v2.1.46 1단계 방탄 조끼: 가슴의 얼룩무늬 판이 작아 기본 차림과 구분이 어려움 → 대비 · 채도를 올려 조끼가 또렷이
  if (key === 'player_exo_shotgun') ART.sprites[key].filter = 'brightness(0.93)'; // v2.1.80 외골격 산탄총 그림만 조금 밝아 다른 외골격 그림에 맞춤
  // v2.1.47 처리반 강화복은 색 보정을 뺌: 푸른 색조가 몸에 박힌 무기까지 물들여 도끼 머리가 청록색이 되던 것 (원래 은빛이라 외골격(갈색) · 블랙선(검정)과 구분됨)
}
// v2.1.56 무기마다 몸 크기가 달라 보이던 것: 그림마다 머리 폭 · 키를 재서(tools 측정, 기준 머리 20px · 키 97.5px) 배율을 맞춤 (v2.1.57 뒷모습 가로 넓힘 · 새 뒤통수 헬멧은 어색해서 되돌림)
// v2.1.110 총을 든 몸 그림마다 실제 총구 위치 (발 기준 · 플레이어 키 대비: 앞으로, 위로) — 그림의 대기 자세에서 총 끝(가장 오른쪽 픽셀)을 측정. 예전엔 장총 하나의 값(0.61 · 0.71)을 모든 총에 써서 기관총은 총알이 어깨 높이에서 나갔음
// 방호 · 블랙선 · 처리반 몸은 군용 강화복 그림을 그대로 써서 같은 값 (아래 루프)
ART.muzzleOf = {"player_exo_long": [0.523, 0.677], "player_exo_pistol": [0.433, 0.685], "player_long": [0.571, 0.68], "player_military_long": [0.553, 0.718], "player_military_pistol": [0.453, 0.756], "player_pistol": [0.412, 0.74], "player_tactical_long": [0.543, 0.668], "player_shotgun": [0.591, 0.613], "player_smg": [0.461, 0.601], "player_vest_smg": [0.418, 0.628], "player_tactical_smg": [0.387, 0.627], "player_military_smg": [0.378, 0.6], "player_exo_smg": [0.425, 0.582], "player_lmg": [0.654, 0.451], "player_vest_lmg": [0.621, 0.482], "player_tactical_lmg": [0.551, 0.416], "player_military_lmg": [0.666, 0.47], "player_exo_lmg": [0.701, 0.527], "player_vest_shotgun": [0.593, 0.606], "player_tactical_shotgun": [0.53, 0.646], "player_military_shotgun": [0.517, 0.498], "player_exo_shotgun": [0.511, 0.614], "player_blaster": [0.488, 0.649], "player_vest_blaster": [0.593, 0.638], "player_tactical_blaster": [0.544, 0.601], "player_military_blaster": [0.576, 0.669], "player_exo_blaster": [0.65, 0.611], "player_f20": [0.433, 0.633], "player_vest_f20": [0.434, 0.62], "player_tactical_f20": [0.397, 0.584], "player_military_f20": [0.46, 0.632], "player_exo_f20": [0.468, 0.571], "player_ox20": [0.677, 0.707], "player_vest_ox20": [0.703, 0.72], "player_tactical_ox20": [0.639, 0.729], "player_military_ox20": [0.701, 0.714], "player_exo_ox20": [0.646, 0.672], "player_tactical_pistol": [0.395, 0.71], "player_vest_long": [0.593, 0.72], "player_vest_pistol": [0.418, 0.667]};
for (const nk of ['hazmat', 'bsuit', 'eod']) for (const [k, v] of Object.entries(ART.muzzleOf)) if (k.startsWith('player_military_')) ART.muzzleOf[k.replace('military', nk)] = v;
const PLAYER_FIT = {'player_blade': 1.037, 'player_blaster': 1.048, 'player_bsuit': 0.968, 'player_bsuit_blade': 1.03, 'player_bsuit_blaster': 1.074, 'player_bsuit_f20': 1.075, 'player_bsuit_heavy': 1.0, 'player_bsuit_ox20': 1.072, 'player_bsuit_shotgun': 1.07, 'player_eod': 0.968, 'player_eod_blade': 1.03, 'player_eod_blaster': 1.074, 'player_eod_f20': 1.075, 'player_eod_heavy': 1.0, 'player_eod_ox20': 1.072, 'player_eod_shotgun': 1.07, 'player_exo': 0.966, 'player_exo_blade': 1.017, 'player_exo_blaster': 1.026, 'player_exo_f20': 1.016, 'player_exo_heavy': 1.044, 'player_exo_long': 0.98, 'player_exo_ox20': 1.016, 'player_exo_shotgun': 0.972, 'player_exo_smg': 1.029, 'player_f20': 1.054, 'player_hazmat': 0.968, 'player_hazmat_blade': 1.03, 'player_hazmat_blaster': 1.074, 'player_hazmat_f20': 1.075, 'player_hazmat_heavy': 1.0, 'player_hazmat_ox20': 1.072, 'player_hazmat_shotgun': 1.07, 'player_long': 0.958, 'player_military': 0.968, 'player_military_blade': 1.03, 'player_military_blaster': 1.074, 'player_military_f20': 1.075, 'player_military_heavy': 1.0, 'player_military_ox20': 1.072, 'player_military_shotgun': 1.07, 'player_ox20': 1.061, 'player_pistol': 0.979, 'player_tactical': 0.966, 'player_tactical_blade': 1.051, 'player_tactical_blaster': 1.04, 'player_tactical_f20': 1.03, 'player_tactical_heavy': 0.966, 'player_tactical_pistol': 0.973, 'player_tactical_shotgun': 1.037, 'player_tactical_smg': 0.979, 'player_vest': 0.966, 'player_vest_blade': 1.024, 'player_vest_blaster': 1.077, 'player_vest_f20': 1.083, 'player_vest_heavy': 0.983, 'player_vest_ox20': 1.068, 'player_vest_pistol': 0.983, 'player_vest_shotgun': 1.0};
for (const [k, v] of Object.entries(PLAYER_FIT)) if (ART.sprites[k]) ART.sprites[k].fit = v;
// v2.1.70 다리 굵기: 그림마다 발~무릎 사이 폭을 재서 (기준 21px, 방어구별 평균을 30% 섞음 · 칼 · 기관총은 무기가 다리를 가려 같은 방어구 평균으로) 다리 부분만 가로 배율
const PLAYER_LEGX = {'player_back': 1.12, 'player_blade': 1.12, 'player_blaster': 1.2, 'player_bsuit': 0.903, 'player_bsuit_blaster': 1.028, 'player_bsuit_f20': 1.084, 'player_bsuit_long': 0.85, 'player_bsuit_ox20': 1.029, 'player_bsuit_pistol': 0.85, 'player_bsuit_shotgun': 1.031, 'player_bsuit_smg': 0.892, 'player_eod': 0.903, 'player_eod_blaster': 1.028, 'player_eod_f20': 1.084, 'player_eod_long': 0.85, 'player_eod_ox20': 1.029, 'player_eod_pistol': 0.85, 'player_eod_shotgun': 1.031, 'player_eod_smg': 0.892, 'player_exo': 0.85, 'player_exo_back': 0.939, 'player_exo_blade': 0.905, 'player_exo_blaster': 1.024, 'player_exo_f20': 1.06, 'player_exo_heavy': 0.961, 'player_exo_lmg': 0.905, 'player_exo_long': 0.85, 'player_exo_ox20': 1.047, 'player_exo_pistol': 0.85, 'player_exo_shotgun': 0.873, 'player_exo_smg': 0.867, 'player_f20': 1.159, 'player_hazmat': 0.903, 'player_hazmat_blaster': 1.028, 'player_hazmat_f20': 1.084, 'player_hazmat_long': 0.85, 'player_hazmat_ox20': 1.029, 'player_hazmat_pistol': 0.85, 'player_hazmat_shotgun': 1.031, 'player_hazmat_smg': 0.892, 'player_heavy': 0.85, 'player_lmg': 1.12, 'player_long': 0.85, 'player_military': 0.903, 'player_military_blaster': 1.028, 'player_military_f20': 1.084, 'player_military_long': 0.85, 'player_military_ox20': 1.029, 'player_military_pistol': 0.85, 'player_military_shotgun': 1.031, 'player_military_smg': 0.892, 'player_ox20': 1.187, 'player_pistol': 0.915, 'player_shotgun': 1.12, 'player_tactical': 0.908, 'player_tactical_back': 1.108, 'player_tactical_blaster': 1.066, 'player_tactical_f20': 1.062, 'player_tactical_long': 0.877, 'player_tactical_ox20': 1.138, 'player_tactical_pistol': 0.883, 'player_tactical_shotgun': 1.055, 'player_tactical_smg': 0.956, 'player_vest': 0.967, 'player_vest_back': 1.192, 'player_vest_blade': 1.063, 'player_vest_blaster': 1.193, 'player_vest_f20': 1.15, 'player_vest_heavy': 0.89, 'player_vest_lmg': 1.063, 'player_vest_long': 0.894, 'player_vest_ox20': 1.132, 'player_vest_pistol': 0.909, 'player_vest_smg': 1.028};
for (const [k, v] of Object.entries(PLAYER_LEGX)) if (ART.sprites[k]) ART.sprites[k].legX = v;
if (ART.helmets.hazHood) ART.helmets.hazHood.backCut = 0.34; // v2.1.48 뒷모습에서 바이저 창이 보이지 않게 위쪽만 쓰는 비율
// v2.1.61 헬멧 밝기를 짝이 되는 방어구 몸 밝기에 맞춤 (그림마다 평균 밝기를 재서: 방탄모 · 처리반 헬멧이 몸보다 1.3~1.6배 밝아 따로 놀던 것) · 블랙선 바이저는 블랙선 전투복과 같은 검정 보정
const HELM_TONES = { tacHelmet: 'brightness(0.8)', cap: 'brightness(0.76)', gasmask: 'brightness(0.92)', exoHelm: 'brightness(1.06)', hazHood: 'saturate(1.25) brightness(0.97)', bvisor: 'brightness(0.62) contrast(1.2) saturate(0.6)', eodHelm: 'brightness(0.86)' };
for (const [k, t] of Object.entries(HELM_TONES)) if (ART.helmets[k]) ART.helmets[k].tone = t;
// v2.1.63 옆모습 헬멧 크기 · 위치: 손전등 · 야간투시경이 폭에 들어가 본체가 작아 보이던 전술 · 군용 헬멧은 키우고 낮춤
const HELM_SIDE_FIT = { milHelm: { k: 1.2, dx: -0.06, dy: 0.05 }, hazHood: { k: 1.05 } };
for (const [k, v] of Object.entries(HELM_SIDE_FIT)) if (ART.helmetsSide && ART.helmetsSide[k]) Object.assign(ART.helmetsSide[k], v);
if (ART.helmets.milHelm) ART.helmets.milHelm.filter = 'saturate(0.85) brightness(0.96) contrast(1.05)'; // v2.1.63 군용 강화복(올리브)과 같은 색 계열로 (예전 회녹색 보정은 옷과 따로 놀았음 · 모양이 방탄모와 달라 색으로 구분할 필요 없음) // 군용 헬멧: 방탄모(올리브)와 구분되는 회녹색 (v2.1.47 너무 어두워 검은 두건처럼 보이던 것 밝힘)
for (const [nk, from] of [['hazHood', 'gasmask'], ['bvisor', 'tacHelmet'], ['eodHelm', 'exoHelm']]) if (!ART.helmets[nk] && ART.helmets[from]) ART.helmets[nk] = { ...ART.helmets[from] };


// v2.0.33 지역별 감염자: 맵 → 감염자 그림 키. 그림이 없으면(잠실 등) 기본 감염자 그대로
// v2.0.61 서울 첫인상 그림 (63절): 벙커 캠프 벽·바닥·소품 · 용산/잠실 외벽 · 서울 공통 옥상 · 명동 소품 2
for (const [k, f, r] of [['cpw1', 'tex_camp_wall.png', [3, 3, 330, 566]], ['cpw2', 'tex_camp_wall.png', [347, 3, 330, 566]], ['cpw3', 'tex_camp_wall.png', [691, 3, 330, 566]],
  ['cpf1', 'tex_camp_floor.png', [0, 0, 330, 330]], ['cpf2', 'tex_camp_floor.png', [340, 0, 330, 330]], ['cpf3', 'tex_camp_floor.png', [680, 0, 330, 330]],
  ['d3b_barracks', 'tex_dist3b.png', [3, 3, 330, 566]], ['d3b_hangar', 'tex_dist3b.png', [347, 3, 330, 566]], ['d3b_guard', 'tex_dist3b.png', [691, 3, 330, 566]],
  ['d7b_slab', 'tex_dist7b.png', [3, 3, 330, 566]], ['d7b_corridor', 'tex_dist7b.png', [347, 3, 330, 566]], ['d7b_panel', 'tex_dist7b.png', [691, 3, 330, 566]],
  ['r_seoul1', 'tex_roof_seoul.png', [0, 0, 330, 330]], ['r_seoul2', 'tex_roof_seoul.png', [340, 0, 330, 330]], ['r_seoul3', 'tex_roof_seoul.png', [680, 0, 330, 330]]]) ART.tex[k] = { file: f, rect: r };
for (const [k, f, r, w, y] of [['cb_bunk', 'props_camp2.png', [4, 4, 143, 166], 52, 6], ['cb_line', 'props_camp2.png', [151, 4, 145, 157], 62, 6], ['cb_board', 'props_camp2.png', [300, 4, 122, 159], 40, 6], ['cb_tank', 'props_camp2.png', [426, 4, 118, 138], 36, 6],
  ['cb_shelf', 'props_camp2.png', [548, 4, 122, 172], 40, 6], ['cb_curtain', 'props_camp2.png', [674, 4, 137, 170], 50, 6], ['cb_pipe', 'props_camp2.png', [815, 4, 116, 161], 28, 6], ['cb_table', 'props_camp2.png', [4, 180, 190, 128], 64, 6], ['cb_memorial', 'props_camp2.png', [198, 180, 86, 125], 28, 6],
  ['md2_rack', 'props_myeongdong2.png', [4, 4, 130, 161], 46, 4], ['md2_sign', 'props_myeongdong2.png', [138, 4, 158, 139], 36, 4], ['md2_cart', 'props_myeongdong2.png', [300, 4, 163, 164], 62, 4], ['md2_scooters', 'props_myeongdong2.png', [467, 4, 184, 162], 54, 4],
  ['md2_kiosk', 'props_myeongdong2.png', [655, 4, 86, 163], 30, 4], ['md2_column', 'props_myeongdong2.png', [745, 4, 186, 136], 46, 4], ['md2_bags', 'props_myeongdong2.png', [4, 172, 177, 133], 44, 4], ['md2_booth', 'props_myeongdong2.png', [185, 172, 131, 164], 40, 4], ['md2_cones', 'props_myeongdong2.png', [320, 172, 178, 123], 46, 4]]) { ART.props[k] = { file: f, rect: r }; ART.propFit[k] = { w, y }; }
for (const [k, o] of Object.entries({ cb_bunk: { sr: .3, sy: 6 }, cb_line: { ns: 1 }, cb_board: { ns: 1 }, cb_tank: { sr: .3, sy: 4 }, cb_shelf: { ns: 1 }, cb_curtain: { sr: .18, sy: 3 }, cb_pipe: { sr: .15, sy: 2 }, cb_table: { sr: .3, sy: 8 }, cb_memorial: { ns: 1 },
  md2_rack: { sr: .25, sy: 6 }, md2_sign: { sr: .2, sy: 4 }, md2_cart: { sr: .3, sy: 8 }, md2_scooters: { sr: .3, sy: 8 }, md2_kiosk: { sr: .2, sy: 6 }, md2_column: { sr: .3, sy: 10 }, md2_bags: { sr: .3, sy: 6 }, md2_booth: { sr: .3, sy: 10 }, md2_cones: { sr: .3, sy: 8 } })) Object.assign(ART.propFit[k], o);
// v2.0.70 서울 공통 바닥 (63-10): 광장 큰 판석 · 보도 (맨 위 노란 점자블록 띠는 잘라냄) · 도로 아스팔트 → 기존 그림과 섞어 반복 줄임
ART.tex.gr_plaza2 = { file: 'tex_ground_seoul.png', rect: [0, 0, 330, 330] }; ART.tex.gr_walk2 = { file: 'tex_ground_seoul.png', rect: [340, 46, 330, 284] }; ART.tex.gr_road2 = { file: 'tex_ground_seoul.png', rect: [680, 0, 330, 330] };
// v2.0.74 칸막이 그림 (64절): 칸막이 6종 · 끝 기둥 3종
for (const [k, f, r] of [['pt1', 'tex_partition.png', [4, 4, 256, 192]], ['pt2', 'tex_partition.png', [268, 4, 256, 192]], ['pt3', 'tex_partition.png', [532, 4, 256, 192]], ['pt4', 'tex_partition2.png', [4, 4, 256, 192]], ['pt5', 'tex_partition2.png', [268, 4, 256, 192]], ['pt6', 'tex_partition2.png', [532, 4, 256, 192]],
  ['pp1', 'tex_partition_post.png', [4, 4, 115, 306]], ['pp2', 'tex_partition_post.png', [123, 4, 86, 306]], ['pp3', 'tex_partition_post.png', [213, 4, 74, 304]]]) ART.tex[k] = { file: f, rect: r };
for (const [k, f, r] of [['pt7', 'tex_partition3.png', [4, 4, 267, 229]], ['pt8', 'tex_partition3.png', [275, 4, 268, 227]], ['pt9', 'tex_partition3.png', [547, 4, 267, 229]], ['pt10', 'tex_partition4.png', [4, 4, 267, 227]], ['pt11', 'tex_partition4.png', [275, 4, 267, 227]], ['pt12', 'tex_partition4.png', [546, 4, 267, 228]]]) ART.tex[k] = { file: f, rect: r }; // v2.0.103 쉘터 칸막이 6종 (73절): 7 콘크리트 블록 · 8 모래주머니 · 9 골함석 · 10 비닐 커튼 · 11 철조망+천막 · 12 팔레트 벽
for (const [k, r] of [['dgf1', [4, 4, 330, 330]], ['dgf2', [338, 4, 330, 330]], ['dgf3', [672, 4, 330, 330]], ['dgf4', [4, 338, 330, 330]], ['dgf5', [338, 338, 330, 330]], ['dgf6', [672, 338, 330, 330]]]) ART.tex[k] = { file: 'tex_dg_floor.png', rect: r }; // v2.0.120 위험 건물 내부 바닥 6종 (77절)
ART.texZones[3].push('d3b_barracks', 'd3b_barracks', 'd3b_hangar', 'd3b_hangar', 'd3b_guard', 'd3b_barracks', 'd3b_hangar'); ART.texZones[7].push('d7b_slab', 'd7b_slab', 'd7b_corridor', 'd7b_panel', 'd7b_slab', 'd7b_panel');

// v3.0 인천 편 그림 (V3_OPEN 일 때만 등록 → 꺼진 동안은 파일을 아예 불러오지 않음 · docs/INCHEON.md · GEMINI_PROMPTS 59~61절)
if (typeof V3_OPEN !== 'undefined' && V3_OPEN) {
  for (const [k, r] of [['nd_drums', [4, 4, 198, 209]], ['nd_tank', [206, 4, 222, 257]], ['nd_pipes', [432, 4, 223, 194]], ['nd_crates', [659, 4, 225, 196]], ['nd_forklift', [4, 265, 245, 230]], ['nd_netrack', [253, 265, 224, 242]], ['nd_boat', [481, 265, 252, 185]], ['nd_salt', [737, 265, 266, 200]], ['nd_sign', [4, 511, 121, 240]]]) ART.props[k] = { file: 'props_namdong.png', rect: r }; // 60절 소품 9종
  ART.landmarks.soraebridge = { file: 'sorae.png' }; // 59-1 소래철교
  // 61절 질감: 그림 파일이 아직 없으면 등록만 해 두고(준비 안 됨) 기존 그림을 그대로 씀 — 그림이 오면 rect 만 맞추면 됨
  Object.assign(ART.tex, {
    d10_factory: { file: 'tex_dist10.png', rect: [3, 3, 330, 566] }, d10_chem: { file: 'tex_dist10.png', rect: [347, 3, 330, 566] }, d10_market: { file: 'tex_dist10.png', rect: [691, 3, 330, 566] }, // 61-1 외벽
    gr_nd_asphalt: { file: 'tex_ground_namdong.png', rect: [0, 0, 330, 330] }, gr_nd_yard: { file: 'tex_ground_namdong.png', rect: [340, 0, 330, 330] }, gr_nd_mud: { file: 'tex_ground_namdong.png', rect: [680, 0, 330, 330] }, // 61-2 바닥
    r_nd_rust: { file: 'tex_roof_namdong.png', rect: [0, 0, 330, 330] }, r_nd_concrete: { file: 'tex_roof_namdong.png', rect: [350, 0, 330, 330] }, r_nd_tin: { file: 'tex_roof_namdong.png', rect: [700, 0, 330, 330] }, // 61-3 옥상
  });
  ART.texZones[10] = ['f_brick', 'f_brick2', 'f_office2', 'f_burnt', 'd10_factory', 'd10_factory', 'd10_chem', 'd10_chem', 'd10_market', 'd10_market']; // 그림이 오면 d10_ 이 대부분 · 없으면 앞의 기존 벽
  ART.texZones[11] = ['d2_hanok', 'd2_hanok', 'd2_tile60', 'f_brick', 'f_brick2', 'f_tile', 'f_villa', 'f_signframe']; // 차이나타운 임시 외벽 (종로 한옥 · 타일 상가) — 전용 그림(d11_)이 오면 교체
  ART.groundZone = { 10: { road: 'gr_nd_asphalt', walk: 'gr_nd_yard', rubble: 'gr_nd_mud' } }; // render.js groundTex
  ART.roofZone = { 10: ['r_nd_rust', 'r_nd_concrete', 'r_nd_tin'] }; // render.js 옥상
}

const ZONE_ZOMBIE = { myeongdong: 'zombie_myeongdong', jongno: 'zombie_jongno', yongsan: 'zombie_yongsan', yeouido: 'zombie_yeouido', gangnam: 'zombie_gangnam', jamsil: 'zombie_jamsil' };
// v2.1.138 캠프와 명동 첫 출격에서 실제로 그려지는 그림 (약 3MB · 전체는 14MB) — 이것만 받으면 「새로 시작」이 열림. 빠진 그림은 뒤이어 받으므로 틀려도 고장 나지 않음
const EARLY_ART = new Set(`
  banner_blank captain cathedral decals_common decals_shelter deploy dog drops_ground facade_parts icons_bags icons_food icons_gear icons_items icons_skills icons_ui1 icons_ui2
  icons_ui3 mechanic medic merchant player player_back player_back_melee player_heavy player_pistol player_smg props_camp props_camp2 props_campfac props_common1 props_deco
  props_growth props_kitchen props_lab props_lamp props_landmark props_myeongdong props_myeongdong2 props_object props_seoul props_seoul2 props_seoul3 props_shelter props_shop1
  props_street props_tree_g props_subway props_vehicle props_yongsan signs/sign_door signs/sign_tall signs/sign_wide stash tex_camp tex_camp_floor tex_camp_wall tex_dist1 tex_facade tex_floor
  tex_ground tex_ground_seoul tex_lab_floor tex_partition tex_partition2 tex_partition3 tex_partition4 tex_partition_post tex_roof tex_roof2 tex_roof_seoul tex_shopfront1 tex_shopfront2
  tex_street tex_street2 tex_tall1 tex_tall2 tex_tall3 tex_tall4 tex_tall5 tex_tower_floor vfx_1 vfx_2 vfx_3 vfx_4 vfx_melee weapons weapons_melee zombie zombie_myeongdong`.trim().split(/\s+/).map(f => f + '.png'));
ART.backGun = {"none":{"pistol":[0.78,0.68,0.52],"smg":[0.82,0.79,0.68],"shotgun":[0.74,0.79,0.65],"rifle":[0.71,0.65,0.56],"lmg":[0.91,0.93,0.85],"hpistol":[1.17,1.12,0.61],"esmg":[0.93,1.1,0.83],"eshot":[0.92,0.9,0.79],"erifle":[0.71,0.71,0.61],"revolver":[0.78,0.75,0.7],"blaster":[0.88,0.85,0.78],"f20":[0.96,0.91,0.73],"ox20":[1.01,1.04,0.86]},"vest":{"pistol":[0.63,0.53,0.45],"smg":[0.75,0.56,0.57],"shotgun":[0.68,0.56,0.59],"rifle":[0.47,0.35,0.34],"lmg":[1.25,1.13,0.98],"hpistol":[1.04,0.64,0.3],"esmg":[0.94,1.08,0.54],"eshot":[0.77,0.71,0.73],"erifle":[0.81,0.78,0.73],"revolver":[0.82,0.84,0.89],"blaster":[1.09,1.08,1.11],"f20":[0.88,0.73,0.64],"ox20":[1.25,1.12,1.02]},"tactical":{"pistol":[0.87,0.76,0.74],"smg":[1.0,0.82,0.84],"shotgun":[1.05,0.88,0.95],"rifle":[0.83,0.77,0.75],"lmg":[0.9,0.81,0.84],"hpistol":[1.42,1.07,0.85],"esmg":[1.04,1.03,0.82],"eshot":[1.22,1.02,1.0],"erifle":[0.89,0.86,0.82],"revolver":[0.85,0.84,0.86],"blaster":[1.01,0.97,1.0],"f20":[1.14,0.98,0.92],"ox20":[1.16,1.06,1.11]},"military":{"pistol":[0.7,0.71,0.67],"smg":[0.89,0.85,0.89],"shotgun":[0.83,0.84,0.86],"rifle":[0.64,0.66,0.66],"lmg":[1.04,0.97,1.04],"hpistol":[1.22,0.95,0.64],"esmg":[1.16,1.22,0.94],"eshot":[1.05,0.98,0.91],"erifle":[0.88,0.89,0.85],"revolver":[0.75,0.76,0.78],"blaster":[0.95,0.97,1.0],"f20":[0.98,1.0,0.92],"ox20":[1.07,1.0,1.03]},"exo":{"pistol":[0.82,0.82,0.77],"smg":[1.11,1.06,1.08],"shotgun":[0.77,0.74,0.82],"rifle":[0.74,0.73,0.75],"lmg":[1.11,1.08,1.17],"hpistol":[1.35,1.05,0.72],"esmg":[1.2,1.22,1.0],"eshot":[0.93,0.88,0.87],"erifle":[0.92,0.92,0.88],"revolver":[0.77,0.78,0.79],"blaster":[1.05,1.03,1.02],"f20":[1.02,1.0,0.96],"ox20":[1.1,1.06,1.12]},"bsuit":{"pistol":[0.14,0.14,0.12],"smg":[0.19,0.19,0.21],"shotgun":[0.23,0.26,0.29],"rifle":[0.12,0.12,0.12],"lmg":[0.24,0.24,0.28],"hpistol":[0.55,0.39,0.25],"esmg":[0.41,0.45,0.33],"eshot":[0.42,0.41,0.43],"erifle":[0.41,0.41,0.39],"revolver":[0.37,0.38,0.38],"blaster":[0.46,0.46,0.47],"f20":[0.23,0.24,0.22],"ox20":[0.31,0.33,0.39]},"eod":{"pistol":[0.67,0.72,0.67],"smg":[0.86,0.93,0.96],"shotgun":[0.83,0.84,0.86],"rifle":[0.62,0.65,0.66],"lmg":[1.04,0.97,1.02],"hpistol":[1.2,0.98,0.64],"esmg":[1.11,1.21,0.95],"eshot":[1.05,0.98,0.91],"erifle":[0.88,0.89,0.85],"revolver":[0.74,0.76,0.78],"blaster":[0.95,0.96,1.0],"f20":[0.97,1.01,0.97],"ox20":[1.07,0.99,1.05]},"hazmat":{"pistol":[0.73,0.72,0.56],"smg":[1.04,0.99,0.8],"shotgun":[0.83,0.84,0.86],"rifle":[0.68,0.65,0.66],"lmg":[1.04,0.98,1.0],"hpistol":[1.26,0.99,0.63],"esmg":[1.16,1.19,0.87],"eshot":[1.05,0.98,0.91],"erifle":[0.89,0.89,0.84],"revolver":[0.75,0.76,0.76],"blaster":[0.96,0.96,1.0],"f20":[1.02,1.0,0.92],"ox20":[1.07,0.99,1.04]}}; // v2.1.147 위로 겨눌 때 총 색 배율 (방어구 → 총 → 빨강 · 초록 · 파랑 · tools/art/gun_tone.py)
