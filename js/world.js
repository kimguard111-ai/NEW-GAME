// 맵 생성 및 지형 쿼리
const T = { ROAD: 0, BUILDING: 1, RUBBLE: 2, CAR: 3, GRASS: 4, CAMP: 5, BARRICADE: 6, WALK: 7, LANDMARK: 8,
  WALL: 9, FLOOR: 10, DOOR: 11, PROP: 12, // v0.13 들어갈 수 있는 건물: 외벽·실내 바닥·출입문 · v0.15 실내 소품
  LWALL: 13, LFLOOR: 14, LPROP: 15, // v1.5 연구소 벽·바닥·실험 장비
  WATER: 16, // v1.6 얕은 물 (석촌호수): 지나갈 수 있지만 느려짐, 총알은 통과
  DEEP: 17 }; // v2.0 깊은 물 (한강): 걸어서는 못 건넘 (다리로만) · 총알 · 날아다니는 드론은 지나감
const SOLID = new Set([T.BUILDING, T.CAR, T.BARRICADE, T.LANDMARK, T.WALL, T.PROP, T.LWALL, T.LPROP]);
const SHOP_TILES = new Set([T.WALL, T.FLOOR, T.DOOR, T.PROP]);
// 상가 종류별 실내 소품: style = 배치 방식, h = 높이, c = [윗면, 남쪽면, 동쪽면]
const SHOP_STYLES = {
  shelf:   { h: 40, c: ['#7a6a52', '#4a3e2e', '#5e503c'] },  // 진열대 (긴 줄)
  table:   { h: 22, c: ['#8a6a44', '#54402a', '#6a5236'] },  // 식탁 (한 칸씩)
  counter: { h: 30, c: ['#6a7078', '#3e4248', '#52585e'] },  // 창구·카운터 (문 앞 긴 줄 + 책상)
  desk:    { h: 24, c: ['#3a3e46', '#24272c', '#2e3238'] },  // 컴퓨터 책상 (모니터 불빛)
  washer:  { h: 30, c: ['#c8ccd0', '#8a8e92', '#a8acb0'] },  // 세탁기 (벽 따라)
};
const SHOP_STYLE_OF = { 편의점: 'shelf', 약국: 'shelf', 마트: 'shelf', 서점: 'shelf', 전자상가: 'shelf', 카페: 'table', 분식집: 'table',
  은행: 'counter', 병원: 'counter', 파출소: 'counter', PC방: 'desk', 세탁소: 'washer', 노래방: 'table', 미용실: 'table', 학원: 'desk' }; // v1.58 노래방·미용실·학원
const FLOOR_H = 54; // 한 층 높이 (v0.13: 24 → 36 · v1.21 → 54 = 2.7m, 1m = 20단위 실제 스케일)
// v2.0.95 가게 안 배치 규칙: run = 줄로 늘어선 가구(여러 칸) · one = 홀로 놓인 것 · wall = 안쪽 벽(북 · 서)에 붙이는 것 · wp = 벽 가구 확률 — 그림 이름 (sh_ = 65절 · in_ = 14절)
const SHOP_PRESET = {
  편의점: { run: 'in_snack', one: ['sh_boxes', 'sh_boxes', 'sh_cart'], wall: ['sh_cooler'], wp: 0.55 }, 약국: { run: 'sh_cabinet', one: ['sh_boxes', 'sh_cafetable'], wall: ['sh_cabinet'], wp: 0.5 },
  마트: { run: 'sh_mart', one: ['sh_cart', 'sh_boxes', 'sh_boxes'], wall: ['sh_cooler'], wp: 0.5 }, 서점: { run: 'sh_books', one: ['sh_cafetable', 'sh_boxes'], wall: ['sh_books'], wp: 0.6 },
  전자상가: { run: 'in_elec', one: ['sh_boxes'], wall: ['in_elec'], wp: 0.4 }, 카페: { run: 'sh_cafetable', one: ['sh_cafetable', 'sh_cafetable', 'sh_cafetable', 'sh_boxes'], wall: ['sh_cafecounter'], wp: 0.5 },
  분식집: { run: 'sh_cafetable', one: ['sh_cafetable', 'sh_cafetable', 'sh_boxes'], wall: ['sh_food'], wp: 0.5 }, 노래방: { run: 'sh_karaoke', one: ['sh_cafetable', 'sh_boxes'], wall: ['sh_karaoke'], wp: 0.7 },
  미용실: { run: 'sh_salon', one: ['sh_salon'], wall: ['sh_salon'], wp: 0.6 }, 은행: { run: 'sh_bank', one: ['in_wait', 'in_wait', 'sh_boxes'], wall: ['sh_cabinet'], wp: 0.4 },
  병원: { run: 'sh_bank', one: ['sh_bed', 'sh_bed', 'sh_bed', 'sh_cabinet'], wall: ['sh_cabinet'], wp: 0.5 }, 파출소: { run: 'sh_police', one: ['sh_boxes', 'sh_cabinet'], wall: ['sh_cabinet'], wp: 0.5 },
  PC방: { run: 'sh_pc', one: ['sh_boxes'], wall: [], wp: 0 }, 학원: { run: 'sh_school', one: ['sh_books', 'sh_boxes'], wall: [], wp: 0 }, 세탁소: { run: 'sh_washer', one: ['sh_washer'], wall: ['sh_washer'], wp: 0.9 },
};

// v2.1.20 가게별 실제 배치 (한국 가게 구조): 격자로 흩뿌리던 것을 구역으로 — 입구 쪽 계산대 · 안쪽(북 · 서) 벽 가구 · 가운데 진열 줄 · 계산대 뒤 직원 공간 · 방(노래방 · 학원 · 병원)
// part: none 트인 가게 · back 안쪽 구석 창고 · rooms 복도 + 작은 방 / back · side: 안쪽 벽 줄 / counter: 입구 옆(front) · 가로지르는 창구(bar, at = 깊이 비율) · 계산대 줄(lanes)
// behind: 창구 뒤 직원 공간 낱개 / aisles: 손님 구역 진열 줄 (len 칸 · gap 줄 간격) / islands: 낱개 격자 (sp 간격) / frontRow: 창가 줄 / rooms: 방마다 main(안쪽) + extra / loose: 빈 곳 몇 개
const SHOP_LAYOUT = { // v2.1.21 87~89절 대표 가구 반영 (feature = 안쪽 벽 가운데 하나 · cell = 유치장 철창)
  편의점: { part: 'back', back: ['sh_cooler', 'sh_cooler', 'in_mart'], side: ['in_snack', 'in_snack', 'sh_ramen'], counter: { keys: ['sh_conv', 'sh_conv', 'in_counter'], len: 2, at: 'front' }, aisles: { key: 'in_snack', len: 3, gap: 3 }, frontRow: ['sh_barstool', 'sh_ramen'], loose: ['sh_boxes'] },
  마트: { part: 'back', back: ['in_mart', 'sh_cooler'], side: ['sh_mart'], counter: { keys: ['sh_checkout'], len: 1, at: 'lanes', n: 3 }, aisles: { key: 'sh_mart', len: 4, gap: 3 }, loose: ['sh_cart', 'sh_cart', 'sh_boxes'] },
  약국: { part: 'none', counter: { keys: ['sh_pharmcnt'], at: 'bar', d: 0.45 }, back: ['sh_pharmshelf', 'sh_pharmshelf', 'in_pharma'], behind: ['sh_cabinet', 'sh_offdesk'], side: ['sh_pharmshelf', 'in_pharma'], frontRow: ['in_wait', 'sh_sofa'] },
  은행: { part: 'none', counter: { keys: ['sh_bank', 'in_bank'], at: 'bar', d: 0.5 }, feature: 'sh_vault', back: ['sh_cabinet', 'sh_lockers'], behind: ['sh_offdesk', 'sh_police'], side: ['in_ticket'], sideFront: true, islands: { keys: ['in_wait'], sp: 3 }, frontRow: ['sh_ticket', 'in_wait', 'in_wait'] },
  파출소: { part: 'none', cell: true, counter: { keys: ['sh_police', 'in_police'], at: 'bar', d: 0.5 }, back: ['sh_lockers', 'sh_cabinet'], behind: ['sh_offdesk', 'in_police'], frontRow: ['in_wait'] },
  병원: { part: 'rooms', counter: { keys: ['in_hosp'], len: 2, at: 'front' }, frontRow: ['in_wait', 'sh_sofa'], rooms: { main: 'sh_bed', extra: ['sh_curtain', 'sh_docdesk', 'sh_cabinet'] }, islands: { keys: ['sh_bed', 'sh_curtain'], sp: 3 } },
  카페: { part: 'back', back: ['sh_cafecounter', 'sh_cafecase', 'sh_cafecounter'], islands: { keys: ['sh_cafetable', 'sh_cafetable', 'sh_booth'], sp: 2 }, frontRow: ['sh_barstool', 'sh_barstool', 'sh_cafetable'] },
  분식집: { part: 'back', counter: { keys: ['sh_food'], len: 3, at: 'front' }, back: ['in_snackbar', 'sh_ramen'], islands: { keys: ['sh_cafetable'], sp: 2 } },
  PC방: { part: 'none', counter: { keys: ['in_counter'], len: 2, at: 'front' }, aisles: { key: 'sh_pc', len: 99, gap: 2 }, back: ['sh_cooler'] },
  전자상가: { part: 'back', counter: { keys: ['in_counter'], len: 2, at: 'front' }, feature: 'sh_tvwall', back: ['sh_tvwall', 'in_elec'], side: ['sh_showcase', 'in_elec'], islands: { keys: ['sh_phonetable', 'sh_phonetable', 'sh_showcase'], sp: 3 } },
  서점: { part: 'none', back: ['sh_books'], side: ['sh_books'], counter: { keys: ['sh_checkout'], len: 2, at: 'front' }, aisles: { key: 'sh_books', len: 3, gap: 4 }, islands: { keys: ['sh_bookflat', 'sh_bookflat', 'sh_readtable'], sp: 3 } },
  세탁소: { part: 'none', counter: { keys: ['in_counter', 'sh_checkout'], len: 2, at: 'front' }, aisles: { keys: ['sh_clothrack', 'sh_clothrack', 'in_laundry'], len: 3, gap: 2 }, back: ['sh_stackwash', 'sh_washer', 'sh_stackwash'], loose: ['sh_press', 'sh_press'] },
  노래방: { part: 'rooms', counter: { keys: ['sh_checkout'], len: 2, at: 'front' }, rooms: { main: 'sh_karaoketv', extra: ['sh_karaoke', 'in_karaoke'] }, islands: { keys: ['sh_karaoke'], sp: 4 } },
  미용실: { part: 'back', side: ['sh_salon', 'in_salon'], counter: { keys: ['in_counter'], len: 1, at: 'front' }, frontRow: ['sh_sofa', 'in_wait'], back: ['sh_shampoo', 'sh_shampoo', 'sh_prodshelf'] },
  학원: { part: 'rooms', counter: { keys: ['sh_offdesk'], len: 2, at: 'front' }, back: ['sh_lockerwood'], rooms: { main: 'sh_school', extra: ['in_desk', 'in_desk', 'in_desk'] }, aisles: { key: 'in_desk', len: 2, gap: 2 } },
};
// v2.1.29 작은 소품 (95절) — 가게마다 어울리는 것을 loose(빈 곳 낱개)에 섞음
const SMALL_PROPS = { 편의점: ['sh_waterdisp', 'sh_trashbin', 'sh_aframe', 'sh_baskets'], 약국: ['sh_waterdisp', 'sh_ficus', 'sh_trashbin'], 은행: ['sh_waterdisp', 'sh_ficus', 'sh_extinguisher', 'sh_umbstand'], 카페: ['sh_ficus', 'sh_umbstand', 'sh_trashbin', 'sh_aframe'], 병원: ['sh_waterdisp', 'sh_ficus', 'sh_extinguisher', 'sh_trashbin'], 마트: ['sh_baskets', 'sh_cardpile', 'sh_trashbin', 'sh_fallenshelf'], PC방: ['sh_waterdisp', 'sh_trashbin', 'sh_extinguisher'], 파출소: ['sh_waterdisp', 'sh_extinguisher', 'sh_trashbin', 'sh_ficus'], 분식집: ['sh_trashbin', 'sh_aframe', 'sh_cardpile'], 전자상가: ['sh_cardpile', 'sh_trashbin', 'sh_extinguisher', 'sh_fallenshelf'], 서점: ['sh_ficus', 'sh_umbstand', 'sh_cardpile'], 세탁소: ['sh_trashbin', 'sh_cardpile', 'sh_baskets'], 노래방: ['sh_waterdisp', 'sh_trashbin', 'sh_ficus', 'sh_extinguisher'], 미용실: ['sh_ficus', 'sh_trashbin', 'sh_umbstand'], 학원: ['sh_waterdisp', 'sh_ficus', 'sh_extinguisher', 'sh_umbstand'] };
for (const [n, ks] of Object.entries(SMALL_PROPS)) if (SHOP_LAYOUT[n]) SHOP_LAYOUT[n].loose = [...(SHOP_LAYOUT[n].loose || []), ...ks];
// v2.1.29 가게마다 바닥에 흩어진 것(94절 · fd_) · 벽에 거는 것(96절 · wd_)
// v2.1.52 지역 번호 → 그 세력의 벽 표식 (1 명동 · 4 여의도 · 7 잠실 · 9 한강 = 변이체 / 2 종로 = 약탈자 / 3 용산 = 옛 군 / 6 강남 = 블랙선)
const ZONE_MARKS = { 1: ['fm_claw', 'fm_slime'], 2: ['fm_skull', 'fm_tally', 'fm_arrow'], 3: ['fm_star'], 4: ['fm_claw', 'fm_eggs'], 6: ['fm_sun'], 7: ['fm_claw', 'fm_slime', 'fm_eggs'], 9: ['fm_slime', 'fm_eggs'] };
const DECOR = {
  편의점: { floor: ['fd_receipt', 'fd_snack', 'fd_cups', 'fd_coins', 'fd_glass'], wall: ['wd_clock', 'wd_poster', 'wd_ac', 'wd_cctv'] },
  마트: { floor: ['fd_receipt', 'fd_snack', 'fd_basket', 'fd_glass', 'fd_coins', 'fd_foot'], wall: ['wd_poster', 'wd_cctv', 'wd_exit', 'wd_ac'] },
  카페: { floor: ['fd_cups', 'fd_receipt', 'fd_glass', 'fd_pot'], wall: ['wd_menu', 'wd_frame', 'wd_clock'] },
  분식집: { floor: ['fd_cups', 'fd_snack', 'fd_receipt', 'fd_glass'], wall: ['wd_menu', 'wd_clock', 'wd_hose'] },
  약국: { floor: ['fd_receipt', 'fd_coins', 'fd_foot'], wall: ['wd_clock', 'wd_poster', 'wd_cork'] },
  은행: { floor: ['fd_receipt', 'fd_coins', 'fd_foot'], wall: ['wd_clock', 'wd_cctv', 'wd_frame', 'wd_exit'] },
  병원: { floor: ['fd_receipt', 'fd_foot', 'fd_glass'], wall: ['wd_clock', 'wd_exit', 'wd_hose', 'wd_cork'] },
  PC방: { floor: ['fd_cups', 'fd_snack', 'fd_foot', 'fd_coins'], wall: ['wd_ac', 'wd_poster', 'wd_clock'] },
  파출소: { floor: ['fd_receipt', 'fd_foot', 'fd_glass', 'fd_coins'], wall: ['wd_cork', 'wd_clock', 'wd_cctv', 'wd_exit'] },
  전자상가: { floor: ['fd_glass', 'fd_receipt', 'fd_coins'], wall: ['wd_poster', 'wd_cctv', 'wd_ac'] },
  서점: { floor: ['fd_receipt', 'fd_umbrella', 'fd_foot', 'fd_pot'], wall: ['wd_frame', 'wd_clock', 'wd_cork'] },
  세탁소: { floor: ['fd_receipt', 'fd_umbrella', 'fd_coins', 'fd_foot'], wall: ['wd_clock', 'wd_poster', 'wd_ac'] },
  노래방: { floor: ['fd_glass', 'fd_cups', 'fd_snack', 'fd_coins'], wall: ['wd_poster', 'wd_ac', 'wd_exit'] },
  미용실: { floor: ['fd_receipt', 'fd_pot', 'fd_cups', 'fd_foot'], wall: ['wd_frame', 'wd_clock', 'wd_poster', 'wd_ac'] },
  학원: { floor: ['fd_receipt', 'fd_umbrella', 'fd_foot', 'fd_pot'], wall: ['wd_cork', 'wd_clock', 'wd_frame', 'wd_exit'] },
  _: { floor: ['fd_receipt', 'fd_snack', 'fd_foot', 'fd_glass'], wall: ['wd_clock', 'wd_poster'] },
};
const BIG_SHOPS = new Set(['마트', '병원', '은행', '노래방', '학원', '파출소']); // v2.1.22 [E] 로 들어가는 큰 건물
const BIG_SIZE = { 마트: [26, 20], 병원: [24, 20], 은행: [22, 16], 노래방: [22, 18], 학원: [22, 18], 파출소: [20, 15] }; // 별도 내부 크기 (칸)
const SHOP_NAMES = ['편의점', '약국', '은행', '카페', '병원', '마트', 'PC방', '파출소', '분식집', '전자상가', '서점', '세탁소', '노래방', '미용실', '학원'];

