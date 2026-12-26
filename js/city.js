// 도시 연출 (v1.2): 한글 네온 간판 · 거리 소품(가로등·나무·쓰레기·고깔·불타는 드럼통·버스·경찰차) · 재 날림
// 맵 생성 끝에 City.generate 가 한 번 배치. 소품은 장식(충돌 없음), 버스·경찰차는 기존 폐차 칸(막힌 칸)을 대신 그림

const SIGN_TEXT = {
  1: ['약국', '명동', '환전', '화장품', '카페', '편의점', '분식', '서울약국'],
  2: ['호프', '치킨', '노래방', '금은방', '한의원', '포차', '당구장', '부동산'],
  3: ['전자', 'PC방', '게임', '모텔', '수리', '24시', '전자상가', '중고'],
  4: ['증권', '은행', '오피스', '방송국', '빌딩', '보험', '병원', '연구소'],
  6: ['강남역', '성형외과', '피부과', '오피스텔', '카페', '라운지', '클럽', '어학원', '타워', '블랙선'], // v1.6 강남
  7: ['잠실', '마트', '놀이공원', '야구장', '호수공원', '치킨', '노래방', '아파트'],            // v1.6 잠실
  11: ['중화요리', '반점', '한약방', '짜장면', '만두', '잡화', '찻집', '호떡', '화교', '식당'],  // v3.0 인천 차이나타운
  10: ['공구', '철물', '수산', '횟집', '정비', '화학', '창고', '어시장', '냉동', '염전'],       // v3.0 남동공단 · 소래포구
};
// v1.21 맵마다 지하철역 (이름 · 노선 · 노선 색)
const SUBWAY = { myeongdong: ['명동', '4', '#00a5de'], jongno: ['종각', '1', '#0052a4'], yongsan: ['용산', '1', '#0052a4'], yeouido: ['여의도', '5', '#996cac'],
  gangnam: ['강남', '2', '#00a84d'], jamsil: ['잠실', '2', '#00a84d'] };
// v1.56 서울다움: 1층 위 현수막 · 벽 전단지 (지역마다 문구) — 실제 상호·지명 없이 그 시절 서울 거리 느낌
const BANNER_TEXT = {
  1: ['임대 문의', '점포 정리', '폐업 정리', '전 품목 70%', '외국인 환영', '세일 마지막 날'],
  2: ['임대 문의', '재개발 결사반대', '생맥주 2천원', '단체 환영', '권리금 없음', '점포 정리'],
  3: ['임대 문의', '중고 매입', '수리 전문', '현금 매입', '폐업 정리', '전 품목 할인'],
  4: ['임대 문의', '대피소 →', '사무실 임대', '분양 중', '출입 통제', '긴급 공지'],
  6: ['임대 문의', '상담 환영', '수강생 모집', '1층 임대', '분양 문의', '대피소 →'],
  7: ['임대 문의', '입주 환영', '재건축 축하', '관리사무소', '대피소 →', '분양 중'],
};
const BANNER_STYLE = [['#e9e4d6', '#c22a2a'], ['#efe1a0', '#2a2a2a'], ['#d9e6ee', '#1e3f8a'], ['#c22a2a', '#f4efe0']]; // 천 색 · 글자 색
const NEON = ['#ff3b5c', '#3bd6ff', '#ff4fd8', '#5dff6a', '#ffd23b', '#ff8a2a'];