const World = {
  W: 72, H: 72, BLOCK: 18, ROADW: 4, // v0.13 블록 18 (4차선 도로, 큰 건물) · v1.3 맵마다 크기 다름 (MAPS)
  tiles: null, shade: null, height: null,
  cx: 20, cy: 20, safeR: 11,
  map: 'camp', def: null, edgePts: [],
  bossTile: null,
  landmarks: [], hazards: [], buildings: [], bid: null,
  rooms: [], alarms: [], labBoss: null, // v1.5 연구소: 방 · 비상등 · 보스 방

  generate(mapId) {
    const def = MAPS[mapId];
    const size = def.lab && (this.labFloor || 1) < DUNGEONS[mapId].floors ? 50 : def.size; // v1.77 연구소 B1~B4 는 작게 (방 9개) · B5 는 원래 크기
    this.map = mapId; this.def = def; this.W = this.H = size; this.cx = this.cy = Math.floor(size / 2);
    this.bossTile = def.boss ? { x: 18, y: 18 } : null;
    this.rooms = []; this.alarms = []; this.labBoss = null; this.dgSeen = 0; this.dgN = 0; // v2.0.78 던전 건물 후보 세기
    if (def.lab) return this.generateLab(def);
    const seed = def.seed, W = this.W, H = this.H, B = this.BLOCK;
    const rng = mulberry32(seed);
    this.tiles = new Uint8Array(W * H);
    this.shade = new Float32Array(W * H);
    this.height = new Float32Array(W * H);
    this.bid = new Int16Array(W * H).fill(-1); // 들어갈 수 있는 건물 번호
    this.propKey = new Map(); this.propFlip = new Map(); this.floorDec = []; this.wallDec = new Map(); this.buildings = []; // v2.1.29 바닥 잡동사니 · 벽 장식
    this.part = new Set(); this.partKind = new Map(); this.glass = new Set(); // v2.0.71 안쪽 칸막이 칸 · v2.0.76 칸막이 종류(1~6) · 유리 칸
    const set = (x, y, t) => { if (x >= 0 && y >= 0 && x < W && y < H) this.tiles[y * W + x] = t; };

    // 도로와 블록 (v0.13: 블록 18칸 = 4차선 도로 + 보도 1칸 + 건물 부지 12×12)
    const RW = this.ROADW, L0 = RW + 1, L1 = B - 2, bigLots = [];
    this.river = null; this.lots = new Set(); // v1.58 주차장 블록 (바닥 그림)
    // v1.50.8 랜드마크(어설트) 둘레 8칸 안에 걸치는 부지는 건물 없이 광장으로 (건물이 붙어 있어 싸우기·찾기 힘들던 것)
    const RR = def.river ? (() => { const r0 = Math.floor(H * (def.riverAt || 0.16)), r1 = r0 + (def.riverW || 29) - 1; return { r0, r1 }; })() : null; // v2.0.69 강 위치 · 폭은 지도 설정으로
    const lmCY = RR ? Math.floor((RR.r1 + 4 + H - 2) / 2) : Math.floor(H / 2); // 한강: 랜드마크는 강 가운데가 아니라 시작쪽(남쪽) 둔치에
    const LM = LANDMARKS.find(l => l.id === def.landmark), LMP = 8;
    const lmRect = LM ? { x0: Math.floor(W / 2 - LM.size / 2) - LMP, y0: Math.floor(lmCY - LM.size / 2) - LMP, x1: Math.floor(W / 2 - LM.size / 2) + LM.size + LMP, y1: Math.floor(lmCY - LM.size / 2) + LM.size + LMP } : null;
    for (let by = 0; by < Math.ceil(H / B); by++) {
      for (let bx = 0; bx < Math.ceil(W / B); bx++) {
        const ox = bx * B, oy = by * B;
        for (let y = 0; y < B; y++) for (let x = 0; x < B; x++) {
          set(ox + x, oy + y, (x < RW || y < RW) ? T.ROAD : T.WALK);
        }
        const kind = def.dense ? 0.3 + rng() * 0.7 : rng(); // v3.0 촘촘한 지역(차이나타운): 공원 · 주차장 · 붕괴 터를 줄이고 건물 위주
        const shade = rng();
        if (lmRect && ox + L1 >= lmRect.x0 && ox + L0 <= lmRect.x1 && oy + L1 >= lmRect.y0 && oy + L0 <= lmRect.y1) { // 랜드마크 광장: 보도 바닥 + 가장자리에 띄엄띄엄 엄폐물(버려진 차)
          for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) { const tx = ox + x, ty = oy + y, edge = tx < lmRect.x0 + 2 || tx > lmRect.x1 - 2 || ty < lmRect.y0 + 2 || ty > lmRect.y1 - 2, r = edge ? rng() : 1; set(tx, ty, (x === L0 || y === L0) && x !== y && (x === L0 ? y : x) % 3 === 0 && r < 0.4 ? T.CAR : T.WALK); } // v2.1.146 바둑알처럼 흩어지던 것 → 연석 옆 한 줄만 (난수 횟수는 그대로 → 건물 배치 안 바뀜)
          continue;
        }
        // 도심(종로·용산)일수록 고층: 기본 3~6층, 도심 블록 일부는 8~12층
        const bz = def.zone;
        const fillB = (x0, y0, x1, y1, s) => {
          const core = clamp(1.5 - Math.hypot(ox + B / 2 - W / 2, oy + B / 2 - H / 2) / W * 3.2, 0.2, 1); // v2.0.91 고층은 도심(맵 가운데)에 모이고 바깥은 낮게 — 고층이 사방에 있어 답답하던 것
          const tall = def.tall ? rng() < def.tall[0] * 0.8 * core : (bz === 2 || bz === 3) && rng() < 0.3 * core; // v1.6 강남: 유리 고층 빌딩 숲
          const h = def.lowrise ? FLOOR_H * (def.lowrise[0] + Math.floor(rng() * def.lowrise[1])) : FLOOR_H * (tall ? (def.tall ? def.tall[1] + Math.floor(rng() * def.tall[2]) : 6 + Math.floor(rng() * 4)) : 3 + Math.floor(rng() * 4)); // v1.21 층이 높아진 만큼 고층 층수 ↓ (8~12 → 6~9)
          for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
            set(ox + x, oy + y, T.BUILDING);
            if (ox + x < W && oy + y < H) { this.shade[(oy + y) * W + ox + x] = s; this.height[(oy + y) * W + ox + x] = h; }
          }
        };
        // v1.49.10 건물 블록 ↓ · 트인 블록 ↑ (공원 10→14% · 광장 주차장 새로 13% · 무너진 터 14→12% · 큰 건물 한 덩어리·상가 44→34%) — 빽빽해서 시야가 막히던 것
        if (def.factory) { // v2.0.57 공장 부지: 낮고 넓은 공장동 · 창고 + 하역장 · 야적장 · 사일로(탱크) 블록
          const fillF = (x0, y0, x1, y1, s, floors) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { set(ox + x, oy + y, T.BUILDING); if (ox + x < W && oy + y < H) { this.shade[(oy + y) * W + ox + x] = s; this.height[(oy + y) * W + ox + x] = FLOOR_H * floors; } } };
          if (kind < 0.42) { // 대형 공장동 (한 덩어리 · 가장자리 한 칸은 하역 통로)
            fillF(L0, L0, L1 - 1, L1 - 1, shade, 2 + Math.floor(rng() * 2));
          } else if (kind < 0.64) { // 긴 창고 두 동 + 가운데 하역장
            if (rng() < 0.5) { fillF(L0, L0, L1, L0 + 3, shade, 2); fillF(L0, L1 - 3, L1, L1, rng(), 2); }
            else { fillF(L0, L0, L0 + 3, L1, shade, 2); fillF(L1 - 3, L0, L1, L1, rng(), 2); }
          } else if (kind < 0.8) { // 야적장 · 주차장: 줄지어 선 트레일러 · 컨테이너(차 칸)
            this.lots.add(by * 1000 + bx);
            for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, (x - L0) % 3 === 1 && (y - L0) % 4 !== 3 && rng() < 0.6 ? T.CAR : T.WALK);
          } else if (kind < 0.92) { // 사일로 · 저장 탱크 단지: 2×2 높은 건물이 격자로
            for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, T.WALK);
            for (const [sx0, sy0] of [[L0 + 1, L0 + 1], [L0 + 6, L0 + 1], [L0 + 1, L0 + 6], [L0 + 6, L0 + 6]]) if (rng() < 0.8) fillF(sx0, sy0, sx0 + 2, sy0 + 2, rng(), 5 + Math.floor(rng() * 2));
          } else { // 폐수 처리장 · 폐허 터
            for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) { const edge = x === L0 || x === L1 || y === L0 || y === L1; set(ox + x, oy + y, rng() < (edge ? 0.3 : 0.05) ? T.BUILDING : T.RUBBLE); this.shade[(oy + y) * W + ox + x] = shade; this.height[(oy + y) * W + ox + x] = 10 + rng() * 30; }
          }
        } else if (def.style === 'base' || def.style === 'complex') { // v2.0.59 용산(군 부지: 낮고 긴 막사 · 연병장) · 잠실(아파트 단지: 같은 높이 판상형 줄 + 잔디 · 상가동)
          const fillF = (x0, y0, x1, y1, s, floors) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { set(ox + x, oy + y, T.BUILDING); if (ox + x < W && oy + y < H) { this.shade[(oy + y) * W + ox + x] = s; this.height[(oy + y) * W + ox + x] = FLOOR_H * floors; } } };
          const lawn = () => { for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, T.GRASS); };
          const flip = rng() < 0.5, R = (a, b, c, d) => flip ? [b, a, d, c] : [a, b, c, d]; // 가로 · 세로 방향 뒤집기
          if (def.style === 'base') {
            if (kind < 0.35) { for (let k = 0; k < 3; k++) fillF(...R(L0, L0 + k * 4, L1 - 1, L0 + k * 4 + 2), shade, 2); } // 막사 3동 줄
            else if (kind < 0.52) fillF(L0 + 1, L0 + 1, L1 - 1, L1 - 2, shade, 3); // 대형 격납고
            else if (kind < 0.74) { this.lots.add(by * 1000 + bx); for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, (x - L0) % 5 === 2 && (y - L0) % 4 === 1 && rng() < 0.5 ? T.CAR : T.WALK); } // 연병장 · 차량 정비장
            else if (kind < 0.9) { for (const [a, b] of [[L0, L0], [L0 + 7, L0], [L0, L0 + 7], [L0 + 7, L0 + 7]]) fillF(a, b, a + 4, b + 4, rng(), 1 + Math.floor(rng() * 2)); } // 벙커 · 사무동 4동
            else { for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) { const e = x === L0 || x === L1 || y === L0 || y === L1; set(ox + x, oy + y, rng() < (e ? 0.25 : 0.04) ? T.BUILDING : T.RUBBLE); this.shade[(oy + y) * W + ox + x] = shade; this.height[(oy + y) * W + ox + x] = 10 + rng() * 30; } }
          } else {
            const fl = 5 + Math.floor(rng() * 3), core = clamp(1.5 - Math.hypot(ox + B / 2 - W / 2, oy + B / 2 - H / 2) / W * 3.2, 0.2, 1); // 단지마다 같은 높이 · v2.0.91 가운데 단지만 고층, 바깥은 낮은 상가 · 공원 · 주차장
            const kSlab = 0.46 * core, kTower = kSlab + 0.1 * core, kShop = kTower + 0.26, kLawn = kShop + 0.18;
            if (kind < kSlab) { lawn(); fillF(...R(L0, L0, L0 + 3, L1), shade, fl); fillF(...R(L0 + 8, L0, L1, L1), shade, fl); } // 판상형 두 동 + 가운데 잔디
            else if (kind < kTower) { lawn(); for (const [a, b] of [[L0, L0], [L0 + 8, L0 + 3], [L0 + 2, L0 + 8]]) fillF(a, b, a + 3, b + 3, shade, fl + 2); } // 타워형 3동
            else if (kind < kShop) { fillF(L0, L0, L1, L0 + 3, rng(), 2); fillF(L0, L1 - 3, L1, L1, rng(), 2); for (let y = L0 + 4; y <= L1 - 4; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, T.WALK); } // 단지 상가동
            else if (kind < kLawn) lawn(); // 단지 공원
            else { this.lots.add(by * 1000 + bx); for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, (x - L0) % 4 === 1 && (y - L0) % 3 === 1 && rng() < 0.35 ? T.CAR : T.WALK); }
          }
        } else if (kind < 0.14) {
          // 공원
          for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, T.GRASS);
        } else if (kind < 0.27) {
          // 광장 · 주차장: 보도 바닥 + 버려진 차 몇 대 (엄폐물)
          this.lots.add(by * 1000 + bx);
          for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) set(ox + x, oy + y, (x - L0) % 4 === 1 && (y - L0) % 3 === 1 && rng() < 0.35 ? T.CAR : T.WALK);
        } else if (kind < 0.39) {
          // 붕괴된 건물
          for (let y = L0; y <= L1; y++) for (let x = L0; x <= L1; x++) {
            if (ox + x >= W || oy + y >= H) continue;
            const edge = x === L0 || x === L1 || y === L0 || y === L1; // v1.49.4 막힌 잔해 더미는 가장자리 위주 · 안쪽은 드문드문 (22% 무작위 → 싸움터가 미로 같던 것)
            set(ox + x, oy + y, rng() < (edge ? 0.2 : 0.04) ? T.BUILDING : T.RUBBLE);
            this.shade[(oy + y) * W + ox + x] = shade;
            this.height[(oy + y) * W + ox + x] = 10 + rng() * 34; // 무너진 잔해 벽
          }
        } else if (kind < 0.55) {
          // 두 동 + 골목
          if (rng() < 0.5) { fillB(L0, L0, L0 + 4, L1, shade); fillB(L0 + 7, L0, L1, L1, rng()); }
          else { fillB(L0, L0, L1, L0 + 4, shade); fillB(L0, L0 + 7, L1, L1, rng()); }
        } else if (kind < 0.66) {
          // 작은 건물 4동 + 십자 골목
          fillB(L0, L0, L0 + 4, L0 + 4, shade); fillB(L0 + 7, L0, L1, L0 + 4, rng());
          fillB(L0, L0 + 7, L0 + 4, L1, rng()); fillB(L0 + 7, L0 + 7, L1, L1, shade);
        } else if (rng() < 0.75 && bz >= 1) {
          this.makeShop(ox + L0, oy + L0, ox + L1, oy + L1, shade, rng);
        } else {
          fillB(L0, L0, L1, L1, shade);
        }
        bigLots.push([ox + L0, oy + L0, ox + L1, oy + L1, shade]); // 상가 후보 (지역별 최소 개수 보장용)
      }
    }

    // 도로 위 폐차와 잔해
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const t = this.tiles[y * W + x];
      if (t === T.ROAD) {
        const r = rng();
        if (r < 0.025) set(x, y, T.CAR);
        else if (r < 0.06) set(x, y, T.RUBBLE);
      }
    }

    // 생존자 캠프 (거점 맵에만): 바리케이드로 둘러싼 광장, 바깥은 폐허 풍경
    if (mapId === 'camp') {
      for (let y = this.cy - 13; y <= this.cy + 13; y++) for (let x = this.cx - 13; x <= this.cx + 13; x++) {
        const d = Math.hypot(x - this.cx, y - this.cy);
        if (d < this.safeR) set(x, y, T.CAMP);
        else if (d < this.safeR + 1.2) set(x, y, T.BARRICADE);
        else if (d < this.safeR + 3 && (this.tiles[y * W + x] === T.BUILDING || this.tiles[y * W + x] === T.CAR)) set(x, y, T.RUBBLE);
      }
      // v1.24 카메라 쪽(남·동) 건물이 광장의 NPC를 가리지 않게 낮춤 (2층)
      for (let y = this.cy - 22; y <= this.cy + 22; y++) for (let x = this.cx - 22; x <= this.cx + 22; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H || this.tiles[y * W + x] !== T.BUILDING) continue;
        if ((x - this.cx) + (y - this.cy) > 2) this.height[y * W + x] = Math.min(this.height[y * W + x], FLOOR_H * 2);
      }
      // v2.0.55 캠프를 지하 대합실(벙커)로: 네모난 홀 + 두꺼운 콘크리트 벽, 바깥 폐허는 없앰 (하늘이 안 보임)
      const HX = 11, HY = 10;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x, dx = Math.abs(x - this.cx), dy = Math.abs(y - this.cy);
        if (dx <= HX && dy <= HY) { this.tiles[i] = T.CAMP; this.height[i] = 0; this.shade[i] = 0.5; continue; }
        this.tiles[i] = T.LWALL; this.height[i] = (dx <= HX + 1 && dy <= HY + 1) ? ((x - this.cx > HX || y - this.cy > HY) ? 44 : 58) : 0; // v2.0.111 바깥벽 두께 2칸 → 1칸 · 앞쪽(남·동)은 낮춰 시야 확보 this.shade[i] = 0.5;
      }
      // v2.0.84 쉘터 방 나누기: 얇은 칸막이로 의무실(북서) · 생활(서) · 정비(남서) · 보급(북)을 구분 — 소품 · 사람 자리(1.2칸 안)는 칸막이를 비워 틈으로 둠
      { const cx = this.cx, cy = this.cy, pts = [[1.3, .3], [-1.4, 1.9], [3.9, -.2], [-8.9, -5.5], [-8.4, -.8], [-7, 1.7], [-7.2, -3.3], [-5.5, -3.7], [2.2, -5.9], [-1.9, -5.5], [4.7, -9.4], [-6.7, 5.8], [-10.5, 6.7], [6.4, 3.4], [7.8, -4.7], [9.9, .9], [-7.8, -6.7], [-1.9, 7.5], [1.9, -8], [-8.3, 6.7], [8.4, -6.2], [-3, 3.5], [2.3, 3.1], [-3.7, -2.2], [3.8, -2.2], [0, 3.4], [-5.3, 4.7], [4.7, 2.2], [0, -4.4], [0, 0], [-10.4, -2.3], [-10.4, .2], [-10.4, 2.7], [-5.3, -10.1], [.9, -10.1], [3.3, -10.1], [-2.5, -10.3], [5, 9.1], [8.6, 6.7], [7.5, 8.9], [9.9, 5], [10.8, 3.1], [11, -2.8], [8, -9.8], [7.5, 1.9], [-10.8, -7.8], [-11.1, 5]];
        const seg = (x0, y0, x1, y1, kind, gaps = []) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const v = x0 === x1 ? y : x; if (gaps.some(([a, b]) => v >= a && v <= b) || pts.some(([px, py]) => Math.hypot(px - x, py - y) < 1.2)) continue;
          const i = (cy + y) * W + cx + x; this.tiles[i] = T.WALL; this.height[i] = 24; this.shade[i] = 0.5; this.part.add(i); this.partKind.set(i, kind); if (kind === 2 || kind === 5) this.glass.add(i); } };
        seg(-11, -3, -7, -3, 10); seg(-6, -2, -6, 4, 10, [[0, 1]]); seg(-11, 4, -4, 4, 9); seg(-4, 4, -4, 10, 9, [[6, 7]]); // v2.0.103 방마다 칸막이 재질: 의무실·생활=비닐 커튼 · 보급=팔레트 · 정비=골함석 · 무전=철조망 · 사격=모래주머니 · 개찰구=콘크리트
        seg(-4, -10, -4, -3, 5, [[-7, -6]]); seg(-4, -3, 6, -3, 12, [[-1, 1]]); seg(6, -10, 6, -3, 2, [[-7, -6]]);
        seg(6, -2, 11, -2, 11, [[8, 9]]); seg(-3, 5, 3, 5, 8, [[-1, 0]]); seg(3, 6, 3, 10, 8, [[8, 9]]); seg(4, 5, 11, 5, 7, [[6, 7]]); // 무전실(북동) · 사격실(남) · 개찰구실(남동)
        for (const i of [...this.part]) { const nb = [i - 1, i + 1, i - W, i + W]; if (!nb.some(k => this.part.has(k))) { this.part.delete(i); this.partKind.delete(i); this.glass.delete(i); this.tiles[i] = T.CAMP; this.height[i] = 0; } } } // 홀로 남은 칸은 기둥처럼 보여 지움
    }

    // v1.6 석촌호수 (잠실): 맵 남동쪽 타원 호수 + 물가 산책로. 걸쳐진 상가는 validateShops 가 잔해로 바꿈
    if (def.lake) {
      const lx = W * 0.7, ly = H * 0.68, rx = 11, ry = 8;
      for (let y = Math.floor(ly - ry - 3); y <= ly + ry + 3; y++) for (let x = Math.floor(lx - rx - 3); x <= lx + rx + 3; x++) {
        const d = Math.hypot((x - lx) / rx, (y - ly) / ry);
        if (d < 1) { set(x, y, T.WATER); if (x >= 0 && y >= 0 && x < W && y < H) this.height[y * W + x] = 0; }
        else if (d < 1.28) set(x, y, T.WALK);
      }
    }

    // v2.0.57 갯골 (def.creek): 소래철교 아래를 가로지르는 얕은 물길 (걸어서 건너도 느려짐) — 다리가 허공에 서 있던 것
    if (def.creek) {
      const cyy = Math.floor(H / 2), hw = 3;
      for (let y = cyy - hw - 2; y <= cyy + hw + 2; y++) for (let x = 0; x < W; x++) {
        if (y < 0 || y >= H) continue; const i = y * W + x, d = Math.abs(y - cyy);
        this.height[i] = 0; this.tiles[i] = d <= hw ? T.WATER : T.WALK;
      }
    }

    // v2.0 한강 (def.river): 맵 위쪽을 가로지르는 깊은 강 (29칸 — 다리를 한참 건너야 함 · v1.98.8 22 → 29) + 양쪽 둔치(한강공원 풀밭 · 산책로) + 다리 3개
    // 가운데 = 넓은 대교 (10칸 · 한가운데 전망 쉼터로 양옆이 넓어짐) · 서쪽 = 6칸 다리 · 동쪽 = 6칸이지만 가운데가 끊김
    if (def.river) {
      const r0 = RR.r0, r1 = RR.r1, mid = (r0 + r1) >> 1, B = [[Math.floor(W * 0.16), 6, false], [(W >> 1) - 5, 10, false], [Math.floor(W * 0.8), 6, true]];
      this.river = { r0, r1, mid, bridges: B.map(([x, w, broken]) => ({ x0: x, x1: x + w - 1, broken, cx: x + w / 2 })) };
      for (let y = r0 - 3; y <= r1 + 3; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x; if (y < 1 || y >= H - 1) continue;
        this.bid[i] = -1; this.height[i] = 0;
        if (y >= r0 && y <= r1) this.tiles[i] = T.DEEP;
        else this.tiles[i] = (y === r0 - 1 || y === r1 + 1) ? T.RUBBLE /* 돌 둑 */ : ((y === r0 - 3 || y === r1 + 3) ? T.WALK /* 산책로 */ : T.GRASS);
      }
      for (const [bx, bw, broken] of B) {
        const wide = bw >= 10, lanes = wide ? [3, 6] : [1, 4], last = {}; // 버려진 차: 안쪽 차선만 (바깥은 난간 · 아치 자리) · 같은 차선은 4칸 띄움
        for (let y = r0 - 3; y <= r1 + 3; y++) {
          const deck = wide && Math.abs(y - mid) <= 2 ? 3 : 0; // 전망 쉼터: 양옆 3칸씩 넓어짐
          for (let x = bx - deck; x < bx + bw + deck; x++) {
            const gap = broken && Math.abs(y - mid) <= 2, edge = x === bx - deck || x === bx + bw + deck - 1;
            if (gap) continue;
            if (broken && Math.abs(y - mid) === 3) { set(x, y, T.RUBBLE); continue; } // 끊긴 끝
            const lane = x - bx, jam = y >= r0 + 2 && y <= r1 - 3 && Math.abs(y - mid) > 4 && !(broken && Math.abs(y - mid) <= 5) && lanes.includes(lane) && y - (last[lane] ?? -99) >= 4 && y - (last.any ?? -99) >= 2 && rng() < 0.22; // 옆 차선 차와도 2칸 엇갈리게
            if (jam) last[lane] = last.any = y;
            set(x, y, jam ? T.CAR : T.ROAD);
          }
        }
      }
    }

    // 보스 아레나 (여의도)
    const bt = this.bossTile;
    if (bt) for (let y = bt.y - 8; y <= bt.y + 8; y++) for (let x = bt.x - 8; x <= bt.x + 8; x++) {
      const d = Math.hypot(x - bt.x, y - bt.y);
      if (d < 8) set(x, y, d < 2 ? T.GRASS : T.RUBBLE);
    }

    // 랜드마크: 자리와 주변 2칸을 비우고 발판을 고체 타일로
    // 맵의 랜드마크 하나를 맵 가운데에
    this.landmarks = LANDMARKS.filter(l => l.id === def.landmark).map(l => {
      const tx = Math.floor(W / 2 - l.size / 2), ty = Math.floor((RR ? lmCY : H / 2) - l.size / 2);
      return { ...l, tx, ty, x: (tx + l.size / 2) * TILE, y: (ty + l.size / 2) * TILE };
    });
    for (const l of this.landmarks) {
      for (let y = l.ty - 2; y < l.ty + l.size + 2; y++) for (let x = l.tx - 2; x < l.tx + l.size + 2; x++) {
        const inside = x >= l.tx && y >= l.ty && x < l.tx + l.size && y < l.ty + l.size;
        set(x, y, inside ? T.LANDMARK : T.WALK);
      }
    }

    // 여의도 방사능 웅덩이 (지나갈 수 있는 바닥 위)
    this.hazards = [];
    const hr = mulberry32(seed + 77);
    for (let tries = 0; tries < 4000 && def.hazards && this.hazards.length < 16; tries++) {
      const tx = 2 + Math.floor(hr() * (W - 4)), ty = 2 + Math.floor(hr() * (H - 4));
      const px = tx * TILE + 16, py = ty * TILE + 16;
      if (SOLID.has(this.tiles[ty * W + tx]) || this.bid[ty * W + tx] >= 0) continue;
      if (bt && Math.hypot(tx - bt.x, ty - bt.y) < 9) continue;
      if (Math.hypot(tx - W / 2, ty - H / 2) < 8) continue; // 랜드마크 앞은 비움
      if (this.hazards.some(h => Math.hypot(h.x - px, h.y - py) < 260)) continue;
      this.hazards.push({ x: px, y: py, r: 40 + hr() * 40 });
    }
    // v3.0 남동공단 · 소래포구: 안쪽(서쪽) 공단엔 오염 웅덩이(독 · 방독면이 막음), 바깥(동쪽) 포구엔 갯벌(느려짐 · 피해 없음)
    for (const [kind, n, lo, hi, rr] of def.zones3 || []) {
      let made = 0;
      for (let tries = 0; tries < 6000 && made < n; tries++) {
        const tx = 2 + Math.floor(hr() * (W - 4)), ty = 2 + Math.floor(hr() * (H - 4)), fx = tx / W;
        if (fx < lo || fx > hi) continue;
        const px = tx * TILE + 16, py = ty * TILE + 16;
        if (SOLID.has(this.tiles[ty * W + tx]) || this.bid[ty * W + tx] >= 0) continue;
        if (bt && Math.hypot(tx - bt.x, ty - bt.y) < 9) continue;
        if (Math.hypot(tx - W / 2, ty - H / 2) < 9) continue;
        if (this.hazards.some(h => Math.hypot(h.x - px, h.y - py) < 230)) continue;
        this.hazards.push({ x: px, y: py, r: rr[0] + hr() * (rr[1] - rr[0]), kind }); made++;
      }
    }

    // 외곽 벽
    for (let i = 0; i < W; i++) { set(i, 0, T.BUILDING); set(i, H - 1, T.BUILDING); }
    for (let i = 0; i < H; i++) { set(0, i, T.BUILDING); set(W - 1, i, T.BUILDING); }
    this.validateShops();
    this.makeEdgePoints(); this.validateShops(); // v2.0.100 가장자리 탈출 통로를 먼저 뚫고 → 길이 지나간 상가는 잔해로 (예전: 뚫린 상가 한가운데가 길이 되어 방이 둘로 갈라지던 것)
    // 출격 맵마다 상가 최소 3곳: 랜드마크·보스 아레나와 겹치지 않는 부지를 상가로
    const r2 = mulberry32(seed + 5);
    let have = this.buildings.length;
    for (const [x0, y0, x1, y1, sh] of bigLots) {
      if (mapId === 'camp' || have >= 3) break;
      let ok = x1 < W - 1 && y1 < H - 1 && (!bt || Math.hypot((x0 + x1) / 2 - bt.x, (y0 + y1) / 2 - bt.y) > 16);
      for (const l of this.landmarks) if (x0 <= l.tx + l.size + 8 && x1 >= l.tx - 8 && y0 <= l.ty + l.size + 8 && y1 >= l.ty - 8) ok = false; // v1.50.8 광장(8칸)에는 상가도 안 둠
      for (let y = y0; y <= y1 && ok; y++) for (let x = x0; x <= x1; x++) if (this.bid[y * W + x] >= 0 || this.tiles[y * W + x] === T.ROAD) { ok = false; break; } // v2.0.100 탈출 통로(도로) 위에는 상가를 안 세움
      if (!ok) continue;
      this.makeShop(x0, y0, x1, y1, sh, r2); have++;
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (this.tiles[i] === T.BUILDING && !this.height[i]) this.height[i] = 60;
    }
    this.pickDanger(); // v2.0.83
    City.generate(seed); // v1.2 간판·거리 소품·버스

    this.buildMinimap();
  },

  // v1.5 지하 연구소: 격자마다 방 하나 → 이웃 방을 3칸 복도로 잇는 신장 트리 + 고리 몇 개
  // 출격마다 구조가 바뀜 (seed 무작위). 가장자리 쪽 방 4개 = 비상 계단(시작·탈출), 가운데 방 = 키메라 격리실
  generateLab(def) {
    const W = this.W, H = this.H, rng = mulberry32((def.seed * 7919 + Math.floor(Math.random() * 1e6)) >>> 0);
    this.tiles = new Uint8Array(W * H).fill(T.LWALL);
    this.shade = new Float32Array(W * H);
    this.height = new Float32Array(W * H);
    this.bid = new Int16Array(W * H).fill(-1);
    this.buildings = []; this.landmarks = []; this.hazards = [];
    const set = (x, y, t) => { if (x > 0 && y > 0 && x < W - 1 && y < H - 1) this.tiles[y * W + x] = t; };
    const CELL = 16, N = Math.floor((W - 2) / CELL), grid = [];
    const bgx = (N >> 1) - (rng() < 0.5 ? 1 : 0), bgy = (N >> 1) - (rng() < 0.5 ? 1 : 0); // 격리실 칸 (가운데 넷 중 하나)
    for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
      const center = gx === bgx && gy === bgy;
      const rw = center ? 13 : 7 + Math.floor(rng() * 6), rh = center ? 13 : 7 + Math.floor(rng() * 6);
      const x0 = 1 + gx * CELL + 1 + Math.floor(rng() * (CELL - rw - 1)), y0 = 1 + gy * CELL + 1 + Math.floor(rng() * (CELL - rh - 1));
      const r = { gx, gy, x0, y0, x1: x0 + rw - 1, y1: y0 + rh - 1, cx: x0 + (rw >> 1), cy: y0 + (rh >> 1) };
      for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) set(x, y, T.LFLOOR);
      grid.push(r);
    }
    this.rooms = grid;
    const at = (gx, gy) => grid[gy * N + gx];
    const corridor = (a, b) => { // L자 복도 (폭 3)
      const horizFirst = rng() < 0.5, mx = horizFirst ? b.cx : a.cx, my = horizFirst ? a.cy : b.cy;
      const line = (x0, y0, x1, y1) => {
        for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let k = -1; k <= 1; k++) set(x, y0 + k, T.LFLOOR);
        for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) for (let k = -1; k <= 1; k++) set(x1 + k, y, T.LFLOOR);
      };
      line(a.cx, a.cy, mx, my); line(mx, my, b.cx, b.cy);
    };
    // 신장 트리 (무작위 DFS) + 고리
    const seen = new Set([0]), stack = [grid[0]], edges = new Set();
    while (stack.length) {
      const r = stack[stack.length - 1];
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [r.gx + dx, r.gy + dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N && !seen.has(y * N + x));
      if (!nb.length) { stack.pop(); continue; }
      const [nx, ny] = nb[Math.floor(rng() * nb.length)], o = at(nx, ny);
      seen.add(ny * N + nx); corridor(r, o); edges.add([r, o].map(q => q.gy * N + q.gx).sort().join('-')); stack.push(o);
    }
    for (let i = 0; i < N; i++) { // 고리: 막다른 길만 있으면 쫓길 때 답답하므로
      const a = grid[Math.floor(rng() * grid.length)], dirs = [[1, 0], [0, 1]], [dx, dy] = dirs[Math.floor(rng() * 2)];
      if (a.gx + dx < N && a.gy + dy < N) corridor(a, at(a.gx + dx, a.gy + dy));
    }
    // 실험 장비 (방 안 기둥·작업대). 길을 막지 않게 방 가장자리 한 칸 안쪽, 문 앞(복도 끝)은 피함
    for (const r of grid) {
      const n = Math.floor((r.x1 - r.x0) * (r.y1 - r.y0) / 22), wl = (x, y) => this.tiles[y * W + x] === T.LWALL;
      // v2.1.146 벽을 따라 2~3개씩 이어 놓기 (집기가 전부 방 한가운데 하나씩 서 있던 것) · 뒤 벽 3칸이 이어진 곳만 → 복도 입구는 비움
      for (const side of ['n', 'w']) {
        const L = side === 'n' ? r.x1 - r.x0 : r.y1 - r.y0; let run = 0; if (rng() < 0.2) continue;
        for (let i = 2; i < L; i++) { // 구석 칸은 비움 (양쪽이 막히면 못 들어가는 틈이 생김)
          const x = side === 'n' ? r.x0 + i : r.x0, y = side === 'n' ? r.y0 : r.y0 + i, back = side === 'n' ? wl(x - 1, y - 1) && wl(x, y - 1) && wl(x + 1, y - 1) : wl(x - 1, y - 1) && wl(x - 1, y) && wl(x - 1, y + 1);
          if (!back || run >= 3) { run = 0; continue; }
          if (run ? rng() < 0.8 : rng() < 0.35) { this.tiles[y * W + x] = T.LPROP; this.height[y * W + x] = 44; this.shade[y * W + x] = side === 'w' ? 2 : 3; run++; /* 2 = 서쪽 벽 · 3 = 북쪽 벽 (dunPropArt 가 그림 앞면을 방 안쪽으로 돌림) */ } else run = 0;
        }
      }
      for (let i = 0; i < Math.ceil(n / 2); i++) {
        const x = r.x0 + 1 + Math.floor(rng() * (r.x1 - r.x0 - 1)), y = r.y0 + 1 + Math.floor(rng() * (r.y1 - r.y0 - 1));
        if (Math.abs(x - r.cx) < 2 && Math.abs(y - r.cy) < 2) continue;
        let open = true;
        for (let yy = y - 1; yy <= y + 1 && open; yy++) for (let xx = x - 1; xx <= x + 1; xx++) if (this.tiles[yy * W + xx] !== T.LFLOOR) { open = false; break; }
        if (open) { this.tiles[y * W + x] = T.LPROP; this.height[y * W + x] = rng() < 0.5 ? 26 : 44; this.shade[y * W + x] = rng(); }
      }
    }
    // 벽: 바닥에 닿은 벽만 높이를 줌 (나머지는 검은 암반)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (this.tiles[i] !== T.LWALL) continue;
      let edge = false;
      for (let oy = -1; oy <= 1 && !edge; oy++) for (let ox = -1; ox <= 1; ox++) {
        const t = this.tileAt(x + ox, y + oy);
        if (t === T.LFLOOR || t === T.LPROP) { edge = true; break; }
      }
      this.height[i] = edge ? 50 : 0;
    }
    // 시작·탈출: 네 변 가운데에 가장 가까운 방 / 보스: 가운데 방
    const pickNear = (tx, ty, used) => grid.filter(r => !used.includes(r)).sort((a, b) => Math.hypot(a.cx - tx, a.cy - ty) - Math.hypot(b.cx - tx, b.cy - ty))[0];
    const used = [], c = at(bgx, bgy); used.push(c);
    if ((this.labFloor || 1) >= DUNGEONS[this.map].floors) { this.labBoss = c; c.boss = true; this.labLift = null; } else { this.labBoss = null; c.lift = true; this.labLift = c; } // v1.77 마지막 층만 격리실 · 그 위층은 가운데 방에 승강기
    this.labLiftSpot = this.labLift ? this.backWall(this.labLift) : null; // v1.80 승강기 · 위층 계단도 뒷벽에
    this.edgePts = [];
    for (const [tx, ty, side] of [[W >> 1, 0, 'N'], [W, H >> 1, 'E'], [W >> 1, H, 'S'], [0, H >> 1, 'W']]) {
      const r = pickNear(tx, ty, used); used.push(r); r.exit = side;
      const d = this.backWall(r, true); // v1.80 · v1.81 모서리 쪽 비상 계단 문은 뒷벽(북·서)에 붙이고, 탈출 원은 그 앞
      this.edgePts.push(d ? { x: d.fx, y: d.fy, side, door: d } : { x: r.cx * TILE + 16, y: r.cy * TILE + 16, side });
    }
    for (const sp of [this.labLiftSpot, ...this.edgePts.map(q => q.door)].filter(Boolean)) { // 그 앞 2칸은 장비를 치움 (드나들 길)
      const cx = Math.floor(sp.x / TILE), cy = Math.floor(sp.y / TILE);
      for (let y = cy - 1; y <= cy + 3; y++) for (let x = cx - 2; x <= cx + 3; x++) { const i = y * W + x; if (this.tiles[i] === T.LPROP) { this.tiles[i] = T.LFLOOR; this.height[i] = 0; } }
    }
    // 비상등: 방마다 1~2개 (붉게 깜빡임). 보스 방은 4개
    for (const r of grid) {
      const n = r.boss ? 4 : 1 + (rng() < 0.4 ? 1 : 0);
      for (let i = 0; i < n; i++) this.alarms.push({ x: (r.x0 + rng() * (r.x1 - r.x0 + 1)) * TILE, y: (r.y0 + rng() * (r.y1 - r.y0 + 1)) * TILE, ph: rng() * TAU, boss: !!r.boss });
    }
    City.generate(def.seed);
    this.buildMinimap();
  },

  // v1.80 방의 뒷벽(화면에서 보이는 북쪽 · 서쪽 벽)에 붙은 자리: 벽 칸 3개가 이어진 곳 중 가운데에 가까운 곳
  // 반환 { x, y: 물건 자리(벽 바로 앞 칸) · fx, fy: 그 앞에 서는 자리 · face: 'n' | 'w' }
  backWall(r, corner) { // v1.81 corner = 뒤쪽 모서리(북서)에 가까운 자리부터
    const W = this.W, wall = (x, y) => this.tiles[y * W + x] === T.LWALL, cand = [];
    for (let x = r.x0 + 1; x <= r.x1 - 1; x++) if (wall(x - 1, r.y0 - 1) && wall(x, r.y0 - 1) && wall(x + 1, r.y0 - 1)) cand.push({ tx: x, ty: r.y0, face: 'n', d: Math.abs(x - r.cx) });
    for (let y = r.y0 + 1; y <= r.y1 - 1; y++) if (wall(r.x0 - 1, y - 1) && wall(r.x0 - 1, y) && wall(r.x0 - 1, y + 1)) cand.push({ tx: r.x0, ty: y, face: 'w', d: Math.abs(y - r.cy) + 0.5 });
    if (!cand.length) return null;
    if (corner) for (const q of cand) q.d = (q.tx - r.x0) + (q.ty - r.y0);
    const c = cand.sort((a, b) => a.d - b.d)[0], x = (c.tx + 0.5) * TILE, y = (c.ty + 0.5) * TILE;
    return { x, y, face: c.face, fx: c.face === 'n' ? x : x + TILE * 1.6, fy: c.face === 'n' ? y + TILE * 1.6 : y };
  },
  // 맵 네 변의 가운데 근처 길 (출격 시작점 하나 + 나머지는 탈출 지점). 주변 막힌 칸을 치움
  makeEdgePoints() {
    const W = this.W, H = this.H;
    this.edgePts = [];
    if (this.map === 'camp') return;
    const EP = this.river ? [[W >> 1, H - 4, 'S'], [W >> 2, H - 4, 'S'], [(W * 3) >> 2, H - 4, 'S'], [W >> 1, 3, 'N'], [W >> 2, 3, 'N'], [(W * 3) >> 2, 3, 'N']] : [[W >> 1, 3, 'N'], [W - 4, H >> 1, 'E'], [W >> 1, H - 4, 'S'], [3, H >> 1, 'W']]; // v2.0.69 한강: 시작은 남쪽 둔치 · 탈출은 강 건너 북쪽 둔치
    for (const [tx, ty, side] of EP) {
      for (let y = ty - 1; y <= ty + 1; y++) for (let x = tx - 1; x <= tx + 1; x++) {
        const i = y * W + x;
        if (SOLID.has(this.tiles[i]) || this.bid[i] >= 0) { this.tiles[i] = T.ROAD; this.bid[i] = -1; }
      }
      // v1.57 가장자리가 건물로 둘러싸여 출격하자마자 갇히던 것: 안쪽으로 원래 도로가 나올 때까지 3칸 폭 길을 뚫음
      const dx = Math.sign((W >> 1) - tx), dy = Math.sign((H >> 1) - ty);
      for (let k = 2, x = tx + dx * 2, y = ty + dy * 2; k < Math.max(W, H) / 2; k++, x += dx, y += dy) {
        if (this.tiles[y * W + x] === T.ROAD && this.bid[y * W + x] < 0) break; // 원래 도로에 닿음
        for (let o = -1; o <= 1; o++) { const i = (y + (dx ? o : 0)) * W + x + (dy ? o : 0); if (SOLID.has(this.tiles[i]) || this.bid[i] >= 0) { this.tiles[i] = T.ROAD; this.bid[i] = -1; } }
      }
      this.edgePts.push({ x: tx * TILE + 16, y: ty * TILE + 16, side });
    }
  },

  // 들어갈 수 있는 건물: 외벽(WALL) + 실내(FLOOR) + 출입문(DOOR, 남쪽 또는 동쪽 2칸) + 칸막이 벽
  makeShop(x0, y0, x1, y1, shade, rng, opts = {}) {
    const W = this.W, id = this.buildings.length;
    if (x1 >= W - 1 || y1 >= this.H - 1) return;
    // v2.0.17 출입문이 맵 끝(바깥은 허공)을 보면 못 들어가던 것 → 문 앞 2칸이 맵 안의 길(보도 · 도로 · 풀)인 쪽으로, 양쪽 다 아니면 상가를 안 만듦
    const openOut = (x, y) => x >= 1 && y >= 1 && x < W - 1 && y < this.H - 1 && [T.WALK, T.ROAD, T.GRASS, T.RUBBLE].includes(this.tiles[y * W + x]);
    const sdx = Math.floor((x0 + x1) / 2), sdy = Math.floor((y0 + y1) / 2);
    const inMap = (x, y) => x >= 1 && y >= 1 && x < W - 1 && y < this.H - 1; // 두 번째 칸은 이웃 블록이라 아직 안 깔렸을 수 있어 맵 안인지만
    const southOK = openOut(sdx, y1 + 1) && openOut(sdx + 1, y1 + 1) && inMap(sdx, y1 + 2) && inMap(sdx + 1, y1 + 2);
    const eastOK = openOut(x1 + 1, sdy) && openOut(x1 + 1, sdy + 1) && inMap(x1 + 2, sdy) && inMap(x1 + 2, sdy + 1);
    if (!southOK && !eastOK) return;
    const h = FLOOR_H * (2 + Math.floor(rng() * 2));
    const put = (x, y, t) => { const i = y * W + x; this.tiles[i] = t; this.bid[i] = id; this.height[i] = h; this.shade[i] = shade; };
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, x === x0 || x === x1 || y === y0 || y === y1 ? T.WALL : T.FLOOR);
    // v2.0.71 칸막이 (방 나누기): 건물 크기에 따라 ① 복도형 (출입문에서 이어지는 2칸 복도 + 양옆 방 · 방마다 문 2칸) ② 두 방+한 방 ③ 트인 한 방. 칸막이는 얇게 그려짐 (render.js)
    const nm0 = SHOP_NAMES[Math.floor(rng() * SHOP_NAMES.length)], name = opts.name || nm0, style = SHOP_STYLE_OF[name]; // v2.0.76 가게 종류를 칸막이보다 먼저 정함 (종류별 칸막이 재질)
    const south = southOK && eastOK ? rng() < 0.5 : southOK; // 출입문 방향을 먼저 정함 (복도가 출입문에 이어지게)
    // v2.0.76 칸막이 재질: 가게 종류마다 어울리는 것 (1 회벽 · 2 유리 · 3 목재 · 4 병원 타일 · 5 반투명 유리 · 6 철판) — 줄(한 번에 긋는 벽)마다 하나 · 유리(2 · 5)는 시야가 통과 (총알은 막음)
    const PK = { shelf: [1, 1, 1, 6, 6, 3, 2], table: [3, 3, 3, 5, 5, 5, 1, 1, 2], counter: [2, 2, 5, 5, 6, 6, 1], desk: [2, 2, 5, 1, 1, 6, 3] }, PKN = { 병원: [4, 4, 4, 4, 4, 5, 5, 1], 세탁소: [4, 4, 4, 6, 6, 6, 1] };
    const pool = PKN[name] || PK[style] || [1]; let pk = pool[Math.floor(rng() * pool.length)];
    const newLine = () => { pk = pool[Math.floor(rng() * pool.length)]; };
    const wall = (x, y) => { if (x > x0 && x < x1 && y > y0 && y < y1) { put(x, y, T.WALL); const i = y * W + x; this.part.add(i); this.partKind.set(i, pk); if (pk === 2 || pk === 5) this.glass.add(i); else this.glass.delete(i); } };
    this.hallTmp = null;
    const iw = x1 - x0 - 1, ih = y1 - y0 - 1, kr = rng();
    // v2.0.78 던전 건물: 큰 상가(안쪽 9칸 이상) 중 번갈아 하나씩, 맵당 최대 2채 — 복도형 방 구조 고정 · 적 많음 · 안쪽에 큰 보상 상자 (rng 를 더 쓰지 않아 맵 배치는 그대로)
    const dg = !!opts.inst && !opts.calm; // v2.1.22 calm = 큰 건물(마트 · 병원 …)의 일반 내부 — 가게 배치 규칙을 씀 // v2.0.83 바깥의 위험 건물 선정은 지도가 다 만들어진 뒤 pickDanger() 가 함 (외딴 건물 우선)
    const LT = !dg && SHOP_LAYOUT[name]; // v2.1.20 가게 종류마다 칸막이를 정함 (아무 데나 세우던 것) — rooms 는 복도형 · 나머지는 트인 가게 (창고 · 유치장은 layoutShop 이)
    const kind = dg ? 0 : this.forcePart ?? (LT ? (LT.part === 'rooms' ? 0 : 1) : kr); // forcePart: 시험용 (0 = 복도형)
    if (iw >= 9 && ih >= 9 && kind < 0.5) { // 복도형: south = 세로 복도(x = dx..dx+1) · east = 가로 복도(y = dy..dy+1)
      const hall = south ? Math.floor((x0 + x1) / 2) : Math.floor((y0 + y1) / 2); // 복도 시작 칸 (출입문 두 칸과 같은 줄)
      this.hallTmp = new Set(); for (let t = 1; t < (south ? y1 - y0 : x1 - x0); t++) for (let w = 0; w < 2; w++) this.hallTmp.add(south ? (y0 + t) * W + hall + w : (hall + w) * W + x0 + t); // v2.0.101 복도 칸 (소품 · 상자를 안 놓음)
      const lo = south ? y0 + 1 : x0 + 1, hi = south ? y1 - 3 : x1 - 3; // 복도 칸막이가 이어지는 구간 (문 쪽 2칸은 로비로 비움)
      for (const side of [-1, 1]) { // 복도 양옆 칸막이 줄 (hall - 1 · hall + 2)
        newLine();
        const line = side < 0 ? hall - 1 : hall + 2, near = side < 0 ? (south ? x0 : y0) : (south ? x1 : y1); // 바깥벽 칸
        const roomLo = side < 0 ? near + 1 : line + 1, roomHi = side < 0 ? line - 1 : near - 1; if (roomHi - roomLo < 2) continue; // 방 폭이 3칸 미만이면 건너뜀
        const mid = Math.floor((lo + hi) / 2); // 방을 둘로 나누는 가로 벽 (칸막이 줄에서 바깥벽까지) — 통로 없음
        for (let q = roomLo; q <= roomHi; q++) south ? wall(q, mid) : wall(mid, q);
        newLine();
        const gap = (from, to) => from + Math.floor(rng() * Math.max(1, to - from - 1)); // 방마다 문 2칸
        const g1 = gap(lo, mid - 1), g2 = gap(mid + 1, hi);
        for (let q = lo; q <= hi; q++) { if (q === mid) { south ? wall(line, q) : wall(q, line); continue; } if ((q >= g1 && q <= g1 + 1 && q < mid) || (q >= g2 && q <= g2 + 1 && q > mid)) continue; south ? wall(line, q) : wall(q, line); }
      }
    } else if (iw >= 8 && ih >= 8 && kind < 0.85) { // 가운데 세로 벽 + 한쪽 방에 가로 벽 (각각 2칸 통로)
      const mx = x0 + 4 + Math.floor(rng() * (x1 - x0 - 7)), gy = y0 + 2 + Math.floor(rng() * (y1 - y0 - 4));
      newLine(); for (let y = y0 + 1; y < y1; y++) if (y !== gy && y !== gy + 1) wall(mx, y); newLine();
      const left = rng() < 0.5, my = y0 + 4 + Math.floor(rng() * (y1 - y0 - 7));
      const ax = left ? x0 + 1 : mx + 1, bx2 = left ? mx - 1 : x1 - 1, gx = ax + Math.floor(rng() * Math.max(1, bx2 - ax - 1));
      for (let x = ax; x <= bx2; x++) if (x !== gx && x !== gx + 1) wall(x, my);
    }
    // 출입문: 화면에서 보이는 남쪽 또는 동쪽 벽 가운데
    const door = [];
    if (south) { const dx = Math.floor((x0 + x1) / 2); door.push([dx, y1], [dx + 1, y1]); }
    else { const dy = Math.floor((y0 + y1) / 2); door.push([x1, dy], [x1, dy + 1]); }
    for (const [x, y] of door) {
      put(x, y, T.DOOR);
      for (let k = 1; k <= 2; k++) put(south ? x : x - k, south ? y - k : y, T.FLOOR); // 문 안쪽 2칸은 항상 비움 (칸막이와 겹침 방지)
    }
    // 실내 소품 (v0.15): 길을 막으면 그 줄은 취소
    if (LT) this.layoutShop(id, x0, y0, x1, y1, door, style, rng, h, name, south, LT); else this.placeProps(id, x0, y0, x1, y1, door, style, rng, h, name);
    // 보급 상자 2~3개 (출입문에서 먼 실내 바닥)
    const crates = [];
    for (let tries = 0; tries < 60 && crates.length < 2 + (rng() < 0.5 ? 1 : 0); tries++) {
      const cx = x0 + 1 + Math.floor(rng() * (x1 - x0 - 1)), cy = y0 + 1 + Math.floor(rng() * (y1 - y0 - 1));
      if (this.tiles[cy * W + cx] !== T.FLOOR || (this.hallTmp && this.hallTmp.has(cy * W + cx)) || Math.hypot(cx - door[0][0], cy - door[0][1]) < 4 || crates.some(c => Math.abs(c.tx - cx) + Math.abs(c.ty - cy) < 3)) continue;
      crates.push({ tx: cx, ty: cy, x: cx * TILE + 16, y: cy * TILE + 16, openT: -1e9 });
    }
    // v2.0.77 칸막이로 나뉜 방마다 보급 상자 하나 (문에서 먼 방일수록 보상) — 빈 방 없애기
    { const seenR = new Set(), q0 = door[0];
      const fl = (x, y) => this.bid[y * W + x] === id && this.tiles[y * W + x] === T.FLOOR;
      for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
        if (!fl(x, y) || seenR.has(y * W + x)) continue;
        const comp = [], st = [[x, y]]; seenR.add(y * W + x);
        while (st.length) { const [cx, cy] = st.pop(); comp.push([cx, cy]); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + ax, ny = cy + ay, k = ny * W + nx; if (fl(nx, ny) && !seenR.has(k)) { seenR.add(k); st.push([nx, ny]); } } }
        if (comp.length < 6 || comp.some(([cx, cy]) => crates.some(c => c.tx === cx && c.ty === cy)) || crates.some(c => comp.some(([cx, cy]) => Math.abs(c.tx - cx) + Math.abs(c.ty - cy) < 3))) continue;
        const far = comp.filter(([cx, cy]) => Math.hypot(cx - q0[0], cy - q0[1]) >= 4 && !this.part.has(cy * W + cx) && !(this.hallTmp && this.hallTmp.has(cy * W + cx)));
        if (!far.length) continue;
        const [cx, cy] = far[Math.floor(rng() * far.length)];
        crates.push({ tx: cx, ty: cy, x: cx * TILE + 16, y: cy * TILE + 16, openT: -1e9 });
      } }
    if (opts.inst && !opts.calm) { // 던전 내부: 문에서 가장 먼 빈 바닥에 큰 보상 상자
      let best = null, bd = -1; const q0 = door[0];
      for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) { if (this.tiles[y * W + x] !== T.FLOOR) continue; const dd = Math.hypot(x - q0[0], y - q0[1]); if (dd > bd && !crates.some(c => Math.abs(c.tx - x) + Math.abs(c.ty - y) < 2)) { bd = dd; best = [x, y]; } }
      if (best) crates.push({ tx: best[0], ty: best[1], x: best[0] * TILE + 16, y: best[1] * TILE + 16, openT: -1e9, big: true });
    }
    // v2.1.106 문 틈을 내다 홀로 남은 칸막이 한 칸 → 그림 없는 네모 기둥으로 보여서 바닥으로 (캠프는 위에서 이미 지움)
    for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
      const i = y * W + x; if (!this.part.has(i)) continue;
      if ([i - 1, i + 1, i - W, i + W].some(k => this.tiles[k] === T.WALL && this.bid[k] === id)) continue;
      this.part.delete(i); this.partKind.delete(i); this.glass.delete(i); this.tiles[i] = T.FLOOR; this.height[i] = h;
    }
    this.decorate(id, x0, y0, x1, y1, door, rng, name, dg, crates); // v2.1.29 바닥 잡동사니 · 벽 장식
    this.buildings.push({ id, x0, y0, x1, y1, h, south, door, crates, name, style, dg, hall: this.hallTmp,
      doorX: (door[0][0] + door[1][0] + 1) / 2 * TILE, doorY: (door[0][1] + door[1][1] + 1) / 2 * TILE, spawnT: -1e9,
      cx: (x0 + x1 + 1) / 2 * TILE, cy: (y0 + y1 + 1) / 2 * TILE });
  },
  // v2.0.83 위험 건물(별도 내부로 [E] 입장): 다른 건물과 멀리 떨어진 · 가장자리에서 먼 큰 상가 1~2채 (찾아다니는 재미) — 바깥 문은 막음
  pickDanger() {
    const W = this.W, H = this.H, big = this.buildings.filter(b => !b.inst && b.x1 - b.x0 - 1 >= 9 && b.y1 - b.y0 - 1 >= 9);
    const ctr = b => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
    const score = b => { const [cx, cy] = ctr(b); let nn = 30; for (const o of this.buildings) if (o !== b) { const [ox, oy] = ctr(o); nn = Math.min(nn, Math.hypot(cx - ox, cy - oy)); } return nn + 0.6 * Math.min(30, cx, cy, W - cx, H - cy); };
    const margin = b => { const [cx, cy] = ctr(b); return Math.min(cx, cy, W - cx, H - cy); };
    const inner = big.filter(b => margin(b) >= 12); if (inner.length) big.splice(0, big.length, ...inner); // 가장자리(시작·탈출 자리)에서 먼 건물만 — 있으면
    big.sort((a, b) => score(b) - score(a));
    const want = this.buildings.length >= 5 ? 2 : 1; // 상가가 적은 맵은 1채만 (일반 상가도 남김)
    const picks = big.slice(0, 1); const first = picks[0];
    if (first) { const [fx, fy] = ctr(first), sec = big.slice(1).find(b => { const [x, y] = ctr(b); return Math.hypot(x - fx, y - fy) >= 26; }); if (sec && want > 1) picks.push(sec); }
    const seal = (b, danger) => {
      for (const [x, y] of b.door) { const i = y * W + x; this.tiles[i] = T.WALL; }
      b.dg = danger; b.big = !danger; b.sealed = true; b.crates = [];
      b.outX = b.south ? (b.door[0][0] + 1) * TILE : (b.x1 + 1.5) * TILE; b.outY = b.south ? (b.y1 + 1.5) * TILE : (b.door[0][1] + 1) * TILE;
    };
    for (const b of picks) seal(b, true);
    // v2.1.22 혼합형: 큰 건물(마트 · 병원 · 은행 · 노래방 · 학원 · 파출소)은 [E] 로 들어가는 별도 내부 (안을 바깥보다 크게 · 여러 방) — 작은 가게는 그냥 들어감. 그냥 들어가는 가게는 맵마다 최소 1채 남김
    for (const b of this.buildings) {
      if (b.sealed || b.inst || !BIG_SHOPS.has(b.name)) continue;
      if (this.buildings.filter(o => !o.sealed && !o.inst && o !== b).length < 1) break;
      seal(b, false);
    }
  },
  // v2.1.20 가게별 배치 (SHOP_LAYOUT). 좌표: l = 문 벽을 따라 가로 · d = 문에서 안쪽으로 깊이 (0 = 문 바로 안쪽 줄)
  // 그림 방향: 기본 그림은 남쪽(+y)을 봄, 뒤집으면 동쪽(+x) — 그래서 벽 가구는 안쪽 벽(북 · 서)에만, 계산대는 문 쪽을 보게
  // v2.1.29 바닥에 흩어진 것(바닥 기울임으로 깔림) · 안쪽(북 · 서) 벽에 거는 것 — 길을 막지 않음
  decorate(id, x0, y0, x1, y1, door, rng, name, dg, crates) {
    const W = this.W, D = DECOR[name] || DECOR._, T_ = this.tiles, fl = (x, y) => T_[y * W + x] === T.FLOOR && this.bid[y * W + x] === id;
    const pk = a => a[Math.floor(rng() * a.length)], shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const farDoor = (x, y) => door.every(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) > 2);
    // 벽: 북쪽 줄(ty = y0) · 서쪽 줄(tx = x0) 안쪽 면 — 앞 칸이 비어 있는 곳만 (가구에 가리지 않게) · 이웃과 한 칸 이상 띄움
    const nN = Math.max(1, Math.min(4, Math.floor((x1 - x0 - 1) / 3))), nW = Math.max(0, Math.min(2, Math.floor((y1 - y0 - 1) / 4)));
    const zi = this.zoneIndex(), ZM = ZONE_MARKS[zi]; // v2.1.52 세력 표식: 이 지역 세력의 흔적을 벽 장식 일부에
    const lay = (cells, n) => { const used = []; for (const [tx, ty] of shuffle(cells)) { if (n <= 0) break; if (used.some(([ux, uy]) => Math.abs(ux - tx) + Math.abs(uy - ty) < 3)) continue; this.wallDec.set(ty * W + tx, { key: ZM && rng() < 0.45 ? pk(ZM) : pk(D.wall) }); used.push([tx, ty]); n--; } };
    const cN = [], cW = [];
    for (let x = x0 + 2; x < x1 - 1; x++) if (T_[y0 * W + x] === T.WALL && !this.part.has(y0 * W + x) && fl(x, y0 + 1) && !this.part.has((y0 + 1) * W + x)) cN.push([x, y0]);
    for (let y = y0 + 2; y < y1 - 1; y++) if (T_[y * W + x0] === T.WALL && !this.part.has(y * W + x0) && fl(x0 + 1, y) && !this.part.has(y * W + x0 + 1)) cW.push([x0, y]);
    lay(cN, nN); lay(cW, nW);
    // 바닥: 빈 칸 몇 곳 (위험 건물은 더 어질러짐) — 보급 상자 · 문 근처 제외
    const cells = [];
    for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) if (fl(x, y) && farDoor(x, y) && !(crates || []).some(c => c.tx === x && c.ty === y)) cells.push([x, y]);
    const n = Math.min(cells.length >> 2, 4 + Math.floor(rng() * 4) + (dg ? 4 : 0));
    for (const [x, y] of shuffle(cells).slice(0, n)) this.floorDec.push({ bid: id, x: x * TILE + 6 + rng() * 20, y: y * TILE + 6 + rng() * 20, key: pk(D.floor), rot: rng() * TAU, k: 0.9 + rng() * 0.35 });
  },
  layoutShop(id, x0, y0, x1, y1, door, style, rng, roofH, name, south, LT) {
    const W = this.W, S = SHOP_STYLES[style] || SHOP_STYLES.shelf, HALL = this.hallTmp, L = south ? x1 - x0 - 1 : y1 - y0 - 1, D = south ? y1 - y0 - 1 : x1 - x0 - 1;
    this.propFlip = this.propFlip || new Map();
    const XY = (l, d) => south ? [x0 + 1 + l, y1 - 1 - d] : [x1 - 1 - d, y0 + 1 + l];
    const doorL = south ? door[0][0] - (x0 + 1) : door[0][1] - (y0 + 1); // 문 두 칸 중 앞 칸의 l
    const nearDoor = (x, y) => door.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 2);
    const isPart = (x, y) => this.part.has(y * W + x), clear = new Set();
    for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) { // 칸막이 문(트인 자리) 앞뒤는 비움
      if (this.tiles[y * W + x] !== T.FLOOR) continue;
      if (isPart(x - 1, y) && isPart(x + 1, y)) { clear.add(y * W + x); clear.add((y - 1) * W + x); clear.add((y + 1) * W + x); }
      if (isPart(x, y - 1) && isPart(x, y + 1)) { clear.add(y * W + x); clear.add(y * W + x - 1); clear.add(y * W + x + 1); }
    }
    const connected = () => {
      const seen = new Set(), q = [door[0]];
      while (q.length) { const [x, y] = q.pop(), k = y * W + x; if (seen.has(k)) continue; seen.add(k); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + ax, ny = y + ay, t = this.tiles[ny * W + nx]; if (this.bid[ny * W + nx] === id && (t === T.FLOOR || t === T.DOOR)) q.push([nx, ny]); } }
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (this.tiles[y * W + x] === T.FLOOR && !seen.has(y * W + x)) return false;
      return true;
    };
    const free = (x, y) => { const i = y * W + x; return x > x0 && x < x1 && y > y0 && y < y1 && this.tiles[i] === T.FLOOR && this.bid[i] === id && !clear.has(i) && !(HALL && HALL.has(i)) && !nearDoor(x, y); };
    const pick = (arr, x, y) => arr[Math.floor(hash2(x * 11 + 5, y * 13 + 2) * 97) % arr.length];
    // 한 무리(run)를 놓고, 길을 막으면 통째로 취소. face: 'door' 문 쪽 · 'S' 남 · 'E' 동 · null 줄 방향 자동
    const place = (cells, keyOf, face) => {
      cells = cells.filter(([x, y]) => free(x, y)); if (!cells.length) return 0;
      for (const [x, y] of cells) { const i = y * W + x; this.tiles[i] = T.PROP; this.height[i] = S.h; }
      if (!connected()) { for (const [x, y] of cells) { const i = y * W + x; this.tiles[i] = T.FLOOR; this.height[i] = roofH; } return 0; }
      for (const [x, y] of cells) { const i = y * W + x; this.propKey.set(i, typeof keyOf === 'function' ? keyOf(x, y) : keyOf); const f = face === 'door' ? !south : face === 'E' ? true : face === 'S' ? false : undefined; if (f !== undefined) this.propFlip.set(i, f); }
      return cells.length;
    };
    const wallLine = (keys, alongBack, from, to, prob = 0.9) => { // 안쪽 벽(북 · 서) 따라 한 줄
      const cells = []; for (let t = from; t <= to; t++) { const [x, y] = alongBack ? XY(t, D - 1) : XY(0, t); if (rng() < prob) cells.push([x, y]); }
      // 벽 방향 그림: 북쪽 벽 = 남쪽을 봄 · 서쪽 벽 = 동쪽을 봄
      const northWall = south ? alongBack : !alongBack;
      for (let k = 0; k < cells.length; k += 3) place(cells.slice(k, k + 3), (x, y) => pick(keys, x, y), northWall ? 'S' : 'E');
    };
    // ① 안쪽 구석 창고 (part: back) — 문과 반대쪽 끝 · 작은 방 + 두 칸 문
    if (LT.part === 'back' && L >= 7 && D >= 7) {
      const rw = Math.min(4, Math.floor(L / 3)), rd = 3, pk = LT.partKind || [1, 1, 3, 6][Math.floor(rng() * 4)], left = doorL >= L / 2; // 문이 오른쪽이면 창고는 왼쪽 끝
      const lo = left ? 0 : L - rw, hi = left ? rw - 1 : L - 1, side = left ? rw : L - rw - 1, cells = [];
      for (let l = lo; l <= hi; l++) cells.push(XY(l, D - rd - 1));
      for (let d = D - rd; d <= D - 1; d++) cells.push(XY(side, d));
      const gapL = left ? 1 : L - 3; // 창고 문 (가로 벽의 두 칸)
      const wallCells = cells.filter(([x, y]) => { const [gx1, gy1] = XY(gapL, D - rd - 1), [gx2, gy2] = XY(gapL + 1, D - rd - 1); return !((x === gx1 && y === gy1) || (x === gx2 && y === gy2)); });
      if (wallCells.every(([x, y]) => this.tiles[y * W + x] === T.FLOOR && !nearDoor(x, y))) {
        for (const [x, y] of wallCells) { const i = y * W + x; this.tiles[i] = T.WALL; this.height[i] = roofH; this.part.add(i); this.partKind.set(i, pk); }
        if (!connected()) for (const [x, y] of wallCells) { const i = y * W + x; this.tiles[i] = T.FLOOR; this.part.delete(i); this.partKind.delete(i); }
        else { const [gx1, gy1] = XY(gapL, D - rd - 1), [gx2, gy2] = XY(gapL + 1, D - rd - 1); for (const [gx, gy] of [[gx1, gy1], [gx2, gy2]]) for (const [ax, ay] of [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]]) clear.add((gy + ay) * W + gx + ax);
          for (let d = D - rd; d <= D - 1; d++) for (let l = lo; l <= hi; l++) { const [x, y] = XY(l, d); if (rng() < 0.45) place([[x, y]], 'sh_boxes'); } } // 창고 안 상자
      }
    }
    // ② 계산대 · 창구
    const C = LT.counter; let barD = -1;
    if (C && C.at === 'bar') { // 가게를 가로지르는 창구 (한쪽 끝 2칸은 직원 통로) — 뒤는 직원 공간
      barD = Math.max(3, Math.min(D - 3, Math.round(D * C.d))); const gapAtLeft = doorL >= L / 2, cells = [];
      for (let l = 0; l < L; l++) if (gapAtLeft ? l > 1 : l < L - 2) cells.push(XY(l, barD));
      for (let k = 0; k < cells.length; k += 4) place(cells.slice(k, k + 4), (x, y) => pick(C.keys, x, y), 'door');
    } else if (C && C.at === 'lanes') { // 마트 계산대 줄: 문 옆으로 2칸 간격
      for (let n = 0, l = doorL >= L / 2 ? doorL - 4 : doorL + 5; n < (C.n || 2) && l >= 0 && l < L; n++, l += doorL >= L / 2 ? -3 : 3) place([XY(l, 2), XY(l, 3)], C.keys[0], 'door');
    } else if (C) { // 입구 옆 계산대: 문에서 먼 쪽 벽에 붙임
      const len = C.len || 2, right = doorL < L / 2, l0 = right ? Math.min(L - len, doorL + 4) : Math.max(0, doorL - 3 - len), cells = [];
      for (let t = 0; t < len; t++) cells.push(XY(l0 + t, 2));
      place(cells, (x, y) => pick(C.keys, x, y), 'door');
    }
    // ③ 안쪽 벽 가구 (back = 문 맞은편 벽 · side = 옆 벽)
    const backNorth = south; // 안쪽 벽이 북쪽이면 그림은 남쪽을 봄 (문 쪽) · 서쪽이면 동쪽
    if (LT.cell && L >= 6 && D >= 6) place([XY(0, D - 3), XY(1, D - 3)], 'sh_cell', backNorth ? 'S' : 'E'); // 유치장: 구석 두 칸 앞에 철창 (옆 칸으로 드나듦)
    if (LT.feature) { const m = Math.floor(L / 2); place([XY(m, D - 1)], LT.feature, backNorth ? 'S' : 'E'); } // 금고문 · TV 벽 같은 대표 가구
    if (LT.back) wallLine(LT.back, true, LT.cell ? 3 : 1, L - 2, 0.92);
    if (LT.side) { const d0 = LT.sideFront ? 2 : (barD > 0 ? barD + 1 : 2), d1 = LT.sideFront ? (barD > 0 ? barD - 1 : D - 2) : D - 2; wallLine(LT.side, false, d0, d1, 0.85); }
    // ④ 창구 뒤 직원 공간 (책상 · 캐비닛)
    if (LT.behind && barD > 0) for (let d = barD + 2; d < D - 2; d += 2) for (let l = 2; l < L - 2; l += 3) { const [x, y] = XY(l, d); if (rng() < 0.75) place([[x, y]], pick(LT.behind, x, y), 'door'); }
    // ⑤ 손님 구역: 진열 줄 · 낱개 · 창가
    const dTop = barD > 0 ? barD - 2 : D - 3, A = LT.aisles;
    if (A) for (let d = 3; d <= dTop; d += A.gap) { const run = []; for (let l = 2; l < L - 2; l++) { run.push(XY(l, d)); if (run.length >= Math.min(A.len, L - 4) || l === L - 3) { if (rng() > 0.1) place(run.splice(0), A.keys ? (x, y) => pick(A.keys, x, y) : A.key); else run.length = 0; l++; } } }
    if (LT.islands && !(LT.rooms && HALL)) for (let d = 3; d <= dTop; d += LT.islands.sp) for (let l = 2; l < L - 2; l += LT.islands.sp) { const [x, y] = XY(l, d); if (rng() < 0.8) place([[x, y]], pick(LT.islands.keys, x, y)); }
    if (LT.frontRow) for (let l = 0; l < L; l += 2) { if (Math.abs(l - doorL) <= 3) continue; const [x, y] = XY(l, 1); if (rng() < 0.6) place([[x, y]], pick(LT.frontRow, x, y), 'door'); }
    // ⑥ 방 (복도형): 방마다 안쪽에 main, 나머지 자리에 extra
    if (LT.rooms && HALL) {
      const seen = new Set(), fl = (x, y) => this.bid[y * W + x] === id && this.tiles[y * W + x] === T.FLOOR && !HALL.has(y * W + x);
      for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
        if (!fl(x, y) || seen.has(y * W + x)) continue;
        const comp = [], st = [[x, y]]; seen.add(y * W + x);
        while (st.length) { const [cx, cy] = st.pop(); comp.push([cx, cy]); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + ax, ny = cy + ay, k = ny * W + nx; if (fl(nx, ny) && !seen.has(k)) { seen.add(k); st.push([nx, ny]); } } }
        if (comp.length < 6) continue;
        // 방 문(복도와 닿는 칸)에서 가장 먼 칸에 main
        const entry = comp.filter(([cx, cy]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ax, ay]) => HALL.has((cy + ay) * W + cx + ax)));
        const far = (c) => entry.length ? Math.min(...entry.map(([ex, ey]) => Math.abs(ex - c[0]) + Math.abs(ey - c[1]))) : 0;
        const sorted = comp.slice().sort((a, b) => far(b) - far(a));
        let mainDone = false;
        for (const c of sorted) { if (!mainDone) { if (place([c], LT.rooms.main)) mainDone = true; continue; } }
        for (const [cx, cy] of comp) if ((cx + cy) % 2 === 0 && far([cx, cy]) >= 2 && rng() < 0.5) place([[cx, cy]], pick(LT.rooms.extra, cx, cy));
      }
    }
    // ⑦ 빈 곳 몇 개 (폐허 느낌)
    if (LT.loose) for (let k = 0; k < 4; k++) { /* v2.1.29 3 → 4 (작은 소품) */ const l = 1 + Math.floor(rng() * (L - 2)), d = 2 + Math.floor(rng() * Math.max(1, D - 4)), [x, y] = XY(l, d); place([[x, y]], pick(LT.loose, x, y)); }
  },
  placeProps(id, x0, y0, x1, y1, door, style, rng, roofH, name) {
    const W = this.W, S = SHOP_STYLES[style], runs = [], HALL = this.hallTmp;
    const nearDoor = (x, y) => door.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 2);
    // v2.0.77 칸막이 문(트인 자리)과 그 앞뒤 칸에는 소품을 안 놓음 — 가구가 방 입구를 막던 것
    const isPart = (x, y) => this.part.has(y * W + x), clear = new Set();
    for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
      if (this.tiles[y * W + x] !== T.FLOOR) continue;
      if (isPart(x - 1, y) && isPart(x + 1, y)) { clear.add(y * W + x); clear.add((y - 1) * W + x); clear.add((y + 1) * W + x); }
      if (isPart(x, y - 1) && isPart(x, y + 1)) { clear.add(y * W + x); clear.add(y * W + x - 1); clear.add(y * W + x + 1); }
    }
    if (style === 'shelf') for (let y = y0 + 2; y < y1 - 1; y += 3) for (let x = x0 + 2; x < x1 - 2; x += 4) runs.push([[x, y], [x + 1, y], [x + 2, y]]);
    if (style === 'table') for (let y = y0 + 2; y < y1 - 1; y += 3) for (let x = x0 + 2; x < x1 - 1; x += 3) runs.push([[x, y]]);
    if (style === 'desk') for (let y = y0 + 2; y < y1 - 1; y += 2) for (let x = x0 + 2; x < x1 - 2; x += 4) runs.push([[x, y], [x + 1, y]]);
    if (style === 'washer') { for (let x = x0 + 2; x < x1 - 1; x++) runs.push([[x, y0 + 1]]); for (let y = y0 + 3; y < y1 - 1; y++) runs.push([[x0 + 1, y]]); }
    if (style === 'counter') {
      const [dx, dy] = door[0], south = dy === y1;
      runs.counterAt = runs.length; // 창구: 문에서 3~6칸 안쪽 중 먼저 들어가는 줄 하나
      for (const k of [4, 3, 5, 6]) runs.push(south ? [[dx - 2, dy - k], [dx - 1, dy - k], [dx, dy - k], [dx + 1, dy - k]] : [[dx - k, dy - 2], [dx - k, dy - 1], [dx - k, dy], [dx - k, dy + 1]]);
      for (let y = y0 + 2; y < y1 - 1; y += 4) for (let x = x0 + 2; x < x1 - 1; x += 4) runs.push([[x, y]]);
    }
    // 출입문에서 실내 바닥 전체가 이어지는지 (소품 배치 후 확인)
    const connected = () => {
      const seen = new Set(), q = [door[0]];
      while (q.length) {
        const [x, y] = q.pop(), k = y * W + x;
        if (seen.has(k)) continue; seen.add(k);
        for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + ax, ny = y + ay, t = this.tiles[ny * W + nx];
          if (this.bid[ny * W + nx] === id && (t === T.FLOOR || t === T.DOOR)) q.push([nx, ny]);
        }
      }
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (this.tiles[y * W + x] === T.FLOOR && !seen.has(y * W + x)) return false;
      return true;
    };
    const PR = SHOP_PRESET[name]; this.propKey = this.propKey || new Map(); // v2.0.95
    let counterDone = false;
    for (let ri = 0; ri < runs.length; ri++) {
      const run = runs[ri], isCounter = runs.counterAt !== undefined && ri >= runs.counterAt && ri < runs.counterAt + 4;
      if (isCounter && counterDone) continue;
      if (!isCounter && rng() < 0.15) continue; // 조금씩 비워 폐허 느낌
      if (!run.every(([x, y]) => this.tiles[y * W + x] === T.FLOOR && this.bid[y * W + x] === id && !nearDoor(x, y) && !clear.has(y * W + x) && !(HALL && HALL.has(y * W + x)))) continue;
      for (const [x, y] of run) { this.tiles[y * W + x] = T.PROP; this.height[y * W + x] = S.h; }
      if (!connected()) for (const [x, y] of run) { this.tiles[y * W + x] = T.FLOOR; this.height[y * W + x] = roofH; }
      else { if (isCounter) counterDone = true;
        if (PR) for (const [x, y] of run) { const hh = hash2(x * 7 + 3, y * 5 + 1); this.propKey.set(y * W + x, run.length > 1 ? PR.run : PR.one[Math.floor(hh * 97) % PR.one.length]); } }
    }
    // v2.0.95 벽 가구: 안쪽 벽(북 · 서)에 붙여 놓음 — 가운데 한복판에 서 있던 키 큰 가구가 벽 쪽으로
    if (PR && PR.wall.length && PR.wp > 0) for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
      const i = y * W + x; if (this.tiles[i] !== T.FLOOR || this.bid[i] !== id || clear.has(i) || (HALL && HALL.has(i)) || nearDoor(x, y) || nearDoor(x, y + 0) || door.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 3)) continue;
      const nW = this.tiles[i - W] === T.WALL && !this.part.has(i - W) && this.bid[i - W] === id, wW = this.tiles[i - 1] === T.WALL && !this.part.has(i - 1) && this.bid[i - 1] === id;
      if (!(nW || wW) || (x + y) % 2) continue; if (rng() > PR.wp) continue;
      this.tiles[i] = T.PROP; this.height[i] = S.h;
      if (!connected()) { this.tiles[i] = T.FLOOR; this.height[i] = roofH; continue; }
      this.propKey.set(i, PR.wall[Math.floor(hash2(x * 11 + 5, y * 13 + 2) * 97) % PR.wall.length]);
    }
  },
  // 캠프·랜드마크·아레나에 덮여 훼손된 건물은 일반 건물/잔해로 바꿈
  validateShops() {
    const W = this.W, keep = [];
    for (const b of this.buildings) {
      let ok = true;
      for (let y = b.y0; y <= b.y1 && ok; y++) for (let x = b.x0; x <= b.x1; x++) {
        const t = this.tiles[y * W + x];
        if (this.bid[y * W + x] !== b.id || !SHOP_TILES.has(t)) { ok = false; break; }
      }
      if (ok) { keep.push(b); continue; }
      for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
        const i = y * W + x;
        if (this.bid[i] !== b.id) continue;
        this.bid[i] = -1;
        if (SHOP_TILES.has(this.tiles[i])) this.tiles[i] = T.RUBBLE;
      }
    }
    keep.forEach((b, i) => { // 번호 다시 매김
      for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) this.bid[y * W + x] = i;
      b.id = i;
    });
    this.buildings = keep;
  },
  // 위치가 속한 건물 (실내·출입문·외벽), 없으면 null
  buildingAt(px, py) {
    const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
    if (tx < 0 || ty < 0 || tx >= this.W || ty >= this.H) return null;
    const i = this.bid[ty * this.W + tx];
    return i >= 0 ? this.buildings[i] : null;
  },

  tileAt(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= this.W || ty >= this.H) return T.BUILDING;
    return this.tiles[ty * this.W + tx];
  },
  solidAt(px, py) { return SOLID.has(this.tileAt(Math.floor(px / TILE), Math.floor(py / TILE))); },
  groundOk(px, py) { const t = this.tileAt(Math.floor(px / TILE), Math.floor(py / TILE)); return !SOLID.has(t) && t !== T.DEEP; }, // v2.0 걸어서 설 수 있는 곳 (밀려남 · 떨어지는 아이템)

  // v2.1.84 얇은 칸막이(커튼 · 유리 · 판자) 충돌: 그림(render.js — 칸 가운데 12~20px 띠)과 같은 모양에 2px 여유. 예전엔 칸 전체(32px)가 막혀 지나갈 수 있어 보이는 길이 막혔음
  partHit(tx, ty, x, y, r) {
    const W = this.W, i = ty * W + tx, isW = (dx, dy) => this.tileAt(tx + dx, ty + dy) === T.WALL && this.bid[(ty + dy) * W + tx + dx] === this.bid[i];
    const x0 = tx * TILE, y0 = ty * TILE, x1 = x0 + TILE, y1 = y0 + TILE, hz = isW(-1, 0) || isW(1, 0), vt = isW(0, -1) || isW(0, 1), R = [];
    if (hz) R.push([isW(-1, 0) ? x0 : vt ? x0 + 10 : x0, y0 + 10, isW(1, 0) ? x1 : vt ? x0 + 22 : x1, y0 + 22]);
    if (vt) R.push([x0 + 10, isW(0, -1) ? y0 : hz ? y0 + 10 : y0, x0 + 22, isW(0, 1) ? y1 : hz ? y0 + 22 : y1]);
    if (!hz && !vt) R.push([x0 + 8, y0 + 8, x0 + 24, y0 + 24]);
    for (const [a0, b0, a1, b1] of R) { const nx = clamp(x, a0, a1), ny = clamp(y, b0, b1); if ((x - nx) ** 2 + (y - ny) ** 2 < r * r) return true; }
    return false;
  },
  // 원형 충돌체가 벽과 겹치는지
  circleBlocked(x, y, r) {
    const x0 = Math.floor((x - r) / TILE), x1 = Math.floor((x + r) / TILE);
    const y0 = Math.floor((y - r) / TILE), y1 = Math.floor((y + r) / TILE);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      const tt = this.tileAt(tx, ty); if (!SOLID.has(tt) && tt !== T.DEEP) continue; // v2.0 깊은 물도 막힘 (걷는 것만)
      if (tt === T.WALL && this.part && this.part.has(ty * this.W + tx)) { if (this.partHit(tx, ty, x, y, r)) return true; continue; } // v2.1.84 얇은 칸막이는 그림처럼 가운데 띠만 막음
      let ax0 = tx * TILE, ay0 = ty * TILE, ax1 = ax0 + TILE, ay1 = ay0 + TILE;
      if (tt === T.CAR || tt === T.BARRICADE || tt === T.PROP) { // v2.0.106 소품 칸은 그림보다 넉넉히 막히던 것: 바깥에 드러난 변을 안쪽으로 6px (옆 칸이 막힌 쪽은 그대로) · v2.1.92 차는 2px (차 그림이 칸만 해서 6px 면 차체 옆을 파고들었음)
        const sd = (a, b) => !SOLID.has(this.tileAt(tx + a, ty + b)); const I = tt === T.CAR ? 2 : this.softCells && this.softCells.has(ty * this.W + tx) ? 11 : tt === T.PROP && this.bid && this.bid[ty * this.W + tx] >= 0 ? 9 : 6; // v2.1.84 가게 안 가구도 그림보다 넉넉히 막히던 것 → 9px // 쉘터 가구 칸은 그림이 칸보다 작아 더 안쪽까지
        if (sd(-1, 0)) ax0 += I; if (sd(1, 0)) ax1 -= I; if (sd(0, -1)) ay0 += I; if (sd(0, 1)) ay1 -= I;
      }
      if (tt === T.CAR || tt === T.BARRICADE || tt === T.PROP) { // v2.1.92 바깥 모서리는 둥글게 (모서리에 턱 걸리지 않고 스쳐 지나감) — 두 변이 다 드러난 모서리만
        const R = 7, sd = (a, b) => !SOLID.has(this.tileAt(tx + a, ty + b)), cxs = x < ax0 + R ? -1 : x > ax1 - R ? 1 : 0, cys = y < ay0 + R ? -1 : y > ay1 - R ? 1 : 0;
        if (cxs && cys && sd(cxs, 0) && sd(0, cys)) { const ccx = cxs < 0 ? ax0 + R : ax1 - R, ccy = cys < 0 ? ay0 + R : ay1 - R; if ((x - ccx) ** 2 + (y - ccy) ** 2 < (r + R) ** 2) return true; continue; }
      }
      const nx = clamp(x, ax0, ax1), ny = clamp(y, ay0, ay1);
      if ((x - nx) ** 2 + (y - ny) ** 2 < r * r) return true;
    }
    return false;
  },

  // 축 분리 이동 (벽 미끄러짐)
  move(ent, dx, dy) {
    let moved = false;
    if (dx && !this.circleBlocked(ent.x + dx, ent.y, ent.r)) { ent.x += dx; moved = true; }
    if (dy && !this.circleBlocked(ent.x, ent.y + dy, ent.r)) { ent.y += dy; moved = true; }
    if (!moved && (dx || dy) && this.circleBlocked(ent.x, ent.y, ent.r)) { ent.x += dx; ent.y += dy; moved = true; } // v2.1.92 이미 막힌 자리 안(넉백 · 생성 위치)이면 빠져나오게 그냥 움직임
    return moved;
  },

  // v1.98.31 눈으로 보는 시야: 벽만 가림 (책상 · 장비 · 수조 같은 낮은 소품은 너머가 보임 — 총알 판정 lineOfSight 와 따로)
  sightLine(a, b) { // v1.98.34 양 끝(몸 반지름 안)은 안 봄 — 큰 보스는 몸 가운데가 벽 가장자리에 걸쳐 「벽 너머」로 숨던 것
    const d = dist(a, b), steps = Math.ceil(d / 12), t0 = Math.min(0.45, ((a.r || 12) + 4) / Math.max(1, d)), t1 = Math.max(0.55, 1 - ((b.r || 12) + 6) / Math.max(1, d));
    for (let i = 1; i < steps; i++) { const t = i / steps; if (t < t0 || t > t1) continue; const tt = this.tileAt(Math.floor(lerp(a.x, b.x, t) / TILE), Math.floor(lerp(a.y, b.y, t) / TILE)); if ((tt === T.LWALL || tt === T.WALL || tt === T.BUILDING) && !(this.glass && this.glass.has(Math.floor(lerp(a.y, b.y, t) / TILE) * this.W + Math.floor(lerp(a.x, b.x, t) / TILE)))) return false; }
    return true;
  },
  // v2.0.76 유리 칸막이 너머: 총알 · 공격은 막히지만 보임 (적이 유리 너머로 플레이어를 알아챔) — 솔리드 중 유리 칸만 통과 취급
  glassSight(a, b) {
    const d = dist(a, b), steps = Math.ceil(d / 12);
    for (let i = 1; i < steps; i++) { const t = i / steps, x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t); if (this.solidAt(x, y) && !(this.glass && this.glass.has(Math.floor(y / TILE) * this.W + Math.floor(x / TILE)))) return false; }
    return true;
  },
  lineOfSight(a, b) {
    const d = dist(a, b), steps = Math.ceil(d / 12);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (this.solidAt(lerp(a.x, b.x, t), lerp(a.y, b.y, t))) return false;
    }
    return true;
  },

  distTiles(px, py) { return Math.hypot(px / TILE - this.cx, py / TILE - this.cy); },
  zoneIndex() { return this.def ? this.def.zone : 0; }, // v1.3: 맵 하나 = 지역 하나
  slow(px, py) { if (this.tileAt(Math.floor(px / TILE), Math.floor(py / TILE)) === T.WATER) return 0.6; for (const h of this.hazards) if (h.kind === 'mud' && Math.hypot(px - h.x, py - h.y) < h.r) return 0.62; return 1; }, // v3.0 갯벌 // v1.6 물속 이동 배율
  inSafe(px, py) { return this.map === 'camp'; }, // v2.0.55 벙커 안은 전부 안전,
  campCenter() { return { x: this.cx * TILE + TILE / 2, y: this.cy * TILE + TILE / 2 }; },

  buildMinimap() { this.minimapBase = this.mmCanvas(); },
  mmCanvas() { // v2.0.81 지금 타일로 미니맵 그림 (위험 건물 내부는 확장된 구역을 따로 그림)
    const c = document.createElement('canvas');
    c.width = this.W; c.height = this.H;
    const g = c.getContext('2d');
    const img = g.createImageData(this.W, this.H);
    const col = {
      [T.ROAD]: [45, 47, 52], [T.BUILDING]: [95, 92, 88], [T.RUBBLE]: [70, 64, 56], [T.CAR]: [110, 60, 40],
      [T.GRASS]: [48, 70, 40], [T.CAMP]: [60, 90, 120], [T.BARRICADE]: [140, 110, 60], [T.WALK]: [62, 62, 66],
      [T.LANDMARK]: [200, 170, 90], [T.WALL]: [120, 100, 80], [T.FLOOR]: [80, 68, 56], [T.DOOR]: [230, 200, 110], [T.PROP]: [96, 84, 70],
      [T.LWALL]: [22, 24, 28], [T.LFLOOR]: [78, 84, 92], [T.LPROP]: [60, 66, 74], [T.WATER]: [40, 80, 110], [T.DEEP]: [18, 44, 70],
    };
    for (let i = 0; i < this.tiles.length; i++) {
      const c3 = col[this.tiles[i]];
      img.data[i * 4] = c3[0]; img.data[i * 4 + 1] = c3[1]; img.data[i * 4 + 2] = c3[2]; img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  },
};