const LIGHT_CAP = 36; // 소품·간판 조명은 프레임당 이 개수까지만 (성능)
const City = {
  props: [], signs: new Map(), carSkip: new Set(), busCells: new Set(), groundOf: new Map(),

  generate(seed) {
    const W = World.W, H = World.H, rng = mulberry32(seed + 99), T_ = World.tiles, B = World.BLOCK, RW = World.ROADW;
    this.props = []; this.signs = new Map(); this.banners = new Map(); this.carSkip = new Set(); this.busCells = new Set(); this.groundOf = new Map(); // v1.56 현수막·전단지 · v1.58 주석이 뒤 코드를 삼켜 맵이 바뀌어도 차량 칸 기록이 안 지워지던 것
    const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? T.BUILDING : T_[y * W + x]);
    const near = (x, y) => World.distTiles(x * TILE + 16, y * TILE + 16) < World.safeR + 2 || (World.edgePts || []).some(e => Math.abs(e.x / TILE - x) < 5 && Math.abs(e.y / TILE - y) < 5); // 캠프 안 · 출격 · 탈출 지점 둘레(5칸)는 비움 — 버스 · 차와 겹쳐 시작하면 못 움직이던 것
    const add = (type, x, y, extra) => this.props.push({ type, x, y, ...extra });
    for (const e of World.edgePts || []) { const ex = Math.floor(e.x / TILE), ey = Math.floor(e.y / TILE); for (let y = ey - 4; y <= ey + 4; y++) for (let x = ex - 4; x <= ex + 4; x++) if (x > 0 && y > 0 && x < W - 1 && y < H - 1 && T_[y * W + x] === T.CAR) T_[y * W + x] = x % B < RW || y % B < RW ? T.ROAD : T.WALK; } // v2.0.20 출격 · 탈출 지점 곁의 폐차는 치움 (차 · 버스와 겹쳐 시작해 못 움직이던 것)
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const t = at(x, y), h = hash2(x * 3 + 7, y * 5 + 11), zone = World.zoneIndex(x * TILE, y * TILE), junk = hash2((x >> 2) + 31, (y >> 2) + 17) > 0.62; // v2.0.13 쓰레기 · 드럼통은 군데군데 모여 있게 (고르게 뿌려져 있던 것)
      if (near(x, y)) continue;
      if (t === T.WALK) {
        const lx = x % B, ly = y % B, curb = lx === RW || ly === RW; // 도로와 맞닿은 보도
        if (curb && (lx === RW ? y : x) % 7 === 0) add('lamp', x * TILE + 16, y * TILE + 16, { broken: h < 0.35, side: lx === RW ? 'x' : 'y' });
        else if (curb && h < 0.06) add('tree', x * TILE + 16, y * TILE + 16, { dead: zone >= 3 || h < 0.02, s: 0.8 + h * 4 });
        else if (curb && (lx === RW ? y : x) % 9 === 4 && lx !== ly && h > 0.25) add('pole', x * TILE + 16, y * TILE + 16, { side: lx === RW ? 'x' : 'y', tf: h > 0.8 }); // v1.21 전봇대 (전선은 다음 전봇대까지)
        else if (curb && h > 0.6 && h < 0.615 && !(World.def && World.def.factory)) add('busstop', x * TILE + 16, y * TILE + 16, { side: lx === RW ? 'x' : 'y', n: 100 + Math.floor(h * 9000) % 700 });
        else if (!curb && h > 0.7 && h < 0.708 && (zone === 1 || zone === 2 || zone === 7) && !(World.lots && World.lots.has(Math.floor(y / B) * 1000 + Math.floor(x / B)))) add('pocha', x * TILE + 16, y * TILE + 16, { c: Math.floor(h * 1000) % 2 });
        else if (h > 0.5 && h < 0.507) add('scooter', x * TILE + 16, y * TILE + 16, { a: h * 40 });
        else if (lx === RW && ly === RW && h < 0.6) add('signal', x * TILE + 8, y * TILE + 8, { ph: h * 10 }); // v1.11 교차로 모서리 신호등
        else if (curb && h > 0.3 && h < 0.33 && !(World.def && World.def.factory)) add('bench', x * TILE + 16, y * TILE + 16, { side: lx === RW ? 'x' : 'y' });
        else if (curb && h > 0.4 && h < 0.415) add('hydrant', x * TILE + 16, y * TILE + 16);
        else if (junk && h > 0.86 && h < (curb ? 0.9 : 0.875)) add('paper', x * TILE + 16, y * TILE + 16, { s: h });
        else if (junk && h > (curb ? 0.9 : 0.955)) add('trash', x * TILE + rand2(h, 8, 24), y * TILE + rand2(h * 7, 8, 24), { n: 2 + Math.floor(h * 100) % 3 });
        else if (junk && h > 0.83 && h < 0.86 && zone >= 1 && !(World.lots && World.lots.has(Math.floor(y / B) * 1000 + Math.floor(x / B)) && lx > RW + 1 && ly > RW + 1) && (curb || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => at(x + a, y + b) === T.BUILDING))) /* v2.1.145 빈 바닥 한가운데서 혼자 타지 않게: 벽 · 연석 곁만 */ add('barrel', x * TILE + 16, y * TILE + 16);
      } else if (t === T.RUBBLE && h > 0.9) add('deco', x * TILE + 16, y * TILE + 16, { key: ['rubble_a', 'rubble_b', 'slab', 'debris', 'tires'][Math.floor(h * 1000) % 5] }); // v1.18 잔해 장식 (그림이 있을 때만 보임)
      else if (t === T.WALK && h > 0.88 && h < 0.885) add('deco', x * TILE + 16, y * TILE + 16, { key: 'cart' });
      else if (t === T.GRASS && h < 0.12) { if (!((zone === 4 || zone === 7) && (x % B === RW + 6 || y % B === RW + 6))) add('tree', x * TILE + 16 + (hash2(x, y * 3) - 0.5) * 20, y * TILE + 16 + (hash2(y, x * 3) - 0.5) * 20, { dead: zone >= 3, s: 0.7 + h * 5 }); } // v2.1.146 길 위에는 안 심고 자리 · 크기를 흔듦
      else if (t === T.ROAD && (x % B < RW + 2 || x % B >= B - 2) && (y % B < RW + 2 || y % B >= B - 2) ? false : t === T.ROAD && (h > 0.997 || (h > 0.9 && [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1]].some(([dx, dy]) => at(x + dx, y + dy) === T.CAR)))) add('cone', x * TILE + 16, y * TILE + 16); // 고깔은 사고 난 차 둘레에
    }
    // 버스: 도로 한 차선 위 5칸 (v1.21 실제 스케일: 3칸 → 5칸 ≈ 8m · 막힌 칸으로 만들어 엄폐물이 됨)
    for (let n = 0, tries = 0; n < (World.def && World.def.factory ? 2 : 8) && tries < 600; tries++) { // v2.0.57 공단은 시내버스 거의 없음
      const vert = rng() < 0.5, bx = Math.floor(rng() * (W / B)) * B, by = Math.floor(rng() * (H / B)) * B;
      const lane = 1 + Math.floor(rng() * 2), off = RW + 3 + Math.floor(rng() * (B - RW - 9)); /* 교차로 횡단보도에서 한 칸 더 띄움 */
      // v1.47.1 버스 폭도 2칸 (그림이 2칸 폭이라 1칸만 막으면 옆구리로 파고들던 것)
      const cells = [];
      for (const w of [0, 1]) for (let k = 0; k < 5; k++) cells.push(vert ? [bx + lane + w, by + off + k] : [bx + off + k, by + lane + w]);
      if (!cells.every(([x, y]) => at(x, y) === T.ROAD && !near(x, y) && !(World.river && y >= World.river.r0 - 4 && y <= World.river.r1 + 4))) continue;
      for (const [x, y] of cells) { T_[y * W + x] = T.CAR; this.carSkip.add(y * W + x); this.busCells.add(y * W + x); }
      const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]), fx = Math.max(...xs), fy = Math.max(...ys);
      add('bus', (Math.min(...xs) + fx + 1) / 2 * TILE, (Math.min(...ys) + fy + 1) / 2 * TILE, { vertical: vert, front: fx + fy, color: rng() < 0.6 ? 0 : 1, burnt: rng() < 0.3 });
      n++;
    }
    const xwalk = (x, y) => { const lx = x % B, ly = y % B; return (lx < RW || ly < RW) && ((lx < RW && (ly < RW + 2 || ly >= B - 2)) || (ly < RW && (lx < RW + 2 || lx >= B - 2))); }; // 교차로 · 횡단보도 둘레
    // v1.21 승용차·경찰차: 폐차 칸을 차선 방향으로 2칸(≈3.4m)으로 늘려 소품으로 그림
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (T_[i] !== T.CAR || this.carSkip.has(i)) continue;
      if (xwalk(x, y)) { T_[i] = T.ROAD; continue; } // v2.0.59 교차로 · 횡단보도 위 폐차 없음 (차는 차선 가운데로만)
      const RVb = World.river && y >= World.river.r0 - 3 && y <= World.river.r1 + 3, lotCar = !RVb && x % B > RW && y % B > RW && World.lots && World.lots.has(Math.floor(y / B) * 1000 + Math.floor(x / B)), vert = lotCar ? hash2(x * 7 + 1, y * 3 + 5) > 0.15 /* v2.1.145 주차선 방향으로 (가끔 비뚤게) */ : RVb || x % B < RW || (x % B === RW + 1 && y % B > RW + 1), nx = vert ? x : x + 1, ny = vert ? y + 1 : y, cells = [[x, y]];
      const offRoad = !(x % B < RW || y % B < RW); if ((at(nx, ny) === T.ROAD || (offRoad && (at(nx, ny) === T.WALK || (at(nx, ny) === T.CAR && !this.carSkip.has(ny * W + nx))))) && !near(nx, ny) && !xwalk(nx, ny)) { T_[ny * W + nx] = T.CAR; cells.push([nx, ny]); }
      if (offRoad) for (const [cx, cy] of cells) this.groundOf.set(cy * W + cx, T.WALK); // v2.1.145 도로 밖 차도 두 칸을 막음 (보닛 속으로 걸어 들어가던 것) · 밑바닥은 보도 그대로
      for (const [cx, cy] of cells) this.carSkip.add(cy * W + cx);
      const h = hash2(x * 5 + 3, y * 9 + 1), zone = World.zoneIndex(x * TILE, y * TILE), [lx, ly] = cells[cells.length - 1];
      add('car', (x + lx + 1) / 2 * TILE, (y + ly + 1) / 2 * TILE, { vertical: vert, front: lx + ly, len: cells.length, h, police: h < 0.12 && zone >= 1, burnt: isBurningCar(x, y), tx: x, ty: y, cells });
    }
    // v2.0.16 자동차끼리 그림이 겹치지 않게: 칸은 달라도 그림(길이 약 3칸)이 겹쳐 보이던 것 → 겹치는 차는 치움 (버스는 그대로, 차를 치움)
    { const GARB = (cx, cy) => ((cx % B) < RW || (cy % B) < RW ? T.ROAD : T.WALK), keep = this.props.filter(q => q.type === 'bus');
      const hit = (a, b) => { // 차 · 버스 그림 상자 (길이 방향 반 · 폭 반)
        const hl = o => o.type === 'bus' ? 84 : 48, hw = o => o.type === 'bus' ? 34 : 24, dx = Math.abs(a.x - b.x), dy = Math.abs(a.y - b.y);
        if (!!a.vertical === !!b.vertical) { const al = a.vertical ? dy : dx, ac = a.vertical ? dx : dy; return al < hl(a) + hl(b) && ac < hw(a) + hw(b); }
        return Math.hypot(dx, dy) < Math.max(hl(a), hl(b)) + Math.min(hw(a), hw(b)) * 0.6; // 서로 직각이면 대략 원으로
      };
      for (const c of this.props.filter(q => q.type === 'car')) {
        if (keep.some(k => hit(c, k))) { for (const [cx, cy] of c.cells) { const i = cy * W + cx; T_[i] = GARB(cx, cy); this.carSkip.delete(i); this.groundOf.delete(i); } c.gone = true; } else keep.push(c);
      }
      this.props = this.props.filter(q => !q.gone); }
    // v1.58 서울 거리 소품 2 · 공원/광장 오마주 · 지역 대형 소품 (프롬프트 28~31절 — 그림이 등록된 것만, 빈 칸에만)
    this.seoulProps(at, near, add, rng);
    if (World.map !== 'camp') this.tidy(); // v2.0.8 겹친 소품 정리 (전봇대 전선 잇기 전에)
    // v1.21 전봇대끼리 전선 잇기 (같은 줄, 9칸 간격)
    const poles = this.props.filter(p => p.type === 'pole');
    for (const p of poles) p.next = poles.find(q => q !== p && q.side === p.side && (p.side === 'x' ? q.x === p.x && q.y > p.y && q.y - p.y <= 9 * TILE + 1 : q.y === p.y && q.x > p.x && q.x - p.x <= 9 * TILE + 1)) || null;
    // v1.21 지하철 입구: 교차로 근처 보도에 맵마다 3~5곳 (역 이름 · 노선 색)
    if (World.map !== 'camp') {
      const st = SUBWAY[World.map] || SUBWAY.myeongdong;
      for (let n = 0, tries = 0, rel = 0; n < 4 && tries < 1800; tries++) { if (tries === 900 && n < 2) rel = 1; // 절반 지나도 2곳 미만이면 조건을 완화
        const bx = Math.floor(rng() * (W / B)) * B, by = Math.floor(rng() * (H / B)) * B, x = bx + RW + 1 + Math.floor(rng() * 3), y = by + RW;
        if (at(x, y) !== T.WALK || near(x, y) || (rel ? [-1, 0, 1] : [-2, -1, 0, 1, 2]).some(d => at(x + d, y) !== T.WALK) || this.props.some(p => p.type !== 'subway' ? Math.hypot(p.x - (x * TILE + 16), p.y - (y * TILE + 16)) < (rel ? 48 : 80) : Math.hypot(p.x - (x * TILE + 16), p.y - (y * TILE + 16)) < (rel ? 6 : 9) * TILE)) continue; // v2.0.66 입구끼리 9칸 이상 · 양옆 2칸 보도 · 다른 소품과 80px
        add('subway', x * TILE + 16, y * TILE + 16, { name: st[0], line: st[1], color: st[2] }); n++;
      }
    } else { const c = World.campCenter(); add('subway', c.x + 240, c.y + 285, { name: '시청', line: '1', color: '#0052a4', line2: '2', color2: '#00a84d', signOnly: true }); }
    // v1.10 캠프 소품: NPC마다 일하는 자리 + 모닥불 · 천막 · 발전기 (장식, 충돌 없음)
    if (World.map === 'camp') {
      const c = World.campCenter(), C = (type, dx, dy, extra) => add(type, c.x + dx, c.y + dy, extra);
      this.props = this.props.filter(q => Math.abs(q.x - c.x) < 11 * TILE && Math.abs(q.y - c.y) < 10 * TILE); // v2.0.55 벙커 밖 소품 제거
      // v2.0.57 벙커 구역 배치: 거주(서쪽 벽) · 보급 · 모닥불 광장 · 정비(남서) · 개찰구 출입(남동) · 발전 · 무전(동쪽)
      C('campfire', 40, 10); C('deco', -45, 60, { key: 'chairs' }); C('deco', 125, -5, { key: 'chairs', flip: true });
      C('tent', -285, -175, { medic: true });
      for (const [key, dx, dy, flip] of [['cb_bunk', -332, -75], ['cb_bunk', -332, 5, true], ['cb_bunk', -332, 85], ['cb_curtain', -268, -25], ['cb_line', -225, 55, true]]) C('deco', dx, dy, { key, flip: !!flip });   // 거주 구역 (서쪽 벽): 이층침대 · 칸막이 · 빨랫줄
      C('crates', -230, -105, { n: 2 }); C('crates', -175, -120, { n: 3 });
      C('crates', 98, -206, { n: 4 }); C('crates', -60, -175, { n: 2 }); C('crates', 150, -300, { n: 3 });   // 보급 구역 (북쪽)
      C('bench', -215, 185); C('deco', -335, 215, { key: 'cb_tank' });                                                                                    // 정비 구역 (남서)
      C('maptable', 205, 110); C('radio', 250, -150); C('generator', 318, 30); C('crates', 270, 160, { n: 2 });
      // v2.0.89 방 꾸미기: 의무실 · 생활 · 정비 · 보급 · 무전 · 사격 · 개찰구 (칸 오프셋 × 32)
      for (const [key, tx, ty, flip] of [['cf_cot', -10, -8.5], ['cf_cot', -10, -6.5], ['lab_gurney', -6.2, -8.2, true], ['cf_clinic', -7, -9.6],
        ['camp_lights', -8.6, -2], ['camp_garden', -9, 2.7], ['camp_flag', -7.4, 2.8],
        ['cf_forklift', -6, 9, true], ['tires', -9.6, 9], ['lab_shelf', -5.3, 7.6], ['cf_drill', -9, 7.8],
        ['ys_crates', 4.2, -7], ['lab_shelf', -2.5, -7.3], ['ys_crates', -2.4, -4.9, true],
        ['ys_camonet', 9.2, -8.4], ['cf_locker', 9.2, -3.6],
        ['cf_locker', 2.2, 8.4], ['cf_target', -1.8, 6.4]])
        if (ART.props && ART.props[key]) C('deco', tx * TILE, ty * TILE, { key, flip: !!flip, noShadow: false });
      // v2.0.103 벙커 전용 소품(73-1) · 바닥 흔적(73-4): 방마다 용도에 맞게 — 의무실=정수 장치 · 보급=식량 상자+두꺼비집 · 정비=배터리 선반 · 사격=무기 선반 · 무전=배관 · 벽=환풍기 (앞쪽(남·동) 벽에 가려지는 곳엔 안 놓음)
      for (const [key, tx, ty, flip] of [['bk_fan', -11.1, -4.4], ['bk_fan', -9, -10, true], ['bk_pipes', 10.6, -9.9], ['bk_breaker', -.6, -10], ['bk_rations', 4.9, -5], ['bk_filter', -6, -5.2], ['bk_battery', -11, 8.4], ['bk_bags', -9.9, -3.9], ['bk_stove', 4.8, 1.8], ['bk_rack', 1.4, 6.7]])
        if (ART.props && ART.props[key]) C('deco', tx * TILE, ty * TILE, { key, flip: !!flip });
      for (const [key, tx, ty, flip] of [['bd_rug', -8.6, .2], ['bd_tarp', -7.6, 8.4], ['bd_card', -.4, -7.6], ['bd_arrow', -2.4, 6.6, true], ['bd_tape', 6.8, 8], ['bd_hazard', 9.6, 2.3], ['bd_steps', 5.6, 6.9], ['bd_steps', .8, 2.8, true], ['bd_drain', -1.2, 3.4], ['bd_trash', 7.6, -.3], ['bd_trash', -5.2, 6.4, true], ['bd_trash', -3.6, -1.5]])
        if (ART.props && ART.props[key]) C('deco', tx * TILE, ty * TILE, { key, flip: !!flip, flat: true, noShadow: true });
      // v2.1.29 캠프 식당 (97절) — 모닥불 광장 북쪽 빈터: 가마솥 · 배식대 · 식량 선반 · 물 · 쌀 · 건어물 · 텃밭 (NPC 자리 · 길은 비움)
      for (const [key, dx, dy, flip] of [['ck_counter', 10, -98], ['ck_pot', -26, -92], ['ck_shelf', 56, -126, true], ['ck_water', -44, -122], ['ck_rice', 42, -84, true], ['ck_fish', 48, -166], ['ck_planter', -248, 118]]) if (ART.props && ART.props[key]) C('deco', dx, dy, { key, flip: !!flip });
      for (const [fac, pos] of Object.entries(CAMP_FAC_POS)) C('facility', pos[0], pos[1], { fac }); // v1.13 캠프 시설
      // 시청역 대합실 흔적: 개찰구 · 발권기(남동 출입구) · 스크린도어 조각(북쪽 벽) · 노선도(서쪽 벽) · 역 매점(북동) · 소화전함 · 모래주머니+작업등
      for (const [key, dx, dy, flip] of [['ticketm', 160, 290], ['ticketm', 275, 215, true], ['linemap', -356, 160],
        ['firebox', 300, -90], ['cb_shelf', 30, -322], ['cb_shelf', 105, -322, true], ['cb_board', -80, -330], ['cb_pipe', -95, 112], ['cb_pipe', 240, 60], ['cb_table', 75, 98], ['cb_memorial', -170, -322], ['stationkiosk', 255, -315, true], ['sandlamp', 295, 100, true], ['sandlamp', -345, -318]]) C('deco', dx, dy, { key, flip: !!flip });
    }
    // v2.0.101 쉘터 물건은 막힘: 침대 · 상자 · 작업대 · 탁자 · 컨테이너 등 큰 것은 지나갈 수 없음 (예전엔 전부 통과돼 보여주기식) — 하나씩 막아 보며 사람 · 시설 자리에 닿는지 확인하고, 닿지 못하게 되면 그 물건은 통과로 되돌림
    World.softCells = null;
    if (World.map === 'camp') {
      const cc = World.campCenter(), cx0 = World.cx, cy0 = World.cy, T_ = World.tiles, Wd = World.W, Hd = World.H;
      const SOLIDS = { campfire: 1, tent: 2, bench: 2, maptable: 1, radio: 1, generator: 1, crates: 1, facility: 1 };
      const DECO1 = ['ck_counter', 'ck_water', 'ck_tank', /* v2.1.69 냄비 · 선반 · 쌀 · 텃밭 · 건어물은 안 막음 (부엌 소품이 한 줄로 이어져 그림 없는 빈 바닥까지 막던 것) */ 'cb_bunk', 'cb_tank', 'cb_table', 'cb_shelf', 'cb_board', 'cb_memorial', 'stationkiosk', 'ticketm', 'linemap', 'firebox', 'sandlamp', 'cb_pipe', 'cf_cot', 'lab_gurney', 'cf_clinic', 'camp_garden', 'cf_forklift', 'lab_barrels', 'lab_shelf', 'cf_drill', 'ys_crates', 'cf_locker', 'cf_target', 'camp_flag', 'ys_camonet', 'bk_pipes', 'bk_breaker', 'bk_rations', 'bk_filter', 'bk_battery', 'bk_stove', 'bk_rack'];
      const DECO2 = new Set(['ck_counter', 'cf_clinic', 'cf_forklift', 'cb_table', 'camp_garden', 'cf_cot']); // 칸 두 개를 막는 큰 것
      const keyPts = [[-3.7, -2.2], [3.8, -2.2], [0, 3.4], [-5.3, 4.7], [4.7, 2.2], [0, -4.4], [0, 0], [-250 / 32, -215 / 32], [-60 / 32, 240 / 32], [60 / 32, -255 / 32], [-265 / 32, 215 / 32], [270 / 32, -200 / 32], [7.5, 8.9], [5, 9.1], [8.6, 6.7]].map(([x, y]) => [cx0 + Math.round(x), cy0 + Math.round(y)]);
      const ok = () => { const seen = new Uint8Array(Wd * Hd), q = [[cx0, cy0]]; seen[cy0 * Wd + cx0] = 1;
        while (q.length) { const [x, y] = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (y + b) * Wd + x + a; if (seen[k] || SOLID.has(T_[k]) || T_[k] === T.DEEP) continue; seen[k] = 1; q.push([x + a, y + b]); } }
        return keyPts.every(([x, y]) => seen[y * Wd + x]); };
      let made = 0, skipped = 0; World.softCells = new Set();
      for (const o of this.props) {
        const n = o.type === 'deco' ? (DECO1.includes(o.key) ? (DECO2.has(o.key) ? 2 : 1) : 0) : (SOLIDS[o.type] || 0); if (!n) continue;
        const tx = Math.floor(o.x / TILE), ty = Math.floor(o.y / TILE), tiles = [[tx, ty]]; if (n > 1) tiles.push([tx + 1, ty]);
        const set = []; for (const [x, y] of tiles) { const i = y * Wd + x; if (T_[i] === T.CAMP && !keyPts.some(([kx, ky]) => kx === x && ky === y)) set.push(i); }
        if (!set.length) continue;
        for (const i of set) { this.groundOf.set(i, T.CAMP); T_[i] = T.CAR; }
        if (!ok()) { for (const i of set) { T_[i] = T.CAMP; this.groundOf.delete(i); } skipped++; continue; }
        for (const i of set) { this.carSkip.add(i); this.busCells.add(i); World.softCells.add(i); } made++;
      }
      this.campSolid = { made, skipped };
    }
    // 간판: 길가 건물의 남쪽·동쪽 벽 (화면에 보이는 면)
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      if (at(x, y) !== T.BUILDING || World.height[y * W + x] < 70) continue;
      if (World.def && (World.def.style === 'base' || (World.def.style === 'complex' && World.height[y * W + x] > FLOOR_H * 3))) continue; // v2.0.59 군 부지 · 아파트에는 가게 간판 없음
      const h = hash2(x * 13 + 1, y * 17 + 3), zone = Math.max(1, World.zoneIndex(x * TILE, y * TILE));
      const sOpen = at(x, y + 1) === T.WALK || at(x, y + 1) === T.ROAD, eOpen = at(x + 1, y) === T.WALK || at(x + 1, y) === T.ROAD;
      if ((!sOpen && !eOpen) || h > 0.2) continue;
      const words = SIGN_TEXT[zone] || SIGN_TEXT[4], text = words[Math.floor(h * 997) % words.length];
      if (zone === 10 && [-2, -1, 0, 1, 2].some(dy => [-2, -1, 0, 1, 2].some(dx => this.signs.has((y + dy) * W + x + dx)))) continue; // v2.0.111 공단 외벽엔 간판을 드문드문 (노랑 · 빨강 · 청록 네온이 나란히 붙어 AI 그림처럼 보이던 것)
      this.signs.set(y * W + x, { face: sOpen && (!eOpen || h < 0.1) ? 's' : 'e', text, color: NEON[Math.floor(h * 331) % NEON.length],
        vert: text.length >= 3 && h < 0.08, z: 30 + Math.floor(h * 1000) % 3 * 14, flick: h < 0.03, calm: zone === 10 });
    }
    // v2.0.92 71절 외벽 부품 배치 (간판 · 현수막이 없는 길가 벽 칸에만)
    this.facades = new Map();
    if (World.map !== 'camp') {
      const WIN = ['fp_win_broken', 'fp_win_lit', 'fp_win_boarded', 'fp_win_ac'], GND = ['fp_shutter_open', 'fp_shutter_closed', 'fp_door_glass', 'fp_door_wood', 'fp_door_fire'];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const hh = World.height[y * W + x]; if (at(x, y) !== T.BUILDING || hh < 70 || World.bid[y * W + x] >= 0) continue;
        if (World.def && (World.def.style === 'base' || (World.def.style === 'complex' && hh > FLOOR_H * 3))) continue;
        const sOpen = at(x, y + 1) === T.WALK || at(x, y + 1) === T.ROAD, eOpen = at(x + 1, y) === T.WALK || at(x + 1, y) === T.ROAD; if (!sOpen && !eOpen) continue;
        const face = sOpen && (!eOpen || hash2(x, y * 7) < 0.5) ? 's' : 'e', list = [], fl = Math.floor(hh / FLOOR_H), h = hash2(x * 29 + 3, y * 31 + 8);
        if (!this.signs.has(y * W + x) && h < 0.07 && (at(x, y + 1) === T.WALK || at(x + 1, y) === T.WALK)) { const k = GND[Math.floor(h * 1e4) % GND.length]; list.push({ key: k, face, z: 2, dx: 0, door: k.startsWith('fp_door') }); }
        for (let f = 1; f < fl && f <= 4; f++) if (hash2(x * 13 + f * 5, y * 17 + f * 3) < 0.045) list.push({ key: WIN[Math.floor(hash2(x + f, y * 3 + f) * 97) % WIN.length], face, z: f * FLOOR_H + 14, dx: 0 });
        if (list.length) this.facades.set(y * W + x, list);
      }
    }
    // v1.56 현수막(1층 위 가로 천) · 전단지(눈높이 종이 몇 장) — 길가 벽, 간판과 겹치지 않는 자리
    if (World.map !== 'camp') for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      if (at(x, y) !== T.BUILDING || World.height[y * W + x] < 44 || this.signs.has(y * W + x)) continue;
      if (World.def && (World.def.style === 'base' || (World.def.style === 'complex' && World.height[y * W + x] > FLOOR_H * 3))) continue;
      const h = hash2(x * 19 + 5, y * 23 + 7), zone = Math.max(1, World.zoneIndex(x * TILE, y * TILE));
      const sOpen = at(x, y + 1) === T.WALK, eOpen = at(x + 1, y) === T.WALK; if (!sOpen && !eOpen) continue;
      const face = sOpen && (!eOpen || h < 0.5) ? 's' : 'e';
      if (h < 0.09) { const words = BANNER_TEXT[zone] || BANNER_TEXT[1]; this.banners.set(y * W + x, { kind: 'banner', face, text: words[Math.floor(h * 991) % words.length], st: BANNER_STYLE[Math.floor(h * 577) % BANNER_STYLE.length], sag: 1 + h * 20, torn: h < 0.02 }); }
      else if (h < 0.26) this.banners.set(y * W + x, { kind: 'poster', face, n: 2 + Math.floor(h * 100) % 4, seed: h });
    }
  },

  // v1.58 기존 소품과 안 겹치게 두 번째 해시로 깔기. solid = 가운데 n×n칸을 막음 (바닥 그림은 원래 바닥 그대로 — groundOf)
  seoulProps(at, near, add, rng) {
    const W = World.W, H = World.H, T_ = World.tiles, B = World.BLOCK, RW = World.ROADW, map = World.map;
    const SOFT = new Set(['tree', 'paper', 'trash', 'cone', 'scooter']), cell = p => Math.floor(p.y / TILE) * W + Math.floor(p.x / TILE); // 큰 소품 자리에 있으면 치우는 것
    const occ = new Set(this.props.filter(p => !SOFT.has(p.type)).map(cell)), soft = new Set(this.props.filter(p => SOFT.has(p.type)).map(cell));
    for (const p of this.props) if (p.type === 'car' || p.type === 'bus') { const px = Math.floor(p.x / TILE), py = Math.floor(p.y / TILE), L = p.type === 'bus' ? 3 : 2; for (let a = -L; a <= L; a++) for (let b = -1; b <= 1; b++) occ.add((py + (p.vertical ? a : b)) * W + px + (p.vertical ? b : a)); } // v2.1.145 차 길이만큼 (망루 · 노점이 차를 덮던 것)
    const has = k => !!(ART.props && ART.props[k]);
    const edge = (x, y) => (World.edgePts || []).some(e => Math.abs(e.x / TILE - x) < 7 && Math.abs(e.y / TILE - y) < 7);
    const RB = World.river, inRiver = y => RB && y >= RB.r0 - 4 && y <= RB.r1 + 4; // v2.0 한강 띠는 아래 한강 배치만
    const free = (x0, y0, n, ok) => { if (inRiver(y0) || inRiver(y0 + n)) return false; for (let y = y0 - 1; y <= y0 + n; y++) for (let x = x0 - 1; x <= x0 + n; x++) if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1 || occ.has(y * W + x) || (n < 2 && soft.has(y * W + x)) || !ok(at(x, y)) || near(x, y) || edge(x, y)) return false; return true; };
    const put = (key, x0, y0, n, solid, extra) => {
      if (!has(key)) return false;
      const m = n >= 4 ? 3 : key === 'fountain' ? 2 : 1; // 성문처럼 큰 건 앞뒤 나무도 더 치움 (가려서 안 보이던 것)
      if (n >= 2) this.props = this.props.filter(p => { const c = cell(p), cx = c % W, cy = Math.floor(c / W); return !(SOFT.has(p.type) && cx >= x0 - m && cx < x0 + n + m && cy >= y0 - m && cy < y0 + n + m); });
      add('deco', (x0 + n / 2) * TILE, (y0 + n / 2) * TILE, { key, ...extra });
      for (let y = y0 - 1; y <= y0 + n; y++) for (let x = x0 - 1; x <= x0 + n; x++) occ.add(y * W + x);
      if (solid) for (let y = y0; y < y0 + n; y++) for (let x = x0; x < x0 + n; x++) { const i = y * W + x; this.groundOf.set(i, T_[i]); T_[i] = T.CAR; this.carSkip.add(i); this.busCells.add(i); }
      return true;
    };
    if (map === 'camp' || (World.def && World.def.lab)) return;
    const zone = World.zoneIndex(), open = t => t === T.WALK || t === T.GRASS || t === T.RUBBLE;
    // 길가: 우체통 · 의류수거함 · 공중전화 · 가판대 · 재활용 더미 · 쓰레기봉투 더미 · 공공자전거 · 리어카 · 배달 오토바이 · 생선 손수레(시장 동네) · 실외기(건물 옆)
    // v2.0.10 지역마다 다른 길가 소품 비율 (전체 밀도 7%는 그대로) — 명동·종로: 노점 · 수레 · 의류수거함 / 용산: 군 지역이라 민간 소품 거의 없음 / 여의도·강남: 정류장 · 우체통 · 공중전화 · 배달 / 잠실: 매표소 · 공공자전거
    const CW = { myeongdong: { mailbox: 1, clothesbin: 3, phonebooth: 1.5, recycle: 2, trashpile: 2, bikes: 1.5, delivery: 1, handcart: 2, kiosk: 3, fishcart: 2 },
      jongno: { mailbox: 1, clothesbin: 2, phonebooth: 1, recycle: 2, trashpile: 3, bikes: 1, delivery: 1, handcart: 3, kiosk: 2, fishcart: 3 },
      yongsan: { mailbox: 0.3, recycle: 1, trashpile: 3, handcart: 1 },
      yeouido: { mailbox: 2, phonebooth: 2, recycle: 1, trashpile: 1, bikes: 2, delivery: 2, busshelter: 3 },
      gangnam: { mailbox: 1, phonebooth: 1.5, recycle: 2, trashpile: 3, bikes: 1, delivery: 3, busshelter: 2 },
      jamsil: { mailbox: 1, phonebooth: 1, recycle: 1.5, trashpile: 1.5, bikes: 3, delivery: 1, kiosk: 2, busshelter: 1.5 } }[map] || { mailbox: 1, clothesbin: 1.5, phonebooth: 1.5, recycle: 2, trashpile: 2, bikes: 1.5, delivery: 1, handcart: 1.5 };
    const cwSum = Object.values(CW).reduce((a, b) => a + b, 0); let acc = 0;
    const CURB = Object.entries(CW).map(([k, w]) => [k, acc += w / cwSum * 0.07]);
    // v2.0.10 장면 배치: 소품 하나씩 흩뿌리는 대신 그 동네다운 묶음으로 (명동 노점 · 종로 포차 골목 · 용산 검문소 · 여의도 정류장 · 강남 유흥가 · 잠실 놀이공원 입구) — [그림 키, 따라가는 칸 a, 도로에서 멀어지는 칸 c, 막는지]
    // v2.0.15 장면 배치 2차 — 레벨 디자인 원칙: ① 길(도로 가운데 · 보도)은 열어 두고 길가 · 벽면 · 모퉁이 · 차 곁에 ② 주제별로 뭉쳐 겹치게 ③ 왜 거기 있는지 이야기가 되게 ④ 파괴된 곳은 빽빽하게, 교차로 · 광장은 드문드문
    // [그림 키, 따라가는 칸 a, 도로에서 멀어지는 칸 c (0 = 길가 보도 · 음수 = 도로 쪽 가장자리), 막는지]. 칸마다 한 개씩, 이웃 칸과 붙여 놓아 그림이 겹치게
    const SCENES = { myeongdong: [[['md_stall', 0, 0], ['md_board', 1, 0], ['trashpile', 2, 0], ['barrel', 3, 0], ['recycle', 2, 1]],
        [['md_shutter', 0, 0], ['md_bags', 1, 0], ['md_luggage', 2, 0], ['bikes', 3, 0], ['md_neonpole', 4, 0]],
        [['md_luggage', 0, 0], ['md_flowercart', 1, 0], ['md_amp', 2, 0], ['md_vending', 3, 0], ['trashpile', 4, 0]],
        [['md_vending', 0, 0], ['md_neonpole', 1, 0], ['md_board', 2, 0], ['trashpile', 3, 0]],
        [['md2_cart', 0, 0], ['md2_rack', 1, 0], ['md2_sign', 2, 0], ['trashpile', 3, 0]], // v2.0.61 63-6 명동 소품 2
        [['md2_scooters', 0, 0], ['md2_kiosk', 1, 0], ['md2_column', 2, 0], ['barrel', 3, 0]],
        [['md2_booth', 0, 0], ['md2_bags', 1, 0], ['md2_sign', 2, 0], ['md2_cones', 3, 0]]],
      jongno: [[['jn_pocha', 0, 0], ['handcart', 1, 0], ['trashpile', 2, 0], ['barrel', 3, 0], ['recycle', 3, 1], ['jn_lights', 4, 0]],
        [['jn_marketstall', 0, 0], ['handcart', 1, 0], ['jn_antique', 2, 0], ['trashpile', 3, 0]],
        [['jn_gate', 0, 0, 1], ['jn_lantern', 1, 0], ['jn_haetae', 2, 0, 1], ['jn_stairs', 3, 0], ['jn_lantern', 4, 0], ['jn_drum', 5, 0], ['rubble_a', 2, 1]],
        [['fp_rd_barricade', 0, 0, 1], ['fp_rd_lookout', 1, 0, 1], ['barrel', 2, 0], ['fp_rd_stall', 3, 0, 1], ['tires', 4, 0]], // v2.1.145 약탈자 통행료 받는 곳
        [['fishcart', 0, 0], ['kiosk', 1, 0, 1], ['clothesbin', 2, 0, 1], ['trashpile', 3, 0]]],
      yongsan: [[['ys_barrier', 0, -1, 1], ['ys_wire', 1, -2], ['ys_barrier', 2, -3, 1], ['ys_wire', 3, -2], ['ys_barrier', 4, -1, 1], ['ys_booth', -1, 0, 1], ['ys_nest', 1, 0, 1], ['ys_generator', 3, 0, 1], ['ys_crates', 4, 0, 1], ['ys_radio', 5, 0]],
        [['ys_camonet', 0, 0], ['ys_crates', 1, 0, 1], ['ys_generator', 2, 0], ['ys_radio', 3, 0], ['barrel', 4, 0], ['ys_wire', 5, 0]],
        [['ys_jeep', 0, -1, 1], ['ys_crates', 1, 0, 1], ['barrel', 2, 0], ['ys_wire', 3, -1], ['ys_barrier', 4, -1, 1]]],
      yeouido: [[['yd_shelter', 0, 0], ['yd_newsvan', 2, -1, 1], ['yd_bikes', 3, 0], ['trashpile', 4, 0], ['recycle', 5, 0]],
        [['yd_planter', 0, 0], ['yd_ticker', 1, 0], ['yd_planter', 2, 0], ['yd_gate', 4, 0], ['yd_planter', 6, 0]],
        [['yd_flag1', 0, 0], ['yd_flag2', 1, 0], ['yd_planter', 2, 0], ['yd_flag3', 3, 0], ['trashpile', 4, 0]]],
      gangnam: [[['gn_valet', 0, 0], ['gn_coupe', 1, -1, 1], ['gn_scooters', 4, 0], ['trashpile', 5, 0]], // v2.1.146 클럽 문 · 진열창은 아래에서 건물 벽에만
        [['gn_billboard', 0, 0, 1], ['delivery', 1, 0], ['recycle', 2, 0], ['trashpile', 3, 0]],
        [['gn_clinic', 0, 0], ['gn_led', 1, 0], ['gn_tea', 2, 0]]],
      jamsil: [[['js_booth', 0, 0, 1], ['js_turnstile', 1, 0], ['js_balloon', 3, 0], ['js_cotton', 4, 0], ['js_lampbench', 5, 0]],
        [['js_swanrack', 0, 0], ['js_fireworks', 2, 0], ['js_lampbench', 3, 0], ['js_mascot', 4, 0]],
        [['js_horse', 0, 0], ['js_mascot', 1, 0], ['bikes', 2, 0], ['parasol', 3, 0], ['kiosk', 4, 0, 1]]],
      // v3.0 차이나타운: 등불 · 노점 · 솥 · 좌판 · 패루 (종로 한옥 소품을 임시로 빌림 — 전용 소품 그림이 오면 교체)
      chinatown: [[['jn_lantern', 0, 0], ['jn_marketstall', 1, 0], ['handcart', 3, 0], ['jn_lantern', 4, 0], ['trashpile', 5, 0]],
        [['jn_pocha', 0, 0], ['jn_drum', 2, 0], ['jn_lantern', 3, 0], ['barrel', 4, 0]],
        [['jn_antique', 0, 0], ['jn_lantern', 1, 0], ['fishcart', 2, 0], ['recycle', 4, 0]],
        [['jn_haetae', 0, 0], ['jn_lantern', 1, 0], ['jn_stairs', 2, 0], ['jn_lantern', 3, 0]]],
      // v3.0 남동공단 · 소래포구: 공단(오염 드럼 · 배관 · 탱크 · 지게차) + 포구(그물 건조대 · 어시장 상자 · 배 · 소금)
      namdong: [[['nd_drums', 0, 0], ['nd_pipes', 2, 0], ['nd_tank', 4, 0, 1], ['nd_sign', 6, 0]],
        [['nd_forklift', 0, 0], ['nd_crates', 2, 0], ['nd_drums', 4, 0], ['trashpile', 5, 0]],
        [['nd_netrack', 0, 0], ['nd_crates', 2, 0], ['nd_salt', 4, 0], ['barrel', 6, 0]],
        [['nd_boat', 0, 0], ['nd_salt', 2, 0], ['nd_sign', 4, 0], ['trashpile', 5, 0]]] }[map] || [];
    const ROADK = new Set(['ys_barrier', 'ys_wire', 'ys_jeep', 'yd_newsvan', 'gn_coupe']);
    const ALONG = new Set(['ys_jeep', 'yd_newsvan', 'yd_shelter']), LONG = new Set(['ys_jeep', 'yd_newsvan', 'gn_coupe']); // v2.1.146 길을 따라 서는 것 · 두 칸을 막는 차
    const tight = (key, px, py, solid, extra, ts) => { // 이웃 칸과 붙여 놓는 배치 (칸 하나만 차지) · ts = 놓을 수 있는 바닥 (기본 보도)
      const t = at(px, py), i = py * W + px;
      if (!(ts ? ts.includes(t) : (t === T.WALK || (ROADK.has(key) && t === T.ROAD))) || !has(key) || near(px, py) || edge(px, py) || (!ts && inRiver(py)) || occ.has(i)) return false; // ts 를 주면 강가 띠 안에도 놓을 수 있음 (한강 둔치)
      if (LONG.has(key) && solid) { const vx = extra.side === 'x' ? 0 : 1, vy = 1 - vx, qx = px + vx, qy = py + vy, j = qy * W + qx, t2 = at(qx, qy); if ((t2 !== T.WALK && t2 !== T.ROAD) || occ.has(j) || near(qx, qy) || edge(qx, qy)) return false;
        this.props = this.props.filter(q => !(SOFT.has(q.type) && (cell(q) === i || cell(q) === j))); add('deco', (px + 0.5 + vx / 2) * TILE, (py + 0.5 + vy / 2) * TILE, { key, ...extra });
        for (const c of [i, j]) { occ.add(c); this.groundOf.set(c, T_[c]); T_[c] = T.CAR; this.carSkip.add(c); this.busCells.add(c); } for (const e of [-1, 2]) occ.add((py + vy * e) * W + px + vx * e); return true; }
      this.props = this.props.filter(q => !(SOFT.has(q.type) && cell(q) === i)); // 그 칸의 나무 · 쓰레기는 치움
      add('deco', (px + 0.5) * TILE, (py + 0.5) * TILE, { key, ...extra }); occ.add(i);
      if (solid) { this.groundOf.set(i, T_[i]); T_[i] = T.CAR; this.carSkip.add(i); this.busCells.add(i); }
      return true;
    };
    this.scenes = 0; let gates = 0;
    if (SCENES.length) for (let k = 0, n = 0, want = Math.round(W * H / (map === 'jamsil' ? 700 : 300)), put0 = [], cap = { js_mascot: 3, yd_newsvan: 4, yd_gate: 4, yd_planter: 20, ys_jeep: 5 }; k < 30000 && n < want; k++) {
      const x = 2 + Math.floor(rng() * (W - 4)), y = 2 + Math.floor(rng() * (H - 4)), lx = x % B, ly = y % B, curb = lx === RW || ly === RW;
      if (!curb || lx === ly || at(x, y) !== T.WALK || near(x, y) || inRiver(y) || (lx === RW ? ly : lx) < RW + 3 || (lx === RW ? ly : lx) > B - 9) continue; // 교차로 곁은 비움 (드문드문)
      const side = lx === RW ? 'x' : 'y', sc = SCENES[Math.floor(rng() * SCENES.length)], flip = rng() < 0.5; let got = 0;
      if (sc.some(it => it[0] === 'jn_gate')) { if (gates >= 1) continue; gates++; } /* 한옥 문은 맵에 하나만 */
      if (sc.some(it => it[0] === 'ys_barrier') && sc.length > 8 && this.scenes % 3 !== 0 && rng() < 0.5) continue; /* 검문소는 많지 않게 */
      if (put0.some(q => Math.hypot(q[0] - x, q[1] - y) < (q[2] === sc ? 16 : 7))) continue; /* v2.1.145 같은 묶음이 마주 보거나 이어지지 않게 */
      for (const [key, a, c, solid] of sc) { if (cap[key] === 0) continue; const px = side === 'x' ? x + c : x + a, py = side === 'x' ? y + a : y + c; if (tight(key, px, py, !!solid, { side, flip: ALONG.has(key) ? side === 'y' : flip !== (key === 'bikes') })) { got++; if (cap[key]) cap[key]--; } }
      if (got) put0.push([x, y, sc]);
      if (got >= 3) { n++; this.scenes = n; }
    }
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      if (at(x, y) !== T.WALK || occ.has(y * W + x) || near(x, y) || inRiver(y)) continue;
      const h = hash2(x * 11 + 5, y * 7 + 13), lx = x % B, ly = y % B, curb = lx === RW || ly === RW, side = lx === RW ? 'x' : 'y';
      if (curb) { const c = CURB.find(([, p]) => h < p); if (c && put(c[0], x, y, 1, c[0] === 'kiosk' || c[0] === 'clothesbin', { side, flip: c[0] === 'busshelter' ? side === 'y' : (side === 'x') !== (h * 1000 % 2 < 1) })) continue; }
      else if (h < 0.05 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(x + dx, y + dy) === T.BUILDING)) put('vent', x, y, 1, false, { flip: h < 0.025 });
    }
    // v2.0.88 공통 길거리 소품(66절) · 바닥 데칼(67절): 어느 지역에나 드문드문 섞음 — 길가에는 표지판 · 펜스 · 변압기 · 장벽 …, 건물 옆 보도에는 유모차 · 팔레트 · 천막 …, 바닥에는 균열 · 얼룩 · 유리 파편
    { const STREET = [['cm_sign', 0], ['cm_barricade', 0], ['cm_fence', 0], ['cm_barrier', 1], ['cm_trafo', 1], ['cm_trash', 0], ['cm_pole', 0], ['cm_timetable', 0]],
        SIDE = [['cm_stroller', 0], ['cm_wheelchair', 0], ['cm_pallet', 0], ['cm_crates', 1], ['cm_cart', 0], ['cm_planter', 0], ['cm_tent', 0], ['cm_carpet', 0], ['cm_tv', 0]],
        DECAL = ['dc_crack', 'dc_crack', NO_GORE ? 'dc_ash' : 'dc_blood', 'dc_oil', 'dc_glass', 'dc_ash', 'dc_drain', 'dc_moss', 'dc_moss', 'dc_paint'];
      const lids = [];
      const bldNear = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(x + dx, y + dy) === T.BUILDING);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const t0 = at(x, y), h = hash2(x * 23 + 9, y * 29 + 4), lx = x % B, ly = y % B, curb = lx === RW || ly === RW, side = lx === RW ? 'x' : 'y';
        if (near(x, y) || edge(x, y) || inRiver(y)) continue;
        if (t0 === T.WALK && !occ.has(y * W + x)) {
          if (curb && lx !== ly && h < 0.014) { const c = STREET[Math.floor(h * 1e4) % STREET.length]; if (put(c[0], x, y, 1, !!c[1], { side, flip: h * 1e3 % 2 < 1 })) continue; }
          else if (!curb && bldNear(x, y) && h > 0.986) { const c = SIDE[Math.floor(h * 1e5) % SIDE.length]; if (put(c[0], x, y, 1, !!c[1], { flip: h * 1e3 % 2 < 1 })) continue; }
        }
        if (t0 === T.ROAD && lx !== ly && h > 0.985 && [0, RW - 1].includes(lx < RW ? lx : ly) && has('cm_manhole') && !lids.some(q => Math.hypot(q[0] - x, q[1] - y) < 10)) { lids.push([x, y]); add('deco', (x + 0.5) * TILE, (y + 0.5) * TILE, { key: 'cm_manhole', flat: true, noShadow: true, flip: h * 1e4 % 2 < 1 }); continue; } // v2.1.145 연석 붙은 그림이라 길 가장자리에만
        if ((t0 === T.ROAD || t0 === T.WALK || t0 === T.RUBBLE) && hash2(x * 41 + 3, y * 37 + 11) < 0.018) { const k = DECAL[Math.floor(h * 1e6) % DECAL.length]; if (has(k)) add('deco', (x + 0.3 + hash2(x, y * 3) * 0.4) * TILE, (y + 0.3 + hash2(y, x * 3) * 0.4) * TILE, { key: k, flat: true, noShadow: true, flip: h * 1e3 % 2 < 1 }); }
      }
    }
    // v2.0.14 가게 문 앞 소품: 가게 이름에 맞는 것을 문 옆(문을 막지 않게 2칸 옆) 보도에 — 카페 파라솔 · 편의점 자전거 · 세탁소 의류수거함 등
    const FRONT = { 카페: 'parasol', 분식집: 'kiosk', 편의점: 'bikes', 마트: 'recycle', 세탁소: 'clothesbin', 서점: 'handcart', 학원: 'bikes', 'PC방': 'delivery', 노래방: 'delivery', 약국: 'mailbox', 파출소: 'barricades', 병원: 'busshelter', 전자상가: 'handcart', 은행: 'phonebooth', 미용실: 'clothesbin' };
    for (const b of World.buildings || []) {
      const key = FRONT[b.name]; if (!key || !b.door || !b.door[0]) continue;
      const [d0x, d0y] = b.door[0], [d1x, d1y] = b.door[1] || b.door[0], south = d0y === b.y1, out = south ? [0, 1] : [1, 0], along = south ? [1, 0] : [0, 1];
      for (const sgn of rng() < 0.5 ? [1, -1] : [-1, 1]) {
        const base = sgn > 0 ? [Math.max(d0x, d1x), Math.max(d0y, d1y)] : [Math.min(d0x, d1x), Math.min(d0y, d1y)];
        const px = base[0] + out[0] + along[0] * sgn * 2, py = base[1] + out[1] + along[1] * sgn * 2;
        if (at(px, py) === T.WALK && !near(px, py) && !edge(px, py) && !inRiver(py) && ![-1, 0, 1].some(dy => [-1, 0, 1].some(dx => occ.has((py + dy) * W + px + dx))) && put(key, px, py, 1, key === 'barricades', { side: south ? 'y' : 'x', flip: (r => key === 'busshelter' ? south : r)(rng() < 0.5) })) break;
      }
    }
    // v2.1.146 강남 클럽 문 · 깨진 진열창: 건물 벽에 붙은 자리에만 (뒤 3칸이 건물 · 앞 4칸은 트임)
    if (map === 'gangnam') {
      const spots = []; // 조건에 맞는 자리를 모두 찾은 뒤 섞어서 고름
      for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) for (const s of [true, false]) {
        if (at(x, y) !== T.WALK || near(x, y) || edge(x, y)) continue; let ok = true;
        for (let a = -1; a <= 1 && ok; a++) { const fx = s ? x + a : x, fy = s ? y : y + a; if (at(s ? x + a : x - 1, s ? y - 1 : y + a) !== T.BUILDING || at(fx, fy) !== T.WALK || occ.has(fy * W + fx)) ok = false; }
        for (let a = 1; a <= 4 && ok; a++) for (const [p, q] of [[a, a], [a, 0], [0, a]]) if (at(x + p, y + q) === T.BUILDING && !(s ? q === 0 : p === 0)) { ok = false; break; }
        if (ok) spots.push([x, y, s, rng()]);
      }
      spots.sort((a, b) => a[3] - b[3]); const done = [];
      for (const [key, want] of [['gn_club', 3], ['gn_window', 5]]) for (const [x, y, s] of spots) { if (done.filter(q => q[2] === key).length >= want) break; if (done.some(q => Math.hypot(q[0] - x, q[1] - y) < (q[2] === key ? 20 : 8))) continue; if (put(key, x, y, 1, false, { flip: !s })) done.push([x, y, key]); }
    }
    // 길가 죽은 나무 몇 그루 → 전선이 감긴 나무
    for (const p of this.props) if (p.type === 'tree' && p.dead && has('wiretree') && at(Math.floor(p.x / TILE), Math.floor(p.y / TILE)) === T.WALK && hash2(Math.floor(p.x), Math.floor(p.y)) < 0.2) { p.type = 'deco'; p.key = 'wiretree'; }
    // 공원·광장: 운동기구 · 흉상 · 해태(종로↑) · 정자 · 분수 · 파라솔(물가) · 바리케이드(용산·강남) · 궁궐 담(종로)
    const parks = [];
    for (let by = 0; by * B < H; by++) for (let bx = 0; bx * B < W; bx++) {
      const x0 = bx * B + RW + 1, y0 = by * B + RW + 1, x1 = Math.min(W - 2, bx * B + B - 2), y1 = Math.min(H - 2, by * B + B - 2);
      let g = 0, n = 0, lot = false; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { n++; if (at(x, y) === T.GRASS || at(x, y) === T.WALK || at(x, y) === T.WATER) g++; else if (at(x, y) === T.CAR) lot = true; } // v2.0.13 차가 서 있는 광장은 주차장이라 공원 시설을 안 놓음
      if (n > 40 && g / n > 0.9 && !lot) parks.push([x0, y0, x1, y1]);
    }
    const SMALL = ['gym', 'gym2', 'bust', 'fountain'].concat(zone === 2 ? ['haechi', 'haechi', 'pavilion', 'palacewall'] : zone === 1 ? ['pavilion', 'haechi'] : [],
      zone === 4 || zone === 7 ? ['parasol', 'parasol'] : [], map === 'yeouido' ? ['yd_tree', 'yd_tree', 'yd_picnic'] : [], zone === 3 || zone === 6 ? ['barricades', 'barricades'] : []);
    const BIG = { // [키, 막는 칸 n, 맵당 개수]
      jamsil: [['carousel', 2, 1], ['coaster', 3, 1], ['gondola', 1, 2], ['ticketbooth', 1, 2], ['floodlight', 1, 3]],
      gangnam: [['billboard', 1, 2]], yongsan: [['tank', 2, 1], ['floodlight', 1, 2], ['fp_mil_checkpoint', 1, 4], ['fp_mil_sentry', 1, 3], ['fp_mil_crates', 1, 3]], yeouido: [['floodlight', 1, 1]],
      jongno: [['gate', 7, 1], ['pavilion', 2, 1], ['fp_rd_barricade', 1, 3], ['fp_rd_lookout', 1, 1], ['fp_rd_stall', 1, 1]], /* v2.1.52 세력 구역 소품 */ myeongdong: [['fountain', 2, 1]] }[map] || [];
    const SIZE = { pavilion: 2, fountain: 2, palacewall: 2 }, SOLIDK = new Set(['bust', 'haechi', 'fountain', 'pavilion', 'palacewall', 'barricades', 'fp_rd_barricade', 'fp_rd_lookout', 'fp_rd_stall', 'fp_mil_checkpoint', 'fp_mil_sentry', 'fp_mil_crates', 'fp_bs_container', 'fp_bs_cart', 'fp_bs_cases']);
    const PARKONLY = new Set(['gym', 'gym2', 'bust', 'fountain', 'haechi', 'pavilion', 'palacewall', 'yd_tree', 'yd_picnic']);
    const tryPut = (key, n, solid, tries) => {
      for (let k = 0; k < tries; k++) {
        const pk = parks.length && (PARKONLY.has(key) || rng() < 0.75) ? parks[Math.floor(rng() * parks.length)] : null;
        if (PARKONLY.has(key) && !pk) return false; // v2.0.13 공원 시설은 공원에만 (주차장 광장에 해태 · 운동기구가 서 있던 것)
        const x = pk ? pk[0] + 1 + Math.floor(rng() * Math.max(1, pk[2] - pk[0] - n - 1)) : 2 + Math.floor(rng() * (W - 4 - n)), y = pk ? pk[1] + 1 + Math.floor(rng() * Math.max(1, pk[3] - pk[1] - n - 1)) : 2 + Math.floor(rng() * (H - 4 - n));
        if (!pk && at(x, y) !== T.WALK) continue; // 공원 밖이면 보도/광장 위만
        if (free(x, y, n, open) && put(key, x, y, n, solid, { flip: rng() < 0.5 })) return true;
      }
      return false;
    };
    for (const [key, n, cnt] of BIG) for (let i = 0; i < cnt; i++) tryPut(key, n, true, 300);
    // v2.1.146 묶음: 용산 전차 둘레 = 마지막 방어선 · 기지 서쪽 = 진입 봉쇄선 · 여의도 공원 길목 = 나들이하다 버리고 간 자리
    if (map === 'yongsan') { const tk = this.props.find(p => p.key === 'tank'); if (tk) { const x = Math.floor(tk.x / TILE), y = Math.floor(tk.y / TILE); for (const [k, a, b, s] of [['ys_wire', -3, 0], ['ys_wire', 0, -3], ['ys_barrier', 2, -1, 1], ['ys_crates', -2, 2, 1]]) tight(k, x + a, y + b, !!s, { flip: a < 0 }, [T.WALK]); }
      const lm = (World.landmarks || []).find(l => l.id === 'base'); if (lm) { const x = Math.floor(lm.x / TILE - lm.size / 2) - 2, y = Math.floor(lm.y / TILE); for (const [k, b, s] of [['ys_barrier', -2, 1], ['ys_barrier', 1, 1], ['barricades', 3, 1]]) tight(k, x, y + b, !!s, {}, [T.WALK]); for (const b of [-1, 2]) if (at(x - 1, y + b) === T.WALK) add('cone', (x - 0.5) * TILE, (y + b + 0.5) * TILE); } }
    if (map === 'gangnam') { let c = 0; for (const q of parks) { if (c >= 2) break; const x = q[0] + 3, y = q[1] + 4, G1 = [T.GRASS, T.WALK]; if (!put('fp_bs_container', x, y, 2, true, {})) continue; c++; for (let b = -1; b <= 3; b++) for (let a = -1; a <= 4; a++) occ.delete((y + b) * W + x + a); for (const [k, a, b, s] of [['fp_bs_cart', 2, 1, 1], ['fp_bs_cases', 1, 3], ['ys_generator', 3, -1, 1]]) tight(k, x + a, y + b, !!s, {}, G1); for (const [a, b] of [[3, 3], [4, 2]]) if (G1.includes(at(x + a, y + b))) add('cone', (x + a + 0.5) * TILE, (y + b + 0.5) * TILE); } } // 블랙선 물자 보관소
    if (map === 'yeouido' && parks.length) { const q = parks[Math.floor(parks.length / 2)], x = Math.floor(q[0] / B) * B + RW + 6, y = Math.floor(q[1] / B) * B + RW + 6; for (const [k, a, b] of [['yd_picnic', 2, 2], ['parasol', 3, -1], ['yd_bikes', -2, 2]]) tight(k, x + a, y + b, false, { flip: a < 0 }, [T.GRASS]); }
    const nSmall = Math.round(W * H / 700); let pav = this.props.filter(p => p.key === 'pavilion').length;
    for (let i = 0; i < nSmall; i++) { const key = SMALL[Math.floor(rng() * SMALL.length)]; if (key === 'pavilion' && pav++) continue; /* 정자는 맵에 하나 */ tryPut(key, SIZE[key] || 1, SOLIDK.has(key), 60); }
    // 잠실 석촌호수: 오리배 몇 척 (물 위, 안 막음)
    // v2.0 한강 다리: 가로등 (4칸마다 · 3할은 꺼진 것) · 다리 끝 초소 · 전망 쉼터 벤치 · 끊긴 다리 난간 · 케이블 · 물속 교각
    // 둔치 (돌 둑 · 풀밭 · 산책로 한 줄씩): 구명환 · 모래주머니 · 갈대 · 부서진 난간 · 교각 잔해 · 파라솔 탁자 · 공공자전거 / 강: 오리배 · 반쯤 가라앉은 경비정
    const RV = World.river;
    if (RV) {
      const clear = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = (y + dy) * W + x + dx; if (occ.has(i) || soft.has(i) || T_[i] === T.CAR) return false; } return true; }; // 둘레 한 칸까지 비어 있어야 (소품끼리 겹치지 않게)
      const okT = (x, y, ts) => x > 1 && x < W - 2 && ts.includes(at(x, y)) && clear(x, y);
      for (const b of RV.bridges) {
        const wide = b.x1 - b.x0 >= 9, gapNear = y => b.broken && Math.abs(y - RV.mid) <= 4;
        // 대교 옆 아치 (br_side · 51-5c): 쉼터 위 · 아래 반쪽마다 아치 2개씩 이어서 양쪽 난간에 (그림 1개 = 8칸 → 길이에 맞춰 k 배) · 이음매마다 경고등 기둥
        if (wide && has('br_side')) for (const [ya, yb] of [[RV.r0, RV.mid - 3], [RV.mid + 3, RV.r1]]) for (const side of [0, 1]) {
          const lx = side ? (b.x1 + 1) * TILE - 11 : b.x0 * TILE + 11, /* v2.0.69 아치 · 기둥을 안쪽으로 */  L = yb - ya + 1, n = Math.max(1, Math.round(L / 7)), Ls = L / n;
          for (let i = 0; i < n; i++) add('deco', lx, (ya + (i + 0.5) * Ls) * TILE, { key: rng() < 0.2 ? 'br_side2' : 'br_side', k: Ls / 8, noShadow: true });
          for (let i = 0; i <= n; i++) add('deco', lx, (ya + i * Ls) * TILE + 2, { key: 'br_post', k: Math.min(1, Ls / 8 + 0.2) });
          for (let yy = ya; yy <= yb; yy++) occ.add(yy * W + (side ? b.x1 : b.x0)); // 그 자리에 가로등 안 겹치게
        }
        for (let y = RV.r0 + 1; y <= RV.r1 - 1; y += 4) for (const x of [b.x0, b.x1]) if (!gapNear(y) && okT(x, y, [T.ROAD])) put(rng() < 0.3 ? 'br_lamp2' : 'br_lamp', x, y, 1, false, { flip: x === b.x1 });
        if (wide) for (const x of [b.x0 - 3, b.x1 + 3]) if (okT(x, RV.mid, [T.ROAD])) put('br_bench', x, RV.mid, 1, false, { flip: x > b.x1 });
        for (const y of [RV.r0 - 2, RV.r1 + 2]) { const x = rng() < 0.5 ? b.x0 : b.x1; if (okT(x, y, [T.ROAD])) put('br_booth', x, y, 1, true, {}); }
        if (b.broken) for (const y of [RV.mid - 4, RV.mid + 4]) { if (okT(b.x0 + 1, y, [T.ROAD])) put('br_rail', b.x0 + 1, y, 1, false, { flip: true }); if (okT(b.x1 - 1, y, [T.ROAD])) put('br_rail', b.x1 - 1, y, 1, false, { flip: true }); } // v2.1.146 끊긴 곳을 가로막게
        if (b.broken) for (const [x, y] of [[b.x0 + 1, RV.mid - 1], [b.x1 - 1, RV.mid + 1]]) if (okT(x, y, [T.DEEP])) put('br_pier', x, y, 1, false, {}); // v2.1.146 상판이 떨어진 자리에 남은 교각만
      }
      const cap2 = { hg_ring: 4, hg2_lifebuoy: 4, hg_stump: 6 }, far = (key, x, y, d) => !this.props.some(p => p.key === key && Math.hypot(p.x / TILE - x, p.y / TILE - y) < d), RIVF = { hg_rail: true, hg2_angler: true }; // v2.1.146 같은 것끼리 떼고 · 난간은 강을 따라
      const scatter = (keys, rows, ts, n, solid) => { for (let i = 0, k = 0; i < n && k < n * 60; k++) { const x = 2 + Math.floor(rng() * (W - 4)), y = rows[Math.floor(rng() * rows.length)]; if (okT(x, y, ts) && !RV.bridges.some(q => x >= q.x0 - 4 && x <= q.x1 + 4)) { const key = keys[Math.floor(rng() * keys.length)], fl = rng() < 0.5; if (cap2[key] === 0 || !far(key, x, y, key === 'hg_reeds' ? 5 : 10)) continue; if (put(key, x, y, 1, solid, { flip: RIVF[key] || fl })) { i++; if (cap2[key]) cap2[key]--; } } } };
      const bankStone = [RV.r0 - 1, RV.r1 + 1], bankGrass = [RV.r0 - 2, RV.r1 + 2], walkRow = [RV.r0 - 3, RV.r1 + 3], water = []; for (let y = RV.r0 + 1; y < RV.r1; y++) water.push(y);
      scatter(['hg_ring', 'hg_reeds', 'hg_reeds', 'hg_stump', 'hg_rail'], bankStone, [T.RUBBLE], Math.round(W / 7), false);
      scatter(['hg_table', 'hg_bikes', 'hg_sandbag', 'parasol'], bankGrass.concat(walkRow), [T.GRASS, T.WALK], Math.round(W / 8), false);
      scatter(['hg_swan', 'hg_swan'], water, [T.DEEP], 5, false); scatter(['hg_boat'], water.slice(3, -3), [T.DEEP], 2, false);
      // v2.0.15 한강 둔치 군집: 피난민이 머물다 간 텐트 캠프 · 낚시 자리 · 선착장 (흩뿌리지 않고 뭉쳐서)
      const CAMPS = [[['hg2_tent', 0, 0], ['hg2_noodle', 2, 1], ['trashpile', 1, 2], ['barrel', 3, 0], ['hg_sandbag', 4, 1], ['hg_table', 3, 2], ['hg_bikes', 5, 0]], [['hg2_angler', 0, 0], ['hg2_lifebuoy', 2, 0], ['hg2_valve', 3, 1], ['hg_rail', 4, 0]], [['hg2_gym', 0, 0], ['hg2_noodle', 2, 1], ['hg_table', 3, 0]]];
      const DOCKS = [[['hg2_pontoon', 0, 0], ['hg2_lifebuoy', 2, 0], ['hg_reeds', 1, 0], ['hg_reeds', 4, 0]]];
      const camps = [];
      for (const [list, rows, ts, want] of [[CAMPS, bankGrass.concat(walkRow), [T.GRASS, T.WALK], Math.round(W / 14)], [DOCKS, bankStone, [T.RUBBLE], Math.round(W / 18)]]) {
        for (let k = 0, n = 0; k < 600 && n < want; k++) {
          const cx = 2 + Math.floor(rng() * (W - 4)), cy = rows[Math.floor(rng() * rows.length)];
          if (RV.bridges.some(q => cx >= q.x0 - 5 && cx <= q.x1 + 5)) continue;
          if (camps.some(q => Math.hypot(q[0] - cx, q[1] - cy) < 14)) continue;
          let got = 0; for (const [key, a, c] of list[Math.floor(rng() * list.length)]) { const fl = rng() < 0.5, dock = key === 'hg2_pontoon', y = dock ? (cy < RV.mid ? RV.r0 : RV.r1) : cy + (rows.length > 2 ? c : 0); if (cap2[key] === 0) continue; if (tight(key, cx + a, y, false, { flip: RIVF[key] || fl }, dock ? [T.DEEP] : ts)) { got++; if (cap2[key]) cap2[key]--; } }
          if (got) camps.push([cx, cy]);
          if (got >= 3) n++;
        }
      }
      scatter(['hg2_boat', 'hg2_pontoon'], water, [T.DEEP], 3, false);
    }
    if (map === 'jamsil') for (let i = 0, k = 0; i < 4 && k < 400; k++) { const x = 2 + Math.floor(rng() * (W - 4)), y = 2 + Math.floor(rng() * (H - 4)); if (free(x, y, 1, t => t === T.WATER) && put('swanboat', x, y, 1, false, { flip: rng() < 0.5 })) i++; }
  },

  // v2.0.8 소품이 서로·차 위에 뜬금없이 겹치는 것 정리: 차 · 버스 위의 소품 삭제, 가까운 것끼리는 우선순위 낮은 쪽을 치움 (나무 뭉침 · 가로등+전봇대 · 쓰레기+나무)
  tidy() {
    const W = World.W, T_ = World.tiles, ground = new Set(['rubble_a', 'rubble_b', 'slab', 'debris', 'tires', 'cart']);
    const KEEP = new Set(['bus', 'car', 'subway']);
    const RANK = { signal: 0, lamp: 1, pole: 2, busstop: 3, pocha: 4, bench: 5, hydrant: 6, barrel: 7, scooter: 8, tree: 9, cone: 11, trash: 12, paper: 13 };
    const rk = p => p.type === 'deco' ? (ground.has(p.key) ? 10 : 3.5) : RANK[p.type] ?? 5;
    const minD = (a, b) => (a.type === 'tree' && b.type === 'tree') ? 72 : (rk(a) >= 11 || rk(b) >= 11) ? 26 : 36;
    const cars = this.props.filter(p => p.type === 'car' || p.type === 'bus');
    const underCar = p => { // 차 · 버스 몸통 위 (길이 방향 · 폭 방향 타원)
      for (const c of cars) { const al = c.type === 'bus' ? 92 : 44, ac = c.type === 'bus' ? 38 : 26, dx = Math.abs(p.x - c.x), dy = Math.abs(p.y - c.y), along = c.vertical ? dy : dx, across = c.vertical ? dx : dy; if (along < al && across < ac) return true; }
      return false;
    };
    let list = this.props.filter(p => !KEEP.has(p.type));
    const gone = new Set();
    for (const p of list) if (p.type !== 'deco' && (T_[Math.floor(p.y / TILE) * W + Math.floor(p.x / TILE)] === T.CAR || underCar(p))) gone.add(p);
    list = list.filter(p => !gone.has(p)).sort((a, b) => rk(a) - rk(b)); // 우선순위 높은 것부터 자리 잡기
    const grid = new Map();
    for (const p of list) {
      const cx = Math.floor(p.x / 64), cy = Math.floor(p.y / 64); let bad = false;
      for (let dx = -1; dx <= 1 && !bad; dx++) for (let dy = -1; dy <= 1 && !bad; dy++) for (const q of grid.get((cx + dx) + ',' + (cy + dy)) || []) if (Math.hypot(p.x - q.x, p.y - q.y) < minD(p, q)) { bad = true; break; }
      if (bad && (p.type !== 'deco' || ground.has(p.key))) { gone.add(p); continue; } // 큰 소품(deco)은 자리를 비워 두고 놓았으니 그대로
      const k = cx + ',' + cy; (grid.get(k) || grid.set(k, []).get(k)).push(p);
    }
    this.props = this.props.filter(p => !gone.has(p));
    this.tidied = gone.size;
  },

  // ---------------- 그리기 ----------------
  // 벽면 위에 2D 그리기: 남쪽면(+x 방향) 또는 동쪽면(-y 방향)을 평면처럼 펼쳐 그림. (0,0) = 왼쪽 위, 아래로 z 감소
  faceTransform(tx, ty, face, ztop) {
    const K = ISO_K;
    if (face === 's') { const x = tx * TILE, y = (ty + 1) * TILE; ctx.translate(Iso.sx(x, y), Iso.sy(x, y, ztop)); ctx.transform(K, K / 2, 0, K, 0, 0); }
    else { const x = (tx + 1) * TILE, y = (ty + 1) * TILE; ctx.translate(Iso.sx(x, y), Iso.sy(x, y, ztop)); ctx.transform(K, -K / 2, 0, K, 0, 0); }
  },
  // v1.47 간판 판 그림: 양 끝(네온 모서리)은 비율 그대로, 가운데만 늘림 — 5:1 판을 2:1 자리에 붙여도 안 찌그러짐
  signArt(kind) { const a = ART.signs && ART.signs[kind]; return a && a.ready ? a : null; },
  draw3(img, [rx, ry, rw, rh], x, y, w, h, vert) {
    if (!vert) { let cs = rh * 0.55, cd = cs * h / rh; if (cd * 2 > w * 0.8) { cd = w * 0.4; }
      ctx.drawImage(img, rx, ry, cs, rh, x, y, cd, h); ctx.drawImage(img, rx + cs, ry, rw - cs * 2, rh, x + cd, y, w - cd * 2, h); ctx.drawImage(img, rx + rw - cs, ry, cs, rh, x + w - cd, y, cd, h); }
    else { let cs = rw * 0.55, cd = cs * w / rw; if (cd * 2 > h * 0.8) { cd = h * 0.4; }
      ctx.drawImage(img, rx, ry, rw, cs, x, y, w, cd); ctx.drawImage(img, rx, ry + cs, rw, rh - cs * 2, x, y + cd, w, h - cd * 2); ctx.drawImage(img, rx, ry + rh - cs, rw, cs, x, y + h - cd, w, cd); }
  },
  drawSign(tx, ty) {
    const s = this.signs.get(ty * World.W + tx);
    if (!s) return;
    const on = !s.flick || Math.sin(G.time * 13 + tx) > -0.6 || Math.sin(G.time * 2.3 + ty) > 0.2; // 고장 난 간판 깜빡임
    const art = (s.calm && !(s.flick && !s.vert) && this.signArt(s.vert ? 'tallC' : 'wideC')) || this.signArt(s.flick && !s.vert ? 'broken' : s.vert ? 'tall' : 'wide'); // v2.0.120 공단은 네온 없는 전용 판 (75절)
    if (art) return this.drawSignArt(s, tx, ty, art, on);
    ctx.save();
    if (s.vert) { // 세로 간판
      const w = 11, h = s.text.length * 12 + 6;
      this.faceTransform(tx, ty, s.face, s.z + h + 10); ctx.translate(TILE - w - 3, 0);
      ctx.fillStyle = '#0d0d10'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = on ? s.color : '#333'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      ctx.fillStyle = on ? s.color : '#444'; ctx.font = 'bold 10px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [...s.text].forEach((ch, i) => signText(ctx, ch, w / 2, 4 + i * 12));
    } else {
      const w = TILE - 2, h = 16;
      this.faceTransform(tx, ty, s.face, s.z + h);
      ctx.translate(1, 0);
      ctx.fillStyle = '#0d0d10'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = on ? s.color : '#333'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      ctx.fillStyle = on ? s.color : '#444'; ctx.font = `bold ${s.text.length >= 4 ? 8 : s.text.length === 3 ? 10 : 12}px GameSans, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      signText(ctx, s.text, w / 2, h / 2 + 0.5);
    }
    ctx.restore();
    if (on && Settings.light && Light.list.length < LIGHT_CAP) { const x = (tx + (s.face === 's' ? 0.5 : 1)) * TILE, y = (ty + (s.face === 's' ? 1 : 0.5)) * TILE; addLight(Iso.sx(x, y), Iso.sy(x, y, s.z + 8), 46, 0.45, hexA(s.color)); }
  },

  // v2.0.92 71절 외벽 부품: 위층 창문(깨진 · 불 켜진 · 판자 · 실외기) · 1층 셔터 · 문 — 드문드문 덧붙임 (외벽 그림이 반복돼 보이는 것 완화)
  drawFacade(tx, ty) {
    const L = this.facades && this.facades.get(ty * World.W + tx); if (!L) return;
    for (const f of L) {
      const a = ART.props && ART.props[f.key]; if (!a || !a.ready) continue;
      const [rx, ry, rw, rh] = a.rect, pw = f.door ? 17 : 23, ph = pw * rh / rw;
      ctx.save(); this.faceTransform(tx, ty, f.face, f.z + ph); ctx.translate((TILE - pw) / 2 + f.dx, 0); ctx.globalAlpha = 0.96;
      ctx.drawImage(a.img, rx, ry, rw, rh, 0, 0, pw, ph); ctx.restore();
    }
  },
  // v1.56 현수막 · 전단지
  drawBanner(tx, ty) {
    const s = this.banners && this.banners.get(ty * World.W + tx); if (!s) return;
    ctx.save();
    if (s.kind === 'banner') {
      const w = TILE * 0.96, h = 9; this.faceTransform(tx, ty, s.face, 24 + h);
      ctx.translate(TILE * 0.02, 0); ctx.fillStyle = s.st[0];
      const bk = s.st[0] === '#c22a2a' ? 'bn_cloth_red' : s.st[0] === '#d9e6ee' ? 'bn_cloth_blue' : 'bn_cloth_white', ba = ART.props && ART.props[bk]; // v2.0.92 천 그림 (글자는 코드)
      if (ba && ba.ready) {
        const [rx, ry, rw, rh] = ba.rect; ctx.drawImage(ba.img, rx, ry, rw, rh, -1, -2, w + 2, h + 5);
        ctx.fillStyle = s.st[1]; ctx.font = `bold ${s.text.length >= 6 ? 5 : s.text.length >= 5 ? 6 : 7}px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        signText(ctx, s.text, w / 2, h / 2 + 0.8); ctx.restore(); return;
      }
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); if (s.torn) { ctx.lineTo(w * 0.6, h + 1); ctx.lineTo(w * 0.5, h - 3); } ctx.quadraticCurveTo(w / 2, h + s.sag * 0.2, 0, h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, h - 2, w, 2); // 때
      ctx.fillStyle = s.st[1]; ctx.font = `bold ${s.text.length >= 6 ? 5.5 : s.text.length >= 5 ? 6.5 : 7.5}px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      signText(ctx, s.text, w / 2, h / 2 + 0.5);
      ctx.fillStyle = '#222'; ctx.fillRect(-1, -1, 2, 2); ctx.fillRect(w - 1, -1, 2, 2); // 끈
    } else {
      this.faceTransform(tx, ty, s.face, 20);
      const PK = ['bn_paper', 'bn_flyer', 'bn_papers3', 'bn_flyers4'].filter(q => ART.props && ART.props[q] && ART.props[q].ready); // v2.0.92 종이 그림
      if (PK.length) {
        for (let i = 0; i < Math.min(s.n, 3); i++) { const r = (s.seed * 997 * (i + 3)) % 1, q = ART.props[PK[Math.floor(r * 37) % PK.length]], [rx, ry, rw, rh] = q.rect, pw = 6 + (r * 11 % 1) * 6, ph = pw * rh / rw, px = 1 + r * (TILE - 8 - pw), py = 1 + ((r * 7) % 1) * 8;
          ctx.globalAlpha = 0.5; ctx.drawImage(q.img, rx, ry, rw, rh, px, py, pw, ph); ctx.globalAlpha = 1; }
        ctx.restore(); return;
      }
      for (let i = 0; i < s.n; i++) { const r = (s.seed * 997 * (i + 3)) % 1, px = 3 + r * (TILE - 10), py = 2 + ((r * 7) % 1) * 7, c = ['#e8e2cf', '#efe08a', '#f1c9c9', '#cfe3ef'][Math.floor(r * 40) % 4];
        ctx.fillStyle = c; ctx.globalAlpha = 0.75; ctx.fillRect(px, py, 5, 6.5); ctx.globalAlpha = 0.6; ctx.fillStyle = '#333'; ctx.fillRect(px + 1, py + 1.5, 3, 0.8); ctx.fillRect(px + 1, py + 3.2, 2.4, 0.6); ctx.globalAlpha = 1; }
    }
    ctx.restore();
  },

  drawSignArt(s, tx, ty, art, on) {
    const n = art.rects.length, pool = s.calm && art.glow ? art.rects.map((q, i) => i).filter(i => !art.glow[i]) : null, // calm: 공단은 네온 없는 페인트 · 철판 간판만
      v = s.v ?? (s.v = pool && pool.length ? pool[Math.floor(hash2(tx * 7 + 3, ty * 11 + 5) * 997) % pool.length] : Math.floor(hash2(tx * 7 + 3, ty * 11 + 5) * 997) % n), r = art.rects[v];
    const ink = on ? art.ink[v] : '#3a3632', glow = art.glow && art.glow[v];
    ctx.save();
    if (s.vert) {
      const w = 12, h = s.text.length * 12 + 12;
      this.faceTransform(tx, ty, s.face, s.z + h + 8); ctx.translate(TILE - w - 2, 0);
      if (!on) ctx.globalAlpha = 0.75;
      this.draw3(art.img, r, 0, 0, w, h, true); ctx.globalAlpha = 1;
      ctx.fillStyle = ink; ctx.font = 'bold 9px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      if (on && glow) { ctx.shadowColor = glow; ctx.shadowBlur = 4; }
      [...s.text].forEach((ch, i) => signText(ctx, ch, w / 2, 6 + i * 12));
    } else {
      const w = TILE - 2, h = 17;
      this.faceTransform(tx, ty, s.face, s.z + h); ctx.translate(1, 0);
      if (!on) ctx.globalAlpha = 0.75;
      if (s.flick) ctx.drawImage(art.img, r[0], r[1], r[2], r[3], 0, -1, w, h + 2); else this.draw3(art.img, r, 0, 0, w, h, false);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink; ctx.font = `bold ${s.text.length >= 4 ? 7 : s.text.length === 3 ? 8.5 : 10}px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (on && glow) { ctx.shadowColor = glow; ctx.shadowBlur = 4; }
      signText(ctx, s.text, w / 2, h / 2 + 0.5);
    }
    ctx.restore();
    if (on && glow && Settings.light && Light.list.length < LIGHT_CAP) { const x = (tx + (s.face === 's' ? 0.5 : 1)) * TILE, y = (ty + (s.face === 's' ? 1 : 0.5)) * TILE; addLight(Iso.sx(x, y), Iso.sy(x, y, s.z + 8), 46, 0.45, hexA(glow)); }
  },

  // 화면 근처 소품을 깊이 정렬 목록에 넣음
  collect(objs, inView) {
    for (const p of this.props) {
      if (!inView(p.x, p.y)) continue;
      if (p.type === 'bus') { for (let k = 0; k < 5; k++) objs.push({ d: p.front - (4 - k) + 1.1, draw: o => drawBusSlice(o, k), ent: p }); continue; } // v1.48.1 5조각 (긴 버스가 옆 건물 옥상 위로 그려지던 것)
      objs.push({ d: p.flat ? -1e4 + (p.x + p.y) / TILE : (p.type === 'car' ? p.front + 1 : (p.x + p.y) / TILE) + 0.1, draw: drawCityProp, ent: p });
    }
  },
};