// 길찾기 (v0.16): 플레이어 칸에서 퍼져 나가는 거리 지도. 시야가 막힌 적은 숫자가 줄어드는 쪽으로 이동 → 건물을 돌아서 옴
const NAV_BLOCK = t => SOLID.has(t) || t === T.DEEP; // v2.0 길 찾기: 깊은 물은 못 지나감
const Nav = {
  dist: null, q: null, t: 0, ptx: -1, pty: -1, MAX: 48,
  update(dt) {
    const W = World.W, H = World.H, p = G.player;
    if (!this.dist || this.dist.length !== W * H) { this.dist = new Int16Array(W * H); this.q = new Int32Array(W * H); }
    this.t -= dt;
    const tx = Math.floor(p.x / TILE), ty = Math.floor(p.y / TILE);
    if (this.t > 0 && tx === this.ptx && ty === this.pty) return;
    this.t = 0.4; this.ptx = tx; this.pty = ty;
    const d = this.dist, q = this.q; d.fill(-1);
    let h = 0, n = 0; d[ty * W + tx] = 0; q[n++] = ty * W + tx;
    while (h < n) {
      const i = q[h++], x = i % W, y = (i - x) / W, nd = d[i] + 1;
      if (nd > this.MAX) continue;
      if (x > 0 && d[i - 1] < 0 && !NAV_BLOCK(World.tiles[i - 1])) { d[i - 1] = nd; q[n++] = i - 1; }
      if (x < W - 1 && d[i + 1] < 0 && !NAV_BLOCK(World.tiles[i + 1])) { d[i + 1] = nd; q[n++] = i + 1; }
      if (y > 0 && d[i - W] < 0 && !NAV_BLOCK(World.tiles[i - W])) { d[i - W] = nd; q[n++] = i - W; }
      if (y < H - 1 && d[i + W] < 0 && !NAV_BLOCK(World.tiles[i + W])) { d[i + W] = nd; q[n++] = i + W; }
    }
  },
  // 적이 가야 할 방향(각도). 길이 없으면 null
  dir(e) {
    if (!this.dist) return null;
    const W = World.W, tx = Math.floor(e.x / TILE), ty = Math.floor(e.y / TILE), d = this.dist;
    const here = d[ty * W + tx];
    let best = here >= 0 ? here : 9999, bx = 0, by = 0;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      if (!ox && !oy) continue;
      const nx = tx + ox, ny = ty + oy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= World.H) continue;
      const v = d[ny * W + nx];
      if (v < 0 || v >= best) continue;
      if (ox && oy && (NAV_BLOCK(World.tiles[ty * W + nx]) || NAV_BLOCK(World.tiles[ny * W + tx]))) continue; // 모서리 끼임 방지
      best = v; bx = ox; by = oy;
    }
    if (!bx && !by) return null;
    return Math.atan2((ty + by + 0.5) * TILE - e.y, (tx + bx + 0.5) * TILE - e.x);
  },
};