function burstSpark(x, y) { ctx.fillStyle = '#ffd27a'; for (let i = 0; i < 3; i++) ctx.fillRect(x + Math.sin(G.time * 50 + i) * 5, y - Math.abs(Math.cos(G.time * 37 + i)) * 6, 1.5, 1.5); }
// '#rrggbb' → 'rgba(r,g,b,A)' (조명 색 형식)
function hexA(hex) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},A)`; }
function rand2(h, a, b) { return a + (h * 9301 % 1) * (b - a); }

// v1.18 소품 그림 키 (등록돼 있으면 코드 그림 대신). 차량 그림은 오른쪽 아래(+x)를 향하게 그림 → 세로 차선은 뒤집음
const CITY_ART = { lamp: 'lamp', trash: 'trash', cone: 'cone', barrel: 'barrel', hydrant: 'hydrant', bench: 'bench', signal: 'signal', bus: 'bus', police: 'police',
  tent: 'tent', crates: 'crates', bench_w: 'workbench', maptable: 'maptable', radio: 'radio', campfire: 'campfire', generator: 'generator', deco: null,
  pole: 'pole', busstop: 'busstop', pocha: 'pocha', scooter: 'scooter', subway: 'subway' }; // v1.22 서울 거리 소품 그림
// v2.1.29 바닥 잡동사니: 위에서 본 그림을 바닥에 눕혀(쿼터뷰 기울임) 깜 — 돌려서 · 크기 조금씩 달리
function drawFloorDecal(o) {
  const a = propArt(o.key), fit = ART.propFit[o.key]; if (!a || !fit) return;
  const [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], gw = (fit.gw || 12) * (o.k || 1), gh = gw * rh / rw;
  ctx.save(); ctx.translate(Iso.sx(o.x, o.y), Iso.sy(o.x, o.y)); ctx.transform(ISO_K, ISO_K / 2, -ISO_K, ISO_K / 2, 0, 0); ctx.rotate(o.rot || 0); ctx.globalAlpha *= 0.95;
  Mip.draw(a.img, rx, ry, rw, rh, -gw / 2, -gh / 2, gw, gh); ctx.restore();
}
function cityArt(o) {
  if (o.type === 'tree') return o.dead ? 'deadtree' : World.tileAt(Math.floor(o.x / TILE), Math.floor(o.y / TILE)) === T.GRASS && propArt('tree_g') ? 'tree_g' : 'tree';
  if (o.type === 'car') { // v1.21 2칸 승용차
    if (o.burnt && propArt('car_burnt')) return 'car_burnt';
    if (o.police) return propArt('police') ? 'police' : null;
    const ks = (o.h > 0.55 ? ['car_a', 'car_b', 'car_c', 'taxi_o', 'taxi_s', 'truck', 'van', 'reefer'] : ['car_a', 'car_b', 'car_c']).filter(k => propArt(k)); return ks.length ? ks[Math.floor(o.h * 97) % ks.length] : null; // v1.58 택시·1톤 트럭·승합차·냉동 탑차 (절반쯤)
  }
  if (o.type === 'tent' && o.medic) return 'tent_medic';
  if (o.type === 'deco') return o.key;
  if (o.type === 'bench' && World.map === 'camp') return 'workbench'; // 캠프의 bench = 정비 작업대
  return CITY_ART[o.type] || null;
}
const CAR_TONES = ['', 'brightness(0.9) saturate(0.8)', 'brightness(1.05) saturate(0.9)', 'brightness(0.94) saturate(1.1) sepia(0.08)']; // v2.1.93 같은 차 그림이 반복돼 보이던 것
// v1.22 그림이 있어도 코드로 얹는 것: 전봇대 전선 · 지하철 역 이름 기둥
function poleWires(o, sx, sy) {
  const K = ISO_K, top = sy - 128 * K, hh = (o.x * 7 + o.y * 3) % 97 / 97;
  ctx.strokeStyle = 'rgba(20,20,22,0.85)'; ctx.lineWidth = 1;
  if (o.next) { // 다음 전봇대까지 처지는 전선 · v1.56 3 → 6가닥 (서울 골목의 엉킨 전깃줄)
    const nx = Iso.sx(o.next.x, o.next.y), ny = Iso.sy(o.next.x, o.next.y) - 128 * K;
    for (const [ox, oy, sag] of [[-12, 8, 18], [12, 8, 22], [-8, 18, 26], [6, 14, 34], [-3, 24, 30], [10, 20, 40]]) { ctx.beginPath(); ctx.moveTo(sx + ox, top + oy); ctx.quadraticCurveTo((sx + nx) / 2 + ox, (top + ny) / 2 + oy + sag, nx + ox, ny + oy); ctx.stroke(); }
  }
  // v1.56 건물 쪽으로 가는 인입선 2가닥 · 전봇대에 감긴 통신선 뭉치
  const dir = o.side === 'x' ? 1 : -1, bx = sx + dir * 46, by = top + 34;
  for (const [ox, sag] of [[0, 10], [6, 16]]) { ctx.beginPath(); ctx.moveTo(sx + ox * dir, top + 12); ctx.quadraticCurveTo((sx + bx) / 2, (top + by) / 2 + sag, bx + ox, by + ox); ctx.stroke(); }
  if (hh < 0.6) { ctx.strokeStyle = 'rgba(30,30,32,0.9)'; ctx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(sx + 3, top + 30 + i * 2, 6 + i, 3, 0.3, 0, TAU); ctx.stroke(); } ctx.lineWidth = 1; }
}
function subwaySign(o) { // v1.50.8 깨끗한 흰 판 → 폐허에 맞게: 어두운 판 + 위쪽 노선 색 띠 · 기울어짐 · 녹·때 · 바랜 글씨 · 전기는 대부분 끊김 (새것 같아 AI 티 나던 것)
  const S = Iso.sx, Y = Iso.sy, px = S(o.x + 30, o.y - 18), py = Y(o.x + 30, o.y - 18), h = hash2(Math.floor(o.x), Math.floor(o.y));
  ctx.fillStyle = '#25272b'; ctx.fillRect(px - 2, py - 72, 4, 72); ctx.fillStyle = 'rgba(120,70,40,0.5)'; ctx.fillRect(px - 2, py - 30, 4, 12); // 기둥 + 녹
  ctx.save(); ctx.translate(px, py - 82); ctx.rotate((h - 0.5) * 0.16);
  const lines = [[o.line, o.color]].concat(o.line2 ? [[o.line2, o.color2]] : []), w = 34, ht = 18;
  ctx.fillStyle = '#16181b'; ctx.fillRect(-w / 2 - 1, -ht / 2 - 1, w + 2, ht + 2);
  ctx.fillStyle = '#3b4048'; ctx.fillRect(-w / 2, -ht / 2, w, ht);
  ctx.globalAlpha = 0.7; ctx.fillStyle = lines[0][1]; ctx.fillRect(-w / 2, -ht / 2, w, 3); ctx.globalAlpha = 1; // 노선 색 띠
  ctx.fillStyle = 'rgba(110,70,40,0.45)'; ctx.fillRect(-w / 2 + 4 + h * 18, -ht / 2 + 3, 2, ht - 3); ctx.fillRect(-w / 2 + 22 - h * 10, ht / 2 - 5, 7, 3); // 녹 줄 · 때
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w / 2, ht / 2 - 4, w, 4);
  lines.forEach(([ln, col], i) => { const cx = -w / 2 + 6 + i * 8; ctx.fillStyle = '#16181b'; ctx.beginPath(); ctx.arc(cx, 2, 4.6, 0, TAU); ctx.fill(); ctx.globalAlpha = 0.75; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, 2, 3.8, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#e6e0d0'; ctx.font = 'bold 6px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ln, cx, 2.3); });
  ctx.fillStyle = 'rgba(214,206,186,0.82)'; ctx.font = '7px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; signText(ctx, o.name, (o.line2 ? 7 : 4), 2.5);
  ctx.restore();
  if (h > 0.72 && Settings.light && Light.list.length < LIGHT_CAP && Math.sin(G.time * 13 + h * 50) > 0.2) addLight(px, py - 82, 34, 0.3, 'rgba(200,220,240,A)'); // 몇 곳만 깜빡이는 고장 난 불
}

// v2.1.129 모닥불 · 드럼통 · 불타는 차의 불꽃: 소이탄과 같은 불 그림을 두 겹(좌우 반전)으로 겹쳐 천천히 번갈아 일렁이게
function propFlame(sx, by, w, seed) {
  const s = ART.vfx && ART.vfx.fire; if (!s || !s.ready) return false;
  const [rx, ry, rw, rh] = s.rect, t = G.time, k = 0.5 + 0.5 * Math.sin(t * 4.2 + seed);
  ctx.save(); Iso.reset();
  for (let i = 0; i < 2; i++) {
    const ww = w * (1 + 0.05 * Math.sin(t * 5.3 + seed + i * 2)), h = w * rh / rw * (0.92 + 0.1 * Math.sin(t * 7.1 + seed * 1.3 + i * 1.9));
    ctx.save(); ctx.translate(sx, by); if (i) ctx.scale(-1, 1); ctx.globalAlpha = i ? 0.25 + 0.6 * k : 0.95 - 0.35 * k; ctx.drawImage(s.img, rx, ry, rw, rh, -ww / 2, -h, ww, h); ctx.restore();
  }
  ctx.restore(); return true;
}

// 그림 위에 계속 코드로 얹는 것: 불빛 · 불꽃 · 경광등
function cityArtExtras(o, sx, sy) {
  const K = ISO_K, L = Settings.light && Light.list.length < LIGHT_CAP;
  if (o.key === 'ck_pot') { if (!G.paused && Math.random() < 0.05) puffAt(o.x + 4, o.y - 4, '#b9b4aa', 5, 15, 1.3, 0.22, 24); return; } // v2.1.145 가마솥 김
  if (o.type === 'lamp') { const lit = !o.broken || Math.sin(G.time * 17 + o.x) > 0.7; if (lit && L) { const dx = (o.side === 'x' ? -1 : 1) * (propArt('lamp') ? 48 : 22); addLight(sx + dx, sy + 6, 140, 0.75, 'rgba(255,220,150,A)'); if (propArt('lamp')) addLight(sx + dx, sy - 78, 26, 0.9, 'rgba(255,230,170,A)'); } }
  else if (o.type === 'barrel' || o.type === 'campfire') {
    const top = o.type === 'barrel' ? sy - 20 * K : sy - 4;
    propFlame(sx, o.type === 'barrel' ? top + 3 : sy + 3, o.type === 'campfire' ? 30 : 22, o.x * 0.7 + o.y); // v2.1.129 노란 동그라미 4개 → 불꽃 그림
    if (L) addLight(sx, top, o.type === 'campfire' ? 170 : 120, o.type === 'campfire' ? 1 : 0.9, 'rgba(255,140,60,A)');
  } else if (o.type === 'police') {
    const tx = Math.floor(o.x / TILE) * TILE + 16, ty = Math.floor(o.y / TILE) * TILE + 16, blink = Math.sin(G.time * 10 + o.x) > 0, lx = Iso.sx(tx, ty), ly = Iso.sy(tx, ty, 22);
    ctx.fillStyle = blink ? '#ff2a2a' : '#2a6aff'; ctx.fillRect(lx - 3, ly - 3, 6, 3);
    if (L) addLight(lx, ly, 70, 0.6, blink ? 'rgba(255,40,40,A)' : 'rgba(40,100,255,A)');
  } else if (o.type === 'signal') { if (Math.sin(G.time * 3 + o.ph) > 0 && L) addLight(sx - 26, sy - 100 * K, 40, 0.5, 'rgba(255,190,60,A)'); }
  else if (o.type === 'pole') poleWires(o, sx, sy);
  else if (o.type === 'subway') subwaySign(o);
  else if (o.type === 'maptable') { if (L) addLight(sx, sy - 16, 60, 0.6, 'rgba(255,220,150,A)'); }
}

// v1.48.1 버스는 길이 방향으로 5칸 — 화면 가로 띠로 잘라 칸마다 제 깊이로 그림
function drawBusSlice(o, k) {
  const sx = Iso.sx(o.x, o.y), step = ISO_K * TILE * (o.vertical ? -1 : 1), c = sx + (k - 2) * step;
  let a = c - Math.abs(step) / 2, b = c + Math.abs(step) / 2;
  const lo = o.vertical ? 4 : 0, hi = o.vertical ? 0 : 4; // 화면 왼쪽 끝 · 오른쪽 끝 조각
  if (k === lo) a = -1e4; if (k === hi) b = 1e4;
  const see = (o._fade ?? 1) < 0.99, ov = see ? 0 : 0.4; if (see) { if (k !== lo) a = Math.round(a * ZOOM) / ZOOM; if (k !== hi) b = Math.round(b * ZOOM) / ZOOM; } // v2.1.146 비칠 때는 겹치지 않게 (두 번 칠해져 줄이 보임)
  ctx.save(); ctx.beginPath(); ctx.rect(a - ov, -1e4, b - a + ov * 2, 2e4); ctx.clip();
  o._noFx = k !== 4; try { drawCityProp(o); } finally { o._noFx = false; ctx.restore(); }
}
function drawCityProp(o) {
  const sx = Iso.sx(o.x, o.y), sy = Iso.sy(o.x, o.y), K = ISO_K;
  if (o.signOnly) { subwaySign(o); return; } // v2.0.66 벙커(캠프)는 역 안 — 유리 지붕 입구 없이 역 이름 기둥만
  const ak = cityArt(o);
  if (ak && propArt(ak)) { // v1.18 그림
    let px = sx, py = sy;
    if (o.type === 'police') { const tx = Math.floor(o.x / TILE) * TILE + 16, ty = Math.floor(o.y / TILE) * TILE + 16; px = Iso.sx(tx, ty); py = Iso.sy(tx, ty); }
    { const ft = ART.propFit[ak] || { w: 40 }; if (false && !o.noShadow && !ft.ns) { /* v2.1.28 맵 소품 밑 검은 타원 없앰 (그림에 바닥 음영이 이미 있음) */ const r0 = o.type === 'lamp' || o.type === 'signal' ? 9 : o.type === 'pole' ? 7 : ft.w * (ft.sr || 0.4) * (o.k || 1); drawSoftShadow(px, py - (ft.sy ?? r0 * 0.3) * ISO_K, r0 * 0.9); } } // v2.0.64 sr 그림자 크기 · sy 위로 올림 · ns 없음(벽걸이) // v2.0.13 가느다란 기둥은 작은 그림자 (가로등 밑에 큰 검은 타원이 깔리던 것)
    const fw = (ART.propFit[ak] || { w: 40 }).w;
    const fade = o.type === 'tree' ? Behind.alpha(o, px, py, fw * (o.s || 1), fw * (o.s || 1) * 1.6) // v1.46
      : o.type === 'deco' && fw >= 200 ? Behind.big(o, px, py, fw, fw * (/^br_side/.test(o.key) ? 0.95 : 0.6)) : o.type === 'deco' && fw >= 70 ? Behind.alpha(o, px, py, fw, fw * 1.2) // v1.58 큰 소품(회전목마·탱크 등) 뒤도 반투명
      : o.type === 'bus' || o.type === 'car' || o.type === 'police' ? Behind.vehicle(o, ak, px, py) : 1; // v1.47.1 버스·차 뒤에 사람·적이 있으면 반투명
    ctx.globalAlpha = o._fade = fade;
    drawPropArt(ak, px, py, o.type === 'deco' ? !!o.flip : o.type === 'bus' || o.type === 'police' || o.type === 'car' ? !!o.vertical : o.type === 'bench' || o.type === 'busstop' || o.type === 'lamp' ? o.side === 'x' : o.type === 'tree' || o.type === 'crates' ? hash2(Math.floor(o.x), Math.floor(o.y)) < 0.5 : false, o.type === 'tree' ? (o.s || 1) : (o.k || 1), o.type === 'car' && !o.burnt ? CAR_TONES[Math.floor((o.h || 0) * 131) % CAR_TONES.length] : o.type === 'bus' ? ['', 'brightness(0.86) saturate(0.7) sepia(0.12)'][Math.floor(o.x / TILE) % 2] : ''); // v2.1.93 차마다 밝기 · 채도 조금씩 · v2.0 o.k = 소품 크기 배율 (한강 아치 길이)
    ctx.globalAlpha = 1;
    if (o.type === 'car' && o.burnt) burnFx(o.tx, o.ty);
    if (o._noFx) return;
    if (o.type === 'bus' && o.burnt) burnFx(Math.floor(o.x / TILE), Math.floor(o.y / TILE));
    cityArtExtras(o, sx, sy);
    return;
  }
  if (o.type === 'deco') return; // 장식은 그림이 있을 때만
  switch (o.type) {
    case 'lamp': { // v1.11 받침대 + 굵은 기둥 + 등갓
      const top = sy - 118 * K, dx = o.side === 'x' ? -22 : 22; // v1.21 실제 스케일 ≈ 6m
      ctx.fillStyle = '#1e2024'; ctx.beginPath(); ctx.ellipse(sx, sy, 5, 2.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2a2c30'; ctx.fillRect(sx - 3, top, 6, sy - top); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(sx - 3, top, 1.5, sy - top);
      ctx.strokeStyle = '#2a2c30'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx, top + 2); ctx.quadraticCurveTo(sx + dx * 0.5, top - 6, sx + dx, top + 1); ctx.stroke(); ctx.lineWidth = 1;
      const lit = !o.broken || Math.sin(G.time * 17 + o.x) > 0.7;
      ctx.fillStyle = '#1a1c20'; ctx.beginPath(); ctx.moveTo(sx + dx - 7, top + 1); ctx.lineTo(sx + dx + 7, top + 1); ctx.lineTo(sx + dx + 4, top + 5); ctx.lineTo(sx + dx - 4, top + 5); ctx.fill();
      ctx.fillStyle = lit ? '#ffe9b0' : '#3a3a3a'; ctx.beginPath(); ctx.ellipse(sx + dx, top + 5, 4, 1.6, 0, 0, TAU); ctx.fill();
      if (lit && Settings.light && Light.list.length < LIGHT_CAP) addLight(sx + dx, sy + 6, 140, 0.75, 'rgba(255,220,150,A)');
      break;
    }
    case 'tree': { // v1.11 굵어지는 줄기 + 명암 있는 잎 덩어리 / 죽은 나무는 갈라진 가지
      const s = (o.s || 1) * 1.5; // v1.21 실제 스케일 (가로수 ≈ 5~7m)
      ctx.fillStyle = '#3a2a1e'; ctx.beginPath(); ctx.moveTo(sx - 3 * s, sy); ctx.lineTo(sx - 1.2 * s, sy - 26 * s); ctx.lineTo(sx + 1.2 * s, sy - 26 * s); ctx.lineTo(sx + 3 * s, sy); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(sx, sy - 24 * s, 1.5 * s, 24 * s);
      if (o.dead) {
        ctx.strokeStyle = '#3a2a1e';
        const br = (x, y, a, l, d) => { if (d > 2) return; const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l; ctx.lineWidth = (3 - d) * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke(); br(ex, ey, a - 0.45, l * 0.6, d + 1); br(ex, ey, a + 0.4, l * 0.55, d + 1); };
        br(sx, sy - 22 * s, -Math.PI / 2 - 0.5, 12 * s, 0); br(sx, sy - 24 * s, -Math.PI / 2 + 0.45, 11 * s, 0);
      } else {
        for (const [ox, oy, r, c] of [[-8, -30, 11, '#1a331b'], [8, -31, 10, '#1e3a20'], [0, -38, 12, '#244527'], [-5, -44, 9, '#2c5232'], [6, -42, 8, '#2f5a35']]) {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(sx + ox * s, sy + oy * s, r * s, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = 'rgba(140,200,120,0.18)'; ctx.beginPath(); ctx.arc(sx - 4 * s, sy - 46 * s, 5 * s, 0, TAU); ctx.fill(); // 빛 받는 쪽
      }
      ctx.lineWidth = 1;
      break;
    }
    case 'trash': // v1.11 묶은 쓰레기봉투 + 흩어진 종이
      for (let i = 0; i < o.n; i++) {
        const bx = sx + (i - 1) * 7, by = sy - 4 - (i % 2) * 2;
        ctx.fillStyle = i % 2 ? '#1a1a1c' : '#26262a'; ctx.beginPath(); ctx.ellipse(bx, by, 7, 5.5, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.ellipse(bx - 2, by - 2, 3, 2, -0.4, 0, TAU); ctx.fill();
        ctx.fillStyle = i % 2 ? '#26262a' : '#1a1a1c'; ctx.beginPath(); ctx.moveTo(bx - 2, by - 5); ctx.lineTo(bx + 2, by - 5); ctx.lineTo(bx, by - 8); ctx.fill();
      }
      ctx.fillStyle = 'rgba(200,195,180,0.5)'; ctx.fillRect(sx + 10, sy - 1, 5, 3); ctx.fillRect(sx - 14, sy + 2, 4, 2.5);
      break;
    case 'cone': // v1.11 받침 + 줄무늬
      ctx.fillStyle = '#b04a18'; ctx.beginPath(); ctx.moveTo(sx - 7, sy); ctx.lineTo(sx, sy - 3.5); ctx.lineTo(sx + 7, sy); ctx.lineTo(sx, sy + 3.5); ctx.fill();
      ctx.fillStyle = '#e06020'; ctx.beginPath(); ctx.moveTo(sx, sy - 15); ctx.lineTo(sx - 4.5, sy - 1); ctx.lineTo(sx + 4.5, sy - 1); ctx.fill();
      ctx.fillStyle = '#eee'; ctx.fillRect(sx - 2.8, sy - 9, 5.6, 2); ctx.fillRect(sx - 3.8, sy - 5, 7.6, 1.5);
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.moveTo(sx, sy - 15); ctx.lineTo(sx + 4.5, sy - 1); ctx.lineTo(sx + 1, sy - 1); ctx.fill();
      break;
    case 'barrel': { // v1.11 원통 드럼통 (테두리 · 녹) + 불
      const r = 8, hh = 20 * K, top = sy - hh;
      ctx.fillStyle = '#4a2a1a'; ctx.fillRect(sx - r, top, r * 2, hh); ctx.beginPath(); ctx.ellipse(sx, sy, r, r / 2, 0, 0, Math.PI); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(sx + r * 0.3, top, r * 0.7, hh);
      ctx.strokeStyle = '#2a1810'; ctx.lineWidth = 1.2; for (const k of [0.3, 0.7]) { ctx.beginPath(); ctx.ellipse(sx, top + hh * k, r, r / 2, 0, 0, Math.PI); ctx.stroke(); } ctx.lineWidth = 1;
      ctx.fillStyle = '#7a4a2a'; ctx.fillRect(sx - r + 2, top + hh * 0.45, 3, 4); // 녹
      ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.ellipse(sx, top, r, r / 2, 0, 0, TAU); ctx.fill();
      propFlame(sx, o.type === 'barrel' ? top + 3 : sy + 3, o.type === 'campfire' ? 30 : 22, o.x * 0.7 + o.y); // v2.1.129 노란 동그라미 4개 → 불꽃 그림
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, top, 120, 0.9, 'rgba(255,140,60,A)');
      break;
    }
    case 'signal': { // v1.11 신호등: 기둥 + 길 쪽으로 뻗은 팔 + 깜빡이는 노란불(고장)
      const top = sy - 112 * K; // v1.21 ≈ 5.5m
      ctx.fillStyle = '#26282c'; ctx.fillRect(sx - 2.5, top, 5, sy - top);
      ctx.strokeStyle = '#26282c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx, top + 3); ctx.lineTo(sx - 30, top + 15); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = '#16181b'; ctx.fillRect(sx - 34, top + 9, 16, 7);
      const on = Math.sin(G.time * 3 + o.ph) > 0;
      ctx.fillStyle = '#3a1010'; ctx.beginPath(); ctx.arc(sx - 30, top + 12.5, 2, 0, TAU); ctx.fill();
      ctx.fillStyle = on ? '#ffc23a' : '#3a2e10'; ctx.beginPath(); ctx.arc(sx - 26, top + 12.5, 2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#10301a'; ctx.beginPath(); ctx.arc(sx - 22, top + 12.5, 2, 0, TAU); ctx.fill();
      if (on && Settings.light && Light.list.length < LIGHT_CAP) addLight(sx - 26, top + 12, 40, 0.5, 'rgba(255,190,60,A)');
      break;
    }
    case 'bench': { // v1.11 벤치 (나무 판 + 쇠다리)
      const [L, Wd] = o.side === 'x' ? [3, 11] : [11, 3];
      for (const k of [-1, 1]) { const lx = o.side === 'x' ? o.x : o.x + k * 8, ly = o.side === 'x' ? o.y + k * 8 : o.y; drawBox(lx - 1, ly - 1, lx + 1, ly + 1, 8, '#222', '#151515', '#1a1a1a', 0, 0, 0); }
      drawBox(o.x - L - 1, o.y - Wd - 1, o.x + L + 1, o.y + Wd + 1, 10, '#6a4a2e', '#4a321e', '#5a3e26', 8, 8, 0);
      const bx = o.side === 'x' ? o.x - L - 1 : o.x, by = o.side === 'x' ? o.y : o.y - Wd - 1; // 등받이
      drawBox(o.side === 'x' ? bx - 1 : o.x - L - 1, o.side === 'x' ? o.y - Wd - 1 : by - 1, o.side === 'x' ? bx + 1 : o.x + L + 1, o.side === 'x' ? o.y + Wd + 1 : by + 1, 18, '#5a3e26', '#3e2a18', '#4a3420', 10, 10, 0);
      break;
    }
    case 'hydrant': // v1.11 소화전
      ctx.fillStyle = '#9a1e1e'; ctx.fillRect(sx - 3.5, sy - 13, 7, 13); ctx.fillStyle = '#c42828'; ctx.beginPath(); ctx.ellipse(sx, sy - 13, 3.5, 2.2, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#7a1414'; ctx.fillRect(sx - 6, sy - 9, 12, 3); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(sx + 1, sy - 13, 2.5, 13);
      break;
    case 'paper': // v1.11 바람에 흩날린 신문지
      for (let i = 0; i < 3; i++) { const a = o.s * 40 + i * 2.1, px = sx + Math.cos(a) * 10, py = sy + Math.sin(a) * 4; ctx.fillStyle = i % 2 ? 'rgba(200,195,175,0.6)' : 'rgba(170,165,150,0.55)'; ctx.beginPath(); ctx.moveTo(px - 4, py); ctx.lineTo(px, py - 2); ctx.lineTo(px + 4, py); ctx.lineTo(px, py + 2); ctx.fill(); }
      break;
    case 'bus': { // v1.11 바퀴 · 창문 칸 · 문 · 지붕 냉방기 · 행선지 표시
      const L = 80, Wd = 20, Z = 64, k = 1.6, /* v1.21 실제 스케일 ≈ 8m × 2m × 3.2m */ cols = o.burnt ? ['#2a2420', '#1a1614', '#221d1a'] : o.color ? ['#3a6aa8', '#244a7a', '#2e5a92'] : ['#4a9a52', '#2f6a36', '#3c8244'];
      const [x0, y0, x1, y1] = o.vertical ? [o.x - Wd, o.y - L, o.x + Wd, o.y + L] : [o.x - L, o.y - Wd, o.x + L, o.y + Wd];
      const S = Iso.sx, Y = Iso.sy;
      for (const a of [-L + 14, L - 26]) for (const b of [-Wd, Wd - 6]) { const r = o.vertical ? [o.x + b, o.y + a, o.x + b + 6, o.y + a + 10] : [o.x + a, o.y + b, o.x + a + 10, o.y + b + 6]; drawBox(r[0], r[1], r[2], r[3], 12, '#111', '#0a0a0a', '#0e0e0e', 0, 0, 0); }
      drawBox(x0, y0, x1, y1, Z, cols[0], cols[1], cols[2], 8, 8, 0);
      // 옆면 (화면에 보이는 긴 면) 창문 칸 · 문
      const side = (u0, u1, z0, z1, c) => o.vertical ? poly([S(x1, lerp(y0, y1, u0)), Y(x1, lerp(y0, y1, u0), z0), S(x1, lerp(y0, y1, u1)), Y(x1, lerp(y0, y1, u1), z0), S(x1, lerp(y0, y1, u1)), Y(x1, lerp(y0, y1, u1), z1), S(x1, lerp(y0, y1, u0)), Y(x1, lerp(y0, y1, u0), z1)], c)
        : poly([S(lerp(x0, x1, u0), y1), Y(lerp(x0, x1, u0), y1, z0), S(lerp(x0, x1, u1), y1), Y(lerp(x0, x1, u1), y1, z0), S(lerp(x0, x1, u1), y1), Y(lerp(x0, x1, u1), y1, z1), S(lerp(x0, x1, u0), y1), Y(lerp(x0, x1, u0), y1, z1)], c);
      for (let i = 0; i < 8; i++) { const u0 = 0.05 + i * 0.105, broken = !o.burnt && hash2(o.x + i, o.y) < 0.25; side(u0, u0 + 0.085, 34, 54, o.burnt ? '#0a0a0a' : broken ? '#0e1218' : '#1b2430'); if (!o.burnt && !broken) side(u0, u0 + 0.03, 48, 54, 'rgba(160,190,220,0.18)'); }
      side(0.9, 0.97, 10, 54, o.burnt ? '#0d0c0b' : '#151a20'); // 문
      if (!o.burnt) side(0.02, 0.98, 22, 25, 'rgba(255,255,255,0.15)'); // 띠
      const rt = o.vertical ? [o.x - 10, o.y - 20, o.x + 10, o.y + 20] : [o.x - 20, o.y - 10, o.x + 20, o.y + 10];
      drawBox(rt[0], rt[1], rt[2], rt[3], Z + 7, '#8a8e94', '#55585c', '#6a6e72', Z, Z, 0); // 지붕 냉방기
      if (!o.burnt) { // 앞쪽 행선지 표시
        const fz = 54, fe = o.vertical ? y1 : x1;
        if (o.vertical) poly([S(x0 + 4, fe), Y(x0 + 4, fe, fz), S(x1 - 4, fe), Y(x1 - 4, fe, fz), S(x1 - 4, fe), Y(x1 - 4, fe, fz + 6), S(x0 + 4, fe), Y(x0 + 4, fe, fz + 6)], '#d88a1a');
        else poly([S(fe, y0 + 4), Y(fe, y0 + 4, fz), S(fe, y1 - 4), Y(fe, y1 - 4, fz), S(fe, y1 - 4), Y(fe, y1 - 4, fz + 6), S(fe, y0 + 4), Y(fe, y0 + 4, fz + 6)], '#d88a1a');
      }
      if (o.burnt) { burnFx(Math.floor(o.x / TILE), Math.floor(o.y / TILE)); }
      break;
    }
    case 'facility': drawFacility(o); break; // v1.13
    case 'pole': { // v1.21 전봇대 + 변압기 + 늘어진 전선 (서울 골목)
      const top = sy - 128 * K, S = Iso.sx, Y = Iso.sy;
      ctx.fillStyle = '#5a5650'; ctx.fillRect(sx - 3, top, 6, sy - top); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(sx - 3, top, 2, sy - top);
      ctx.fillStyle = '#3a3836'; ctx.fillRect(sx - 14, top + 8, 28, 3); ctx.fillRect(sx - 10, top + 18, 20, 2.5);
      if (o.tf) { ctx.fillStyle = '#6a6e74'; ctx.fillRect(sx + 3, top + 26, 9, 14); ctx.fillStyle = '#4a4e54'; ctx.fillRect(sx + 3, top + 26, 9, 3); }
      ctx.fillStyle = '#c8b030'; ctx.fillRect(sx - 3, sy - 26, 6, 10); // 노란 표시띠
      poleWires(o, sx, sy);
      break;
    }
    case 'busstop': { // v1.21 버스 정류장: 지붕 · 뒤 유리판 · 노선 표지판
      const [L, Wd] = o.side === 'x' ? [6, 24] : [24, 6], S = Iso.sx, Y = Iso.sy;
      for (const [px, py] of [[o.x - L, o.y - Wd], [o.x + L, o.y + Wd], [o.x - L, o.y + Wd], [o.x + L, o.y - Wd]]) drawBox(px - 1, py - 1, px + 1, py + 1, 50, '#3a3e44', '#2a2e34', '#32363c', 0, 0, 0);
      if (o.side === 'x') poly([S(o.x - L, o.y - Wd), Y(o.x - L, o.y - Wd, 8), S(o.x - L, o.y + Wd), Y(o.x - L, o.y + Wd, 8), S(o.x - L, o.y + Wd), Y(o.x - L, o.y + Wd, 46), S(o.x - L, o.y - Wd), Y(o.x - L, o.y - Wd, 46)], 'rgba(140,180,200,0.25)');
      else poly([S(o.x - L, o.y - Wd), Y(o.x - L, o.y - Wd, 8), S(o.x + L, o.y - Wd), Y(o.x + L, o.y - Wd, 8), S(o.x + L, o.y - Wd), Y(o.x + L, o.y - Wd, 46), S(o.x - L, o.y - Wd), Y(o.x - L, o.y - Wd, 46)], 'rgba(140,180,200,0.25)');
      drawBox(o.x - L - 3, o.y - Wd - 3, o.x + L + 3, o.y + Wd + 3, 54, '#2a6a4a', '#1a4a32', '#22583e', 50, 50, 0);
      const px = S(o.x + (o.side === 'x' ? L + 8 : -Wd), o.y + (o.side === 'x' ? -Wd : L + 8)), py = Y(o.x + (o.side === 'x' ? L + 8 : -Wd), o.y + (o.side === 'x' ? -Wd : L + 8));
      ctx.fillStyle = '#3a3e44'; ctx.fillRect(px - 1.5, py - 70, 3, 70);
      ctx.fillStyle = '#1f6fbf'; ctx.fillRect(px - 9, py - 78, 18, 14); ctx.fillStyle = '#fff'; ctx.font = 'bold 7px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; signText(ctx, '정류장', px, py - 74); ctx.fillText(String(o.n), px, py - 67);
      break;
    }
    case 'pocha': { // v1.21 포장마차: 주황 천막 + 플라스틱 의자 (버려진)
      const S = Iso.sx, Y = Iso.sy, c = o.c ? ['#d86a2a', '#a04a1a', '#bc5a22'] : ['#c83a3a', '#902828', '#ac3030'];
      drawBox(o.x - 18, o.y - 12, o.x + 18, o.y + 12, 22, '#5a4a3a', '#3a2e22', '#4a3c2e', 0, 0, 0); // 조리대
      poly([S(o.x - 24, o.y - 18), Y(o.x - 24, o.y - 18, 52), S(o.x + 24, o.y - 18), Y(o.x + 24, o.y - 18, 52), S(o.x + 24, o.y + 18), Y(o.x + 24, o.y + 18, 40), S(o.x - 24, o.y + 18), Y(o.x - 24, o.y + 18, 40)], c[0]);
      poly([S(o.x - 24, o.y + 18), Y(o.x - 24, o.y + 18, 40), S(o.x + 24, o.y + 18), Y(o.x + 24, o.y + 18, 40), S(o.x + 24, o.y + 18), Y(o.x + 24, o.y + 18, 30), S(o.x - 24, o.y + 18), Y(o.x - 24, o.y + 18, 30)], c[1]);
      for (const [dx, dy] of [[-26, 24], [-10, 28], [14, 26]]) { ctx.fillStyle = dx > 0 ? '#3a7ac8' : '#c8402a'; const qx = S(o.x + dx, o.y + dy), qy = Y(o.x + dx, o.y + dy); ctx.fillRect(qx - 3, qy - 8, 6, 2); ctx.fillRect(qx - 2.5, qy - 6, 1.2, 6); ctx.fillRect(qx + 1.3, qy - 6, 1.2, 6); }
      break;
    }
    case 'scooter': { // v1.21 배달 오토바이 + 배달통 (쓰러져 있거나 서 있음)
      const a = o.a % TAU, cx = Math.cos(a) * 12, cy = Math.sin(a) * 12, S = Iso.sx, Y = Iso.sy;
      ctx.strokeStyle = '#1a1a1c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(S(o.x - cx, o.y - cy), Y(o.x - cx, o.y - cy, 5)); ctx.lineTo(S(o.x + cx, o.y + cy), Y(o.x + cx, o.y + cy, 5)); ctx.stroke(); ctx.lineWidth = 1;
      drawBox(o.x - 5, o.y - 5, o.x + 5, o.y + 5, 16, '#c83a2a', '#8a2418', '#a82e20', 4, 4, 0);
      drawBox(o.x - cx * 0.8 - 6, o.y - cy * 0.8 - 6, o.x - cx * 0.8 + 6, o.y - cy * 0.8 + 6, 28, '#e8e2d0', '#a8a290', '#c8c2b0', 14, 14, 0); // 배달통
      break;
    }
    case 'subway': { // v1.21 지하철 입구: 유리 지붕 계단 입구 + 노선 번호 기둥 (역 이름)
      const S = Iso.sx, Y = Iso.sy;
      drawBox(o.x - 26, o.y - 14, o.x + 26, o.y + 14, 10, '#4a4e54', '#2e3236', '#3a3e44', 0, 0, 0);
      poly([S(o.x - 18, o.y + 14), Y(o.x - 18, o.y + 14, 0), S(o.x + 18, o.y + 14), Y(o.x + 18, o.y + 14, 0), S(o.x + 18, o.y + 14), Y(o.x + 18, o.y + 14, 8), S(o.x - 18, o.y + 14), Y(o.x - 18, o.y + 14, 8)], '#0a0b0e'); // 계단 입구
      for (let i = 0; i < 3; i++) poly([S(o.x - 16, o.y + 10 - i * 6), Y(o.x - 16, o.y + 10 - i * 6, 2 - i * 3), S(o.x + 16, o.y + 10 - i * 6), Y(o.x + 16, o.y + 10 - i * 6, 2 - i * 3), S(o.x + 16, o.y + 8 - i * 6), Y(o.x + 16, o.y + 8 - i * 6, 2 - i * 3), S(o.x - 16, o.y + 8 - i * 6), Y(o.x - 16, o.y + 8 - i * 6, 2 - i * 3)], i % 2 ? '#2a2c30' : '#3a3c40');
      drawBox(o.x - 28, o.y - 16, o.x + 28, o.y + 16, 56, 'rgba(160,200,220,0.28)', 'rgba(90,120,140,0.3)', 'rgba(110,140,160,0.3)', 46, 10, 0); // 유리 지붕 + 옆 유리벽 (앞은 트여 계단이 보임)
      for (const dx of [-27, 27]) { const fx = S(o.x + dx, o.y + 15), fy = Y(o.x + dx, o.y + 15, 0); ctx.fillStyle = '#3a4048'; ctx.fillRect(fx - 1.5, fy - 50 * ISO_K, 3, 40 * ISO_K); } // 앞 기둥
      subwaySign(o);
      break;
    }
    case 'campfire': { // 돌 테두리 + 장작 + 불꽃 + 연기
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.fillStyle = i % 2 ? '#5a5650' : '#6a665e'; ctx.beginPath(); ctx.ellipse(sx + Math.cos(a) * 12, sy + Math.sin(a) * 6, 4, 2.5, 0, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 8, sy + 2); ctx.lineTo(sx + 7, sy - 3); ctx.moveTo(sx - 7, sy - 3); ctx.lineTo(sx + 8, sy + 2); ctx.stroke(); ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) { const k = (G.time * 1.8 + i / 5) % 1; ctx.fillStyle = `rgba(255,${100 + i * 30},30,${0.9 * (1 - k)})`; ctx.beginPath(); ctx.arc(sx + Math.sin(G.time * 6 + i * 2) * 3, sy - 2 - k * 20, 5 * (1 - k) + 1.5, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 3; i++) { const k = (G.time * 0.4 + i / 3) % 1; ctx.fillStyle = `rgba(90,90,95,${0.25 * (1 - k)})`; ctx.beginPath(); ctx.arc(sx + k * 10 + Math.sin(G.time + i) * 4, sy - 22 - k * 40, 4 + k * 8, 0, TAU); ctx.fill(); }
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, sy - 6, 170 + Math.sin(G.time * 9) * 8, 1, 'rgba(255,150,70,A)');
      break;
    }
    case 'tent': { // 삼각 천막 (의무 천막은 흰색 + 붉은 십자)
      const col = o.medic ? ['#d8d8d0', '#a8a8a0', '#bcbcb4'] : [['#4a5a3a', '#2e3a24', '#3c4a30'], ['#5a4a32', '#3a2e1e', '#4a3c28'], ['#3a4a5a', '#24303c', '#2e3c4a']][o.color || 0];
      const L = 30, Wd = 22, Hh = 34, S = Iso.sx, Y = Iso.sy;
      const A = [o.x - L, o.y - Wd], B = [o.x + L, o.y - Wd], Cc = [o.x + L, o.y + Wd], D = [o.x - L, o.y + Wd], R0 = [o.x - L, o.y], R1 = [o.x + L, o.y];
      poly([S(...A), Y(...A, 0), S(...B), Y(...B, 0), S(...R1), Y(...R1, Hh), S(...R0), Y(...R0, Hh)], col[2]);  // 뒷면
      poly([S(...D), Y(...D, 0), S(...Cc), Y(...Cc, 0), S(...R1), Y(...R1, Hh), S(...R0), Y(...R0, Hh)], col[0]); // 앞면
      poly([S(...B), Y(...B, 0), S(...Cc), Y(...Cc, 0), S(...R1), Y(...R1, Hh)], col[1]);                         // 옆 삼각
      poly([S(o.x + L, o.y - 7), Y(o.x + L, o.y - 7, 0), S(o.x + L, o.y + 7), Y(o.x + L, o.y + 7, 0), S(o.x + L, o.y), Y(o.x + L, o.y, 20)], '#141210'); // 입구
      if (o.medic) { const mx = S(o.x, o.y + Wd * 0.5), my = Y(o.x, o.y + Wd * 0.5, Hh * 0.5); ctx.fillStyle = '#c82828'; ctx.fillRect(mx - 7, my - 2.5, 14, 5); ctx.fillRect(mx - 2.5, my - 7, 5, 14); }
      break;
    }
    case 'crates': // 나무 상자 더미
      for (let i = 0; i < o.n; i++) {
        const ox = (i % 2) * 18 - 9, oy = Math.floor(i / 2) * 16 - 8, z = i >= 2 && o.n === 3 ? 0 : 0, hh = 14 + (i % 2) * 4;
        drawBox(o.x + ox - 8, o.y + oy - 8, o.x + ox + 8, o.y + oy + 8, z + hh, '#8a6a3e', '#5a4224', '#6e5230', z, z, 0);
        ctx.strokeStyle = 'rgba(40,26,12,0.6)'; ctx.beginPath(); ctx.moveTo(Iso.sx(o.x + ox - 8, o.y + oy + 8), Iso.sy(o.x + ox - 8, o.y + oy + 8, z + hh / 2)); ctx.lineTo(Iso.sx(o.x + ox + 8, o.y + oy + 8), Iso.sy(o.x + ox + 8, o.y + oy + 8, z + hh / 2)); ctx.stroke();
      }
      if (o.n >= 3) drawBox(o.x - 6, o.y - 6, o.x + 6, o.y + 6, 30, '#2e4a2e', '#1c2e1c', '#243a24', 18, 18, 0); // 위에 군용 상자
      break;
    case 'bench': // 정비 작업대: 철판 + 공구 + 바이스
      drawBox(o.x - 22, o.y - 10, o.x + 22, o.y + 10, 18, '#5a5e64', '#34373c', '#44484e', 0, 0, 0);
      ctx.fillStyle = '#c84a2a'; ctx.fillRect(Iso.sx(o.x - 8, o.y) - 5, Iso.sy(o.x - 8, o.y, 18) - 2, 10, 3);
      ctx.fillStyle = '#9a9aa2'; ctx.fillRect(Iso.sx(o.x + 10, o.y) - 2, Iso.sy(o.x + 10, o.y, 18) - 8, 4, 8);
      if (Math.sin(G.time * 2) > 0.85) { burstSpark(sx + 6, Iso.sy(o.x + 10, o.y, 22)); }
      break;
    case 'maptable': { // 작전 탁자: 지도 + 등
      drawBox(o.x - 18, o.y - 14, o.x + 18, o.y + 14, 16, '#6a5238', '#3e2e1c', '#523e28', 0, 0, 0);
      const S = Iso.sx, Y = Iso.sy;
      poly([S(o.x - 13, o.y - 10), Y(o.x - 13, o.y - 10, 16.5), S(o.x + 13, o.y - 10), Y(o.x + 13, o.y - 10, 16.5), S(o.x + 13, o.y + 10), Y(o.x + 13, o.y + 10, 16.5), S(o.x - 13, o.y + 10), Y(o.x - 13, o.y + 10, 16.5)], '#c8b88a');
      ctx.strokeStyle = '#c83a2a'; ctx.beginPath(); ctx.moveTo(S(o.x - 8, o.y), Y(o.x - 8, o.y, 17)); ctx.lineTo(S(o.x + 6, o.y + 4), Y(o.x + 6, o.y + 4, 17)); ctx.stroke();
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, Y(o.x, o.y, 20), 60, 0.6, 'rgba(255,220,150,A)');
      break;
    }
    case 'radio': { // 무전 안테나 + 장비 상자
      drawBox(o.x - 10, o.y - 8, o.x + 10, o.y + 8, 16, '#3a4a3a', '#222c22', '#2c382c', 0, 0, 0);
      const ax = Iso.sx(o.x + 4, o.y), ay = Iso.sy(o.x + 4, o.y, 16);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay - 60); ctx.stroke(); ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(120,120,120,0.5)'; ctx.beginPath(); ctx.moveTo(ax, ay - 60); ctx.lineTo(ax - 20, ay + 10); ctx.moveTo(ax, ay - 60); ctx.lineTo(ax + 18, ay + 14); ctx.stroke();
      const on = Math.sin(G.time * 4) > 0; ctx.fillStyle = on ? '#40ff70' : '#1a4a24'; ctx.fillRect(Iso.sx(o.x - 4, o.y + 8) - 2, Iso.sy(o.x - 4, o.y + 8, 10) - 2, 4, 3);
      if (Math.sin(G.time * 2.5) > 0.5) { ctx.fillStyle = '#ff3030'; ctx.fillRect(ax - 1.5, ay - 62, 3, 3); }
      break;
    }
    case 'generator': { // 발전기 (덜덜 떨림) + 전선
      const j = Math.sin(G.time * 40) * 0.5;
      drawBox(o.x - 14 + j, o.y - 10, o.x + 14 + j, o.y + 10, 18, '#8a7a2a', '#5a4e18', '#6e6020', 0, 0, 0);
      drawBox(o.x - 4 + j, o.y - 4, o.x + 4 + j, o.y + 4, 24, '#333', '#222', '#2a2a2a', 18, 18, 0);
      if ((G.time * 3) % 1 < 0.5) { ctx.fillStyle = 'rgba(80,80,80,0.3)'; ctx.beginPath(); ctx.arc(Iso.sx(o.x, o.y) + 2, Iso.sy(o.x, o.y, 30) - (G.time * 20 % 10), 4, 0, TAU); ctx.fill(); }
      break;
    }
    case 'car': { // v1.21 2칸 승용차 · 경찰차 (실제 스케일 ≈ 3.4m × 1.6m × 1.5m)
      const cols = [['#7b4a32', '#4b2a1a', '#5f3824'], ['#56626e', '#333b44', '#454f5a'], ['#6d6a44', '#43412a', '#575536'], ['#44566a', '#28323e', '#364556'], ['#8a8a86', '#555552', '#6e6e6a'], ['#6a2a2a', '#401818', '#552020']];
      const c = o.burnt ? ['#2a2624', '#171514', '#201d1b'] : o.police ? ['#e8e8ec', '#9a9aa2', '#b8b8c0'] : cols[Math.floor(o.h * cols.length)];
      const L = o.len === 2 ? 30 : 15;
      drawCarShape(o.x, o.y, o.vertical, c, o.h, { burnt: o.burnt, L, W: 13, k: 1.45, roof: o.police ? '#e8e8ec' : undefined });
      if (o.police && !o.burnt) {
        const blink = Math.sin(G.time * 10 + o.x) > 0, lx = sx, ly = Iso.sy(o.x, o.y, 30 * 1.0);
        ctx.fillStyle = '#222'; ctx.fillRect(lx - 8, ly - 1, 16, 3);
        ctx.fillStyle = blink ? '#ff2a2a' : '#3a0a0a'; ctx.fillRect(lx - 7, ly - 3, 6, 3);
        ctx.fillStyle = blink ? '#1a1a3a' : '#2a6aff'; ctx.fillRect(lx + 1, ly - 3, 6, 3);
        if (Settings.light && Light.list.length < LIGHT_CAP) addLight(lx, ly, 80, 0.6, blink ? 'rgba(255,40,40,A)' : 'rgba(40,100,255,A)');
      }
      if (o.burnt) burnFx(o.tx, o.ty);
      break;
    }
    case 'police': { // v1.11 흰 차체 + 검은 보닛 + 경광등
      const tx = Math.floor(o.x / TILE) * TILE + 16, ty = Math.floor(o.y / TILE) * TILE + 16;
      drawCarShape(tx, ty, o.vertical, ['#e8e8ec', '#9a9aa2', '#b8b8c0'], hash2(tx, ty), { roof: '#e8e8ec' });
      const blink = Math.sin(G.time * 10 + o.x) > 0, ly = Iso.sy(tx, ty, 20), lx = Iso.sx(tx, ty);
      ctx.fillStyle = '#222'; ctx.fillRect(lx - 7, ly - 1, 14, 3);
      ctx.fillStyle = blink ? '#ff2a2a' : '#3a0a0a'; ctx.fillRect(lx - 6, ly - 3, 5, 3);
      ctx.fillStyle = blink ? '#1a1a3a' : '#2a6aff'; ctx.fillRect(lx + 1, ly - 3, 5, 3);
      ctx.fillStyle = '#1a2a6a'; ctx.fillRect(Iso.sx(tx + (o.vertical ? 8 : 0), ty + (o.vertical ? 0 : 8)) - 4, Iso.sy(tx + (o.vertical ? 8 : 0), ty + (o.vertical ? 0 : 8), 8) - 1.5, 8, 2); // 옆 줄무늬
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(lx, ly, 70, 0.6, blink ? 'rgba(255,40,40,A)' : 'rgba(40,100,255,A)');
      break;
    }
  }
}

// 재 날림 (화면 좌표): 지역마다 색이 다름, 여의도는 초록빛 방사능 먼지
const Ash = {
  list: [],
  draw() {
    if (!Settings.light) return;
    const n = 70;
    while (this.list.length < n) this.list.push({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.04, s: 1 + Math.random() * 1.6, ph: Math.random() * 6 });
    const z = G.zone; ctx.fillStyle = z === 4 ? 'rgb(150,255,120)' : z === 0 ? 'rgb(200,200,210)' : 'rgb(190,180,170)'; // v2.1.31 색은 한 번만 · 투명도는 globalAlpha
    for (const a of this.list) {
      const y = ((a.y + G.time * a.v) % 1 + 1) % 1, x = ((a.x + Math.sin(G.time * 0.6 + a.ph) * 0.015 - G.time * 0.008) % 1 + 1) % 1;
      ctx.globalAlpha = 0.25 + Math.sin(G.time * 2 + a.ph) * 0.12;
      ctx.fillRect(x * VW, y * VH, a.s, a.s);
    }
    ctx.globalAlpha = 1;
  },
};
