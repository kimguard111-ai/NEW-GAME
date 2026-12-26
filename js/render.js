// 2.5D 쿼터뷰(아이소메트릭) 렌더러
// 월드 좌표 (x, y, 높이 z) → 화면: sx = (x - y)·K, sy = (x + y)·K/2 - z·K
const ISO_K = 0.9;
// 카메라 확대 (v0.11): 월드 전체를 ZOOM 배로 그림. VW·VH 는 확대 전 기준의 가상 화면 크기
// 모바일은 화면이 작아 기본값을 화면 높이에 맞춤 (가로 390px 폰 ≈ 0.7)
const ZOOM_MIN = IS_TOUCH ? 1 : 2.4; // v2.1.104 PC 1.8 → 2.4 (너무 작게 보임)
// (예전)  // v2.0.101 너무 멀리 축소하면 한눈에 다 보여 긴장감이 없음 → PC 1.0 → 1.8 · 폰 0.6 → 1.0
// 고해상도 화면(폰) 선명하게: 캔버스를 기기 픽셀 비율로 그림 (모바일 성능을 위해 최대 1.5배, PC는 기존과 같은 1배)
const RES_MAX = IS_TOUCH ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
// v1.93 해상도 단계: 0 높음(RES_MAX) · 1 보통(×0.8) · 2 낮음(×0.67) — 그리는 픽셀 수가 0.64 · 0.45배
// 측정(헤드리스 · CPU 4배 느리게): 프레임 시간의 대부분이 픽셀 채우기 (바닥 · 조명 · 그림) · 게임 계산은 몇 %뿐 → 버벅이면 해상도부터 내리는 게 가장 큼
// 설정 「화면 해상도」 자동이면 출격 중 FpsWatch 가 내리고 (기기에 기억) · 넉넉하면 다시 올려 봄
const RES_STEPS = [1, 0.8, 0.67];
let RES = RES_MAX;
function resLevel() { try { const m = Settings.resMode; if (m !== 'auto') return clamp(+m || 0, 0, 2); return clamp(+localStorage.getItem('seoul2049-reslv') || 0, 0, 2); } catch (e) { return 0; } }
function applyRes() {
  const r = Math.max(0.6, Math.round(RES_MAX * RES_STEPS[resLevel()] * 100) / 100); if (r === RES) return false;
  RES = r; if (typeof resize === 'function') { resize(); GroundCache.clear(); } return true;
}
const partCap = () => [500, 360, 240][resLevel()]; // 입자 상한도 단계에 맞춰
applyRes();
const ZOOM_MAX = IS_TOUCH ? 3 : 3.6; // v2.1.104 PC 기본 3.0 이라 더 당길 여지
// (예전) const ZOOM_MAX = 3; // v2.0.101 2.6 → 3.0 (기본 2.6 에서 더 당길 수 있게) // v1.50.10 최대 확대 2.2 → 2.6
let ZOOM = IS_TOUCH ? clamp(Math.round(Math.min(window.innerWidth, window.innerHeight) / 560 * 1.75 * 10) / 10, 1, 2.1) : 2.6; // v2.0.69 PC 기본 확대 1.9 → 2.5 // v1.50.10 기본 확대 ↑ (PC 1.6 → 1.9 · 모바일 ×1.5 → ×1.75) // v1.45.2 모바일 기본 확대 ×1.15 → ×1.5 (캐릭터가 너무 작게 보이던 것) // v1.21 캐릭터가 작아진 만큼 기본 확대 ↑
try { const z = +localStorage.getItem('seoul2049-zoom'); if (z) ZOOM = clamp(localStorage.getItem('seoul2049-zoom121') ? z : z * 1.15, ZOOM_MIN, ZOOM_MAX); localStorage.setItem('seoul2049-zoom121', '1'); if (IS_TOUCH && z && !localStorage.getItem('seoul2049-zoom1452')) ZOOM = clamp(ZOOM * 1.3, ZOOM_MIN, ZOOM_MAX); localStorage.setItem('seoul2049-zoom1452', '1'); if (z && !localStorage.getItem('seoul2049-zoom1510')) ZOOM = clamp(ZOOM * 1.2, ZOOM_MIN, ZOOM_MAX); localStorage.setItem('seoul2049-zoom1510', '1'); /* v1.50.10 저장된 확대도 한 번 ×1.2 */ } catch (e) { /* 저장 불가 */ } // v1.21 저장된 확대도 한 번 ×1.15
try { if (!IS_TOUCH && !localStorage.getItem('seoul2049-zoom25')) { ZOOM = 2.5; localStorage.setItem('seoul2049-zoom25', '1'); } } catch (e) { /* 저장 불가 */ } // v2.0.69 PC: 새 기본 배율 2.5 로 한 번 맞춤 (이후 사용자가 바꾼 값은 그대로)
try { if (!IS_TOUCH && !localStorage.getItem('seoul2049-zoom26')) { ZOOM = 2.6; localStorage.setItem('seoul2049-zoom26', '1'); localStorage.setItem('seoul2049-zoom', ZOOM); } } catch (e) { /* 저장 불가 */ } // v2.0.101 PC 기본 배율 2.5 → 2.6 (한 번 맞춤 · 이후 바꾼 값은 유지)
if (!IS_TOUCH) ZOOM = 3; // v2.1.104 PC 기본 2.6 → 3.0 · v2.0.110 PC 는 켤 때마다 2.6배로 시작 (게임 중 휠로 바꾼 배율은 그 판에서만)

const Iso = {
  sx: (x, y) => (x - y) * ISO_K - G.cam.x,
  sy: (x, y, z = 0) => (x + y) * ISO_K / 2 - z * ISO_K - G.cam.y,
  // 화면 좌표 → 지면(z) 위 월드 좌표
  toWorld(mx, my, z = 0) {
    const ix = (mx + G.cam.x) / ISO_K, iy = (my + G.cam.y) / ISO_K + z;
    return { x: (ix + 2 * iy) / 2, y: (2 * iy - ix) / 2 };
  },
  // 월드 방향 각도 → 화면상의 단위 방향
  dir(a) {
    const dx = Math.cos(a) - Math.sin(a), dy = (Math.cos(a) + Math.sin(a)) / 2, l = Math.hypot(dx, dy) || 1;
    return { x: dx / l, y: dy / l };
  },
  // 바닥 그리기용 변환 (월드 좌표 그대로 그리면 투영됨)
  groundTransform() { const z = ZOOM * RES; ctx.setTransform(ISO_K * z, ISO_K / 2 * z, -ISO_K * z, ISO_K / 2 * z, -G.cam.x * z, -G.cam.y * z); },
  reset() { ctx.setTransform(ZOOM * RES, 0, 0, ZOOM * RES, 0, 0); },
};

const TILE_COLORS = {
  [T.ROAD]: '#2a2c30', [T.WALK]: '#45464b', [T.RUBBLE]: '#3d3833', [T.GRASS]: '#2c3824',
  [T.CAMP]: '#363c45', [T.CAR]: '#2a2c30', [T.BARRICADE]: '#363c45', [T.BUILDING]: '#1d1d20', [T.LANDMARK]: '#3a3833',
  [T.WALL]: '#2a2420', [T.FLOOR]: '#4a4038', [T.DOOR]: '#4a4038', [T.PROP]: '#4a4038',
  [T.LWALL]: '#060709', [T.LFLOOR]: '#3a3f46', [T.LPROP]: '#3a3f46', [T.WATER]: '#16303e', [T.DEEP]: '#0d2231',
};

// ---------------- 바닥 ----------------
// v1.31.2 바닥 질감 (프롬프트 16번): 있으면 바탕색 대신 그림 — 그림 하나를 4×4칸에 걸쳐 펼침. 차선·횡단보도·풀 포기 같은 코드 디테일은 그 위에 그대로
const GROUND_TEX = { [T.ROAD]: 'gr_road2', [T.CAR]: 'gr_road2' /* v2.1.146 남색 · 회색 조각보 → 한 가지 */, [T.WALK]: ['gr_sidewalk', 'gr_walk2'], [T.GRASS]: ['gr_grass', 'gr_grass2'], [T.RUBBLE]: 'gr_dirt', [T.WATER]: 'gr_water', [T.DEEP]: 'gr_water', [T.CAMP]: ['cp_tile', 'cp_tile', 'cp_tile', 'cp_tile', 'cp_concrete', 'cp_concrete', 'cp_rubber', 'cp_tarp', 'cp_pallet', 'gr_plaza'], [T.BARRICADE]: ['cp_gravel', 'gr_plaza'], /* v1.79 캠프 바닥 (43절) */ [T.LANDMARK]: 'gr_dirt' };
// v2.0.89 쉘터 방 (칸막이 구역 · World.generate 의 칸막이와 같은 좌표 · 중심 기준 칸 오프셋): 이름 · 바닥 질감 · 이름표 위치
const CAMP_ROOMS = {
  medic: { name: '의무실', box: [-11, -10, -5, -4], floor: ['lab_f_tile'], at: [-8.5, -9], tint: 'rgba(96,106,120,0.30)' }, living: { name: '생활 구역', box: [-11, -2, -7, 3], floor: ['cp_tile'], at: [-9.3, -1.2], tint: 'rgba(30,22,16,0.42)' },
  maint: { name: '정비실', box: [-11, 5, -5, 10], floor: ['lab_f_steel'], at: [-8.5, 9.2], tint: 'rgba(10,14,22,0.2)' }, supply: { name: '보급 창고', box: [-3, -10, 5, -4], floor: ['cp_concrete'], at: [1, -9.2], tint: 'rgba(14,16,22,0.28)' },
  radio: { name: '무전실', box: [7, -10, 11, -3], floor: ['cp_rubber'], at: [9, -9], tint: 'rgba(10,12,18,0.1)' }, range: { name: '사격실', box: [-3, 6, 3, 10], floor: ['cpf3'], at: [0, 9.2], tint: 'rgba(10,12,18,0.18)' },
  ticket: { name: '개찰구', box: [4, 6, 11, 10], floor: ['tw_f_lobby'], at: [7.5, 9.2], tint: 'rgba(30,38,50,0.4)' },
}; // v2.0.101 방 바닥을 계열별로 정리: 의무실=밝은 타일(대비 낮춤) · 생활=따뜻한 베이지 타일 · 정비=리벳 철판 · 보급=노란 선 콘크리트 · 무전=고무 매트 · 사격=녹슨 철판 · 개찰구=역 타일(푸른빛 낮춤)
function campRoomAt(tx, ty) { const dx = tx - World.cx, dy = ty - World.cy; for (const k in CAMP_ROOMS) { const [a, b, c, d] = CAMP_ROOMS[k].box; if (dx >= a && dx <= c && dy >= b && dy <= d) return k; } return null; }
// v2.1.146 던전 방 찾기 · 방 바닥 (복도는 철판 / 카펫)
function dunRoom(tx, ty) { return (World.rooms || []).find(r => tx >= r.x0 && tx <= r.x1 && ty >= r.y0 && ty <= r.y1) || null; }
function dunFloor(tx, ty) {
  const r = dunRoom(tx, ty), T2 = World.def.tower; if (!r) return T2 ? 'tw_f_carpet' : 'lab_f_steel';
  const h = hash2(r.x0 * 3 + 1, r.y0 * 7 + 2); if (T2) return h < 0.6 ? 'tw_f_carpet' : h < 0.85 ? 'tw_f_lobby' : 'tw_f_roots';
  return h < 0.5 ? 'lab_f_steel' : h < 0.85 || r.x1 - r.x0 > 8 ? 'lab_f_tile' : 'lab_f_grate';
}
function groundTex(tx, ty, t, x, y) {
  let k = (t === T.LFLOOR || t === T.LPROP) && World.def ? (World.def.tower ? ['tw_f_carpet', 'tw_f_carpet', 'tw_f_lobby', 'tw_f_roots'] : ['lab_f_tile', 'lab_f_steel', 'lab_f_tile', 'lab_f_steel', 'lab_f_grate']) : GROUND_TEX[t];
  { const gz = ART.groundZone && ART.groundZone[World.zoneIndex()], zk = gz && (t === T.ROAD || t === T.CAR ? gz.road : t === T.WALK ? gz.walk : t === T.RUBBLE ? gz.rubble : null); if (zk && ART.tex[zk] && ART.tex[zk].ready) k = zk; } // v3.0 지역 전용 바닥 (인천 편 · 그림이 준비됐을 때만) // v1.79 던전 바닥
  if (t === T.WALK && World.map !== 'camp' && ART.tex.gr_plaza2 && ART.tex.gr_plaza2.ready && isPlazaTile(tx, ty) && !(World.lots && World.lots.has(Math.floor(ty / World.BLOCK) * 1000 + Math.floor(tx / World.BLOCK)))) k = 'gr_plaza2'; // v2.0.66 넓은 보도는 광장 석재 바탕 (주차장 구획은 제외)
  if (t === T.CAMP && World.map === 'camp') { const cf = ['cpf1', 'cpf2', 'cpf3'].filter(q => ART.tex[q] && ART.tex[q].ready); if (cf.length) k = cf.includes('cpf1') && !campRoomAt(tx, ty) ? (hash2(tx >> 2, ty >> 2) < 0.12 && cf.includes('cpf3') ? 'cpf3' : 'cpf1') : cf; } // v2.0.95 광장 바닥은 한 가지 판 (듬성듬성 어두운 판) — 얼룩덜룩하던 것
  if (t === T.CAMP && World.map === 'camp') { const rm = campRoomAt(tx, ty); if (rm && CAMP_ROOMS[rm].floor.some(q => ART.tex[q] && ART.tex[q].ready)) k = CAMP_ROOMS[rm].floor; } // v2.0.89 방마다 다른 바닥 // v2.0.60 벙커 전용 바닥 (tex_camp_floor.png 가 등록되면)
  if (Array.isArray(k) && World.def && World.def.lab) k = dunFloor(tx, ty); // v2.1.146 던전은 방마다 한 가지 바닥
  else if (Array.isArray(k)) { const v = k.filter(q => ART.tex[q] && ART.tex[q].ready); k = v[Math.floor(hash2(tx >> 2, ty >> 2) * v.length)]; } // 변형: 4×4칸 덩어리마다
  const a = ART.tex && ART.tex[k]; if (!a || !a.ready) return false;
  const [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], q = 4;
  ctx.drawImage(a.img, rx + (((tx % q) + q) % q) * rw / q, ry + (((ty % q) + q) % q) * rh / q, rw / q, rh / q, x, y, TILE + 0.6, TILE + 0.6);
  if (k === 'lab_f_tile' && World.map !== 'camp') { ctx.fillStyle = 'rgba(20,24,28,0.35)'; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); }
  if (t === T.CAMP && World.map === 'camp') { const rm = campRoomAt(tx, ty); if (rm && CAMP_ROOMS[rm].tint) { ctx.fillStyle = CAMP_ROOMS[rm].tint; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); } } // v2.0.95 방 바닥 톤 눌러 정리
  return true;
}
// v1.58 바닥 2 (30절): 길가 점자블록(블록 절반) · 붉은 보도블록(명동·종로·잠실 안쪽 보도) · 버스전용차로(강남·여의도 세로 큰길 일부) · 주차장 · 공원 길(여의도·잠실)
// 반환 [키, 가로 칸 위치(0~3 · null = tx%4), 90° 돌림]
function groundKey2(tx, ty, t) {
  if (World.map === 'camp' || (World.def && World.def.lab)) return null;
  const B = World.BLOCK, RW = World.ROADW, lx = tx % B, ly = ty % B, bx = Math.floor(tx / B), by = Math.floor(ty / B), z = World.zoneIndex();
  if (t === T.WALK) {
    if (World.lots && World.lots.has(by * 1000 + bx) && lx > RW && ly > RW) return ['g_parking', null, false];
    if ((lx === RW) !== (ly === RW) && hash2(bx * 3 + 1, by * 5 + 2) < 0.35) return ['g_tactile', 1.5, ly === RW]; // 노란 줄이 칸 가운데 오게
    if (lx > RW && ly > RW && (z === 1 || z === 2 || z === 7) && hash2(bx * 7 + 4, by * 3 + 9) < 0.5) return ['g_redbrick', null, false];
  } else if (t === T.GRASS && (z === 4 || z === 7) && (lx === RW + 6 || ly === RW + 6)) return ['gr_dirt', null, false]; // v2.1.146 흙길 (청록 트랙 그림은 띠처럼 보임)
  else if ((t === T.ROAD || t === T.CAR) && (z === 4 || z === 6) && lx < RW && ly >= RW && hash2(bx * 5 + 7, 3) < 0.4) return ['g_buslane', lx, false];
  return null;
}
// v2.0 한강 다리 바닥 그림 (tex_bridge): 다리 칸이면 그려서 true
function bridgeTex(tx, ty, t, x, y) {
  const R = World.river; if (!R || ty < R.r0 - 3 || ty > R.r1 + 3 || !(t === T.ROAD || t === T.CAR || t === T.RUBBLE)) return false;
  const b = R.bridges.find(q => tx >= q.x0 - 3 && tx <= q.x1 + 3); if (!b) return false;
  const n = b.x1 - b.x0 + 1, deck = n >= 10 && Math.abs(ty - R.mid) <= 2, in4 = v => ((v % 4) + 4) % 4;
  if (!deck && (tx < b.x0 || tx > b.x1)) return false;
  const off = tx - b.x0, col = off <= 0 ? 0 : off >= n - 1 ? 3 : off < n / 2 ? 1 : 2;
  let key = 'b_center', c = col, row = in4(ty), flip = false;
  if (deck) { key = 'b_deck'; c = in4(tx); }
  else if (t === T.RUBBLE && b.broken) { key = 'b_broken'; row = 2; flip = ty > R.mid; } // 끊긴 끝: 부서진 쪽이 틈을 보게
  else if (ty < R.r0 || ty > R.r1) { key = 'b_mud'; c = in4(tx); }
  else if (ty === R.r0 || ty === R.r1 - 1) { key = 'b_joint'; row = 1; } else if (ty === R.r0 + 1 || ty === R.r1) { key = 'b_joint'; row = 2; }
  if (key === 'b_center' && off > 0 && off < n - 1) { const k = off < n / 2 ? n / 2 - 1 - off : off - n / 2; if (k > 0) { key = 'b_lane'; c = (off < n / 2) === (k % 2 === 1) ? 2 : 1; } } // v2.1.146 중앙선은 가운데 두 칸만
  const a = ART.tex && ART.tex[key]; if (!a || !a.ready) return false;
  const [rx, ry, rw, rh] = a.rect;
  if (!flip) ctx.drawImage(a.img, rx + c * rw / 4, ry + row * rh / 4, rw / 4, rh / 4, x, y, TILE + 0.6, TILE + 0.6);
  else { ctx.save(); ctx.translate(x, y + TILE); ctx.scale(1, -1); ctx.drawImage(a.img, rx + c * rw / 4, ry + row * rh / 4, rw / 4, rh / 4, 0, 0, TILE + 0.6, TILE + 0.6); ctx.restore(); }
  return true;
}
function groundTex2(tx, ty, t, x, y) {
  const g = groundKey2(tx, ty, t); if (!g) return false;
  const a = ART.tex && ART.tex[g[0]]; if (!a || !a.ready) return false;
  if (g[0] === 'g_tactile') { // v2.1.146 점자블록: 보도 위에 좁은 띠로
    groundTex(tx, ty, t, x, y); ctx.save(); ctx.beginPath(); if (g[2]) ctx.rect(x, y + 10, TILE + 0.6, 12); else ctx.rect(x + 10, y, 12, TILE + 0.6); ctx.clip(); ctx.globalAlpha *= 0.8; groundTexG(a, g, tx, ty, x, y); ctx.restore(); return true;
  }
  groundTexG(a, g, tx, ty, x, y); if (g[0] === 'g_buslane') { ctx.fillStyle = 'rgba(46,42,36,0.35)'; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); } return true;
}
function groundTexG(a, g, tx, ty, x, y) {
  const [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], q = 4, col = g[1] == null ? (((tx % q) + q) % q) : g[1], row = ((g[2] ? tx : ty) % q + q) % q;
  if (!g[2]) { ctx.drawImage(a.img, rx + col * rw / q, ry + row * rh / q, rw / q, rh / q, x, y, TILE + 0.6, TILE + 0.6); return; }
  ctx.save(); ctx.translate(x + TILE / 2, y + TILE / 2); ctx.rotate(Math.PI / 2);
  ctx.drawImage(a.img, rx + col * rw / q, ry + row * rh / q, rw / q, rh / q, -TILE / 2 - 0.3, -TILE / 2 - 0.3, TILE + 0.6, TILE + 0.6); ctx.restore();
}
function drawGroundTile(tx, ty, t) {
  if (t === T.WALL && World.map === 'camp' && World.part.has(ty * World.W + tx)) t = T.CAMP; // v2.0.84 쉘터 칸막이 밑바닥
  if (t === T.WALL && World.bid && World.bid[ty * World.W + tx] >= 0) t = T.FLOOR; // v2.0.71 상가 벽 · 칸막이 칸도 바닥을 깔아 둠 (얇은 벽 옆이 검게 비어 굵어 보이던 것)
  const x = tx * TILE, y = ty * TILE, h = hash2(tx, ty);
  const bt = World.river && bridgeTex(tx, ty, t, x, y), g2 = bt || groundTex2(tx, ty, t, x, y); // v2.0 다리 그림 · v1.58 이 그림이 깔리면 아래 코드 보도블록으로 덮지 않음
  const g1 = !g2 && groundTex(tx, ty, t, x, y); if (g1 && t === T.WALK && World.map !== 'camp') walkWear(x, y, tx, ty); // v2.0.65  // v1.79 그림이 깔리면 아래 코드 무늬(캠프 판자 · 던전 바닥)는 건너뜀
  if (!g2 && !g1) { ctx.fillStyle = TILE_COLORS[t]; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); }
  if ((t === T.ROAD || t === T.CAR) && World.river) { // v2.0 다리 위: 양옆 난간 (깊은 물과 닿은 쪽) · 이음매
    const dl = World.tileAt(tx - 1, ty) === T.DEEP, dr = World.tileAt(tx + 1, ty) === T.DEEP;
    if (dl || dr || World.tileAt(tx, ty - 1) === T.DEEP || World.tileAt(tx, ty + 1) === T.DEEP) {
      ctx.fillStyle = 'rgba(150,145,130,0.55)'; if (dl) ctx.fillRect(x, y, 5, TILE + 0.6); if (dr) ctx.fillRect(x + TILE - 5, y, 5, TILE + 0.6);
      if (World.tileAt(tx, ty - 1) === T.DEEP) ctx.fillRect(x, y, TILE, 4); if (World.tileAt(tx, ty + 1) === T.DEEP) ctx.fillRect(x, y + TILE - 4, TILE, 4); // 끊긴 끝
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; if (ty % 3 === 0) ctx.fillRect(x, y, TILE, 1.5);
      if ((dl || dr) && ty % 4 === 0 && !(ART.props && ART.props.br_lamp)) { const px = dl ? x + 2.5 : x + TILE - 2.5; ctx.fillStyle = '#2a2a2e'; ctx.fillRect(px - 2, y + 12, 4, 8); ctx.fillStyle = 'rgba(255,200,120,0.85)'; ctx.fillRect(px - 1.5, y + 13, 3, 3); } // 가로등 기둥
    }
    const R = World.river, b = R && ty >= R.r0 && ty <= R.r1 && R.bridges.find(q => tx >= q.x0 && tx <= q.x1);
    if (b && !bt) { // 다리 차선: 가운데 노란 겹선 · 차선 흰 점선 · 전망 쉼터는 보도블록
      if (Math.abs(ty - R.mid) <= 2 && b.x1 - b.x0 >= 9) { ctx.fillStyle = 'rgba(190,170,140,0.35)'; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(x + 15, y, 1.5, TILE); ctx.fillRect(x, y + 15, TILE, 1.5); }
      else {
        const off = tx - b.cx;
        ctx.fillStyle = '#b0902e'; if (off === 0) { ctx.fillRect(x - 3, y, 2, TILE + 0.6); ctx.fillRect(x + 1, y, 2, TILE + 0.6); }
        ctx.fillStyle = 'rgba(220,220,210,0.55)'; if (off !== 0 && (tx - b.x0) % 2 === 0 && tx !== b.x0 && ty % 2 === 0) ctx.fillRect(x - 1, y + 4, 2, 16);
      }
    }
  }
  if ((t === T.ROAD || t === T.CAR) && !(World.river && ty >= World.river.r0 - 3 && ty <= World.river.r1 + 3)) { // v2.0 다리 위는 위에서 따로 그림
    const lx = tx % World.BLOCK, ly = ty % World.BLOCK, RW = World.ROADW;
    ctx.fillStyle = '#8a7a3a'; // 중앙선 (4차선: 2번째와 3번째 칸 사이)
    if (lx === RW / 2 && ly > RW && ty % 2 === 0 && !(g2 && (groundKey2(tx, ty, t) || [])[0] === 'g_buslane')) ctx.fillRect(x - 2, y + 4, 4, 18);
    if (ly === RW / 2 && lx > RW && tx % 2 === 0) ctx.fillRect(x + 4, y - 2, 18, 4);
    // v1.21 왕복 2차선 (차선 하나 2칸 ≈ 3.2m — 예전 4차선 표시는 차선이 1.6m라 비현실적) · 가장자리 실선
    ctx.fillStyle = 'rgba(200,200,190,0.22)';
    if (lx === 0 && ly > RW) ctx.fillRect(x + 2, y, 1.5, TILE); if (lx === RW - 1 && ly > RW) ctx.fillRect(x + TILE - 3.5, y, 1.5, TILE);
    if (ly === 0 && lx > RW) ctx.fillRect(x, y + 2, TILE, 1.5); if (ly === RW - 1 && lx > RW) ctx.fillRect(x, y + TILE - 3.5, TILE, 1.5);
    // 교차로 앞 횡단보도
    ctx.fillStyle = 'rgba(170,170,160,0.35)';
    if (ly === RW && lx < RW) for (let i = 0; i < 4; i++) ctx.fillRect(x + 2 + i * 8, y + 5, 4, 22);
    if (lx === RW && ly < RW) for (let i = 0; i < 4; i++) ctx.fillRect(x + 5, y + 2 + i * 8, 22, 4);
    if (h < 0.06) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + h * 200, y + 10, 10, 6); }
    if (Settings.detail) roadWear(x, y, h, tx, ty);
  } else if (t === T.WALK && !g2 && !g1) { // v1.10 보도블록: 칸마다 조금씩 다른 색 · 깨진 블록 · 틈새 풀
    const v = Math.floor((hash2(tx * 5 + 1, ty * 3 + 2) - 0.5) * 10);
    ctx.fillStyle = `rgb(${69 + v},${70 + v},${75 + v})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6);
    ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
    ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x + 16, y + TILE); ctx.moveTo(x, y + 16); ctx.lineTo(x + TILE, y + 16); ctx.strokeStyle = 'rgba(0,0,0,0.1)'; ctx.stroke();
    if (h < 0.1) { ctx.fillStyle = 'rgba(25,25,28,0.55)'; ctx.beginPath(); ctx.moveTo(x + 16 * (h > 0.05), y + 16 * (h * 20 % 1 > 0.5)); ctx.lineTo(x + 16 * (h > 0.05) + 16, y + 16 * (h * 20 % 1 > 0.5) + 3); ctx.lineTo(x + 16 * (h > 0.05) + 9, y + 16 * (h * 20 % 1 > 0.5) + 16); ctx.fill(); } // 깨진 블록
    else if (h > 0.9) { ctx.fillStyle = 'rgba(70,95,50,0.6)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 14 + i * 2 - 3, y + 15 - (i % 2) * 3, 1.5, 3 + (i % 2) * 2); } // 틈새 풀
  } else if (t === T.RUBBLE && (g1 || g2)) { /* 흙바닥 그림 위에도 덧그리지 않음 */
  } else if (t === T.RUBBLE) { // v1.10 잔해 바닥: 크기·색이 다른 콘크리트 조각 + 철근 + 먼지
    ctx.fillStyle = 'rgba(80,72,62,0.5)'; ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 14, 11, h * 6, 0, TAU); ctx.fill();
    for (let i = 0; i < 6; i++) {
      const hh = hash2(tx * 3 + i, ty * 7 - i), h3 = hash2(ty + i * 5, tx - i);
      const c = 70 + Math.floor(hh * 40);
      ctx.fillStyle = `rgb(${c},${c - 5},${c - 12})`;
      const px = x + 2 + hh * 24, py = y + 2 + h3 * 24, w = 3 + hh * 7, hgt = 2 + h3 * 5;
      ctx.beginPath(); ctx.moveTo(px, py + hgt); ctx.lineTo(px + w * 0.3, py); ctx.lineTo(px + w, py + hgt * 0.3); ctx.lineTo(px + w * 0.8, py + hgt); ctx.fill();
    }
    if (h < 0.25) { ctx.strokeStyle = '#6a3a22'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 6 + h * 40, y + 20); ctx.lineTo(x + 20 + h * 20, y + 8); ctx.stroke(); ctx.lineWidth = 1; } // 철근
  } else if (t === T.GRASS && (g1 || g2)) { /* v2.1.146 바닥 그림이 깔리면 예전 코드 풀 무늬는 덧그리지 않음 */
  } else if (t === T.GRASS) { // v1.10 풀밭: 색 얼룩 + 풀 포기
    ctx.fillStyle = h < 0.5 ? 'rgba(60,78,44,0.6)' : 'rgba(36,46,30,0.6)'; ctx.beginPath(); ctx.ellipse(x + 8 + h * 16, y + 10 + h * 12, 9, 6, h * 5, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#4a6034'; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) { const gx = x + 4 + hash2(tx + i, ty * 3) * 24, gy = y + 4 + hash2(ty + i * 7, tx) * 24; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 2, gy - 4); ctx.moveTo(gx, gy); ctx.lineTo(gx + 1, gy - 5); ctx.moveTo(gx, gy); ctx.lineTo(gx + 3, gy - 3); ctx.stroke(); }
  } else if ((t === T.FLOOR || t === T.PROP) && floorTex(tx, ty, x, y)) { // v1.25 실내 바닥 질감 그림
  } else if (t === T.FLOOR || t === T.DOOR) { // 실내 바닥 (나무 마루)
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    for (let i = 8; i < TILE; i += 8) { ctx.beginPath(); ctx.moveTo(x, y + i); ctx.lineTo(x + TILE, y + i); ctx.stroke(); }
    if (h < 0.15) { ctx.fillStyle = 'rgba(30,25,20,0.5)'; ctx.fillRect(x + h * 100, y + 6, 10, 8); } // 얼룩·잔해
    if (t === T.DOOR) { ctx.fillStyle = '#5a5048'; ctx.fillRect(x, y, TILE, TILE); }
  } else if (t === T.CAMP && !g1) { // v1.10 캠프 광장: 낡은 보도석 + 깔아 둔 판자·방수포
    const v = Math.floor((hash2(tx * 7 + 3, ty * 11 + 5) - 0.5) * 8);
    ctx.fillStyle = `rgb(${62 + v},${64 + v},${66 + v})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
    if (h < 0.07) { ctx.fillStyle = '#4a3a2a'; for (let i = 0; i < 3; i++) ctx.fillRect(x + 3, y + 4 + i * 9, TILE - 6, 7); ctx.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 3; i++) ctx.fillRect(x + 3, y + 10 + i * 9, TILE - 6, 1); } // 판자
    else if (h > 0.975) { ctx.fillStyle = 'rgba(50,70,90,0.4)'; ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4); } // 방수포
    else if (h > 0.8) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 10, 7, h * 9, 0, TAU); ctx.fill(); } // 얼룩
  } else if (t === T.WATER || t === T.DEEP) { // v1.6 석촌호수: 잔물결 · 떠다니는 잔해 · v2.0 한강(깊은 물): 더 어둡고 물결 길게
    if (t === T.DEEP) { ctx.fillStyle = 'rgba(14,52,84,0.62)'; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); ctx.strokeStyle = 'rgba(140,190,230,0.22)'; ctx.lineWidth = 1.2; const yy = y + 6 + h * 20; ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 16, yy - 3, x + 32, yy); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(120,180,210,0.18)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 2; i++) { const yy = y + 8 + i * 14 + h * 6; ctx.beginPath(); ctx.moveTo(x + 4 + h * 8, yy); ctx.quadraticCurveTo(x + 14, yy - 3, x + 24 - h * 6, yy); ctx.stroke(); }
    ctx.lineWidth = 1;
    if (h < 0.05) { ctx.fillStyle = '#3a3428'; ctx.fillRect(x + 8, y + 10, 10, 5); }
    const d = (dx, dy) => { const q = World.tileAt(tx + dx, ty + dy); return q !== T.WATER && q !== T.DEEP; }; // 물가 테두리
    ctx.fillStyle = 'rgba(160,150,120,0.35)';
    if (d(0, -1)) ctx.fillRect(x, y, TILE, 3); if (d(0, 1)) ctx.fillRect(x, y + TILE - 3, TILE, 3);
    if (d(-1, 0)) ctx.fillRect(x, y, 3, TILE); if (d(1, 0)) ctx.fillRect(x + TILE - 3, y, 3, TILE);
  } else if ((t === T.LFLOOR || t === T.LPROP) && g1) { /* v1.79 그림 바닥 */
  } else if ((t === T.LFLOOR || t === T.LPROP) && World.def && World.def.tower) { // v1.78 스카이타워 바닥: 낡은 사무실 카펫 타일 · 얼룩 · 깨진 유리
    ctx.fillStyle = (tx + ty) % 2 ? 'rgba(110,90,70,0.28)' : 'rgba(90,80,70,0.28)'; ctx.fillRect(x, y, TILE, TILE);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
    if (h < 0.1) { ctx.fillStyle = 'rgba(80,20,60,0.45)'; ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 7 + h * 60, 4 + h * 30, h * 20, 0, TAU); ctx.fill(); } // 뿌리 진액
    else if (h > 0.94) { ctx.fillStyle = 'rgba(190,220,240,0.35)'; for (let i = 0; i < 3; i++) ctx.fillRect(x + 6 + i * 7, y + 8 + i * 5, 3, 2); } // 유리 조각
  } else if (t === T.LFLOOR || t === T.LPROP) { // v1.5 연구소 바닥: 금속 패널 · 배수 격자 · 얼룩
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(x + 2, y + 2, TILE - 4, 2);
    if (h < 0.08) { ctx.fillStyle = 'rgba(20,22,26,0.8)'; for (let i = 6; i < TILE - 4; i += 5) ctx.fillRect(x + 6, y + i, TILE - 12, 2); } // 배수 격자
    else if (h < 0.13) { ctx.fillStyle = NO_GORE ? 'rgba(70,66,60,0.45)' : 'rgba(90,10,10,0.5)'; ctx.beginPath(); ctx.ellipse(x + 16, y + 16, 6 + h * 60, 4 + h * 30, h * 20, 0, TAU); ctx.fill(); } // 핏자국
    else if (h > 0.96) { ctx.fillStyle = 'rgba(200,170,40,0.35)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + i * 8, y + 13, 4, 6); } // 경고 줄무늬
  }
}

// v1.10 도로 마모: 갈라짐 · 움푹 팬 곳 · 기름 웅덩이 · 맨홀
// v2.0.65 보도 · 광장 닳은 자국: 같은 그림이 격자로 반복돼 밋밋하던 것 — 넓은 얼룩 · 금 · 덧댄 콘크리트 · 잡초 · 기름 · 자갈 · 웅덩이를 칸마다 흩뿌림
function smoothN(u, v, seed) { const x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0, s = t => t * t * (3 - 2 * t), a = hash2(x0 + seed, y0), b = hash2(x0 + 1 + seed, y0), c = hash2(x0 + seed, y0 + 1), d = hash2(x0 + 1 + seed, y0 + 1); return (a + (b - a) * s(fx)) + ((c + (d - c) * s(fx)) - (a + (b - a) * s(fx))) * s(fy); }
function isPlazaTile(tx, ty) { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (World.tileAt(tx + dx, ty + dy) !== T.WALK) return false; return true; }
function plazaSlabs(x, y, tx, ty) { // v2.0.66 넓은 보도 · 광장: 2×2칸 큰 판석을 어긋나게 깔고, 판마다 명암 · 금
  const row = Math.floor(ty / 2), off = row & 1, sx = Math.floor((tx + off) / 2), id = hash2(sx * 13 + 7, row * 17 + 3), jx = (tx + off) % 2 === 0, jy = ty % 2 === 0;
  ctx.fillStyle = id < 0.5 ? `rgba(0,0,0,${0.06 + id * 0.3})` : `rgba(170,160,140,${(id - 0.5) * 0.28})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); // 판석 하나하나 다른 밝기
  ctx.fillStyle = 'rgba(6,6,8,0.55)'; if (jx) ctx.fillRect(x, y, 2, TILE + 0.6); if (jy) ctx.fillRect(x, y, TILE + 0.6, 2); // 줄눈
  ctx.fillStyle = 'rgba(190,180,160,0.12)'; if (jx) ctx.fillRect(x + 2, y, 1, TILE); if (jy) ctx.fillRect(x, y + 2, TILE, 1); // 줄눈 윗면 빛
  if (id > 0.86) { ctx.strokeStyle = 'rgba(6,6,8,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); const q = hash2(tx * 3 + 5, ty * 7 + 1); ctx.moveTo(x + 2 + q * 8, y + 2); ctx.lineTo(x + 10 + q * 12, y + 14); ctx.lineTo(x + 6 + q * 18, y + TILE - 2); ctx.stroke(); } // 판석 균열
}
function walkWear(x, y, tx, ty) {
  const n = smoothN(tx / 5, ty / 5, 17), m = smoothN(tx / 2.3, ty / 2.3, 91); // 넓은 얼룩 (5칸) · 중간 얼룩 (2칸)
  { // 넓은 흙먼지 · 잔해 흩어짐: 다른 바닥 그림(흙)을 덩어리로 섞어 같은 보도 무늬의 반복을 끊음
    const dn = smoothN(tx / 3.2 + 40, ty / 3.2 + 40, 55), dt = ART.tex && ART.tex.gr_dirt;
    if (dn > 0.56 && dt && dt.ready) { const [rx, ry, rw, rh] = dt.rect, q = 4; ctx.globalAlpha = Math.min(0.75, (dn - 0.56) * 3); ctx.drawImage(dt.img, rx + (((tx % q) + q) % q) * rw / q, ry + (((ty % q) + q) % q) * rh / q, rw / q, rh / q, x, y, TILE + 0.6, TILE + 0.6); ctx.globalAlpha = 1; }
    const pl = ART.tex && ART.tex.gr_plaza; // 반대로 아주 낮은 곳은 광장 석재가 드러남
    if (dn < 0.3 && pl && pl.ready) { const [rx, ry, rw, rh] = pl.rect, q = 4; ctx.globalAlpha = Math.min(0.7, (0.3 - dn) * 3); ctx.drawImage(pl.img, rx + (((tx % q) + q) % q) * rw / q, ry + (((ty % q) + q) % q) * rh / q, rw / q, rh / q, x, y, TILE + 0.6, TILE + 0.6); ctx.globalAlpha = 1; }
  }
  ctx.fillStyle = `rgba(8,8,10,${Math.max(0, n - 0.3) * 0.7})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6);
  if (m > 0.62) { ctx.fillStyle = `rgba(150,140,120,${(m - 0.62) * 0.35})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); } // 먼지가 쌓여 밝은 곳
  const h = hash2(tx * 19 + 3, ty * 23 + 7), h2 = hash2(tx * 7 + 11, ty * 5 + 2), j = hash2(tx * 3 + 1, ty * 11 + 9); // j = 칸마다 밝기 흔들기 (같은 그림이 격자로 보이던 것)
  if (j < 0.4) { ctx.fillStyle = `rgba(0,0,0,${0.04 + j * 0.2})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); } else if (j > 0.82) { ctx.fillStyle = `rgba(190,180,160,${(j - 0.82) * 0.5})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); }
  if (h < 0.1) { // 갈라진 금 (가지 하나)
    ctx.strokeStyle = 'rgba(8,8,10,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); let px = x + 4 + h2 * 24, py = y + 1; ctx.moveTo(px, py);
    for (let i = 1; i < 5; i++) { px += (hash2(tx + i * 3, ty - i) - 0.5) * 12; py += 7; ctx.lineTo(px, py); } ctx.stroke();
    if (h2 > 0.5) { ctx.beginPath(); ctx.moveTo(px, py - 14); ctx.lineTo(px + 8, py - 9); ctx.stroke(); }
  } else if (h < 0.15) { // 덧댄 콘크리트
    const w = 12 + h2 * 12, hh = 8 + h * 80, ox = x + 3 + h2 * 8, oy = y + 4 + h * 60; ctx.fillStyle = 'rgba(96,94,90,0.55)'; ctx.fillRect(ox, oy, w, hh); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.strokeRect(ox + 0.5, oy + 0.5, w, hh);
  } else if (h < 0.22) { // 틈새 잡초
    ctx.strokeStyle = 'rgba(80,106,52,0.85)'; ctx.lineWidth = 1; for (let i = 0; i < 5; i++) { const gx = x + (h2 > 0.5 ? 1 : 24) + i * 1.6 + h * 6, gy = y + 8 + hash2(tx + i, ty * 3) * 18; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 1.5, gy - 5 - i % 3); ctx.moveTo(gx, gy); ctx.lineTo(gx + 1.5, gy - 4); ctx.stroke(); }
  } else if (h < 0.27) { // v2.1.30 기름 · 그을음: 검은 타원 대신 작은 부스러기
    for (let i = 0; i < 4; i++) { const q = hash2(tx * 3 + i, ty * 5 - i); ctx.fillStyle = 'rgba(20,20,22,0.35)'; ctx.fillRect(x + 4 + hash2(tx - i, ty + i * 2) * 22, y + 4 + q * 22, 2 + q * 2, 1.5 + q * 1.5); }
  } else if (h < 0.32) { // 자갈 · 부서진 조각
    for (let i = 0; i < 6; i++) { const q = hash2(tx * 5 + i, ty * 3 - i); ctx.fillStyle = `rgba(${90 + q * 50},${88 + q * 46},${82 + q * 40},0.9)`; ctx.fillRect(x + 3 + hash2(tx - i, ty + i * 2) * 24, y + 3 + q * 24, 2 + q * 3, 2 + q * 2); }
  } else if (h < 0.35) { // 고인 물
    ctx.fillStyle = 'rgba(34,44,58,0.55)'; ctx.beginPath(); ctx.ellipse(x + 15, y + 17, 11, 6, h * 9, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(150,170,190,0.2)'; ctx.beginPath(); ctx.ellipse(x + 13, y + 15, 6, 3, h * 9, 0, Math.PI); ctx.stroke();
  }
}
function roadWear(x, y, h, tx, ty) {
  const h2 = hash2(tx * 13 + 5, ty * 7 + 1);
  if (h2 < 0.12) { // 갈라진 금
    ctx.strokeStyle = 'rgba(10,10,12,0.55)'; ctx.lineWidth = 1;
    ctx.beginPath(); let px = x + h2 * 200 % 28, py = y + 2; ctx.moveTo(px, py);
    for (let i = 1; i < 5; i++) { px += (hash2(tx + i, ty - i) - 0.5) * 14; py += 7; ctx.lineTo(px, py); }
    ctx.stroke();
  } else if (h2 < 0.16) { // 팬 곳 (v2.1.30 검은 타원 → 자갈 부스러기만)
    ctx.fillStyle = 'rgba(80,76,70,0.5)'; ctx.fillRect(x + 10, y + 12, 3, 2); ctx.fillRect(x + 20, y + 19, 2, 2);
  } else if (h2 < 0.19) { // 물·기름 웅덩이 (살짝 반사)
    ctx.fillStyle = 'rgba(40,50,64,0.7)'; ctx.beginPath(); ctx.ellipse(x + 15, y + 17, 11, 7, h * 3, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(140,120,170,0.25)'; ctx.beginPath(); ctx.ellipse(x + 13, y + 15, 6, 3, h * 3, 0, Math.PI); ctx.stroke();
  } else if (h2 > 0.992) { // 맨홀
    ctx.fillStyle = '#1c1d20'; ctx.beginPath(); ctx.arc(x + 16, y + 16, 7, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#3a3b40'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 11, y + 16); ctx.lineTo(x + 21, y + 16); ctx.stroke();
  }
}

// v1.10 맵 바깥: 검은 허공 대신 무너진 도시가 이어지는 바닥 (멀어질수록 안개로 어두워짐)
function drawOutsideTile(tx, ty) { // v2.1.30 맵 바깥: 네모 얼룩 · 검은 타원이 땅처럼 보여 맵이 떠 있는 것 같던 것 → 밋밋한 어둠 (경계에서 멀수록 더 어둡게)
  const x = tx * TILE, y = ty * TILE, d = Math.max(-tx, -ty, tx - World.W + 1, ty - World.H + 1), lab = World.def && World.def.lab;
  const k = Math.max(0, 1 - (d - 1) / 5); // 경계 바로 밖(d=1)은 1 → 6칸 밖은 0
  const c = lab ? 6 : Math.round(7 + 17 * k);
  ctx.fillStyle = `rgb(${c},${c - 1},${c + (lab ? 1 : 0)})`; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6);
}

// 정적인 바닥을 청크 단위로 미리 그려 캐시 (LRU)
const OUT_PAD = 14; // 맵 바깥으로 그리는 칸 수
// v1.50.8 캔버스 메모리 예산: 폰(특히 아이폰 사파리)은 캔버스 메모리 합이 한도를 넘으면 새 캔버스가 소리 없이 비어 버림
// (타이틀·캐릭터 그림이 벗겨지거나 깜빡이던 것) → 캐시마다 픽셀 예산을 두고, 버릴 때 크기를 0으로 만들어 바로 돌려줌
const CANVAS_BUDGET = { ground: IS_TOUCH ? 12e6 : 40e6, mip: IS_TOUCH ? 6e6 : 20e6, tint: IS_TOUCH ? 6e6 : 16e6 };
function freeCanvas(c) { if (c) { c.width = 0; c.height = 0; } }
const GroundCache = {
  CH: 16, map: new Map(), LIMIT: 28, px: 0,
  clear() { for (const c of this.map.values()) freeCanvas(c.cv); this.map.clear(); this.px = 0; this.lvalid = false; }, // v1.50.8 비울 때 메모리도 바로 돌려줌
  get(cx, cy) {
    const key = cx + ',' + cy;
    let c = this.map.get(key);
    if (c) { this.map.delete(key); this.map.set(key, c); return c; }
    const CH = this.CH, x0 = cx * CH * TILE, y0 = cy * CH * TILE, span = CH * TILE;
    const left = Math.floor((x0 - y0 - span) * ISO_K) - 2, top = Math.floor((x0 + y0) * ISO_K / 2) - 2;
    const cv = document.createElement('canvas'), z = ZOOM * RES;
    cv.width = Math.ceil((2 * span * ISO_K + 4) * z); cv.height = Math.ceil((span * ISO_K + 4) * z);
    const g = cv.getContext('2d');
    const saved = ctx; ctx = g;
    g.setTransform(ISO_K * z, ISO_K / 2 * z, -ISO_K * z, ISO_K / 2 * z, -left * z, -top * z);
    // 경계 이음매 방지를 위해 한 칸씩 더 그림
    for (let ty = cy * CH - 1; ty <= cy * CH + CH; ty++) for (let tx = cx * CH - 1; tx <= cx * CH + CH; tx++) {
      if (tx < 0 || ty < 0 || tx >= World.W || ty >= World.H) { if (tx >= -OUT_PAD && ty >= -OUT_PAD && tx < World.W + OUT_PAD && ty < World.H + OUT_PAD) drawOutsideTile(tx, ty); continue; }
      const gi = ty * World.W + tx; drawGroundTile(tx, ty, City.groundOf.has(gi) ? City.groundOf.get(gi) : World.tiles[gi]); // v1.58 큰 소품 밑은 원래 바닥
    }
    ctx = saved;
    c = { cv, left, top, z };
    this.map.set(key, c); this.px += cv.width * cv.height;
    while (this.map.size > 1 && (this.map.size > this.LIMIT || this.px > CANVAS_BUDGET.ground)) { const k = this.map.keys().next().value, o = this.map.get(k); this.px -= o.cv.width * o.cv.height; freeCanvas(o.cv); this.map.delete(k); } // v1.50.8 예산 넘으면 오래된 것부터 바로 해제
    return c;
  },
  // v2.1.78 바닥 한 장: 화면보다 조금 큰 불투명 캔버스에 청크들을 미리 합쳐 두고, 카메라가 여유(M)를 넘게 움직일 때만 다시 합침
  // 예전엔 매 프레임 반투명 큰 청크(약 2400×1200) 4~6장을 겹쳐 그려, 그래픽 가속이 없으면 이것만으로 프레임이 크게 떨어짐 (측정 22 → 31fps 여지)
  layer: null, lg: null, lx: 0, ly: 0, lvalid: false, lkey: '', M: 320,
  draw(tx0, ty0, tx1, ty1) {
    const Z = ZOOM * RES, ox = Math.round(G.cam.x * Z) / Z, oy = Math.round(G.cam.y * Z) / Z;
    const W = Math.ceil(VW * Z), H = Math.ceil(VH * Z), M = this.M;
    let L = this.layer;
    if (!L || L.width !== W + 2 * M || L.height !== H + 2 * M) { if (L) freeCanvas(L); L = this.layer = document.createElement('canvas'); L.width = W + 2 * M; L.height = H + 2 * M; this.lg = L.getContext('2d', { alpha: false }); this.lvalid = false; }
    let dx = Math.round((ox - this.lx) * Z), dy = Math.round((oy - this.ly) * Z);
    const key = World.map + '|' + Z + '|' + World.W + 'x' + World.H; // v2.1.83 맵 크기가 바뀌어도 다시 합침
    if (!this.lvalid || this.lkey !== key || Math.abs(dx) > M || Math.abs(dy) > M) { this.bake(ox, oy, Z, M, W, H); this.lkey = key; dx = dy = 0; }
    ctx.drawImage(L, M + dx, M + dy, W, H, 0, 0, W / Z, H / Z);
  },
  bake(ox, oy, Z, M, W, H) {
    const g = this.lg, CH = this.CH, m = M / Z;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#08080a'; g.fillRect(0, 0, W + 2 * M, H + 2 * M);
    const cs = [Iso.toWorld(-m, -m), Iso.toWorld(VW + m, -m), Iso.toWorld(-m, VH + m), Iso.toWorld(VW + m, VH + m)], gx = v => Math.floor(v / TILE);
    const tx0 = Math.max(-OUT_PAD, gx(Math.min(...cs.map(c => c.x))) - 1), ty0 = Math.max(-OUT_PAD, gx(Math.min(...cs.map(c => c.y))) - 1);
    const tx1 = Math.min(World.W + OUT_PAD, gx(Math.max(...cs.map(c => c.x))) + 1), ty1 = Math.min(World.H + OUT_PAD, gx(Math.max(...cs.map(c => c.y))) + 1);
    for (let cy = Math.floor(ty0 / CH); cy <= Math.floor(ty1 / CH); cy++)
      for (let cx = Math.floor(tx0 / CH); cx <= Math.floor(tx1 / CH); cx++) {
        const x0 = cx * CH * TILE, y0 = cy * CH * TILE, span = CH * TILE;
        const sl = (x0 - y0 - span) * ISO_K - G.cam.x, st = (x0 + y0) * ISO_K / 2 - G.cam.y;
        if (sl > VW + m || sl + 2 * span * ISO_K < -m || st > VH + m || st + span * ISO_K < -m) continue;
        const c = this.get(cx, cy);
        g.drawImage(c.cv, Math.round((c.left - ox) * Z) + M, Math.round((c.top - oy) * Z) + M, c.cv.width * Z / c.z, c.cv.height * Z / c.z);
      }
    this.lx = ox; this.ly = oy; this.lvalid = true;
  },
  drawOld(tx0, ty0, tx1, ty1) { // 예전 방식 (비교용)
    const Z = ZOOM * RES, CH = this.CH, ox = Math.round(G.cam.x * Z) / Z, oy = Math.round(G.cam.y * Z) / Z;
    for (let cy = Math.floor(ty0 / CH); cy <= Math.floor(ty1 / CH); cy++)
      for (let cx = Math.floor(tx0 / CH); cx <= Math.floor(tx1 / CH); cx++) {
        const x0 = cx * CH * TILE, y0 = cy * CH * TILE, span = CH * TILE;
        const sl = (x0 - y0 - span) * ISO_K - G.cam.x, st = (x0 + y0) * ISO_K / 2 - G.cam.y;
        if (sl > VW || sl + 2 * span * ISO_K < 0 || st > VH || st + span * ISO_K < 0) continue;
        const c = this.get(cx, cy);
        ctx.drawImage(c.cv, c.left - ox, c.top - oy, c.cv.width / c.z, c.cv.height / c.z);
      }
  },
};

// ---------------- 입체 박스 ----------------
function poly(pts, fill) {
  ctx.fillStyle = fill; ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath(); ctx.fill();
}

// (x0,y0)-(x1,y1) 월드 사각형, 높이 h. sz/ez: 남쪽/동쪽 면이 시작되는 높이(이웃 건물에 가려진 부분 제외, -1 = 안 보임)
function drawBox(x0, y0, x1, y1, h, top, south, east, sz, ez, win) {
  const S = Iso.sx, Y = Iso.sy;
  if (sz >= 0 && sz < h) {
    poly([S(x0, y1), Y(x0, y1, sz), S(x1, y1), Y(x1, y1, sz), S(x1, y1), Y(x1, y1, h), S(x0, y1), Y(x0, y1, h)], south);
    if (win) drawWindows(x0, y1, x1, y1, sz, h, win, 0);
  }
  if (ez >= 0 && ez < h) {
    poly([S(x1, y0), Y(x1, y0, ez), S(x1, y1), Y(x1, y1, ez), S(x1, y1), Y(x1, y1, h), S(x1, y0), Y(x1, y0, h)], east);
    if (win) drawWindows(x1, y0, x1, y1, ez, h, win, 1);
  }
  poly([S(x0, y0), Y(x0, y0, h), S(x1, y0), Y(x1, y0, h), S(x1, y1), Y(x1, y1, h), S(x0, y1), Y(x0, y1, h)], top);
}

// 벽면 창문 (층마다 2개)
function drawWindows(ax, ay, bx, by, z0, h, seed, side) {
  for (let fz = 16; fz + 30 < h; fz += FLOOR_H) { // v1.21 층 2.7m에 맞춘 창문 (높이 26)
    if (fz < z0) continue;
    for (let k = 0; k < 2; k++) {
      const u0 = 0.18 + k * 0.42, u1 = u0 + 0.24;
      const lit = hash2(seed * 31 + k + side * 7, fz) < (World.def && World.def.tall ? 0.22 : 0.12); // 강남은 불 켜진 창이 많음
      const ax0 = lerp(ax, bx, u0), ay0 = lerp(ay, by, u0), ax1 = lerp(ax, bx, u1), ay1 = lerp(ay, by, u1);
      poly([Iso.sx(ax0, ay0), Iso.sy(ax0, ay0, fz), Iso.sx(ax1, ay1), Iso.sy(ax1, ay1, fz),
        Iso.sx(ax1, ay1), Iso.sy(ax1, ay1, fz + 26), Iso.sx(ax0, ay0), Iso.sy(ax0, ay0, fz + 26)], lit ? '#c9a24a' : '#16181c');
    }
  }
}

// 들어간 건물의 벽은 낮게 잘라 내부가 보이게 (v0.13)
const CUT_H = 34;
// v1.49.11 들어간 건물 벽 높이: 앞(남·동 바깥벽)은 발목까지 · 뒤(북·서 바깥벽)는 높게 · 칸막이는 중간 — 앞벽이 방을 가리고 모든 벽이 같은 회색 상자라 어색하던 것
function cutWallH(tx, ty) {
  const bd = World.buildings[World.bid[ty * World.W + tx]]; if (!bd) return World.part.has(ty * World.W + tx) ? 24 : CUT_H; // v2.0.84 쉘터 칸막이도 24
  if (ty === bd.y1 || tx === bd.x1) return 9;
  if (ty === bd.y0 || tx === bd.x0) return 38;
  return 24; // v2.0.74 칸막이 높이 24 (그림 4:3 = 32×24)
}
const PLASTER = [[125, 116, 102], [108, 120, 114], [122, 108, 96], [116, 110, 104], [98, 106, 118]];
// 실내 벽면 한 면: 회벽 + 아래 징두리(어두운 판) + 걸레받이 + 가끔 얼룩·벽보
function partFace(a, face, px, py, len, ht, flip, dark, alpha = 1) { // v2.0.74 칸막이 한 면에 그림 한 장 (그림 전체 = 한 칸)
  const K = ISO_K, [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height];
  ctx.save(); ctx.translate(Iso.sx(px, py), Iso.sy(px, py, ht)); ctx.transform(K, face === 's' ? K / 2 : -K / 2, 0, K, 0, 0);
  if (flip) { ctx.translate(len, 0); ctx.scale(-1, 1); }
  ctx.globalAlpha = alpha; ctx.drawImage(a.img, rx, ry, rw, rh, 0, 0, len, ht); ctx.fillStyle = `rgba(0,0,0,${dark})`; ctx.fillRect(0, 0, len, ht); ctx.restore();
}
function drawInnerFace(ax, ay, bx, by, h, bd, hs) {
  const S = Iso.sx, Y = Iso.sy, c = PLASTER[bd.id % PLASTER.length], f = (k, d) => `rgb(${c[0] * k + d | 0},${c[1] * k + d | 0},${c[2] * k + d | 0})`;
  const quad = (z0, z1, col) => poly([S(ax, ay), Y(ax, ay, z0), S(bx, by), Y(bx, by, z0), S(bx, by), Y(bx, by, z1), S(ax, ay), Y(ax, ay, z1)], col);
  quad(0, h, f(0.78, 0));
  const wz = Math.min(h, 15); quad(0, wz, f(0.55, 4)); // 징두리
  quad(0, 2.5, 'rgba(20,16,12,0.75)'); // 걸레받이
  if (h > wz) { ctx.strokeStyle = 'rgba(255,240,210,0.12)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(S(ax, ay), Y(ax, ay, wz)); ctx.lineTo(S(bx, by), Y(bx, by, wz)); ctx.stroke(); }
  if (h > 26 && hs < 0.07) {  /* v2.1.29 0.22 → 0.07 (진짜 벽 장식이 생겨 빈 종이 · 액자는 드물게) */ const k = 0.25 + hs * 2, px = ax + (bx - ax) * k, py = ay + (by - ay) * k, qx = ax + (bx - ax) * (k + 0.32), qy = ay + (by - ay) * (k + 0.32); // 벽보 · 액자
    poly([S(px, py), Y(px, py, 20), S(qx, qy), Y(qx, qy, 20), S(qx, qy), Y(qx, qy, 32), S(px, py), Y(px, py, 32)], hs < 0.1 ? 'rgba(170,150,110,0.85)' : 'rgba(60,70,80,0.9)'); }
  else if (h > 20 && hs > 0.8) { ctx.fillStyle = 'rgba(40,30,20,0.25)'; ctx.beginPath(); ctx.ellipse((S(ax, ay) + S(bx, by)) / 2, (Y(ax, ay, h * 0.6) + Y(bx, by, h * 0.6)) / 2, 7, 4, 0, 0, TAU); ctx.fill(); } // 물 얼룩
}
// v2.1.29 벽 장식 (96절): 가게 안쪽(북 · 서) 벽 면에 쿼터뷰 기울임으로 붙임 · 가로 w(월드 단위) · z = 그림 윗변 높이 (벽 높이 38 · 징두리 15)
const WALL_DECOR = { fm_claw: { w: 20, z: 28 }, fm_slime: { w: 18, z: 26 }, fm_eggs: { w: 14, z: 22 }, fm_skull: { w: 16, z: 30 }, fm_tally: { w: 20, z: 28 }, fm_arrow: { w: 22, z: 20 }, fm_sun: { w: 16, z: 28 }, fm_star: { w: 16, z: 30 }, wd_menu: { w: 22, z: 31 }, wd_clock: { w: 11, z: 32 }, wd_cork: { w: 22, z: 30 }, wd_frame: { w: 20, z: 31 }, wd_poster: { w: 11, z: 31 }, wd_exit: { w: 12, z: 37 }, wd_hose: { w: 11, z: 26 }, wd_ac: { w: 20, z: 35 }, wd_cctv: { w: 7, z: 37 } };
const wallDecCache = {};
function wallDecor(tx, ty, face, ox, oy) {
  const d = World.wallDec && World.wallDec.get(ty * World.W + tx); if (!d) return;
  const a = propArt(d.key), F = WALL_DECOR[d.key]; if (!a || !F) return;
  const [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], K = ISO_K, hU = rh * F.w / rw, ck = d.key + face;
  let c = wallDecCache[ck]; // 미리 줄이고 · 벽 그늘(남쪽 면 연하게 · 동쪽 면 진하게)을 입혀 둠
  if (!c || c.src !== a.img) {
    const cw = Math.max(8, Math.round(F.w * K * 3)), ch = Math.max(8, Math.round(hU * K * 3));
    c = document.createElement('canvas'); c.width = cw; c.height = ch; c.src = a.img; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    if (rw > cw * 2) { const m = document.createElement('canvas'); m.width = Math.round(rw / 2); m.height = Math.round(rh / 2); m.getContext('2d').drawImage(a.img, rx, ry, rw, rh, 0, 0, m.width, m.height); g.drawImage(m, 0, 0, m.width, m.height, 0, 0, cw, ch); } else g.drawImage(a.img, rx, ry, rw, rh, 0, 0, cw, ch);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = face === 's' ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.32)'; g.fillRect(0, 0, cw, ch);
    wallDecCache[ck] = c;
  }
  ctx.save(); ctx.translate(Iso.sx(ox, oy), Iso.sy(ox, oy, F.z)); ctx.transform(K, face === 's' ? K / 2 : -K / 2, 0, K, 0, 0);
  ctx.drawImage(c, TILE / 2 - F.w / 2, 0, F.w, hU); ctx.restore();
}
function insideBid(tx, ty) { return G.inside && World.bid[ty * World.W + tx] === G.inside.id; }
function tileHeight(tx, ty) {
  const t = World.tileAt(tx, ty);
  if (t === T.BUILDING) return World.height[ty * World.W + tx] || 60;
  if (t === T.WALL) return insideBid(tx, ty) || (World.map === 'camp' && World.part.has(ty * World.W + tx)) ? cutWallH(tx, ty) : World.height[ty * World.W + tx];
  if (t === T.FLOOR || t === T.DOOR) return insideBid(tx, ty) ? 0 : World.height[ty * World.W + tx];
  if (t === T.PROP) return insideBid(tx, ty) ? World.height[ty * World.W + tx] : World.buildings[World.bid[ty * World.W + tx]].h; // 소품 / 바깥에서는 지붕
  if (t === T.LWALL || t === T.LPROP) return World.height[ty * World.W + tx];
  return 0;
}

function shopRoofTex(tx, ty, x0, y0, ht) { // v2.0.69 상가 지붕: 단색 + 회색 상자 대신 옥상 질감 (건물 옥상과 같은 후보)
  const roofs = ['r_concrete', 'r_gravel', 'r_tar', 'r_seoul1', 'r_seoul2', 'r_seoul3'].filter(k => ART.tex[k] && ART.tex[k].ready); if (!roofs.length) return;
  const r = ART.tex[roofs[Math.floor(hash2(Math.floor(tx / World.BLOCK) * 5 + 1, Math.floor(ty / World.BLOCK) * 3 + 7) * roofs.length)]], [rx, ry, rw, rh] = r.rect || [0, 0, r.img.width, r.img.height], q = 4, z = ZOOM * RES;
  ctx.save(); ctx.setTransform(ISO_K * z, ISO_K / 2 * z, -ISO_K * z, ISO_K / 2 * z, -G.cam.x * z, (-G.cam.y - ht * ISO_K) * z);
  ctx.drawImage(r.img, rx + (((tx % q) + q) % q) * rw / q, ry + (((ty % q) + q) % q) * rh / q, rw / q, rh / q, x0, y0, TILE + 0.5, TILE + 0.5); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(x0, y0, TILE + 0.5, TILE + 0.5); ctx.restore();
}
const SHOP_ALT = { 카페: ['sh_cafetable', 'sh_cafetable', 'sh_cafetable', 'sh_cafecounter', 'sh_boxes', 'sh_cart'], 분식집: ['sh_food', 'sh_cafetable', 'sh_boxes', 'sh_cafecounter'], 노래방: ['sh_karaoke', 'sh_karaoke', 'sh_cafetable', 'sh_boxes'],
  미용실: ['sh_salon', 'sh_salon', 'sh_cafecounter', 'sh_boxes'], 서점: ['sh_books', 'sh_books', 'sh_boxes'], 마트: ['sh_mart', 'sh_mart', 'sh_cart', 'sh_boxes', 'sh_checkout'], 약국: ['sh_cabinet', 'sh_cabinet', 'sh_boxes'],
  병원: ['sh_bed', 'sh_bed', 'sh_cabinet'], 학원: ['sh_school', 'sh_school', 'sh_books', 'sh_boxes'], 세탁소: ['sh_washer', 'sh_boxes'], PC방: ['sh_pc', 'sh_pc', 'sh_boxes'], 은행: ['sh_bank', 'sh_cabinet', 'sh_boxes'], 파출소: ['sh_police', 'sh_cabinet', 'sh_boxes'] }; // v2.0.83 홀로 놓인 소품 변형
const FadeA = new Map(); // v2.0.87 칸별 반투명 정도 (부드럽게 바뀜)
// v2.1.30 맵 둘레 한 줄짜리 담: 건물이 아닌 길 · 인도 바로 뒤에 서 있는 높이 60 짜리 벽이 (1) 앞쪽 바닥을 두 칸 가리고 (2) 플레이어가 가까우면 반투명해져 바닥 위에 어두운 띠가 덮인 것처럼 보이던 것 → 낮고 단단한 콘크리트 담
const RING_H = 26;
function ringWall(tx, ty) {
  if (World.map === 'camp' || (World.def && World.def.lab)) return false;
  const W = World.W, H = World.H; if (tx > 0 && ty > 0 && tx < W - 1 && ty < H - 1) return false;
  if (World.tiles[ty * W + tx] !== T.BUILDING) return false;
  const ix = tx === 0 ? 1 : tx === W - 1 ? W - 2 : tx, iy = ty === 0 ? 1 : ty === H - 1 ? H - 2 : ty; // 한 칸 안쪽
  return World.tiles[iy * W + ix] !== T.BUILDING; // 안쪽도 건물이면 진짜 건물의 바깥쪽 벽
}
function drawSolidTile(o) {
  const { tx, ty, t } = o, x0 = tx * TILE, y0 = ty * TILE, x1 = x0 + TILE, y1 = y0 + TILE;
  const h = hash2(tx, ty);
  if (o.fadeA < 1) ctx.globalAlpha = o.fadeA;
  if (t === T.BUILDING && ringWall(tx, ty)) {
    const g = 74 + Math.floor(h * 12), W = World.W, H = World.H, nb = (x, y) => (x >= 0 && y >= 0 && x < W && y < H && World.tiles[y * W + x] === T.BUILDING ? Math.min(RING_H, tileHeight(x, y)) : 0);
    drawBox(x0, y0, x1, y1, RING_H, `rgb(${g + 12},${g + 9},${g + 4})`, `rgb(${g - 30},${g - 32},${g - 36})`, `rgb(${g - 18},${g - 20},${g - 24})`, nb(tx, ty + 1), nb(tx + 1, ty), 0);
    ctx.globalAlpha = 1; return;
  }
  if (t === T.BUILDING) {
    const s = World.shade[ty * World.W + tx], ht = World.height[ty * World.W + tx] || 60;
    const b = 72 + Math.floor(s * 38);
    const ruin = ht < 44, glass = World.def && World.def.tall && ht > FLOOR_H * 5.5; // v1.21 층 높이가 커진 만큼 기준 층수 ↓ // v1.6 강남 유리 고층 빌딩: 푸른 유리 외벽
    const top = ruin ? `rgb(${b - 8},${b - 14},${b - 20})` : glass ? `rgb(${b - 22},${b - 10},${b + 6})` : `rgb(${b},${b - 3},${b - 8})`;
    const south = glass ? `rgb(${b - 52},${b - 40},${b - 22})` : `rgb(${b - 34},${b - 37},${b - 42})`, east = glass ? `rgb(${b - 40},${b - 28},${b - 10})` : `rgb(${b - 20},${b - 23},${b - 28})`;
    if (ruin && World.map !== 'camp' && (tx <= 1 || ty <= 1 || tx >= World.W - 2 || ty >= World.H - 2)) { // v2.1.30 맵 둘레의 무너진 건물 두 줄: 바닥처럼 납작한 잔해 판이라 땅이 이어지다 끊기는 것처럼 보이던 것 → 낮은 콘크리트 담 (창 없이 · 윗턱)
      const g = 70 + Math.floor(h * 10), wh = 30;
      drawBox(x0, y0, x1, y1, wh, `rgb(${g + 10},${g + 7},${g + 2})`, `rgb(${g - 32},${g - 34},${g - 38})`, `rgb(${g - 20},${g - 22},${g - 26})`, Math.min(wh, tileHeight(tx, ty + 1)), Math.min(wh, tileHeight(tx + 1, ty)), 0);
      ctx.globalAlpha = 1; return;
    }
    if (ruin) { drawRuinTile(tx, ty, x0, y0, ht, b, h); ctx.globalAlpha = 1; return; } // v1.10 무너진 건물
    const sz = tileHeight(tx, ty + 1), ez = tileHeight(tx + 1, ty);
    const fv = facadeVariant(tx, ty, glass, ht);
    if (fv) drawTexBuilding(tx, ty, x0, y0, x1, y1, ht, sz, ez, fv, s); // v1.19 그림 질감
    else {
      drawBox(x0, y0, x1, y1, ht, top, south, east, sz, ez, tx * 977 + ty);
      if (!glass && Settings.detail) drawFacadeBase(tx, ty, x0, y0, x1, y1, sz, ez, h); // v1.10 1층 셔터·때
    }
    City.drawSign(tx, ty); // v1.2 한글 네온 간판
    if (Settings.detail) { City.drawFacade(tx, ty); City.drawBanner(tx, ty); } // v2.0.92 외벽 부품 · v1.56 현수막 · 전단지
    if (!glass && Settings.detail) drawDongNo(tx, ty, ht, ez, h); // v1.21 아파트 동 번호
    if (Settings.detail) drawRoof(tx, ty, x0, y0, x1, y1, ht, b, h, glass, fv);
    else if (h < 0.04) drawBox(x0 + 9, y0 + 9, x1 - 9, y1 - 9, ht + 8, '#4a4a4e', '#2e2e32', '#3a3a3e', ht, ht, 0); // 옥상 환풍기
  } else if (t === T.PROP && insideBid(tx, ty)) { // 실내 소품 (v0.15)
    const bd = World.buildings[World.bid[ty * World.W + tx]], S = SHOP_STYLES[bd.style], ph = tileHeight(tx, ty);
    const ov = World.propKey && World.propKey.get(ty * World.W + tx), ak = ov && propArt(ov) ? ov : ART.shopArt[bd.name] && ART.shopArt[bd.name].obj; // v2.0.95 가게별 배치 규칙으로 정한 그림
    if (ak && propArt(ak)) { // v1.25 실내 소품 그림: 같은 건물 소품이 좌우(x)로 이어지면 그대로, 위아래(y)로 이어지면 뒤집음
      const runY = World.tileAt(tx, ty - 1) === T.PROP || World.tileAt(tx, ty + 1) === T.PROP, runX = World.tileAt(tx - 1, ty) === T.PROP || World.tileAt(tx + 1, ty) === T.PROP;
      let key = ak, fl = runY && !runX;
      { const pf = World.propFlip && World.propFlip.get(ty * World.W + tx); if (pf !== undefined) fl = pf; } // v2.1.20 가게 배치가 정한 방향 (벽 · 계산대가 손님 쪽을 봄)
      if (!ov && !runX && !runY && SHOP_ALT[bd.name]) { const hh = hash2(tx * 7 + 3, ty * 5 + 1), L = SHOP_ALT[bd.name]; key = L[Math.floor(hh * L.length)]; fl = hh * 10 % 1 > 0.5; } // v2.0.83 줄이 아닌 홀로 놓인 소품은 종류·방향을 섞음
      drawPropArt(propArt(key) ? key : ak, Iso.sx(x0 + 16, y0 + 16), Iso.sy(x0 + 16, y0 + 16), fl);
      ctx.globalAlpha = 1; return;
    }
    const ins = bd.style === 'table' || bd.style === 'washer' ? 5 : 2; // 식탁·세탁기는 한 칸 안에서 작게
    let bx0 = x0 + ins, by0 = y0 + ins, bx1 = x1 - ins, by1 = y1 - ins;
    if (bd.style === 'counter' || bd.style === 'shelf' || bd.style === 'desk') { // v2.0.76 진열대 · 카운터 · 책상 줄은 한 칸 전체가 아니라 얇은 판으로 (줄 방향으로는 이어 붙임)
      const Wd = World.W, nb = (dx, dy) => World.tileAt(tx + dx, ty + dy) === T.PROP && World.bid[(ty + dy) * Wd + tx + dx] === World.bid[ty * Wd + tx], rx = nb(-1, 0) || nb(1, 0), ry = nb(0, -1) || nb(0, 1), dep = bd.style === 'shelf' ? 12 : 15, m = (32 - dep) / 2;
      if (rx && !ry) { bx0 = x0; bx1 = x1; by0 = y0 + m; by1 = y1 - m; } else if (ry && !rx) { by0 = y0; by1 = y1; bx0 = x0 + m; bx1 = x1 - m; }
    }
    drawBox(bx0, by0, bx1, by1, ph, S.c[0], S.c[1], S.c[2], 0, 0, 0);
    if (bd.style === 'shelf') { // 진열 상품 (색 점)
      for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#c84a3a', '#d8b040', '#4a8ac8'][(tx + ty + i) % 3]; ctx.fillRect(Iso.sx(x0 + 8 + i * 8, y0 + 16) - 2, Iso.sy(x0 + 8 + i * 8, y0 + 16, ph) - 3, 4, 3); }
    } else if (bd.style === 'desk') { // 모니터 불빛
      drawBox(x0 + 10, y0 + 12, x1 - 10, y1 - 12, ph + 14, '#1a1c20', '#7ab8e8', '#4a7aa8', ph, ph, 0);
    } else if (bd.style === 'washer') {
      ctx.fillStyle = '#3a4048'; ctx.beginPath(); ctx.arc(Iso.sx(x0 + 16, y1 - 5), Iso.sy(x0 + 16, y1 - 5, ph * 0.5), 5, 0, TAU); ctx.fill();
    }
  } else if (t === T.WALL || t === T.FLOOR || t === T.DOOR || t === T.PROP) { // 들어갈 수 있는 건물 (상가) · 소품 칸은 바깥에서 지붕
    const i = ty * World.W + tx, s = World.shade[i], cut = insideBid(tx, ty) || (World.map === 'camp' && World.part.has(i)), ht = tileHeight(tx, ty);
    const b = 92 + Math.floor(s * 30);
    const top = `rgb(${b + 6},${b - 10},${b - 26})`, south = `rgb(${b - 40},${b - 52},${b - 62})`, east = `rgb(${b - 24},${b - 36},${b - 46})`;
    const isPart = t === T.WALL && World.part && World.part.has(i); // v2.0.71 안쪽 칸막이
    const sf = t === T.WALL && !cut && !isPart && shopFront(i); // v1.31.1 들어갈 수 있는 상가 외벽 그림 (가게 앞모습 + 위층 외벽)
    if (sf) drawTexBuilding(tx, ty, x0, y0, x1, y1, ht, tileHeight(tx, ty + 1), tileHeight(tx + 1, ty), sf.upper, s, sf.front);
    else if (isPart && cut) { // 얇은 칸막이: 칸 가운데 8px 짜리 띠 (이웃 벽 방향으로 이어짐 · 바깥벽에 닿는 쪽은 20px 더 늘려 틈 메움)
      const bd = World.buildings[World.bid[i]] || { id: 0 }, c = PLASTER[bd.id % PLASTER.length], f = (k, d = 0) => `rgb(${c[0] * k + d | 0},${c[1] * k + d | 0},${c[2] * k + d | 0})`, Wd = World.W;
      const isW = (dx, dy) => World.tileAt(tx + dx, ty + dy) === T.WALL && World.bid[(ty + dy) * Wd + tx + dx] === World.bid[i], isP = (dx, dy) => World.part.has((ty + dy) * Wd + tx + dx), ex = (dx, dy) => (isW(dx, dy) && !isP(dx, dy) ? 20 : 0);
      const hz = isW(-1, 0) || isW(1, 0), vt = isW(0, -1) || isW(0, 1), parts = [];
      // v2.0.111 모서리(ㄱ자 · T자): 이웃이 없는 쪽 끝은 칸 가장자리까지 늘리지 않고 반대쪽 칸막이 두께(12~20)에서 끝냄 — 예전엔 12px 짜리 토막이 튀어나와 한쪽이 반 칸 떠 보였음
      if (hz) parts.push([isW(-1, 0) ? x0 - ex(-1, 0) : vt ? x0 + 12 : x0, y0 + 12, isW(1, 0) ? x1 + ex(1, 0) : vt ? x0 + 20 : x1, y0 + 20]);
      if (vt) parts.push([x0 + 12, isW(0, -1) ? y0 - ex(0, -1) : hz ? y0 + 12 : y0, x0 + 20, isW(0, 1) ? y1 + ex(0, 1) : hz ? y0 + 20 : y1]); if (!hz && !vt) parts.push([x0 + 10, y0 + 10, x0 + 22, y0 + 22]);
      const S = Iso.sx, Y = Iso.sy, kind = World.partKind && World.partKind.get(i), isGlass = !!(World.glass && World.glass.has(i)), pt = kind && ART.tex['pt' + kind] && ART.tex['pt' + kind].ready ? ART.tex['pt' + kind] : null;
      for (const [a0, b0, a1, b1] of parts) {
        if (isGlass && pt) poly([S(a0, b0), Y(a0, b0, ht), S(a1, b0), Y(a1, b0, ht), S(a1, b1), Y(a1, b1, ht), S(a0, b1), Y(a0, b1, ht)], '#3d444c'); // v2.0.76 유리 칸막이: 속이 빈 틀 (뒤가 비쳐 보임)
        else drawBox(a0, b0, a1, b1, ht, f(0.62), f(0.78), f(0.66), 0, 0, 0);
        const pk = ['pt1', 'pt2', 'pt3', 'pt4', 'pt5', 'pt6'].filter(k => ART.tex[k] && ART.tex[k].ready), tx2 = pt || (pk.length ? ART.tex[pk[Math.floor(hash2(bd.id * 7 + 1, ty * 3 + tx) * pk.length)]] : null), al = isGlass ? 0.6 : 1; // 칸막이 그림(64절) — 줄마다 가게 종류에 맞는 재질
        if (tx2 && b1 - b0 <= 12 && a1 - a0 > 12) partFace(tx2, 's', a0, b1, a1 - a0, ht, tx & 1, 0.12, al);
        else if (tx2 && a1 - a0 <= 12 && b1 - b0 > 12) partFace(tx2, 'e', a1, b1, b1 - b0, ht, ty & 1, 0.28, al);
      }
      const pps = ['pp1', 'pp2', 'pp3'].filter(k => ART.tex[k] && ART.tex[k].ready); // 끝 기둥: 방 문 틈 양옆 (이웃 벽이 없는 쪽 끝)
      if (pps.length) { const post = (px, py) => { const a = ART.tex[pps[Math.floor(hash2(bd.id * 3 + 5, 1) * pps.length)]], [rx, ry, rw, rh] = a.rect, top = Iso.sy(px, py, ht + 3), H = Iso.sy(px, py, 0) - top, Wd = H * rw / rh; ctx.drawImage(a.img, rx, ry, rw, rh, Iso.sx(px, py) - Wd / 2, top, Wd, H); };
        for (const [a0, b0, a1, b1] of parts) { if (a1 - a0 > 12 && b1 - b0 <= 12) { if (!isW(-1, 0)) post(a0 + 4, y0 + 16); if (!isW(1, 0)) post(a1 - 4, y0 + 16); } else if (b1 - b0 > 12 && a1 - a0 <= 12) { if (!isW(0, -1)) post(x0 + 16, b0 + 4); if (!isW(0, 1)) post(x0 + 16, b1 - 4); } } }
    }
    else if (t === T.WALL && cut) { // v1.49.11 잘린 벽 · v2.0.70 얇게: 칸 전체가 아니라 바깥쪽 가장자리 12px 만 벽 (안쪽 공간이 넓어 보임)
      const bd = World.buildings[World.bid[i]], sz = tileHeight(tx, ty + 1), ez = tileHeight(tx + 1, ty), S = Iso.sx, Y = Iso.sy, TH = 12;
      const strips = [];
      if (ty === bd.y1) strips.push([x0, y1 - TH, x1, y1, 's']); if (ty === bd.y0) strips.push([x0, y0, x1, y0 + TH, 'n']);
      if (tx === bd.x1) strips.push([x1 - TH, y0, x1, y1, 'e']); if (tx === bd.x0) strips.push([x0, y0, x0 + TH, y1, 'w']);
      if (!strips.length) strips.push([x0, y0, x1, y1, 'f']); // 안쪽 칸막이 (지금은 없음)
      for (const [a0, b0, a1, b1, k] of strips) {
        const sInner = k === 'n' || (k === 'f' && ty !== bd.y1), eInner = k === 'w' || (k === 'f' && tx !== bd.x1);
        if (k === 'n' ? true : (sz >= 0 && sz < ht)) { if (sInner) { drawInnerFace(a0, b1, a1, b1, ht, bd, World.wallDec && World.wallDec.has(ty * World.W + tx) ? 0.5 : h); wallDecor(tx, ty, 's', a0, b1); } else poly([S(a0, b1), Y(a0, b1, k === 'f' ? sz : 0), S(a1, b1), Y(a1, b1, k === 'f' ? sz : 0), S(a1, b1), Y(a1, b1, ht), S(a0, b1), Y(a0, b1, ht)], south); }
        if (k === 'w' ? true : (ez >= 0 && ez < ht)) { if (eInner) { drawInnerFace(a1, b0, a1, b1, ht, bd, World.wallDec && World.wallDec.has(ty * World.W + tx) ? 0.5 : hash2(tx + 3, ty)); wallDecor(tx, ty, 'e', a1, b1); } else poly([S(a1, b0), Y(a1, b0, k === 'f' ? ez : 0), S(a1, b1), Y(a1, b1, k === 'f' ? ez : 0), S(a1, b1), Y(a1, b1, ht), S(a1, b0), Y(a1, b0, ht)], east); }
        poly([S(a0, b0), Y(a0, b0, ht), S(a1, b0), Y(a1, b0, ht), S(a1, b1), Y(a1, b1, ht), S(a0, b1), Y(a0, b1, ht)], '#4a443b'); // 벽 윗면 (얇은 띠)
        ctx.strokeStyle = 'rgba(210,190,160,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(S(a0, b1), Y(a0, b1, ht)); ctx.lineTo(S(a1, b1), Y(a1, b1, ht)); ctx.lineTo(S(a1, b0), Y(a1, b0, ht)); ctx.stroke();
      }
    } else if (t === T.WALL && !isPart) {
      drawBox(x0, y0, x1, y1, ht, top, south, east, tileHeight(tx, ty + 1), tileHeight(tx + 1, ty), tx * 977 + ty);
    } else if (t === T.FLOOR || t === T.PROP || isPart) { // 지붕 (바깥에서만 · 칸막이 위도 같은 지붕)
      drawBox(x0, y0, x1, y1, ht, `rgb(${b - 20},${b - 26},${b - 32})`, south, east, -1, -1, 0);
      shopRoofTex(tx, ty, x0, y0, ht); if (Settings.detail) drawRoof(tx, ty, x0, y0, x1, y1, ht, b, h, false, null); else if (h < 0.05) drawBox(x0 + 8, y0 + 8, x1 - 8, y1 - 8, ht + 10, '#4a4a4e', '#2e2e32', '#3a3a3e', ht, ht, 0); // v2.0.69 들어갈 수 있는 상가 옥상도 일반 건물처럼 옥상 그림 + 난간 + 실외기 · 물탱크 그림
    } else if (cut) { // v1.49.11 안에 있을 때 출입문: 문턱만 (낮아진 앞벽 위에 문틀·간판이 떠 있지 않게)
      const S = Iso.sx, Y = Iso.sy; poly([S(x0, y0), Y(x0, y0, 0), S(x1, y0), Y(x1, y0, 0), S(x1, y1), Y(x1, y1, 0), S(x0, y1), Y(x0, y1, 0)], 'rgba(30,26,22,0.55)');
    } else { // 출입문: 위쪽 문틀만, 아래는 어두운 입구
      const bd = World.buildings[World.bid[i]], LIN = 54;
      const S = Iso.sx, Y = Iso.sy;
      if (bd.south) poly([S(x0, y1), Y(x0, y1, 0), S(x1, y1), Y(x1, y1, 0), S(x1, y1), Y(x1, y1, LIN), S(x0, y1), Y(x0, y1, LIN)], 'rgba(10,8,6,0.85)');
      else poly([S(x1, y0), Y(x1, y0, 0), S(x1, y1), Y(x1, y1, 0), S(x1, y1), Y(x1, y1, LIN), S(x1, y0), Y(x1, y0, LIN)], 'rgba(10,8,6,0.85)');
      drawBox(x0, y0, x1, y1, ht, top, south, east, bd.south ? LIN : -1, bd.south ? -1 : LIN, 0);
      // 간판 (문 위 노란 띠) · v1.47 그림 판이 있으면 문 두 칸에 반씩 나눠 그림 (깊이 순서 유지)
      const z0 = LIN + 6, z1 = LIN + 22, da = City.signArt('door');
      if (da) { const idx = bd.door.findIndex(([x, y]) => x === tx && y === ty), v = doorSignVar(bd.name), r = da.rects[v], half = bd.south ? idx : 1 - idx, bh = da.bh[v], dh = 16 / bh;
        const cw = Math.min(r[2] / 2, r[3] * TILE / dh); // v2.0.99 가로로 긴 판 그림은 세로로 늘리지 않고 양 끝 조각을 한 칸씩 (원래 비율 유지)
        ctx.save(); City.faceTransform(tx, ty, bd.south ? 's' : 'e', z1); ctx.drawImage(da.img, half ? r[0] + r[2] - cw : r[0], r[1], cw, r[3], 0, 0, TILE, dh); ctx.restore(); }
      else if (bd.south) poly([S(x0, y1), Y(x0, y1, z0), S(x1, y1), Y(x1, y1, z0), S(x1, y1), Y(x1, y1, z1), S(x0, y1), Y(x0, y1, z1)], '#c9a24a');
      else poly([S(x1, y0), Y(x1, y0, z0), S(x1, y1), Y(x1, y1, z0), S(x1, y1), Y(x1, y1, z1), S(x1, y0), Y(x1, y0, z1)], '#c9a24a');
    }
  } else if (t === T.LWALL && World.def && World.def.tower) { // v1.78 스카이타워 벽: 푸른 유리 칸막이 + 금속 틀 · 가끔 보랏빛 뿌리
    const ht = tileHeight(tx, ty), S = Iso.sx, Y = Iso.sy;
    drawBox(x0, y0, x1, y1, ht, '#3e4a58', '#232a34', '#2e3744', tileHeight(tx, ty + 1), tileHeight(tx + 1, ty), 0);
    if (!dunWallTex(tx, ty, ht) && tileHeight(tx, ty + 1) === 0) {
      poly([S(x0 + 2, y1), Y(x0 + 2, y1, 10), S(x1 - 2, y1), Y(x1 - 2, y1, 10), S(x1 - 2, y1), Y(x1 - 2, y1, ht - 8), S(x0 + 2, y1), Y(x0 + 2, y1, ht - 8)], h < 0.5 ? 'rgba(120,170,210,0.35)' : 'rgba(90,130,170,0.3)');
      if (h > 0.85) poly([S(x0 + 6, y1), Y(x0 + 6, y1, 4), S(x0 + 12, y1), Y(x0 + 12, y1, 4), S(x0 + 16, y1), Y(x0 + 16, y1, ht - 10), S(x0 + 10, y1), Y(x0 + 10, y1, ht - 14)], 'rgba(110,40,100,0.75)'); // 뿌리
    }
  } else if (t === T.LWALL) { // v1.5 연구소 벽 (콘크리트 + 아래쪽 경고 띠 + 가끔 패널 불빛)
    const ht = tileHeight(tx, ty), S = Iso.sx, Y = Iso.sy;
    drawBox(x0, y0, x1, y1, ht, '#3c4048', '#23262c', '#2d3138', tileHeight(tx, ty + 1), tileHeight(tx + 1, ty), 0);
    if (!dunWallTex(tx, ty, ht) && tileHeight(tx, ty + 1) === 0) {
      poly([S(x0, y1), Y(x0, y1, 6), S(x1, y1), Y(x1, y1, 6), S(x1, y1), Y(x1, y1, 11), S(x0, y1), Y(x0, y1, 11)], tx % 2 ? '#8a7020' : '#1a1a1a');
      if (h < 0.1) poly([S(x0 + 10, y1), Y(x0 + 10, y1, 26), S(x0 + 18, y1), Y(x0 + 18, y1, 26), S(x0 + 18, y1), Y(x0 + 18, y1, 34), S(x0 + 10, y1), Y(x0 + 10, y1, 34)], Math.sin(G.time * 3 + tx) > 0 ? '#40ff70' : '#1a4a24');
    }
  } else if (t === T.LPROP && dunPropArt(tx, ty, x0, y0, h)) { /* v1.79 장비 · 집기 그림 */
  } else if (t === T.LPROP && World.def && World.def.tower) { // v1.78 스카이타워 사무 집기: 낮은 것 = 책상 + 모니터, 높은 것 = 서류장
    const ht = tileHeight(tx, ty);
    if (ht < 30) { drawBox(x0 + 3, y0 + 5, x1 - 3, y1 - 5, 20, '#7a6248', '#4a3a2a', '#5e4a36', 0, 0, 0); drawBox(x0 + 10, y0 + 12, x1 - 10, y1 - 14, 30, '#2a2e34', '#16181c', '#202328', 20, 20, 0); }
    else drawBox(x0 + 5, y0 + 5, x1 - 5, y1 - 5, ht, '#6a6e74', '#3e4246', '#52565c', 0, 0, 0);
  } else if (t === T.LPROP) { // 실험 장비: 낮은 것 = 작업대, 높은 것 = 배양 탱크 (초록 빛)
    const ht = tileHeight(tx, ty);
    if (ht < 30) {
      drawBox(x0 + 3, y0 + 3, x1 - 3, y1 - 3, ht, '#6a727c', '#3a4048', '#4e555e', 0, 0, 0);
      ctx.fillStyle = h < 0.5 ? '#7ab8e8' : '#c84a3a'; ctx.fillRect(Iso.sx(x0 + 12, y0 + 12) - 3, Iso.sy(x0 + 12, y0 + 12, ht) - 4, 6, 3);
    } else {
      drawBox(x0 + 4, y0 + 4, x1 - 4, y1 - 4, 8, '#4a525c', '#2a2e34', '#363c44', 0, 0, 0);
      drawBox(x0 + 6, y0 + 6, x1 - 6, y1 - 6, ht, 'rgba(120,255,150,0.55)', 'rgba(60,170,90,0.55)', 'rgba(80,200,110,0.55)', 8, 8, 0);
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(Iso.sx(x0 + 16, y0 + 16), Iso.sy(x0 + 16, y0 + 16, 24), 80, 0.6, 'rgba(90,255,140,A)');
    }
  } else if (t === T.CAR && City.carSkip.has(ty * World.W + tx)) { /* 버스·경찰차는 소품으로 그림 */
  } else if (t === T.CAR) {
    const cols = [['#7b4a32', '#4b2a1a', '#5f3824'], ['#56626e', '#333b44', '#454f5a'], ['#6d6a44', '#43412a', '#575536'], ['#44566a', '#28323e', '#364556'], ['#8a8a86', '#555552', '#6e6e6a'], ['#6a2a2a', '#401818', '#552020']];
    const burnt = isBurningCar(tx, ty);
    const c = burnt ? ['#2a2624', '#171514', '#201d1b'] : cols[Math.floor(h * cols.length)];
    const vert = (tx % World.BLOCK) < World.ROADW, carKeys = ['car_a', 'car_b', 'car_c'].filter(k => propArt(k)); // v1.18 차량 그림
    const ck = burnt && propArt('car_burnt') ? 'car_burnt' : carKeys.length ? carKeys[Math.floor(h * 97) % carKeys.length] : null;
    if (ck) { drawPropArt(ck, Iso.sx(x0 + 16, y0 + 16), Iso.sy(x0 + 16, y0 + 16), vert); }
    else drawCarShape(x0 + 16, y0 + 16, vert, c, h, { burnt });
  } else if (t === T.BARRICADE && propArt('sandbags')) { // v1.18 그림
    drawPropArt('sandbags', Iso.sx(x0 + 16, y0 + 16), Iso.sy(x0 + 16, y0 + 16), (tx + ty) % 2 === 0);
  } else if (t === T.BARRICADE) { // v1.10 모래주머니 3단 + 위에 철조망
    const S = Iso.sx, Y = Iso.sy;
    for (let r = 0; r < 3; r++) {
      const z0 = r * 7, z1 = z0 + 7, off = r % 2 ? 4 : 0, sh = r === 2 ? 2 : 0;
      drawBox(x0 + 1 + sh, y0 + 1 + sh, x1 - 1 - sh, y1 - 1 - sh, z1, r % 2 ? '#a08658' : '#958050', '#6a5434', '#7e6640', z0, z0, 0);
      ctx.strokeStyle = 'rgba(40,30,18,0.55)'; ctx.lineWidth = 1; ctx.beginPath(); // 주머니 이음새
      for (let k = 8 + off; k < TILE; k += 12) { ctx.moveTo(S(x0 + k, y1 - 1 - sh), Y(x0 + k, y1 - 1 - sh, z0)); ctx.lineTo(S(x0 + k, y1 - 1 - sh), Y(x0 + k, y1 - 1 - sh, z1)); ctx.moveTo(S(x1 - 1 - sh, y0 + k), Y(x1 - 1 - sh, y0 + k, z0)); ctx.lineTo(S(x1 - 1 - sh, y0 + k), Y(x1 - 1 - sh, y0 + k, z1)); }
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(150,150,150,0.6)'; ctx.beginPath(); // 철조망
    for (let k = 0; k <= TILE; k += 4) { const px = S(x0 + k, y0 + 16), py = Y(x0 + k, y0 + 16, 24 + (k % 8 ? 3 : 0)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
    if (h < 0.15) { ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, 21)); ctx.lineTo(S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, 34)); ctx.stroke(); ctx.lineWidth = 1; } // 말뚝
  }
  ctx.globalAlpha = 1;
}

// v1.11 버려진 차: 바퀴 · 떠 있는 차체 · 유리창 운전석 · 앞뒤 등 · 녹 · 깨진 유리. vert = 세로 차선(길이가 y 방향)
function drawCarShape(cx, cy, vert, c, h, o = {}) {
  const L = o.L || 13, Wd = o.W || 8, S = Iso.sx, Y = Iso.sy, k = o.k || 1; // k: 높이 배율 (v1.21 실제 스케일 승용차 1.45)
  const R = (a0, a1, b0, b1) => vert ? [cx + b0, cy + a0, cx + b1, cy + a1] : [cx + a0, cy + b0, cx + a1, cy + b1]; // a: 길이축, b: 폭축
  const front = h * 7 % 1 < 0.5 ? 1 : -1; // 앞쪽 방향
  for (const a of [-L + 3 * k, L - 6 * k]) for (const b of [-Wd, Wd - 3 * k]) { const r = R(a, a + 3 * k, b, b + 3 * k); drawBox(r[0], r[1], r[2], r[3], 5 * k, '#111', '#0a0a0a', '#0e0e0e', 0, 0, 0); } // 바퀴
  const body = R(-L, L, -Wd, Wd);
  drawBox(body[0], body[1], body[2], body[3], 11 * k, c[0], c[1], c[2], 3 * k, 3 * k, 0);
  // 운전석: 뒤쪽으로 치우친 짧은 상자, 옆면은 유리
  const ca = front > 0 ? [-L + 3 * k, L * 0.45] : [-L * 0.45, L - 3 * k], cab = R(ca[0], ca[1], -Wd + 1.5, Wd - 1.5);
  const glass = o.burnt ? '#0a0a0a' : '#1b2430', glassE = o.burnt ? '#0d0d0d' : '#24303e';
  drawBox(cab[0], cab[1], cab[2], cab[3], (o.tall ? 22 : 18) * k, o.roof || c[0], glass, glassE, 11 * k, 11 * k, 0);
  if (!o.burnt && h * 13 % 1 < 0.35) { // 깨진 앞유리
    ctx.strokeStyle = 'rgba(200,220,235,0.5)'; ctx.lineWidth = 1; const fx = S(cab[2], cab[3]), fy = Y(cab[2], cab[3], 15 * k);
    ctx.beginPath(); ctx.moveTo(fx - 4, fy - 2); ctx.lineTo(fx, fy); ctx.lineTo(fx - 2, fy + 3); ctx.moveTo(fx, fy); ctx.lineTo(fx + 3, fy - 3); ctx.stroke();
  }
  // 앞뒤 등 (화면에 보이는 남·동쪽 끝)
  const endFace = vert ? cy + L : cx + L, lit = front > 0 ? (o.burnt ? '#332' : '#e8dca0') : '#a02020';
  if (vert) { poly([S(cx - Wd + 1, endFace), Y(cx - Wd + 1, endFace, 7 * k), S(cx - Wd + 4, endFace), Y(cx - Wd + 4, endFace, 7 * k), S(cx - Wd + 4, endFace), Y(cx - Wd + 4, endFace, 9.5 * k), S(cx - Wd + 1, endFace), Y(cx - Wd + 1, endFace, 9.5 * k)], lit); poly([S(cx + Wd - 4, endFace), Y(cx + Wd - 4, endFace, 7 * k), S(cx + Wd - 1, endFace), Y(cx + Wd - 1, endFace, 7 * k), S(cx + Wd - 1, endFace), Y(cx + Wd - 1, endFace, 9.5 * k), S(cx + Wd - 4, endFace), Y(cx + Wd - 4, endFace, 9.5 * k)], lit); }
  else { poly([S(endFace, cy - Wd + 1), Y(endFace, cy - Wd + 1, 7 * k), S(endFace, cy - Wd + 4), Y(endFace, cy - Wd + 4, 7 * k), S(endFace, cy - Wd + 4), Y(endFace, cy - Wd + 4, 9.5 * k), S(endFace, cy - Wd + 1), Y(endFace, cy - Wd + 1, 9.5 * k)], lit); poly([S(endFace, cy + Wd - 4), Y(endFace, cy + Wd - 4, 7 * k), S(endFace, cy + Wd - 1), Y(endFace, cy + Wd - 1, 7 * k), S(endFace, cy + Wd - 1), Y(endFace, cy + Wd - 1, 9.5 * k), S(endFace, cy + Wd - 4), Y(endFace, cy + Wd - 4, 9.5 * k)], lit); }
  // 문 이음새 (옆면)
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath();
  if (vert) { const x = cx + Wd; ctx.moveTo(S(x, cy), Y(x, cy, 4 * k)); ctx.lineTo(S(x, cy), Y(x, cy, 11 * k)); } else { const y = cy + Wd; ctx.moveTo(S(cx, y), Y(cx, y, 4 * k)); ctx.lineTo(S(cx, y), Y(cx, y, 11 * k)); }
  ctx.stroke();
  if (h * 31 % 1 < 0.4 || o.burnt) { ctx.fillStyle = o.burnt ? 'rgba(0,0,0,0.4)' : 'rgba(90,50,25,0.45)'; ctx.beginPath(); ctx.ellipse(S(cx, cy) + (h - 0.5) * 10, Y(cx, cy, 11 * k), 5 * k, 2.5 * k, 0, 0, TAU); ctx.fill(); } // 녹·그을음
}

// v1.10 무너진 건물: 한 칸을 2×2 조각으로 나눠 높이가 들쭉날쭉한 콘크리트 + 철근 + 꺾인 바닥판
function drawRuinTile(tx, ty, x0, y0, ht, b, h) {
  // v1.31.2 잔해 그림이 있으면: 회색 상자 대신 칸마다 잔해 더미 (흙 바닥 + 더미 하나 · 크기·방향 칸마다 다르게). 막히는 칸인 건 그대로
  const piles = ['rubble_a', 'rubble_b', 'slab', 'debris', 'rubble_a', 'rubble_b'].filter(propArt);
  if (piles.length) {
    const S = Iso.sx, Y = Iso.sy, k = hash2(tx * 7 + 1, ty * 13 + 5);
    poly([S(x0, y0), Y(x0, y0, 1), S(x0 + TILE, y0), Y(x0 + TILE, y0, 1), S(x0 + TILE, y0 + TILE), Y(x0 + TILE, y0 + TILE, 1), S(x0, y0 + TILE), Y(x0, y0 + TILE, 1)], `rgb(${b - 30},${b - 36},${b - 42})`);
    const key = piles[Math.floor(k * piles.length)], fit = ART.propFit[key] || { w: 60 };
    drawPropArt(key, S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16), k > 0.5, (TILE * 2 * ISO_K * (1.0 + h * 0.35)) / fit.w);
    return;
  }
  const q = TILE / 2;
  const cols = (k) => { const c = b - 12 + Math.floor(k * 18); return [`rgb(${c},${c - 6},${c - 13})`, `rgb(${c - 38},${c - 42},${c - 48})`, `rgb(${c - 24},${c - 28},${c - 34})`]; };
  const nb = (dx, dy) => tileHeight(tx + dx, ty + dy);
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { // 뒤 → 앞 순서
    const k = hash2(tx * 4 + i * 17, ty * 4 + j * 29), hh = Math.max(6, ht * (0.35 + k * 0.75));
    const ax = x0 + i * q, ay = y0 + j * q, c = cols(k);
    const sz = j === 1 ? Math.min(hh, nb(0, 1)) : 0, ez = i === 1 ? Math.min(hh, nb(1, 0)) : 0;
    drawBox(ax, ay, ax + q, ay + q, hh, c[0], c[1], c[2], j === 1 ? (nb(0, 1) >= hh ? -1 : sz) : 0, i === 1 ? (nb(1, 0) >= hh ? -1 : ez) : 0, 0);
    if (k > 0.55) { // 부서진 창 구멍
      const S = Iso.sx, Y = Iso.sy, zz = hh * 0.45;
      if (j === 1) poly([S(ax + 4, ay + q), Y(ax + 4, ay + q, zz), S(ax + 11, ay + q), Y(ax + 11, ay + q, zz), S(ax + 11, ay + q), Y(ax + 11, ay + q, zz + 7), S(ax + 4, ay + q), Y(ax + 4, ay + q, zz + 7)], '#0d0e10');
    }
    if (k < 0.3) { // 철근
      ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let r = 0; r < 3; r++) { const px = ax + 3 + r * 5, py = ay + 5 + r * 3; ctx.moveTo(Iso.sx(px, py), Iso.sy(px, py, hh)); ctx.lineTo(Iso.sx(px + (r - 1) * 2, py), Iso.sy(px, py, hh + 7 + r * 3)); }
      ctx.stroke(); ctx.lineWidth = 1;
    }
  }
  if (h < 0.2) { // 기울어진 바닥판
    const S = Iso.sx, Y = Iso.sy, z = ht * 0.5;
    poly([S(x0 + 2, y0 + 6), Y(x0 + 2, y0 + 6, z), S(x0 + 30, y0 + 2), Y(x0 + 30, y0 + 2, z + 10), S(x0 + 30, y0 + 20), Y(x0 + 30, y0 + 20, z + 6), S(x0 + 2, y0 + 24), Y(x0 + 2, y0 + 24, z - 4)], '#5c5650');
  }
}

// v1.10 건물 1층: 길 쪽 벽 아래에 내려진 셔터(가끔) + 바닥 쪽 얼룩
function drawFacadeBase(tx, ty, x0, y0, x1, y1, sz, ez, h) {
  const S = Iso.sx, Y = Iso.sy;
  const face = (ax, ay, bx, by, z0, z1, c) => poly([S(ax, ay), Y(ax, ay, z0), S(bx, by), Y(bx, by, z0), S(bx, by), Y(bx, by, z1), S(ax, ay), Y(ax, ay, z1)], c);
  const shutter = hash2(tx * 3 + 1, ty * 5 + 7);
  if (sz === 0) {
    face(x0, y1, x1, y1, 0, 6, 'rgba(0,0,0,0.25)');
    if (shutter < 0.35) { face(x0 + 3, y1, x1 - 3, y1, 0, 22, shutter < 0.1 ? '#4a3e34' : '#5a5e64'); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); for (let z = 3; z < 22; z += 3) { ctx.moveTo(S(x0 + 3, y1), Y(x0 + 3, y1, z)); ctx.lineTo(S(x1 - 3, y1), Y(x1 - 3, y1, z)); } ctx.stroke(); }
  }
  if (ez === 0) {
    face(x1, y0, x1, y1, 0, 6, 'rgba(0,0,0,0.25)');
    if (shutter > 0.7) { face(x1, y0 + 3, x1, y1 - 3, 0, 22, '#565a60'); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); for (let z = 3; z < 22; z += 3) { ctx.moveTo(S(x1, y0 + 3), Y(x1, y0 + 3, z)); ctx.lineTo(S(x1, y1 - 3), Y(x1, y1 - 3, z)); } ctx.stroke(); }
  }
}

// v1.10 옥상: 가장자리 난간(턱) · 실외기 · 물탱크 · 얼룩 · 안테나
// v1.21 아파트 동 번호: 4층 넘는 건물의 동쪽 벽 위쪽에 '103동' 처럼 칠한 글씨
function drawDongNo(tx, ty, ht, ez, h) {
  if (ht < FLOOR_H * 4 || ez > ht - FLOOR_H * 2 || h < 0.3 || h > (World.map === 'jamsil' || World.map === 'yeouido' ? 0.48 : 0.38) || World.map === 'camp') return; // v1.56 아파트 동 번호 더 자주 (잠실·여의도 특히)
  if (World.tileAt(tx, ty - 1) !== T.BUILDING || World.height[(ty - 1) * World.W + tx] !== ht) return; // 넓은 벽에만
  ctx.save(); City.faceTransform(tx, ty, 'e', ht - 10);
  ctx.font = 'bold 11px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(235,232,220,0.75)'; signText(ctx, `${101 + Math.floor(h * 1000) % 12}동`, TILE / 2, 0);
  ctx.fillStyle = 'rgba(80,120,170,0.55)'; ctx.fillRect(3, 14, TILE - 6, 2); // 단지 띠
  ctx.restore();
}

// v1.58 옥상 종류 (건물마다 같은 판정: 높이+명암으로 건물 구분) — 초록 방수페인트(빌라) · 기와(한옥 외벽) · 함석(낮은 건물 일부)
function roofKind(tx, ty, ht, glass, v) {
  if (glass || World.map === 'camp' || ht > FLOOR_H * 5) return null;
  if (v === 'd2_hanok') return ht <= FLOOR_H * 2.2 ? 'giwa' : null; // v2.0.66 기와는 낮은 한옥에만 (3~4층 건물 위에 기와가 얹혀 어색하던 것)
  if (World.def && World.def.roof && ht <= FLOOR_H * 3.2) return World.def.roof; // v3.0 지역 전용 옥상 (차이나타운 기와)
  const r = hash2(Math.round(ht), Math.round(World.shade[ty * World.W + tx] * 1000));
  return r < 0.45 ? 'green' : ht <= FLOOR_H * 3 && r > 0.82 ? 'tin' : null;
}
function drawRoof(tx, ty, x0, y0, x1, y1, ht, b, h, glass, fv) {
  const S = Iso.sx, Y = Iso.sy, lip = 3, rim = glass ? '#5a6878' : `rgb(${b + 12},${b + 8},${b + 2})`, rimS = glass ? '#2a3440' : `rgb(${b - 30},${b - 33},${b - 38})`;
  const edge = (dx, dy) => tileHeight(tx + dx, ty + dy) < ht - 4;
  // v1.56 빌라 옥상 초록 방수페인트 — v1.58 옥상 그림(r_green)을 깔았으면 덧칠 안 함
  const rk = roofKind(tx, ty, ht, glass, fv), gb = rk === 'green';
  if (gb && !(fv && ART.tex.r_green && ART.tex.r_green.ready)) {
    ctx.fillStyle = 'rgba(64,118,82,0.62)'; ctx.beginPath(); ctx.moveTo(S(x0, y0), Y(x0, y0, ht)); ctx.lineTo(S(x1, y0), Y(x1, y0, ht)); ctx.lineTo(S(x1, y1), Y(x1, y1, ht)); ctx.lineTo(S(x0, y1), Y(x0, y1, ht)); ctx.closePath(); ctx.fill();
    if (h > 0.5 && h < 0.62) { ctx.fillStyle = 'rgba(30,40,32,0.35)'; ctx.beginPath(); ctx.ellipse(S(x0 + 14, y0 + 18), Y(x0 + 14, y0 + 18, ht), 9, 4, 0.4, 0, TAU); ctx.fill(); } // 벗겨진 자국
  }
  // 얼룩·이끼 (난간보다 먼저)
  if (h > 0.6 && h < 0.75) { ctx.fillStyle = h < 0.68 ? 'rgba(20,18,16,0.25)' : 'rgba(60,80,40,0.22)'; ctx.beginPath(); ctx.ellipse(S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, ht), 12, 6, 0, 0, TAU); ctx.fill(); }
  if (edge(0, -1)) drawBox(x0, y0, x1, y0 + lip, ht + 4, rim, rimS, rimS, ht, edge(1, 0) ? ht : -1, 0);
  if (edge(-1, 0)) drawBox(x0, y0, x0 + lip, y1, ht + 4, rim, rimS, rimS, -1, ht, 0);
  if (edge(0, 1)) drawBox(x0, y1 - lip, x1, y1, ht + 4, rim, rimS, rimS, ht, -1, 0);
  if (edge(1, 0)) drawBox(x1 - lip, y0, x1, y1, ht + 4, rim, rimS, rimS, -1, ht, 0);
  if (!glass && h > 0.42 && h < 0.428 && ht >= FLOOR_H * 3 && !edge(0, 1) && !edge(1, 0)) { // v1.21 옥상 교회 십자가 (빨간 네온)
    const cx = S(x0 + 16, y0 + 16), cy = Y(x0 + 16, y0 + 16, ht), K = ISO_K, top = cy - 70 * K, on = Math.sin(G.time * 1.3 + tx) > -0.9;
    if (propArt('cross')) drawPropArt('cross', cx, cy); // v1.22 그림 (빛은 코드)
    else {
      ctx.strokeStyle = '#3a3a40'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, top + 30 * K); ctx.stroke();
      ctx.fillStyle = on ? '#ff2a3a' : '#5a1a20'; ctx.fillRect(cx - 2, top, 4, 32 * K); ctx.fillRect(cx - 9 * K, top + 8 * K, 18 * K, 4);
      if (on) { ctx.fillStyle = 'rgba(255,200,200,0.8)'; ctx.fillRect(cx - 0.5, top + 1, 1, 32 * K - 2); }
    }
    if (on) { if (Settings.light && Light.list.length < LIGHT_CAP) addLight(cx, top + 14, 70, 0.6, 'rgba(255,40,60,A)'); }
    ctx.lineWidth = 1; return;
  }
  if (gb && h > 0.9 && h < 0.915 && propArt('watertank')) drawPropArt('watertank', S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, ht)); // v1.56 빌라 옥상 물탱크 더
  else if (h < 0.055 && propArt(h < 0.04 ? 'acunit' : 'watertank')) drawPropArt(h < 0.04 ? 'acunit' : 'watertank', S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, ht)); // v1.18 그림
  else if (h > 0.985 && propArt('antenna')) drawPropArt('antenna', S(x0 + 16, y0 + 16), Y(x0 + 16, y0 + 16, ht));
  else if (h < 0.04) drawBox(x0 + 9, y0 + 9, x1 - 9, y1 - 9, ht + 8, '#4a4a4e', '#2e2e32', '#3a3a3e', ht, ht, 0); // 실외기
  else if (h < 0.055 && !glass) { // 물탱크 (원통)
    const cx = S(x0 + 16, y0 + 16), cy = Y(x0 + 16, y0 + 16, ht), r = 9, hh = 18 * ISO_K;
    ctx.fillStyle = '#3a6a8a'; ctx.fillRect(cx - r, cy - hh, r * 2, hh);
    ctx.beginPath(); ctx.ellipse(cx, cy, r, r / 2, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#5a8aaa'; ctx.beginPath(); ctx.ellipse(cx, cy - hh, r, r / 2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(cx + r * 0.3, cy - hh, r * 0.7, hh);
  } else if (h > 0.985) { // 안테나
    const ax = S(x0 + 16, y0 + 16), ay = Y(x0 + 16, y0 + 16, ht);
    ctx.strokeStyle = '#222'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay - 30); ctx.moveTo(ax - 6, ay - 22); ctx.lineTo(ax + 6, ay - 22); ctx.moveTo(ax - 4, ay - 27); ctx.lineTo(ax + 4, ay - 27); ctx.stroke(); ctx.lineWidth = 1;
    if (Math.sin(G.time * 3 + tx) > 0.6) { ctx.fillStyle = '#ff3030'; ctx.fillRect(ax - 1.5, ay - 32, 3, 3); }
  }
}

// ---------------- 스프라이트 (js/assets.js 에 등록된 그림) ----------------
// v1.49 축소 캐시: 큰 원본(1024px 아틀라스)을 매 프레임 작게 줄여 그리던 것이 가장 무거웠음 → 화면에 그려질 크기로 한 번 줄여 두고 재사용
const Mip = {
  map: new Map(), n: 0, zoom: 0, px: 0, tmp: null,
  clear() { for (const c of this.map.values()) freeCanvas(c); this.map.clear(); this.px = 0; },
  draw(img, rx, ry, rw, rh, dx, dy, dw, dh) {
    const s = ZOOM * RES, tw = Math.max(1, Math.ceil(Math.abs(dw) * s / 4) * 4), th = Math.max(1, Math.ceil(Math.abs(dh) * s / 4) * 4);
    if (!Settings.mip || rw < tw * 1.5 || rh < th * 1.5) return ctx.drawImage(img, rx, ry, rw, rh, dx, dy, dw, dh); // 별로 안 줄이면 그대로
    if (this.zoom !== s) { this.clear(); this.zoom = s; }
    if (img._mid === undefined) img._mid = ++this.n;
    const key = `${img._mid}|${rx}|${ry}|${rw}|${rh}|${tw}|${th}`;
    let c = this.map.get(key);
    if (!c) {
      if (this.map.size > 2500 || this.px > CANVAS_BUDGET.mip) this.clear(); // v1.50.8 픽셀 예산
      c = document.createElement('canvas'); c.width = tw; c.height = th;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      // 두 단계로 줄여 계단·흐림을 줄임
      if (rw > tw * 3) { const m = this.tmp || (this.tmp = document.createElement('canvas')); if (m.width < tw * 2 || m.height < th * 2) { m.width = Math.max(m.width, tw * 2); m.height = Math.max(m.height, th * 2); } const mg = m.getContext('2d'); mg.clearRect(0, 0, tw * 2, th * 2); mg.imageSmoothingQuality = 'high'; mg.drawImage(img, rx, ry, rw, rh, 0, 0, tw * 2, th * 2); g.drawImage(m, 0, 0, tw * 2, th * 2, 0, 0, tw, th); } // v1.50.8 중간 캔버스 하나를 돌려 씀
      else g.drawImage(img, rx, ry, rw, rh, 0, 0, tw, th);
      this.map.set(key, c); this.px += tw * th;
    }
    ctx.drawImage(c, 0, 0, tw, th, dx, dy, dw, dh);
  },
};

// v2.1.78 색 필터를 미리 입힌 그림 칸 — ctx.filter 는 그릴 때마다 픽셀을 다시 계산해서, 그래픽 가속이 없는 PC에서는 프레임이 반토막 남 (측정: 13 → 22fps)
// 같은 그림 · 같은 칸 · 같은 필터는 한 번만 만들어 두고 필터 없이 그림. 색만 바꾸는 필터(밝기 · 채도 · 대비 · 세피아 · 색조)라 결과는 같음
const Tint = {
  map: new Map(), px: 0,
  get(img, rx, ry, rw, rh, f, keep) {
    if (img._mid === undefined) img._mid = ++Mip.n;
    const key = img._mid + '|' + rx + '|' + ry + '|' + rw + '|' + rh + '|' + f + (keep ? '|k' : '');
    let c = this.map.get(key);
    if (!c) {
      if (this.map.size > 3000 || this.px > CANVAS_BUDGET.tint) this.clear();
      c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(rw)); c.height = Math.max(1, Math.ceil(rh));
      const g = c.getContext('2d', keep ? { willReadFrequently: true } : undefined); g.filter = f; g.drawImage(img, rx, ry, rw, rh, 0, 0, c.width, c.height);
      if (keep) this.keepGlow(g, img, rx, ry, c.width, c.height);
      c._mid = ++Mip.n; this.map.set(key, c); this.px += c.width * c.height;
    }
    return c;
  },
  clear() { for (const c of this.map.values()) freeCanvas(c); this.map.clear(); this.px = 0; },
  // v2.1.80 빛나는 청록 · 파랑(고주파 블레이드 날 · 에너지 무기)은 몸 색 보정에서 빼고 원래 색 그대로 (블랙선 전투복에서 블레이드가 회색으로 죽던 것)
  keepGlow(g, img, rx, ry, w, h) {
    try {
      const t = document.createElement('canvas'); t.width = w; t.height = h; const tg = t.getContext('2d', { willReadFrequently: true }); tg.drawImage(img, rx, ry, w, h, 0, 0, w, h);
      const o = tg.getImageData(0, 0, w, h).data, d = g.getImageData(0, 0, w, h);
      for (let i = 0; i < o.length; i += 4) {
        if (o[i + 3] < 30) continue;
        const r = o[i], gg = o[i + 1], b = o[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
        if (mx < 110 || mx - mn < 45 || r >= gg || r >= b) continue; // 밝고 · 채도 있고 · 빨강이 가장 약한(청록 ~ 파랑) 픽셀만
        d.data[i] = r; d.data[i + 1] = gg; d.data[i + 2] = b; d.data[i + 3] = o[i + 3];
      }
      g.putImageData(d, 0, 0); freeCanvas(t);
    } catch (e) { /* 읽기 막힘: 보정된 그대로 */ }
  },
};
// f(필터 글)를 입혀 그림 · 없으면 그대로. 부르기 전 ctx.filter 는 'none' 이어야 함
function tintDraw(img, rx, ry, rw, rh, dx, dy, dw, dh, f, keep) {
  if (!f || f === 'none' || !('filter' in ctx) || !(img.naturalWidth || img.width)) return Mip.draw(img, rx, ry, rw, rh, dx, dy, dw, dh); // 아직 안 읽힌 그림은 굳히지 않음
  const c = Tint.get(img, rx, ry, rw, rh, f, keep); Mip.draw(c, 0, 0, c.width, c.height, dx, dy, dw, dh);
}
// v1.50.9 그림 주소: webp(약 1/8 크기)를 먼저, 못 읽으면 png · 버전을 붙여 업데이트 뒤 옛 그림이 남지 않게
// v2.1.30 로딩 · 이동 화면 배경: 처음 쓸 때까지 안 읽다가 미리 읽어 둠 (webp 만 · 작음)
const fadeImgs = {};
function fadeBg(file) { let im = fadeImgs[file]; if (!im) { im = fadeImgs[file] = new Image(); loadArt(im, file, () => { im.failed = true; }); } return im.failed ? null : im; }
const LOAD_TIPS = ['허기와 갈증은 지상에서만 준다. 급하면 V 로 손에 잡히는 것부터 삼켜라.', '건물 보급 상자는 안쪽일수록 쓸 만한 게 들어 있다.', '마트 · 병원 · 은행 같은 큰 건물은 [E] 로 들어간다. 안은 따로 노는 구역이다.', '도전 던전은 메아리를 잡아야 다음 층이 열린다.', '회피는 무적이 아니다. 맞기 직전에 짧게 끊어 써라.', '편의점 도시락 · 과자 · 캔커피는 먹으면 버프가 붙는다.', '구급상자는 8초에 한 번이다. 아껴라.', '주운 건 탈출하기 전까지 네 것이 아니다. 가방 찼으면 나가라.', '위험 건물은 적이 빽빽하다. 대신 보상 상자가 크다.', '어설트는 웨이브를 버틴 뒤 거점 보스를 잡는 싸움이다. 빨리 끝낼수록 등급이 오른다.',
  '탄창 갈 때 금색 칸에 맞춰 R 을 한 번 더. 손에 익으면 화력이 다르다.', '서로 다른 세력이 붙으면 끼어들지 마라. 남은 놈만 털면 된다.', '경보가 울리면 증원이 몰려온다. 가방 찼으면 초록 원으로 뛰어라.', '방패병 정면에 탄 낭비하지 마라. 뒤를 잡거나 폭발로 깨라.']; // v2.1.94 생존자 메모 말투 · 팁 4개 추가 // v2.1.87 훈계체 → 짧은 수칙체
function loadTip() { return LOAD_TIPS[Math.floor(Math.random() * LOAD_TIPS.length)]; }
['bg_load1.webp', 'bg_load2.webp', 'bg_load3.webp'].forEach(f => setTimeout(() => fadeBg(f), 3000)); // 첫 화면이 뜬 뒤 조용히 미리 읽음
// v2.1.34 그림이 있는 출격 · 귀환 전환: hold 초 동안 또렷하게 보여 주고(월드는 멈춤) 0.9초 걷힘 · 0.7초 뒤부터 누르면 건너뜀
// v2.1.68 f.wait (출격): hold 초가 지나도 저절로 넘어가지 않고 클릭을 기다림 · 그림이 떠 있는 동안 HUD 숨김 (body.fade-hold)
function drawHoldFade(f) {
  const nowT = performance.now(); f.t += f.last ? Math.min(0.1, (nowT - f.last) / 1000) : 1 / 60; f.last = nowT; const hold = f.hold, out = 0.9; // 실제 시간 기준 (느린 컴퓨터에서 5초가 15초로 늘던 것)
  if (f.wait && !f.go && f.t > hold) f.t = hold;
  if (f.t >= hold + out) { G.fade = null; document.body.classList.remove('fade-hold'); return; }
  if (!document.body.classList.contains('fade-hold')) document.body.classList.add('fade-hold');
  const a = f.t < hold ? 1 : 1 - (f.t - hold) / out, fb = f.bg && fadeBg(f.bg);
  ctx.fillStyle = `rgba(4,5,8,${a})`; ctx.fillRect(0, 0, VW, VH);
  if (fb && fb.complete && fb.naturalWidth) { const s = Math.max(VW / fb.naturalWidth, VH / fb.naturalHeight), dw = fb.naturalWidth * s, dh = fb.naturalHeight * s; ctx.globalAlpha = a; ctx.drawImage(fb, (VW - dw) / 2, (VH - dh) / 2, dw, dh); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(0, 0, VW, VH); }
  ctx.globalAlpha = a; ctx.textAlign = 'center';
  if (f.text) { ctx.font = '26px GameHead, sans-serif'; ctx.fillStyle = '#e8dcc0'; ctx.fillText(f.text, VW / 2, VH / 2 - 10); ctx.font = '13px sans-serif'; ctx.fillStyle = '#a89c80'; ctx.fillText(f.sub || '', VW / 2, VH / 2 + 16); }
  if (f.tip) { ctx.font = '8.5px GameSans, sans-serif'; ctx.fillStyle = '#d8cfb4'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; ctx.fillText(f.tip, VW / 2, Math.max(VH - 96, VH / 2 + 34)); ctx.shadowBlur = 0; }
  if (f.wait) { if (f.t >= hold && !f.go) { ctx.textAlign = 'center'; ctx.font = '10px GameSans, sans-serif'; ctx.fillStyle = `rgba(255,255,255,${0.55 + Math.sin(G.time * 4) * 0.3})`; ctx.fillText(IS_TOUCH ? '화면을 눌러 출발' : '클릭해서 출발', VW / 2, VH - 30); } }
  else if (f.t > 0.7 && f.t < hold) { ctx.textAlign = 'right'; ctx.font = '8px GameSans, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(IS_TOUCH ? '화면을 눌러 건너뛰기' : '클릭하거나 아무 키나 눌러 건너뛰기', VW - 14, VH - 12); }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
}
(() => { const skip = () => { const f = G.fade; if (!f || !f.hold) return; if (f.wait) { if (f.t >= f.hold) f.go = true; return; } if (f.t > 0.7 && f.t < f.hold) f.t = f.hold; }; /* v2.1.68 출격 그림은 5초가 지난 뒤 눌러야 넘어감 */ window.addEventListener('pointerdown', skip); window.addEventListener('keydown', skip); })();
function artURL(file, png) { const f = !png && /\.png$/.test(file) ? file.slice(0, -4) + '.webp' : file; return ART.dir + f + '?v=' + (typeof GAME_VERSION !== 'undefined' ? GAME_VERSION.replace(/^v/, '') : '0'); }
function loadArt(im, file, onFail) { im.onerror = () => { if (!im._png && /\.png$/.test(file)) { im._png = true; im.src = artURL(file, true); } else onFail(); }; im.src = artURL(file); }
// v1.83 전투 이펙트 그림: 지면 변환 중에도 화면 좌표로 (기울지 않게) · w = 화면 폭 · ay = 기준점 높이 비율 (0.5 가운데 · 1 발밑) · 그림이 없으면 false
function vfxTint(key, color) { // v1.84 같은 그림을 색만 바꿔 (독가스 = 보라 연기) — 한 번 만들어 둠
  const s = ART.vfx && ART.vfx[key], ck = key + color; if (!s || !s.ready) return null;
  const T = vfxTint.c || (vfxTint.c = {}); if (T[ck]) return T[ck];
  const [rx, ry, rw, rh] = s.rect, c = document.createElement('canvas'); c.width = rw; c.height = rh; const g = c.getContext('2d');
  g.drawImage(s.img, rx, ry, rw, rh, 0, 0, rw, rh); g.globalCompositeOperation = 'source-atop'; g.fillStyle = color; g.fillRect(0, 0, rw, rh);
  return (T[ck] = { img: c, rect: [0, 0, rw, rh], ready: true });
}
// v2.1.19 공중에 뜬 이펙트 (높이 z · 화면 각도 rot 로 돌림) — 피 튐 · 불꽃 · 전기
function drawVfxZ(key, wx, wy, z, w, alpha, rot = 0, flip = false) {
  const s = NO_GORE && /blood/.test(key) ? vfxTint(key, GORE_GRAY) : ART.vfx && ART.vfx[key]; // v2.1.95 if (!s || !s.ready || alpha <= 0) return false;
  const [rx, ry, rw, rh] = s.rect, h = w * rh / rw, sx = Iso.sx(wx, wy), sy = Iso.sy(wx, wy, z);
  ctx.save(); Iso.reset(); ctx.globalAlpha = Math.min(1, alpha); ctx.translate(sx, sy); if (rot) ctx.rotate(rot); if (flip) ctx.scale(1, -1);
  ctx.drawImage(s.img, rx, ry, rw, rh, -w / 2, -h / 2, w, h); ctx.restore(); return true;
}
function drawVfx(key, wx, wy, w, alpha, ay = 0.5, flip = false, tint = null) {
  if (NO_GORE && /blood/.test(key)) tint = GORE_GRAY; // v2.1.95 마이작 모드: 피 그림 → 회색 먼지
  const s = tint ? vfxTint(key, tint) : ART.vfx && ART.vfx[key]; if (!s || !s.ready || alpha <= 0) return false;
  const [rx, ry, rw, rh] = s.rect, h = w * rh / rw, sx = Iso.sx(wx, wy), sy = Iso.sy(wx, wy);
  ctx.save(); Iso.reset(); ctx.globalAlpha = Math.min(1, alpha);
  if (flip) { ctx.translate(sx, 0); ctx.scale(-1, 1); ctx.translate(-sx, 0); }
  ctx.drawImage(s.img, rx, ry, rw, rh, sx - w / 2, sy - h * ay, w, h); ctx.restore(); return true;
}
// v2.1.71 다리 굵기 맞춤 그림: 칸마다 엉덩이(칸 위에서 80px) 아래를 한 줄(1px)씩 가로로 늘리거나 줄여 한 번만 만들어 둠 — 줄끼리 겹치지 않아 이음매가 없음
function legWarp(s) {
  if (s.warp) return s.warp;
  const img = s.img, cw = s.w || s.cell, cell = s.cell, hip = 80;
  if (!img || !img.width) return img;
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.imageSmoothingEnabled = true;
  for (let r = 0; r * cell < img.height; r++) for (let col = 0; col * cw < img.width; col++) {
    const x0 = col * cw, y0 = r * cell;
    g.drawImage(img, x0, y0, cw, hip, x0, y0, cw, hip);
    for (let y = hip; y < cell; y++) { const k = 1 + (s.legX - 1) * Math.min(1, (y - hip + 0.5) / (cell - hip) * 1.7), dw = cw * k; g.drawImage(img, x0, y0 + y, cw, 1, x0 + (cw - dw) / 2, y0 + y, dw, 1); }
  }
  return (s.warp = c);
}
const Sprites = {
  total: 0, done: 0, // v1.49 첫 로딩 진행
  eTotal: 0, eDone: 0, queue: [], // v2.1.138 캠프 · 명동 첫 출격에 쓰는 그림(EARLY_ART)부터 받고, 다 받으면 「새로 시작」을 엶. 나머지는 프롤로그를 보는 동안 여섯 장씩
  want(im, file, fail) { const early = EARLY_ART.has(file); this.total++; if (early) this.eTotal++; im._early = early; if (early) loadArt(im, file, fail); else this.queue.push([im, file, fail]); },
  fin(im) { if (im._fin) return; im._fin = true; this.done++; if (im._early) this.eDone++; else this.busy--; this.pump(); },
  busy: 0, max: 6,
  pump() { if (this.max === 6 && this.eDone < this.eTotal && performance.now() < 20000) return; while (this.busy < this.max && this.queue.length) { this.busy++; const q = this.queue.shift(); loadArt(...q); } },
  load() {
    for (const s of [...Object.values(ART.sprites), ...Object.values(ART.landmarks)]) {
      const im = new Image(); s.ready = false; // 다시 읽을 때 이전 상태가 남지 않게
      im.onload = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { s.ready = true; Sprites.fin(im); }); }; // v1.50.8 다 풀린 뒤에 씀 (폰에서 덜 풀린 그림이 비어 보이던 것)
      s.img = im; Sprites.want(im, s.file, () => { Sprites.fin(im); console.warn('에셋을 불러오지 못해 기본 그래픽을 사용합니다:', ART.dir + s.file); });
    }
  },
  loadAll() { // 무기·헬멧 그림까지 포함
    const cache = {}; // 한 파일에 여러 무기·헬멧(rect)이 들어 있으면 한 번만 읽음
    for (const s of [...Object.values(ART.weapons), ...Object.values(ART.helmets), ...Object.values(ART.helmetsBack || {}), ...Object.values(ART.helmetsSide || {}), ...Object.values(ART.heads || {}), ...Object.values(ART.props || {}), ...Object.values(ART.tex || {}), ...Object.values(ART.icons || {}), ...Object.values(ART.signs || {}), ...Object.values(ART.vfx || {})]) { // v1.18 소품 · v1.19 건물 질감 · v1.35.1 아이콘 포함
      let im = cache[s.file];
      if (!im) {
        im = cache[s.file] = new Image(); im.users = [];
        im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { im.users.forEach(u => { u.ready = true; }); Sprites.fin(im); if (typeof GroundCache !== 'undefined') { clearTimeout(Sprites.gcT); Sprites.gcT = setTimeout(() => GroundCache.clear(), 250); } }); // v1.25 바닥 질감이 늦게 읽혀도 다시 그림
        Sprites.want(im, s.file, () => { Sprites.fin(im); console.warn('무기·헬멧 그림을 불러오지 못해 기본 그래픽을 사용합니다:', ART.dir + s.file); });
      }
      im.users.push(s); s.img = im; s.ready = false;
    }
    this.load();
    const soon = f => /^props_shop|^player_(long|shotgun|lmg|blade)\.|^player_vest|^raider|^brute|^zombie/.test(f) ? 0 : /^player_|^(babel|chimera|root|titan|goliath)/.test(f) ? 2 : 1; // 곧 만날 것부터 · 후반 옷과 보스는 맨 뒤
    if (hasSave()) this.max = 99; else this.queue.sort((a, b) => soon(a[1]) - soon(b[1])); // 이어서 할 사람은 어떤 옷 · 지역일지 몰라 한꺼번에 (예전과 같음)
    this.pump(); setTimeout(() => this.pump(), 20500);
  },
  get(key) { const s = ART.sprites[key]; return s && s.ready ? s : null; },
  // 애니메이션 길이(초)
  dur(s, anim) { const a = s.anims[anim]; return a ? (a[2] ? a[2].length : a[1]) / (ART.fps[anim] || 8) : 0; },
  // 그리기. anim 이 없으면 idle 로 대체. t = 애니메이션 시작 후 경과(초). 성공 시 true
  // 이번에 그릴 프레임 (그리지 않고 계산만 — 무기를 몸보다 먼저 그릴 때 머리 위치가 필요)
  frame(key, anim, t, faceA) {
    const s = this.get(key);
    if (!s) return null;
    const d = typeof faceA === 'object' ? faceA : Iso.dir(faceA || 0); // v1.50.6 {x, y} 를 주면 그 방향으로 (좌우 깜빡임 막기)
    if (!s.anims[anim]) anim = s.anims.idle ? 'idle' : Object.keys(s.anims)[0];
    if (d.y < -0.35 && s.anims['back_' + anim]) anim = 'back_' + anim; // 등 돌린 그림이 있으면 사용
    const [row, n0, seq] = s.anims[anim], n = seq ? seq.length : n0, fps = ART.fps[anim.replace('back_', '')] || 8; // v1.49.5 seq = 칸 순서 (어색한 칸 빼기 · 거꾸로 그려진 줄 바로잡기)
    const once = /attack|hit|death/.test(anim);
    const fi = once ? Math.min(n - 1, Math.floor(t * fps)) : Math.floor(t * fps) % n, f = seq ? seq[fi] : fi;
    const sc = (ART.height[key] || ART.height[key.split('_')[0]] || 44) / (s.cell * ART.charFill) * (ART.charScale || 1) * (s.fit || 1); // v1.21 실제 스케일 · v2.1.56 그림마다 크기 맞춤(fit)
    let hd = s.heads && s.heads[anim] && s.heads[anim][f];
    // v1.15 무기를 머리 위로 휘두르는 프레임은 가공 도구가 무기 끝을 머리로 잡기도 함 → 기본 자세 머리에서 8px 넘게 벗어나면 기본 자세 x
    if (hd && /attack|hit/.test(anim) && s.heads.idle) {
      if (s.headRefX === undefined) { const xs = s.heads.idle.map(h => h[0]).concat((s.heads.walk || []).map(h => h[0])).sort((a, b) => a - b); s.headRefX = xs[xs.length >> 1]; }
      if (Math.abs(hd[0] - s.headRefX) > 8) hd = [s.headRefX, hd[1]];
    }
    return { s, d, anim, row, f, sc, flip: d.x < 0, head: hd ? { x: hd[0], y: hd[1], w: s.headW || 20 } : null };
  },
  // v1.46 적 윤곽선: 그림 한 장마다 한 번만 만들어 둠 (붉은 테두리 · 원래 그림 자리는 비움)
  outline(s) {
    if (s.ol !== undefined) return s.ol;
    s.ol = null;
    try {
      const k = IS_TOUCH ? 0.5 : 1, W = Math.ceil(s.img.width * k), H = Math.ceil(s.img.height * k), c = document.createElement('canvas'); c.width = W; c.height = H; s.olK = k; // v1.50.8 폰은 절반 크기
      const g = c.getContext('2d'), t = 5 * k; g.scale(k, k);
      for (const [dx, dy] of [[t, 0], [-t, 0], [0, t], [0, -t], [t * 0.7, t * 0.7], [-t * 0.7, t * 0.7], [t * 0.7, -t * 0.7], [-t * 0.7, -t * 0.7]]) g.drawImage(s.img, dx, dy);
      g.globalCompositeOperation = 'source-in'; g.fillStyle = '#c8281c'; g.fillRect(0, 0, W / k, H / k);
      g.globalCompositeOperation = 'destination-out'; g.drawImage(s.img, 0, 0);
      s.ol = c;
    } catch (e) { /* 그림을 못 읽으면 윤곽 없이 */ }
    return s.ol;
  },
  draw(key, anim, t, sx, sy, faceA, flash, ol) {
    const fr = this.frame(key, anim, t, faceA);
    if (!fr) return false;
    const { s, d, row, f, sc } = fr;
    anim = fr.anim;
    const size = s.cell * sc, cw = s.w || s.cell; // w: 칸 가로 (없으면 정사각형)
    ctx.save();
    ctx.translate(sx, sy + ART.feetPad * sc);
    if (d.x < 0) ctx.scale(-1, 1); // 그림은 오른쪽을 보는 기준, 왼쪽은 좌우 반전
    if (s.fitX) ctx.scale(s.fitX, 1); // v2.1.56 뒷모습 그림 가로 보정
    if (ol && !flash) { const o = this.outline(s); if (o) { ctx.globalAlpha = ol; const ok = s.olK || 1; Mip.draw(o, f * cw * ok, row * s.cell * ok, cw * ok, s.cell * ok, -cw * sc / 2, -size, cw * sc, size); ctx.globalAlpha = 1; } } // v1.46 적 윤곽
    // v1.40 맞은 순간은 하얗게 · v2.0 같은 그림을 색만 바꿔 다른 적으로 · v2.1.41 this.grade = 맵 분위기에 맞춘 색 보정(플레이어) · v2.1.78 필터는 미리 입힌 그림으로 (부른 쪽이 건 ctx.filter 도 여기서 굳힘)
    let F = flash ? (flash === 2 ? 'brightness(4) saturate(0.15)' : 'brightness(2.6)') : ((s.filter || '') + ' ' + (this.grade || '')).trim();
    if (NO_GORE && !flash && anim === 'death') F = (F + ' saturate(0.3)').trim(); // v2.1.95 마이작 모드: 쓰러지는 동작 · 시체 그림 속 피를 회색으로 (채도를 낮춤)
    if ('filter' in ctx) { if (!F && ctx.filter && ctx.filter !== 'none') F = ctx.filter; ctx.filter = 'none'; }
    tintDraw(s.legX && !ol ? legWarp(s) : s.img, f * cw, row * s.cell, cw, s.cell, -cw * sc / 2, -size, cw * sc, size, F, !flash && s.keepGlow); // v2.1.71 다리 굵기는 미리 늘려 둔 그림으로 (띠로 나눠 그리던 v2.1.70 은 바지에 가로줄이 생김)
    if (s.filter && !flash && !ol && fr.head && 'filter' in ctx) { // v2.1.40 몸 색만 바꾸는 filter 가 얼굴까지 물들이지 않게 — 머리 둘레는 원래 색으로 다시 그림
      const hw = (fr.head.w || 20) * sc, hxl = fr.head.x * sc, hyl = (fr.head.y - ART.feetPad) * sc;
      ctx.save(); ctx.beginPath(); ctx.ellipse(hxl, hyl + hw * 0.66, hw * 0.66, hw * 0.78, 0, 0, TAU); ctx.clip();
      tintDraw(s.img, f * cw, row * s.cell, cw, s.cell, -cw * sc / 2, -size, cw * sc, size, this.grade || ''); ctx.restore();
    }
    ctx.restore();
    // 머리 위치 (가공 도구가 기록한 프레임별 값, 발 기준 칸 좌표)
    return { anim, sc, flip: fr.flip, head: fr.head };
  },
};

// 엔티티 상태 → 애니메이션 (lastAtk: 마지막 공격 시각)
const NEW_BODY = /[?&]newbody/.test(location.search), NEW_BODY_ARMOR = false; // v2.1.37 새 주인공 몸 — v2.1.39 테스트에서 어색해서 기본은 예전 그림 · 주소 끝에 ?newbody 를 붙일 때만 켜짐 (방어구 없을 때만)
// v2.1.41 플레이어 색 보정: 캠프(따뜻한 불빛)는 그대로 · 출격 맵(차가운 회청색 · 낮은 채도)에서는 살색 · 신발 · 옷 채도를 살짝 눌러 배경에 앉힘 (어두울수록 더)
function playerGrade() {
  if (World.map === 'camp' || G.inside) return null;
  const d = Math.round(clamp(G.darkness || 0, 0, 1) * 10) / 10; // v2.1.78 0.1 단위 (어둠이 천천히 바뀔 때마다 새 그림을 만들지 않게)
  return `saturate(${(0.9 - d * 0.18).toFixed(2)}) brightness(${(0.98 - d * 0.04).toFixed(2)}) contrast(0.97)`;
}
function animState(moving, hitT, lastAtk, key) {
  const s = Sprites.get(key);
  if (hitT > 0) return ['hit', 0.12 - hitT];
  if (s && lastAtk !== undefined && G.time >= lastAtk && G.time - lastAtk < Math.max(0.15, Sprites.dur(s, 'attack'))) return ['attack', G.time - lastAtk]; // v1.57 G.time >= lastAtk: 이어하기 직후 예전 시각이 남아 공격 동작을 음수 시간으로 그리다 몸이 안 보이던 것
  return moving ? ['walk', G.time] : ['idle', G.time];
}

// ---------------- 캐릭터 ----------------
// v1.49.2 총을 든 몸 그림 고르기: 총 전용(player_shotgun · player_vest_sniper …)이 있으면 그것 → 없으면 그룹(장총·권총…) → 없으면 null
// v1.50.2 위로 겨눌 때: 등 모습 몸 그림(player_back · player_vest_back …, 프롬프트 23)이 있으면 그 몸 + 총을 몸 뒤로 세워 붙임. 없으면 지금처럼 옆모습 (v1.50.1 맨손 몸 + 총 돌리기는 어색해서 뺌)
// 경계에서 깜빡이지 않게 들어갈 때 -0.8 · 나올 때 -0.68
function upAim(p) { const y = Iso.dir(p.aim).y, firing = (typeof input !== 'undefined' && input.down) || G.time - (p.lastAtk || -9) < 0.3; return (p.upAim = settle(p, 'upAim', p.upAim ? y < -0.3 : y < -0.45, firing ? 0 : 0.12)); } // v1.50.6 나올 때 -0.6 · v2.1.27 들어가는 기준 -0.8 → -0.45 (약 27° 위) · 나올 때 -0.3 · 쏘는 중엔 바로 바꿈 (총은 옆인데 총알이 위로 나가 어색하던 것)
// v1.50.7 바뀐 상태가 t초 동안 이어져야 실제로 바꿈 (어떤 이유로든 매 프레임 왔다 갔다 하면 화면에서 깜빡이지 않게)
function settle(o, k, want, t) { const cur = o[k] === undefined ? want : o[k], sk = k + 'Since'; if (want === cur) { o[sk] = 0; return cur; } if (!o[sk]) o[sk] = G.time; if (G.time - o[sk] >= t) { o[sk] = 0; return want; } return cur; }
const SHEET_OFF = {}; // v2.1.80 외골격 + 산탄총 다시 켬 · v2.1.82 조끼 + 산탄총 새 그림 (프롬프트 124-1)
const SHEET_ALT = {}; // v2.1.69 조끼 + 산탄총: 장총 그림(소총이 보이던 것) 대신 같은 후드 차림의 산탄총 그림 // 조끼: 산탄총 그림만 위장복 차림 · 엑소: 윤곽선 · 색이 다른 몸
// v2.1.131 고렙 총: 새 몸 그림 없이, 같은 계열 총을 든 몸 위에 「총 픽셀만 색을 바꾼 그림」(assets/gunskin/<몸>_<총>.png · tools/art/recolor_gun.py)을 얹어 한 번만 만들어 둠
// 지금 든 총 · 입은 방어구 것만 읽고, 합친 뒤 원본은 버림 · 최근 3벌만 남김 (폰 메모리) · 아직 안 읽혔으면 null → 부르는 쪽이 원래 몸을 씀
const SKIN_IMG = {}, SKIN_KEEP = [];
function gunSkin(base, gun, back) { // back: 근접 무기 뒷모습 (v2.1.140)
  const key = base + (back ? '_back_' : '_') + gun, ki = SKIN_KEEP.indexOf(key);
  if (ART.sprites[key]) { if (ki >= 0 && ki < SKIN_KEEP.length - 1) { SKIN_KEEP.splice(ki, 1); SKIN_KEEP.push(key); } return key; }
  const k = wbase(gun), bd = WEAPONS[gun].body, src = base + '_' + (bd ? (back ? (bd === 'blade' ? 'back_blade' : 'back_axe') : bd) : k === 'rifle' ? 'long' : k), s = Sprites.get(src); if (!s || SKIN_IMG[key] === false) return null;
  let im = SKIN_IMG[key];
  if (!im) { im = SKIN_IMG[key] = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { im.ok = true; }); loadArt(im, 'gunskin/' + key + '.png', () => { SKIN_IMG[key] = false; }); }
  if (!im.ok) return null;
  const c = document.createElement('canvas'); c.width = s.img.width; c.height = s.img.height; const g = c.getContext('2d');
  const h = c.height, cut = im.height >= h * 2; // v2.1.133 두 배 높이 = 아래 절반은 「지울 자리」 (리볼버: 권총을 지우고 다른 모양을 끼움)
  g.drawImage(s.img, 0, 0); if (cut) { g.globalCompositeOperation = 'destination-out'; g.drawImage(im, 0, h, c.width, h, 0, 0, c.width, h); g.globalCompositeOperation = 'source-over'; }
  g.drawImage(im, 0, 0, c.width, h, 0, 0, c.width, h); delete SKIN_IMG[key];
  ART.sprites[key] = { ...s, img: c, ready: true, warp: undefined, ol: undefined };
  if (src === 'player_vest_blade') ART.sprites[key].anims = { ...s.anims, attack: [2, 4, [0, 1, 3, 4]] }; // 셋째 칸은 원래 그림에 큰 궤적이 덮여 있어 무기를 지우면 허리가 빔
  if (ART.muzzleOf && ART.muzzleOf[src]) ART.muzzleOf[key] = cut ? [ART.muzzleOf[src][0] + 0.045, ART.muzzleOf[src][1]] : ART.muzzleOf[src]; // 총열이 4~5px 더 김
  SKIN_KEEP.push(key);
  if (SKIN_KEEP.length > 4) { const k0 = SKIN_KEEP.shift(), o = ART.sprites[k0]; delete ART.sprites[k0]; if (o) { freeCanvas(o.img); if (o.warp && o.warp !== o.img) freeCanvas(o.warp); } }
  return key;
}
function heldBody(p, w, strict) {
  const arm = p.equip.armor, base = arm && Sprites.get('player_' + arm.key) ? 'player_' + arm.key : 'player', grp = ART.weaponGroup[w.key];
  if (WEAPONS[w.key] && WEAPONS[w.key].body) { const b = base + '_' + WEAPONS[w.key].body; return gunSkin(base, w.key) || (Sprites.get(b) ? b : strict ? null : b); }
  if (WEAPONS[w.key] && WEAPONS[w.key].elite) return gunSkin(base, w.key) || (Sprites.get(base + '_' + wbase(w.key)) ? base + '_' + wbase(w.key) : Sprites.get(base + '_' + grp) ? base + '_' + grp : strict ? null : base + '_' + grp); // v2.1.131
  if (Sprites.get(base + '_' + w.key) && !SHEET_OFF[base + '_' + w.key]) return base + '_' + w.key;
  if (SHEET_ALT[base + '_' + w.key] && Sprites.get(SHEET_ALT[base + '_' + w.key])) return SHEET_ALT[base + '_' + w.key]; // v2.1.69 // v2.1.54 아래 목록은 같은 방어구인데 옷차림이 달라 보이는 그림 → 장총 그림으로
  if (grp && Sprites.get(base + '_' + grp)) return base + '_' + grp;
  return strict ? null : base + '_' + grp;
}
// v2.0.72 소품 접지 그림자: 딱 떨어지는 동그란 타원 대신 가장자리가 번지는 납작한 그림자 (물체가 바닥에서 떠 보이던 것) — 중심이 가장자리에서 옅어짐
function drawSoftShadow(sx, sy, r, a = 0.5) {
  const rx = r * ISO_K * 1.0, ry = r * ISO_K * 0.42; ctx.save(); ctx.translate(sx, sy); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.55, `rgba(0,0,0,${a * 0.6})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
}
// v2.1.93 길 안내 표시: 목표가 화면 안이면 그 위에 작은 꺾쇠(▼), 밖이면 화면 가장자리(HUD 를 피한 안쪽 틀)에 그쪽을 가리키는 꺾쇠 + 작은 거리
function navMarker(wx, wy, col, d) {
  const tx = Iso.sx(wx, wy), ty = Iso.sy(wx, wy) - 46, mL = 40, mR = 40, mT = 70, mB = 110, bob = Math.sin(G.time * 4) * 2;
  const F = 'bold 9.5px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif', lab = d > 200 ? `${Math.round(d / TILE * 2)}m` : '';
  ctx.save(); ctx.lineJoin = 'round'; ctx.fillStyle = col; ctx.strokeStyle = 'rgba(10,9,7,0.85)'; ctx.lineWidth = 2;
  if (tx > mL && tx < VW - mR && ty > mT && ty < VH - mB) {
    if (G.npcs && G.player && dist(G.player, { x: wx, y: wy }) < NPC_TAG_R && G.npcs.some(n => n.x === wx && n.y === wy)) { ctx.restore(); return; } // v2.1.107 가까운 NPC 는 이름표 · 튜토리얼 ▼ 가 이미 있음 — 머리 위 꺾쇠가 「[E] 대화」 글자를 덮던 것
    ctx.translate(tx, ty + bob); ctx.beginPath(); ctx.moveTo(-6, -5); ctx.lineTo(6, -5); ctx.lineTo(0, 3); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore();
    if (lab && d > 420) nameTag(tx, ty - 9 + bob, lab, col, F);
    return;
  }
  const cx = VW / 2, cy = VH / 2, dx = tx - cx, dy = ty - cy, k = Math.min(dx > 0 ? (VW - mR - cx) / dx : dx < 0 ? (mL - cx) / dx : 1e9, dy > 0 ? (VH - mB - cy) / dy : dy < 0 ? (mT - cy) / dy : 1e9);
  const ex = cx + dx * k, ey = cy + dy * k, a = Math.atan2(dy, dx);
  ctx.translate(ex + Math.cos(a) * bob, ey + Math.sin(a) * bob); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(-5, -6); ctx.lineTo(-2, 0); ctx.lineTo(-5, 6); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); ctx.lineWidth = 1;
  if (lab) nameTag(ex - Math.cos(a) * 16, ey - Math.sin(a) * 12 + 3, lab, col, F);
}
// v2.1.86 돌진 · 도약 예고: 바닥에 옅은 진로 + 앞쪽으로 밀려가는 화살촉 3개 (월드 좌표 · 바닥 변환 안에서 호출)
function teleLane(x, y, a, len, w, k) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(255,110,60,${0.1 + k * 0.18})`); g.addColorStop(1, 'rgba(255,110,60,0)');
  ctx.fillStyle = g; ctx.fillRect(0, -w / 2, len, w);
  ctx.strokeStyle = `rgba(255,170,110,${0.35 + k * 0.5})`; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { const cx = ((i / 3 + G.time * 0.9) % 1) * len * 0.9 + 10, h = w * 0.32; ctx.moveTo(cx - h * 0.7, -h); ctx.lineTo(cx, 0); ctx.lineTo(cx - h * 0.7, h); }
  ctx.stroke(); ctx.lineWidth = 1; ctx.restore();
}
// v2.1.86 바닥에 번지는 색 (엘리트 오라 등): 테두리 고리 대신 가장자리 없는 타원 그라데이션
function groundGlow(sx, sy, r, color, a = 0.3) {
  const rx = r * ISO_K, ry = rx * 0.5, c = /^#[0-9a-f]{6}$/i.test(color) ? color : '#ffd76a'; ctx.save(); ctx.globalAlpha *= a; ctx.translate(sx, sy); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.2, 0, 0, rx); g.addColorStop(0, c + 'aa'); g.addColorStop(0.6, c + '55'); g.addColorStop(1, c + '00');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
}
function drawShadow(sx, sy, r, contact) { // v2.1.28 진한 타원 두세 겹 → 발밑에 붙는 작고 부드러운 그림자 하나 (타원 테두리 때문에 떠 보이던 것)
  if (contact) sy -= 2; // v2.1.17 발바닥 쪽으로
  drawSoftShadow(sx, sy, r * (contact ? 0.9 : 1), contact ? 0.55 : 0.42);
}

// 서 있는 인물. o: {s 크기, body, skin, helmet, aim, gun(길이), blade(색), swing, flash, walk, claws}
function drawHuman(sx, sy, o) {
  const s = (o.s || 1) * (ART.charScale || 1), d = Iso.dir(o.aim || 0);
  const bob = o.walk ? Math.sin(o.walk * 12) * 1.2 * s : 0;
  const legA = o.walk ? Math.sin(o.walk * 12) * 2.5 * s : 0;
  const body = o.flash ? '#fff' : o.body, skin = o.flash ? '#fff' : o.skin;
  const back = d.y < -0.15; // 화면 위쪽을 볼 때 무기가 몸 뒤로
  const shY = sy - 22 * s + bob;
  const weapon = () => {
    if (o.gun) {
      ctx.strokeStyle = '#151515'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
      const rc = -(o.recoil || 0); // 사격 반동으로 총이 뒤로 밀림
      ctx.beginPath(); ctx.moveTo(sx + d.x * (3 + rc) * s, shY + 2 * s + d.y * rc * s); ctx.lineTo(sx + d.x * (3 + rc + o.gun) * s, shY + 2 * s + d.y * (o.gun + rc) * s); ctx.stroke();
    }
    if (o.blade) {
      const dd = Iso.dir((o.aim || 0) + (o.swing || 0));
      ctx.strokeStyle = o.blade; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx + dd.x * 6 * s, shY); ctx.lineTo(sx + dd.x * 30 * s, shY + dd.y * 24 * s - 6 * s); ctx.stroke();
    }
    if (o.claws) {
      ctx.strokeStyle = skin; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx + side * 6 * s, shY + 2 * s);
        ctx.lineTo(sx + side * 6 * s + d.x * 14 * s, shY + 2 * s + d.y * 10 * s); ctx.stroke();
      }
    }
    // 손
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(sx + d.x * 8 * s, shY + 3 * s + d.y * 4 * s, 2.6 * s, 0, TAU); ctx.fill();
    ctx.lineCap = 'butt'; ctx.lineWidth = 1;
  };
  // 다리
  ctx.fillStyle = o.flash ? '#fff' : (o.legs || '#2a2a2e');
  ctx.fillRect(sx - 5 * s, sy - 11 * s + legA, 4 * s, 11 * s - legA);
  ctx.fillRect(sx + 1 * s, sy - 11 * s - legA, 4 * s, 11 * s + legA);
  if (back) weapon();
  // 몸통
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(sx - 7 * s, sy - 27 * s + bob, 14 * s, 17 * s, 4 * s) : ctx.rect(sx - 7 * s, sy - 27 * s + bob, 14 * s, 17 * s); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(sx + 1 * s, sy - 26 * s + bob, 6 * s, 15 * s);
  // 머리
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(sx, sy - 32 * s + bob, 5.5 * s, 0, TAU); ctx.fill();
  if (o.helmet) {
    ctx.fillStyle = o.flash ? '#fff' : o.helmet;
    ctx.beginPath(); ctx.arc(sx, sy - 33 * s + bob, 6.4 * s, Math.PI, TAU); ctx.fill();
    ctx.fillRect(sx - 6.4 * s, sy - 33.5 * s + bob, 12.8 * s, 1.5 * s); // 챙
  } else if (o.hair) {
    ctx.fillStyle = o.flash ? '#fff' : o.hair;
    ctx.beginPath(); ctx.arc(sx, sy - 33.5 * s + bob, 5.6 * s, Math.PI * 1.05, TAU * 0.98); ctx.fill();
  }
  if (o.eyes && !back) {
    ctx.fillStyle = o.eyes;
    ctx.fillRect(sx + d.x * 3 * s - 2.5 * s, sy - 33 * s + bob, 1.8 * s, 1.8 * s);
    ctx.fillRect(sx + d.x * 3 * s + 0.8 * s, sy - 33 * s + bob, 1.8 * s, 1.8 * s);
  }
  if (!back) weapon();
}

function nameTag(sx, y, text, color, font = '11px GameSans, sans-serif', icon = null) {
  ctx.font = font; ctx.textAlign = 'center';
  if (icon) { const w = ctx.measureText(text).width; Icons.draw(icon, sx - w / 2 - 2, y - 4, 14); sx += 8; } // v1.5.1 캔버스 아이콘
  const small = (parseInt(ctx.font.match(/(\d+)px/)?.[1]) || 12) < 14; // v1.40.1 작은 글씨는 외곽선을 얇게 (두꺼우면 글자가 뭉개짐)
  ctx.lineJoin = 'round'; ctx.lineWidth = small ? 2 : 3; ctx.strokeStyle = 'rgba(12,11,8,0.85)'; ctx.strokeText(text, sx, y); ctx.lineWidth = 1; // v1.39 그림자 대신 외곽선
  ctx.fillStyle = color; ctx.fillText(text, sx, y);
}

function drawPlayer(p) {
  if (p.rollT > 0) { // v1.50.5 회피: 처음 버전처럼 잔상 그림자 + 반투명 (무적 표시) — v1.33 슬라이딩(그림을 눕힘)은 어색해서 되돌림
    ctx.globalAlpha = 0.25; drawShadow(Iso.sx(p.x - Math.cos(p.rollA) * 30, p.y - Math.sin(p.rollA) * 30), Iso.sy(p.x - Math.cos(p.rollA) * 30, p.y - Math.sin(p.rollA) * 30), p.r * 1.2);
    ctx.globalAlpha = 0.55;
  }
  drawPlayerBody(p);
  ctx.globalAlpha = 1;
}
// v2.1.2 장비 등급 · 강화 외곽빛: 영웅 보라 · 전설 금빛 · 신화 붉은빛이 몸 윤곽을 따라 은은하게 맥박침 · +5 부터 더 밝아지고 +10 은 반짝임
// (캔버스 그림자 번짐을 그림 바로 앞뒤에 켰다 끔 — 몸 그림을 새로 그리지 않음)
const GLOW_RAR = [null, null, null, ['#c77dff', 7], ['#ffb347', 8], ['#ff5a3a', 10]];
function gearGlow(its) {
  let r = 0, pl = 0; for (const it of its) if (it) { r = Math.max(r, it.rarity || 0); pl = Math.max(pl, it.plus || 0); }
  let c = null, b = 0; const g = GLOW_RAR[r]; if (g) { c = g[0]; b = g[1]; }
  if (pl >= 5) { b += pl >= 10 ? 4 : 2; if (!c) c = '#ffd76a'; else if (pl >= 10) c = '#ffe9a8'; if (b < 4) b = 4; }
  return c ? { c, b } : null;
}
function glowOn(g) { if (!g) return; ctx.shadowColor = g.c; ctx.shadowBlur = g.b * (0.82 + 0.18 * Math.sin(G.time * 3.2)); }
function glowOff() { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; }
function drawPlayerBody(p, ui = false) { // ui: 초상화·장비창용 (이름표·장전바 없이)
  const sx = Iso.sx(p.x, p.y), sy = Iso.sy(p.x, p.y);
  drawShadow(sx, sy, p.r, true);
  const w = curWeapon(), b = w ? WEAPONS[w.key] : null;
  const moving = !!moveInput(); // v1.37 바꾼 키도
  // 장비 외형: 방어구 → 옷 색, 헬멧 → 머리 장비 (그림이 없을 때의 코드 그래픽)
  const arm = p.equip.armor, hel = p.equip.helmet;
  const LOOK = { vest: ['#3e5f3a', '#2c3a2c'], tactical: ['#6b6447', '#3e3a2a'], military: ['#3d4a5c', '#262e3a'], exo: ['#7d848c', '#4a4f55'], hazmat: ['#b89a3a', '#6a5a24'], bsuit: ['#26282c', '#141518'], eod: ['#5a6a4a', '#33402a'] };
  const look = arm ? LOOK[arm.key] : ['#5a5048', '#3a332c'];
  const HEL = { cap: '#3b4a32', tacHelmet: '#26292c', gasmask: '#4a5a3a', exoHelm: '#9aa2aa', hazHood: '#a8902e', bvisor: '#3a3e44', milHelm: '#3d4a32', eodHelm: '#4e5c40' };
  const o = { s: 1.05, body: look[0], skin: '#d9b48f', helmet: hel ? HEL[hel.key] : null, legs: look[1], aim: p.aim, flash: p.hurtT > 0, walk: moving ? G.time : 0,
    eyes: hel && hel.key === 'gasmask' ? '#7fff6a' : hel && hel.key === 'exoHelm' ? '#6cf' : null, hair: '#2a2420' };
  // 고강화 장비: v2.1.86 발밑 금색 고리는 뺌 (원색 도형) → +7부터 몸 둘레 작은 반짝임만 (아래 +10 반짝임과 같은 것, 더 드물게)
  const maxPlus = Math.max(0, ...['w1', 'w2', 'armor', 'helmet'].map(k => (p.equip[k] && p.equip[k].plus) || 0));
  if (b && b.melee) {
    o.blade = w.key === 'katana' ? '#bfe6ff' : w.key === 'axe' ? '#b33' : '#999';
    o.swing = meleeSwing(p, w);
  } else if (b) {
    o.gun = wbase(w.key) === 'sniper' ? 30 : wbase(w.key) === 'pistol' ? 12 : wbase(w.key) === 'lmg' ? 26 : wbase(w.key) === 'shotgun' ? 22 : wbase(w.key) === 'smg' ? 15 : 20;
    if (p.recoilT > 0) o.recoil = (b.pellets || wbase(w.key) === 'sniper' ? 6 : 3) * p.recoilT / 0.07;
  }
  let [anim, at] = animState(moving, p.hurtT, p.lastAtk, w && ART.weaponGroup[w.key] ? heldBody(p, w) : 'player');
  const baseKey = arm && Sprites.get('player_' + arm.key) ? 'player_' + arm.key : 'player'; // 방어구별 몸 그림
  // v1.7.7 무기를 든 몸 그림 (예: player_long, player_vest_pistol) 이 있으면 그걸 쓰고 무기를 따로 붙이지 않음
  // v2.1.37 새 주인공 몸(5방향 · 무기 없음): 방어구를 안 입었을 때만 (입으면 예전 그림) · 조준 방향(화면 위아래)으로 정면 → 앞 대각 → 옆 → 뒤 대각 → 뒤 · 무기는 아래 코드가 손에 붙임
  const nbOn = NEW_BODY && !!Sprites.get('pb_side') && (!arm || NEW_BODY_ARMOR); let nbKey = null;
  if (nbOn) { const vy = Iso.dir(p.aim).y, raw = vy > 0.85 ? 0 : vy > 0.35 ? 1 : vy >= -0.35 ? 2 : vy >= -0.85 ? 3 : 4; nbKey = 'pb_' + ['front', 'f34', 'side', 'b34', 'back'][ui ? raw : settle(p, 'nbView', raw, 0.07)]; }
  p.nbOn = nbOn;
  const grp = w ? ART.weaponGroup[w.key] : null, melee = grp === 'blade' || grp === 'heavy', backKey = baseKey + (melee ? (grp === 'blade' ? '_back_blade' : '_back_axe') : '_back'), useBack = !nbOn && !ui && !!(grp && Sprites.get(backKey) && upAim(p)); // v2.1.82 근접 무기도 뒷모습 (무기가 그림에 들어 있음) // v1.50.5 초상화(ui)는 조준 상태를 건드리지 않음 — 0.4초마다 오른쪽 보는 초상화가 상태를 지워 깜빡이던 것
  if (!ui) p.backBody = useBack; const heldKey = grp && !useBack && !nbOn ? heldBody(p, w, true) : null; // v1.49.2 총마다 몸 그림 (없으면 장총 그룹) · v1.50.2 등 모습
  const bodyKey = nbKey || (useBack ? (WEAPONS[w.key].body && gunSkin(baseKey, w.key, true)) || backKey : heldKey || baseKey);
  let sxb = sx; // 몸을 그릴 x (총 반동으로 살짝 밀림)
  if (heldKey && (grp === 'long' || grp === 'pistol')) {
    // v1.7.9 총을 든 몸: 사격 동작(고개가 크게 젖혀짐 · 연사 때 계속 재시작)은 쓰지 않고 조준 자세 그대로 몸만 뒤로 1~3px
    if (anim === 'attack') [anim, at] = moving ? ['walk', G.time] : ['idle', G.time];
    if (p.recoilT > 0) sxb = sx - (p.faceX || (Iso.dir(p.aim).x < 0 ? -1 : 1)) * (b.pellets || wbase(w.key) === 'sniper' ? 3 : 1.5) * p.recoilT / 0.07;
  }
  if (nbOn && (anim === 'attack' || anim === 'hit')) [anim, at] = moving ? ['walk', G.time] : ['idle', G.time]; // v2.1.37 새 몸은 사격 · 피격 그림이 없어 걷기 · 서기로 (피격은 번쩍임이 대신)
  { const bs = Sprites.get(bodyKey); if (bs && (anim === 'attack' || anim === 'hit') && !bs.anims[anim]) [anim, at] = moving ? ['walk', G.time] : ['idle', G.time]; } // v2.1.147 뒷모습은 사격 · 피격 동작이 없어, 위로 쏘며 걸으면 발이 멈춘 채 미끄러지던 것
  if (Sprites.get(bodyKey)) {
    // 몸 그림(무기·헬멧 없음) + 헬멧을 머리에, 무기를 손에 붙여 그림. 화면 위쪽을 보면 무기가 몸 뒤로
    // v1.7.5 무기는 이번 프레임의 머리 위치를 따라감 (걷기 흔들림·피격 젖힘과 함께 움직임) · 쓰러지는 중엔 손에서 놓음
    // v1.50.6 좌우 보는 방향에 여유: 거의 정면 위·아래를 겨누면 커서가 몸 가운데를 살짝만 넘어도 몸·총이 좌우로 뒤집혀 깜빡이던 것 (카메라가 따라 움직이는 동안 특히)
    const ad = Iso.dir(p.aim); if (!ui) p.faceX = settle(p, 'faceX', ad.x > 0.12 ? 1 : ad.x < -0.12 ? -1 : (p.faceX || 1), 0.08);
    const fx = ui ? (ad.x < 0 ? -1 : 1) : p.faceX, face = { x: fx * Math.max(0.01, Math.abs(ad.x)), y: ad.y };
    if (!ui) p.gunBack = settle(p, 'gunBack', p.gunBack ? ad.y < -0.05 : ad.y < -0.25, 0.1); // v1.50.6 총을 몸 뒤/앞에 그리는 기준에도 여유 (-0.15 한 줄이라 그 근처에서 앞뒤로 깜빡)
    const back = ui ? ad.y < -0.15 : p.gunBack, fr = Sprites.frame(bodyKey, anim, at, face), hold = w && !heldKey && !(useBack && melee) && !p.dead && fr.anim.indexOf('death') < 0;
    const wGl = w ? gearGlow([w]) : null, bGl = gearGlow([arm, hel]);
    if (back && hold) { glowOn(wGl); drawWeaponOverlay(sx, sy, w, p, fr); glowOff(); }
    Sprites.grade = !ui ? playerGrade() : null; // v2.1.41
    glowOn(bGl); const info = Sprites.draw(bodyKey, anim, at, sxb, sy, face, p.hurtT > 0);
    { const ch = Looks.head(p), ca = ch && ART.heads[ch.key]; // v2.0.30 외형 머리 장식 (고르면 헬멧 대신 보임 · 성능은 그대로)
      if ((ca && ca.ready || hel) && info.anim.indexOf('death') < 0) drawHelmetOverlay(sxb, sy, info, hel, o.helmet, ca && ca.ready ? ca : null, useBack); }
    Sprites.grade = null; glowOff();
    if (!back && hold) { glowOn(wGl); drawWeaponOverlay(sx, sy, w, p, info); glowOff(); }
    if (!ui && !G.paused && maxPlus >= 7 && bGl && Math.random() < (maxPlus >= 10 ? 0.06 : 0.025) && G.particles.length < partCap()) G.particles.push({ x: p.x + rand(-8, 8), y: p.y + rand(-4, 4), vx: 0, vy: 0, t: 0, life: 0.7, color: '#ffe9a8', size: 2, z: rand(8, 34), vz: 22 }); // +10 반짝임
  } else drawHuman(sx, sy, o);
  if ((p.buffs.adren > 0 || p.buffs.rapid > 0) && !ui && !G.paused && Math.random() < 0.3 && G.particles.length < partCap()) { // v2.1.86 버프: 발밑 원 → 몸에서 피어오르는 작은 불티
    G.particles.push({ x: p.x + rand(-9, 9), y: p.y + rand(-5, 5), vx: 0, vy: 0, t: 0, life: 0.6, color: p.buffs.adren > 0 ? '#ff9a4a' : '#8affe0', size: 1.6, z: rand(6, 30), vz: 30 });
  }
  if (!ui && (p.buffs.shield > 0 || p.invT > 0 || p.plate > 0)) { // v1.11 방어막 · v2.1.86 선 대신 옅은 막 + 둘레를 도는 빛 두 점 (맞을 때 잠깐 밝아짐)
    const hk = p.hurtT > 0 ? 1 : 0, cy = sy - 22;
    const g = ctx.createRadialGradient(sx, cy, 8, sx, cy, 30); g.addColorStop(0, 'rgba(140,200,255,0)'); g.addColorStop(0.75, `rgba(140,200,255,${0.07 + hk * 0.18})`); g.addColorStop(1, 'rgba(140,200,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(sx, cy, 22, 31, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(210,235,255,0.85)';
    for (let i = 0; i < 2; i++) { const a = G.time * 2.4 + i * Math.PI; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * 19, cy + Math.sin(a) * 27, 1.6, 0, TAU); ctx.fill(); }
  }
  if (ui) return;
  // v1.64 캠프에서도 내 이름표 없음 (첫 화면 글자 줄이기)
  if (p.reloadT > 0) { // v2.1.72 재장전 막대 새로: 칸 나뉜 탄창 막대 + 금색 칸 테두리 + 진행 바늘 (밋밋한 흰 막대였던 것)
    const b2 = WEAPONS[w.key], W = 56, H = 6, x = Math.round(sx - W / 2), y = Math.round(sy + 8);
    const k = clamp(1 - p.reloadT / (p.reloadMax || b2.reload), 0, 1), miss = p.arTried, inWin = !miss && k >= AR_WIN[0] && k <= AR_WIN[1];
    ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(x - 2, y - 2, W + 4, H + 4);
    ctx.fillStyle = '#1a1915'; ctx.fillRect(x - 1, y - 1, W + 2, H + 2);
    const g = ctx.createLinearGradient(0, y, 0, y + H);
    if (miss) { g.addColorStop(0, '#f0a080'); g.addColorStop(1, '#a8483a'); } else { g.addColorStop(0, '#f4efe2'); g.addColorStop(1, '#9d968a'); }
    ctx.fillStyle = g; ctx.fillRect(x, y, W * k, H);
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; for (let i = 1; i < 8; i++) ctx.fillRect(x + Math.round(W * i / 8), y, 1, H); // 탄창 칸
    if (!miss) {
      const wx = x + W * AR_WIN[0], ww = W * (AR_WIN[1] - AR_WIN[0]);
      ctx.fillStyle = inWin ? 'rgba(255,215,106,0.55)' : 'rgba(255,200,64,0.22)'; ctx.fillRect(wx, y, ww, H);
      ctx.strokeStyle = inWin ? '#fff2b8' : '#ffd76a'; ctx.lineWidth = 1; ctx.strokeRect(Math.round(wx) - 0.5, y - 1.5, Math.round(ww) + 1, H + 3);
      if (inWin) { ctx.save(); ctx.globalAlpha = 0.35 + 0.25 * Math.sin(G.time * 30); ctx.shadowColor = '#ffd76a'; ctx.shadowBlur = 8; ctx.strokeRect(Math.round(wx) - 0.5, y - 1.5, Math.round(ww) + 1, H + 3); ctx.restore(); }
    }
    const nx = Math.round(x + W * k); ctx.fillStyle = '#000'; ctx.fillRect(nx - 2, y - 3, 4, H + 6); ctx.fillStyle = inWin ? '#fff2b8' : '#ffffff'; ctx.fillRect(nx - 1, y - 2, 2, H + 4); // 바늘
  }
}

// v1.95 반짝임 (테스터: 「필드에 주울 수 있는 가방이나 아이템은 반짝거려야 할 듯 · 생각보다 잘 안 보임」)
// 바닥 아이템 · 안 뒤진 가방 · 상자 · 시체 가방 위에 네 갈래 별빛 — 2초쯤마다 크게 번쩍 (자리마다 박자가 달라 한꺼번에 깜빡이지 않음)
// 조명 · 어둠 위에 그려서 어두운 맵 · 차 뒤에서도 보임 · 가까우면(주울 거리 근처) 늘 밝게
function glint(sx, sy, color, seed, near) { // v2.0.106 큰 동그라미 + 큰 별 → 은은한 바닥 빛 + 작고 가는 반짝임 두 개가 번갈아 (예전 것은 허공에 뜬 흰 덩어리로 어색했음)
  const T0 = G.time, pulse = 0.5 + Math.sin(T0 * 2.2 + seed * 9) * 0.5, g = ctx.createRadialGradient(sx, sy + 7, 0, sx, sy + 7, 16 + (near ? 4 : 0));
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = 0.14 + pulse * 0.1 + (near ? 0.08 : 0); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(sx, sy + 7, 17, 8, 0, 0, TAU); ctx.fill();
  for (let k = 0; k < 2; k++) { // 2초 주기로 자리가 다른 작은 반짝임
    const ph = (T0 * 0.5 + seed + k * 0.5) % 1; if (ph > 0.3) continue; const f = Math.sin(ph / 0.3 * Math.PI), s0 = (1.2 + f * 3.2) * (near ? 1.2 : 1), ox = (k ? 7 : -6) + Math.sin(seed * 30 + k) * 3, oy = (k ? -4 : 2) + Math.cos(seed * 20 + k) * 3, x = sx + ox, y = sy + oy;
    ctx.globalAlpha = f * 0.95; ctx.fillStyle = '#fffbe8';
    ctx.beginPath(); ctx.moveTo(x, y - s0 * 1.8); ctx.lineTo(x + s0 * 0.2, y); ctx.lineTo(x, y + s0 * 1.8); ctx.lineTo(x - s0 * 0.2, y); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s0 * 1.8, y); ctx.lineTo(x, y - s0 * 0.2); ctx.lineTo(x + s0 * 1.8, y); ctx.lineTo(x, y + s0 * 0.2); ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawLootGlints() {
  const p = G.player; if (!p || World.map === 'camp') return;
  const on = (sx, sy) => sx > -20 && sx < VW + 20 && sy > -20 && sy < VH + 20;
  for (const d of G.drops) {
    if (d.kind !== 'item' || !d.landed) continue;
    const sx = Iso.sx(d.x, d.y), sy = Iso.sy(d.x, d.y, 9); if (!on(sx, sy)) continue;
    const r = d.item.rarity || 0; glint(sx + 6, sy - 3, d.item.kind === 'cons' ? '#ffe7a0' : RARITIES[r].color, (d.x * 0.013 + d.y * 0.007) % 1, dist(p, d) < 60);
  }
  for (const c of Scavenge.list) {
    if (c.looted) continue;
    const h = c.type === 'locker' ? 40 : c.type === 'trunk' || c.type === 'labcase' ? 32 : 22, sx = Iso.sx(c.x, c.y), sy = Iso.sy(c.x, c.y) - h; if (!on(sx, sy)) continue;
    glint(sx, sy, '#ffd27a', (c.x * 0.011 + c.y * 0.017) % 1, dist(p, c) < 70);
  }
  if (G.grave) { const g = G.grave, sx = Iso.sx(g.x, g.y), sy = Iso.sy(g.x, g.y) - 18; if (on(sx, sy)) glint(sx, sy, '#ff6a5a', 0.37, dist(p, g) < 70); }
}

// v1.94 캐릭터 옆 상태 표시 (테스터 피드백: 싸울 땐 캐릭터만 보니 왼쪽 위 막대를 안 봄) — 평소엔 숨고 필요할 때만 뜸
//   머리 위: 체력 (맞은 뒤 3초 · 절반 아래면 계속) · 그 위: 버프 남은 초 / 발밑: 회피 대기 (차는 동안 · 다 차면 한 번 반짝하고 사라짐)
//   옆: 탄 (25% 아래 · 비면 「R 장전」) — 설정 「캐릭터 옆 상태」로 끔
const PST = { hp: -1, hurtAt: -9, aHp: 0, aRoll: 0, readyAt: -9, wasCd: false };
function drawPlayerStatus() {
  const p = G.player; if (!Settings.nearHud || !p || p.dead || UI.anyOpen() || G.paused) return;
  const S = PST, dt = 1 / 60, mh = PlayerStats.maxHp(p), sx = Iso.sx(p.x, p.y), sy = Iso.sy(p.x, p.y, 0), top = sy - 48 * (ART.charScale / 0.8);
  if (S.hp >= 0 && p.hp < S.hp - 0.5) S.hurtAt = G.time; S.hp = p.hp;
  const fade = (a, on) => clamp(a + (on ? dt * 6 : -dt * 3), 0, 1);
  // 체력
  const low = p.hp < mh * 0.5;
  S.aHp = fade(S.aHp, low || G.time - S.hurtAt < 3 || p.plate > 0 && G.time - S.hurtAt < 5);
  if (S.aHp > 0) {
    const W = 46, x = sx - W / 2, y = top, k = clamp(p.hp / mh, 0, 1);
    ctx.globalAlpha = S.aHp;
    ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(x - 1, y - 1, W + 2, 6);
    ctx.fillStyle = k < 0.3 ? (Math.sin(G.time * 10) > 0 ? '#ff3b30' : '#b8261e') : k < 0.5 ? '#e0662f' : '#d8443a'; ctx.fillRect(x, y, W * k, 4);
    if (p.plate > 0) { ctx.fillStyle = '#8fc6ff'; ctx.fillRect(x, y - 3, W * clamp(p.plate / mh, 0, 1), 2); } // 방탄판 보호막
    ctx.globalAlpha = 1;
  }
  // 버프 (남은 초)
  const B = p.buffs || {}, tags = [];
  if (B.stim > 0) tags.push(['자극', B.stim, '#3ad8a0']);
  if (B.adren > 0) tags.push(['아드', B.adren, '#ff8a3a']);
  if (B.rapid > 0) tags.push(['속사', B.rapid, '#7fe8d8']);
  if (B.shield > 0) tags.push(['방어', B.shield, '#8fc6ff']);
  if (B.regen > 0) tags.push(['회복', B.regen, '#9fe08a']);
  if (tags.length) {
    ctx.font = 'bold 9px GameSans, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const tw = Lang.code === 'en' ? 44 : 30, gap = 2, x0 = sx - (tags.length * (tw + gap) - gap) / 2, y = top - (S.aHp > 0.05 ? 11 : 4);
    tags.forEach(([n, t, c], i) => { const x = x0 + i * (tw + gap); ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x, y - 5, tw, 10); ctx.fillStyle = c; ctx.fillText(`${n} ${Math.ceil(t)}`, x + tw / 2, y + 0.5); });
  }
  // 회피 대기 (발밑)
  const cd = Math.max(0, p.rollCd || 0), mx = p.rollCdMax || ROLL.cd;
  if (cd > 0) S.wasCd = true; else if (S.wasCd) { S.wasCd = false; S.readyAt = G.time; }
  const flash = G.time - S.readyAt < 0.35;
  S.aRoll = fade(S.aRoll, cd > 0 || flash);
  if (S.aRoll > 0) {
    const W = 34, x = sx - W / 2, y = sy + (p.reloadT > 0 ? 17 : 9), k = 1 - cd / mx;
    ctx.globalAlpha = S.aRoll;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - 1, y - 1, W + 2, 5);
    ctx.fillStyle = flash ? '#ffffff' : '#6fb8e8'; ctx.fillRect(x, y, W * k, 3);
    ctx.globalAlpha = 1;
  }
  // 탄 (적거나 없을 때만)
  const w = curWeapon(), b = w && WEAPONS[w.key];
  if (b && !b.melee && !b.infinite && p.reloadT <= 0) {
    const cap = magSize(w), n = w.loaded || 0;
    if (n <= Math.max(1, Math.floor(cap * 0.25))) {
      ctx.font = 'bold 11px GameSans, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const none = n <= 0, txt = none ? (IS_TOUCH && !Pad.on ? '탄 없음 · 장전' : `탄 없음 · ${keyLabel(keyOf('reload'))}`) : '탄 부족'; // v2.1.109 「8/100」 숫자 → 짧은 낱말 (머리 옆 숫자 겹침 금지)
      const x = sx + 16, y = sy - 22; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(txt, x, y);
      ctx.fillStyle = none ? (Math.sin(G.time * 8) > 0 ? '#ff5a4a' : '#ffb0a0') : '#ffd76a'; ctx.fillText(txt, x, y); ctx.lineWidth = 1;
    }
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// HUD 초상화 · 장비창 인물 (v1.1): 플레이어를 작은 캔버스에 그림 (발 위치 footY, 배율 sc)
function drawPlayerInto(cv, sc, footY, aim = 0.6) {
  const cs0 = ART.charScale; ART.charScale = 1; try { drawPlayerIntoInner(cv, sc, footY, aim); } finally { ART.charScale = cs0; } // 초상화·장비창은 원래 크기
}
function drawPlayerIntoInner(cv, sc, footY, aim) {
  const g = cv.getContext('2d'), p = G.player, saved = ctx, cam = { x: G.cam.x, y: G.cam.y }, a0 = p.aim, k0 = input.keys;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  ctx = g; g.setTransform(sc, 0, 0, sc, 0, 0);
  G.cam.x = (p.x - p.y) * ISO_K - cv.width / sc / 2; G.cam.y = (p.x + p.y) * ISO_K / 2 - footY / sc;
  p.aim = aim; input.keys = {};
  try { drawPlayerBody(p, true); } finally { ctx = saved; G.cam.x = cam.x; G.cam.y = cam.y; p.aim = a0; input.keys = k0; }
}

// 무기 아이콘 (옆모습): 무기 그림이 있으면 그 그림, 없으면 코드로 그린 실루엣
function drawWeaponIcon(cv, w) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (!w) return;
  const art = ART.weapons[w.key] || ART.weapons[wbase(w.key)];
  if (art && art.ready) {
    const [rx, ry, rw, rh] = art.rect || [0, 0, art.img.width, art.img.height], sc = Math.min(W * 0.9 / rw, H * 0.9 / rh);
    g.drawImage(art.img, rx, ry, rw, rh, (W - rw * sc) / 2, (H - rh * sc) / 2, rw * sc, rh * sc); return;
  }
  // 실루엣: [몸통 길이, 총열, 개머리, 탄창, 조준경, 손잡이] 비율
  const S = { pistol: [0.32, 0.12, 0, 0.18, 0, 1], smg: [0.45, 0.15, 0.12, 0.22, 0, 1], rifle: [0.5, 0.25, 0.2, 0.2, 0, 1], lmg: [0.55, 0.28, 0.2, 0.15, 0, 1],
    shotgun: [0.5, 0.32, 0.22, 0, 0, 1], sniper: [0.48, 0.38, 0.22, 0.12, 1, 1] }[wbase(w.key)];
  const cy = H * 0.42, col = RARITIES[w.rarity || 0].color, dark = '#5d636d', mid = '#8a919b';
  g.save(); g.shadowColor = col; g.shadowBlur = 6;
  if (!S) { // 근접: 손잡이 + 날/머리
    const L = W * 0.85, x0 = (W - L) / 2;
    g.fillStyle = w.key === 'katana' ? '#2a2a30' : '#5a3a22'; g.fillRect(x0, cy - 3, L * 0.35, 7);
    g.fillStyle = w.key === 'katana' ? '#bfe6ff' : w.key === 'axe' ? '#b33' : '#8a8a8a';
    if (w.key === 'axe') { g.fillRect(x0 + L * 0.35, cy - 3, L * 0.45, 6); g.beginPath(); g.moveTo(x0 + L * 0.72, cy - 22); g.lineTo(x0 + L * 0.95, cy - 18); g.lineTo(x0 + L * 0.95, cy + 20); g.lineTo(x0 + L * 0.72, cy + 14); g.fill(); }
    else g.fillRect(x0 + L * 0.35, cy - (w.key === 'katana' ? 3 : 4), L * 0.62, w.key === 'katana' ? 5 : 8);
    g.restore(); return;
  }
  const [body, barrel, stock, mag, scope] = S, L = W * 0.88, x0 = (W - L) / 2 + L * stock;
  g.fillStyle = dark; g.fillRect(x0, cy - 8, L * body, 14);                                   // 몸통
  g.fillStyle = mid; g.fillRect(x0 + L * body, cy - 5, L * barrel, 5);                         // 총열
  if (stock) { g.fillStyle = dark; g.beginPath(); g.moveTo(x0, cy - 6); g.lineTo(x0 - L * stock, cy - 2); g.lineTo(x0 - L * stock, cy + 12); g.lineTo(x0, cy + 6); g.fill(); }
  g.fillStyle = dark; g.fillRect(x0 + L * body * 0.18, cy + 6, 8, 14);                          // 손잡이
  if (mag) { g.fillStyle = mid; g.fillRect(x0 + L * body * 0.42, cy + 6, 10, H * mag); }        // 탄창
  if (scope) { g.fillStyle = '#111'; g.fillRect(x0 + L * body * 0.3, cy - 16, L * body * 0.45, 7); }
  if (wbase(w.key) === 'lmg') { g.fillStyle = '#5a5030'; g.fillRect(x0 + L * body * 0.35, cy + 6, 20, 14); } // 탄통
  g.restore();
}

// 몸 그림의 머리 위치에 헬멧 씌우기 (헬멧 그림이 없으면 코드로 그린 반구)
// v2.1.48 헬멧 그림 윗부분의 평균 색 (뒷모습 헬멧 아랫면 채우기용 · 그림마다 한 번)
function helmetAvg(art, rx, ry, rw, rh) {
  try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.drawImage(art.img, rx + rw * 0.2, ry + rh * 0.1, rw * 0.6, rh * 0.8, 0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return `rgb(${Math.round(d[0] * 0.85)},${Math.round(d[1] * 0.85)},${Math.round(d[2] * 0.85)})`; } catch (e) { return null; }
}
const HELM_TONE = 'saturate(0.82) brightness(0.9) contrast(1.04)';
const HELM_MIN_HEADW = 19; // v2.1.72 머리 폭이 16~17로 잡힌 그림(블래스터 · F20 · OX20 · 샷건 계열)은 실제 머리는 다른 그림과 같은 크기라 모자가 작아 보이던 것 → 19 밑으로는 안 내려감
function drawHelmetOverlay(sx, sy, info, hel, color, over, back) {
  const sc = info.sc, hd = info.head || { x: 0, y: -(ART.height.player || 44) / sc, w: 20 };
  const hx = sx + hd.x * sc * (info.flip ? -1 : 1), hy = sy + hd.y * sc, hw = Math.max(hd.w, HELM_MIN_HEADW) * sc * ART.helmetFit.w * (over ? over.k || 1 : 1);
  const art = over || ART.helmets[hel.key], upK = ART.helmetFit.up + (over ? over.up || 0 : 0);
  if (art && art.ready) {
    const [rx, ry, rw, rh] = art.headRect || art.rect || [0, 0, art.img.width, art.img.height];
    const h = rh * hw / rw;
    ctx.save(); ctx.translate(hx, hy - hw * upK); if (info.flip) ctx.scale(-1, 1); const HF = (HELM_TONE + ' ' + (art.filter || '') + ' ' + (art.tone || '') + ' ' + (Sprites.grade || '')).trim(); if ('filter' in ctx) ctx.filter = 'none'; /* v2.1.78 필터는 미리 입힌 그림으로 */ // v2.1.40 색만 다른 헬멧 · v2.1.41 몸과 같은 색 보정 · v2.1.56 헬멧 그림이 몸보다 선명해 붙인 티가 나던 것 → 채도 · 밝기를 눌러 몸에 맞춤
    const ba = back && !over && hel && ART.helmetsBack && ART.helmetsBack[hel.key];
    if (ba && ba.ready) { // v2.1.59 뒷모습 전용 그림 (같은 폭으로 · 위치는 앞모습과 같음)
      const [bx, by, bw, bh] = ba.headRect || ba.rect; tintDraw(ba.img, bx, by, bw, bh, -hw / 2, 0, hw, bh * hw / bw, HF);
    } else if (back && !over) { // v2.1.58 뒷모습 그림이 없으면 앞모습 그림 한 장을 통째로
      tintDraw(art.img, rx, ry, rw, rh, -hw / 2, 0, hw, h, HF);
    } else {
      // v2.1.56 헬멧 아래 테두리 밑으로 얼굴에 살짝 그림자 (헬멧이 얼굴 위에 뜬 것처럼 보이던 것) — 헬멧보다 먼저 그려 위쪽은 헬멧이 덮음
      if (!over) { const sy2 = h * 0.8, g2 = ctx.createRadialGradient(0, sy2, 0, 0, sy2, hw * 0.42); g2.addColorStop(0, 'rgba(0,0,0,0.38)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.translate(0, sy2); ctx.scale(1, 0.38); ctx.translate(0, -sy2); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, sy2, hw * 0.42, 0, TAU); ctx.fill(); ctx.restore(); }
      const sa = !over && hel && ART.helmetsSide && ART.helmetsSide[hel.key]; // v2.1.62 몸과 같은 3/4 각도 그림이 있으면 그것
      if (sa && sa.ready) { const [qx, qy, qw, qh] = sa.headRect || sa.rect, k = sa.k || 1, w2 = hw * k; tintDraw(sa.img, qx, qy, qw, qh, -w2 / 2 + hw * (sa.dx || 0), hw * (sa.dy || 0) - (w2 - hw) * 0.35, w2, qh * w2 / qw, HF); } // v2.1.63 그림마다 크기(k) · 위치(dx · dy, 머리 폭 비율) 보정
      else tintDraw(art.img, rx, ry, rw, rh, -hw / 2, 0, hw, h, HF);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = color || '#333';
    ctx.beginPath(); ctx.ellipse(hx, hy + hw * 0.32, hw / 2, hw * 0.42, 0, Math.PI, TAU); ctx.fill();
  }
}

// v1.19 건물 질감: 외벽은 층마다 반복 (1층은 상가), 옥상은 위에서 본 질감. 높이별로 외벽 한 줄을 미리 합쳐 캐시
const TexCache = { strips: new Map() };
// v1.31.1 상가(들어갈 수 있는 건물) 외벽: 가게 종류별 앞모습 그림(sf_…)이 있으면 1층, 위층은 지역 외벽 — 없으면 null (코드 그림)
function shopFront(i) {
  const bd = World.buildings[World.bid[i]], sa = bd && ART.shopArt[bd.name]; let fk = sa && sa.front;
  if (fk && (!ART.tex[fk] || !ART.tex[fk].ready)) fk = null; // v1.59 가게 앞 그림이 없어도 외벽 그림은 씀 (노래방·미용실·학원이 코드 상자로 그려지던 것)
  const tx = i % World.W, ty = Math.floor(i / World.W), upper = facadeVariant(tx, ty, false, tileHeight(tx, ty)) || fk;
  if (!upper) return null;
  const nd = bd.door ? Math.min(...bd.door.map(([dx, dy]) => Math.max(Math.abs(dx - tx), Math.abs(dy - ty)))) : 0;
  return { front: nd <= 2 ? fk : null, upper }; // v1.32 가게 앞모습은 문 양옆 2칸까지만 (건물 둘레 전체가 같은 진열창이던 것) — 나머지는 일반 1층
}
const LOW_ONLY = new Set(['f_vines', 'f_scaffold', 'f_motel', 'f_villa', 'f_burnt', 'd2_hanok', 'd2_jewel', 'd3_basewall', 'd3_quarters']); // v1.58 한옥·금은방 상가·기지 담·관사도 낮은 건물만 // v1.40.2 불탄 벽(구멍)도 낮은 건물에만 // v1.32 담쟁이·비계·모텔·빌라는 4층 이하에만 (고층 전체를 덮으면 인위적)
function facadeVariant(tx, ty, glass, ht = 0) {
  if (!ART.tex) return null;
  const ok = k => { const a = ART.tex[k]; return a && a.ready ? k : null; };
  if (glass) { const gl = ['f_glass', 'f_glass2'].filter(ok); if (gl.length) return gl[Math.floor(hash2(Math.floor(tx / World.BLOCK) * 5 + 1, Math.floor(ty / World.BLOCK) * 3 + 7) * gl.length)]; } // v1.31 유리 외벽 2종
  let list = (ART.texZones[World.zoneIndex(tx * TILE, ty * TILE)] || ART.texZones[1]).filter(ok);
  if (ht > FLOOR_H * 4.2) { const hi = list.filter(k => !LOW_ONLY.has(k)); if (hi.length) list = hi; }
  if (ht > FLOOR_H * 2.2) { const nh = list.filter(k => k !== 'd2_hanok'); if (nh.length) list = nh; } // v2.0.66 한옥 외벽은 1~2층 건물에만
  if (!list.length) return null;
  return list[Math.floor(hash2(Math.floor(tx / World.BLOCK) * 7 + 3, Math.floor(ty / World.BLOCK) * 11 + 5) * list.length)]; // 같은 블록은 같은 외벽
}
// v1.31.1 1층 상가 그림: 칸·면마다 다른 가게 (가게가 줄지어 있는 거리처럼). 유리 고층은 1층도 유리
function groundVariant(tx, ty, f, v) {
  if (v.startsWith('f_glass') || (World.def && (World.def.factory || World.def.style))) return null; // v2.0.57 공장은 1층 상가 없음
  if (!TexCache.gList || G.time - TexCache.gT > 2) { TexCache.gT = G.time; TexCache.gList = (ART.groundSet || ['f_shop']).filter(k => ART.tex[k] && ART.tex[k].ready); } // 2초마다만 다시 거름
  const list = TexCache.gList;
  if (!list.length) return null;
  const run = f === 's' ? [Math.floor(tx / 3), ty] : [tx, Math.floor(ty / 3)]; // v1.32 가게 하나 = 3칸 (칸마다 다른 가게면 벽지처럼 보임)
  return list[Math.floor(hash2(run[0] * 13 + (f === 's' ? 1 : 7), run[1] * 7 + 3) * list.length)];
}
function facadeStrip(v, ht, gk) {
  const key = v + '|' + ht + '|' + gk;
  let c = TexCache.strips.get(key);
  if (c) return c;
  const a = ART.tex[v], shop = gk && ART.tex[gk] && ART.tex[gk].ready ? ART.tex[gk] : null; // v1.31.1 1층 = 고른 상가 그림
  const PX = 2, W = TILE * PX, FH = FLOOR_H * PX, H = Math.ceil(ht * PX); // 월드 1 = 2px
  c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const seed = hash2(v.length * 7 + (v.charCodeAt(2) || 0), v.charCodeAt(v.length - 1) || 1);
  for (let f = 0, y = H - FH; y > -FH; f++, y -= FH) { // 아래층부터
    const src = f === 0 && shop ? shop : a, [rx, ry, rw, rh] = src.rect || [0, 0, src.img.width, src.img.height];
    const flip = f > 0 && hash2(f * 3 + 1, Math.floor(seed * 97)) < 0.5; // v1.32 층마다 좌우 뒤집기 → 같은 얼룩이 위아래로 반복되지 않게
    if (flip) { g.save(); g.translate(W, 0); g.scale(-1, 1); }
    g.drawImage(src.img, rx, ry, rw, rh, 0, y, W, FH);
    if (flip) g.restore();
    const j = hash2(f * 5 + 2, Math.floor(seed * 53)); // 층마다 밝기 조금씩
    g.fillStyle = j < 0.5 ? `rgba(0,0,0,${(0.5 - j) * 0.16})` : `rgba(255,240,220,${(j - 0.5) * 0.06})`; g.fillRect(0, y, W, FH);
    if (f > 0) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y + FH - 3, W, 3); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(0, y + FH - 5, W, 2); } // 층 사이 슬래브 선
  }
  g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.28)'; g.fillRect(0, 0, W, H); // 채도 ↓ (밤 거리와 어울리게)
  g.globalCompositeOperation = 'source-over';
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,14,8,0.22)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); // 아래로 갈수록 때
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 0, W, 4); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, 4, W, 2); // 옥상 난간 턱
  TexCache.strips.set(key, c);
  if (TexCache.strips.size > 240) TexCache.strips.delete(TexCache.strips.keys().next().value); // v1.31.1 1층 변형만큼 넉넉히
  return c;
}
function drawTexBuilding(tx, ty, x0, y0, x1, y1, ht, sz, ez, v, shade, front) {
  const PX = 2, dk = 0.12 - shade * 0.1; // 건물마다 밝기 조금 다르게
  const mir = hash2(Math.floor(tx / World.BLOCK) * 3 + 11, Math.floor(ty / World.BLOCK) * 5 + 2) < 0.5; // v1.31.1 블록 절반은 외벽을 좌우로 뒤집어 같은 그림도 달라 보이게
  const face = (f, zb) => {
    if (zb < 0 || zb >= ht) return;
    const strip = facadeStrip(v, ht, front || groundVariant(tx, ty, f, v)); // v1.31.1 front = 들어갈 수 있는 상가의 가게 앞모습
    const alt = mir !== (((f === 's' ? tx : ty) & 1) === 1); // v1.32 칸마다 번갈아 뒤집기 → 이웃 칸과 가장자리가 이어짐 (칸마다 보이던 이음매)
    ctx.save(); City.faceTransform(tx, ty, f, ht); if (alt) { ctx.translate(TILE, 0); ctx.scale(-1, 1); }
    const off = 0;
    ctx.drawImage(strip, (off * PX) % strip.width, 0, strip.width - (off * PX) % strip.width, (ht - zb) * PX, 0, 0, TILE - off % TILE, ht - zb);
    if (off) ctx.drawImage(strip, 0, 0, (off * PX) % strip.width, (ht - zb) * PX, TILE - off, 0, off, ht - zb);
    ctx.fillStyle = `rgba(0,0,0,${(f === 's' ? 0.32 : 0.14) + dk})`; ctx.fillRect(0, 0, TILE, ht - zb); // 면마다 명암
    ctx.restore();
  };
  face('s', sz); face('e', ez);
  // 옥상
  const roofs = ['r_concrete', 'r_gravel', 'r_tar', 'r_seoul1', 'r_seoul2', 'r_seoul3'].filter(k => ART.tex[k] && ART.tex[k].ready);
  const rk = World.bid[ty * World.W + tx] >= 0 ? null : roofKind(tx, ty, ht, v.startsWith('f_glass'), v), rs = rk && ART.tex['r_' + rk]; // v1.58 기와·초록 방수페인트·함석
  if (rs && rs.ready) roofs.splice(0, roofs.length, 'r_' + rk);
  { const zr = ART.roofZone && ART.roofZone[World.zoneIndex(tx * TILE, ty * TILE)]; if (zr) { const rr = zr.filter(k => ART.tex[k] && ART.tex[k].ready); if (rr.length) roofs.splice(0, roofs.length, ...rr); } } // v3.0 지역 전용 옥상
  if (roofs.length) {
    const r = ART.tex[roofs.length === 1 ? roofs[0] : roofs[Math.floor(hash2(Math.floor(tx / World.BLOCK) * 5 + 1, Math.floor(ty / World.BLOCK) * 3 + 7) * roofs.length)]];
    const [rx, ry, rw, rh] = r.rect || [0, 0, r.img.width, r.img.height], q = 4, z = ZOOM * RES; // 질감 하나를 4×4칸에 걸쳐 펼침
    ctx.save(); ctx.setTransform(ISO_K * z, ISO_K / 2 * z, -ISO_K * z, ISO_K / 2 * z, -G.cam.x * z, (-G.cam.y - ht * ISO_K) * z);
    ctx.drawImage(r.img, rx + (((tx % q) + q) % q) * rw / q, ry + (((ty % q) + q) % q) * rh / q, rw / q, rh / q, x0, y0, TILE + 0.5, TILE + 0.5);
    ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(x0, y0, TILE + 0.5, TILE + 0.5); // v2.0.55 칸마다 달랐던 어둡기(바둑판 무늬) → 옥상 전체 같은 어둡기
    ctx.restore();
  } else {
    const b = 72 + Math.floor(shade * 38);
    poly([Iso.sx(x0, y0), Iso.sy(x0, y0, ht), Iso.sx(x1, y0), Iso.sy(x1, y0, ht), Iso.sx(x1, y1), Iso.sy(x1, y1, ht), Iso.sx(x0, y1), Iso.sy(x0, y1, ht)], `rgb(${b},${b - 3},${b - 8})`);
  }
}

// v1.18 소품 그림: 등록돼 있고 읽혔으면 바닥 점 (sx, sy) 위에 그리고 true. flip = 좌우 반전, k = 크기 배율
function propArt(key) { const a = ART.props && ART.props[key]; return a && a.ready ? a : null; }
function drawPropArt(key, sx, sy, flip = false, k = 1, tone = '') { // v2.1.93 tone: 같은 그림을 조금씩 다른 밝기 · 채도로 (차 도장 찍기 완화 · Tint 캐시)
  const a = propArt(key); if (!a) return false;
  const [rx, ry, rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], fit = ART.propFit[key] || { w: 40, y: 4 };
  const w = fit.w * k, h = rh * w / rw;
  ctx.save(); ctx.translate(sx, sy + fit.y * k); if (flip !== !!a.mirror) ctx.scale(-1, 1); // v1.31 mirror: 반대 방향으로 그려진 그림
  if (fit.sh) ctx.transform(1, fit.sh, 0, 1, 0, 0); // v2.0.109 세로 기울임: 그림 속 바닥선이 쿼터뷰 기울기(0.5)보다 가팔라 먼 쪽 발이 떠 보이던 것 (한강 아치)
  if (tone && typeof tintDraw === 'function') tintDraw(a.img, rx, ry, rw, rh, -w * (a.ax ?? 0.5), -h, w, h, tone); else
  Mip.draw(a.img, rx, ry, rw, rh, -w * (a.ax ?? 0.5), -h, w, h); // v1.49 축소 캐시 · ax = 바닥 점이 그림 가로 어디인지 (기본 가운데)
  ctx.restore();
  return true;
}

// v1.79 던전 벽 그림 (40-2 · 44-2): 드러난 면(남 · 동)에 세로 3:5 판 하나씩 · 2×2칸마다 같은 종류
function dunWallTex(tx, ty, ht) {
  const campK = World.map === 'camp' ? ['cpw1', 'cpw2', 'cpw3'].filter(k => ART.tex[k] && ART.tex[k].ready) : []; // v2.0.60 벙커 전용 벽 (tex_camp_wall.png 가 등록되면 — 없으면 연구소 벽)
  const keys = campK.length ? campK : World.def && World.def.tower ? ['tw_w_glass', 'tw_w_office', 'tw_w_glass', 'tw_w_roots'] : ['lab_w_concrete', 'lab_w_concrete', 'lab_w_white', 'lab_w_bulk'];
  const a = ART.tex[keys[Math.floor(hash2(tx >> 1, ty >> 1) * keys.length)]]; if (!a || !a.ready || !ht) return false;
  const [rx, ry, rw, rh] = a.rect;
  for (const f of ['s', 'e']) {
    { const nx = f === 's' ? tx : tx + 1, ny = f === 's' ? ty + 1 : ty; if (World.tileAt(nx, ny) !== T.LPROP && tileHeight(nx, ny) !== 0) continue; } // v2.1.146 벽에 붙은 집기 뒤 벽도 그림
    ctx.save(); City.faceTransform(tx, ty, f, ht); if ((f === 's' ? tx : ty) & 1) { ctx.translate(TILE, 0); ctx.scale(-1, 1); }
    ctx.drawImage(a.img, rx, ry, rw, rh, 0, 0, TILE, ht); ctx.fillStyle = `rgba(0,0,0,${f === 's' ? 0.22 : 0.42})`; ctx.fillRect(0, 0, TILE, ht); ctx.restore();
  }
  return true;
}
// v1.79 던전 장비 그림 (41 · 44-3): 낮은 칸 = 작업대 · 책상류, 높은 칸 = 수조 · 서류장류
function dunPropArt(tx, ty, x0, y0, h) {
  const tall = tileHeight(tx, ty) >= 30, T2 = World.def && World.def.tower;
  // v2.0.15 방마다 주제가 있게: 4칸 구역마다 한 주제의 집기만 (이웃 칸이 서로 이어진 장면이 되게) — 연구소: 표본실 · 사고 현장 · 장비실 · 병상 / 타워: 서버실 · 로비 · 사무실 · 뿌리 발원지
  const THEMES = T2 ? (tall ? [['tw2_server', 'tw_cabinet', 'tw_copier', 'tw2_server', 'tw2_window'], ['tw2_vending', 'tw2_trophy', 'tw_cooler', 'tw_cabinet']]
      : [['tw2_cocoon', 'tw_roots', 'tw2_ceiling', 'tw_boxes', 'tw2_cocoon'], ['tw2_cubicles', 'tw_desk', 'tw_meeting', 'tw_plant'], ['tw2_reception', 'tw_desk', 'tw_boxes', 'tw2_ceiling']])
    : (tall ? [['lab_jars', 'lab_hazmat', 'lab_tank', 'lab_shower', 'lab_jars'], ['lab_cell', 'lab_cage', 'lab_cell', 'lab_term'], ['lab_server', 'lab_term', 'lab_term2', 'lab_server']]
      : [['lab_gurney', 'lab_surgery', 'lab_bench', 'lab_cryo'], ['lab_barrels', 'lab_rail', 'lab_drums', 'lab_barrels', 'lab_shelf'], ['lab_centrifuge', 'lab_bench', 'lab_power', 'lab_shelf']]);
  const rm = dunRoom(tx, ty), set = THEMES[Math.floor((rm ? hash2(rm.x0 + 11, rm.y0 + 5) : hash2((tx >> 2) + 11, (ty >> 2) + 5)) * THEMES.length)]; // v2.1.146 방마다 한 주제
  const key = set[Math.floor(hash2(tx * 7 + 3, ty * 5 + 1) * set.length)], sx = Iso.sx(x0 + TILE / 2, y0 + TILE / 2), sy = Iso.sy(x0 + TILE / 2, y0 + TILE / 2);
  const sd = World.shade[ty * World.W + tx], flip = sd >= 2 ? (sd === 3) !== (key === 'lab_hazmat' || key === 'lab_term2') : h > 0.5; // v2.1.146 벽 집기는 앞면이 방 안쪽으로
  if (!drawPropArt(key, sx, sy, flip)) return false;
  if (key === 'lab_tank' && Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, sy - 24, 70, 0.5, 'rgba(90,220,210,A)');
  return true;
}

// v1.17 맞은 방향: 화면 가장자리 쪽 붉은 부채꼴 (0.9초)
function drawHitDirs(psx, psy) {
  const p = G.player;
  G.hitDirs = (G.hitDirs || []).filter(h => G.time - h.t < 0.9);
  for (const h of G.hitDirs) {
    const dx = Iso.sx(h.x, h.y) - psx, dy = Iso.sy(h.x, h.y) - psy;
    if (Math.abs(dx) < VW * 0.38 && Math.abs(dy) < VH * 0.38) continue; // 화면 안에서 보이는 적이면 표시 안 함
    const a = Math.atan2(dy, dx), k = 1 - (G.time - h.t) / 0.9, r = Math.min(VW, VH) * 0.42;
    ctx.save(); ctx.translate(psx, psy - 20); ctx.rotate(a);
    ctx.fillStyle = `rgba(217,85,58,${0.6 * k})`; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 6; // v2.1.100 원색 빨강 → --danger
    ctx.beginPath(); ctx.moveTo(r + 26, 0); ctx.lineTo(r, -16); ctx.lineTo(r + 6, 0); ctx.lineTo(r, 16); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

// v1.9 근접 휘두르기 각도 (2타는 반대로, 3타 회전 베기는 한 바퀴, 찌르기는 거의 정면)
function meleeSwing(p, w) {
  if (!(p.swingT > 0)) return -0.5;
  const k = p.swingT / (p.swingMax || 0.18), arc = Math.min(p.swingArc || meleeReach(w).arc, Math.PI * 2);
  if (p.swingFin === 'katana') return 0;
  return (k - 0.5) * arc * (p.swingDir || 1);
}

// 플레이어 손에 무기 그리기 (무기 그림이 있으면 그림, 없으면 코드로 그린 총·칼)
const WEAPON_TONE = 'brightness(0.84) saturate(0.78) contrast(1.05)';
// v2.1.147 위로 겨눌 때(뒷모습) 붙이는 총을 옆모습 몸 그림 속 총과 같은 색으로: ART.backGun[방어구][총] = 빨강 · 초록 · 파랑 배율 (tools/art/gun_tone.py 로 잼). 한 번 입힌 그림을 몇 장만 남김
const BACK_GUN = new Map();
function backGun(art, w, p) {
  const [rx, ry, rw, rh] = art.rect || [0, 0, art.img.width, art.img.height], arm = p.equip.armor, T = ART.backGun[arm && ART.backGun[arm.key] ? arm.key : 'none'], g = T && T[w.key]; if (!g || !('filter' in ctx)) return null;
  const key = (arm ? arm.key : '') + '|' + w.key; let c = BACK_GUN.get(key); if (c) return c;
  c = document.createElement('canvas'); c.width = rw; c.height = rh; const q = c.getContext('2d'), m = Math.max(...g);
  q.filter = `brightness(${m})`; q.drawImage(art.img, rx, ry, rw, rh, 0, 0, rw, rh); q.filter = 'none';
  q.globalCompositeOperation = 'multiply'; q.fillStyle = `rgb(${g.map(v => Math.round(v / m * 255)).join()})`; q.fillRect(0, 0, rw, rh);
  q.globalCompositeOperation = 'destination-in'; q.drawImage(art.img, rx, ry, rw, rh, 0, 0, rw, rh);
  if (BACK_GUN.size >= 6) { const k0 = BACK_GUN.keys().next().value; freeCanvas(BACK_GUN.get(k0)); BACK_GUN.delete(k0); }
  BACK_GUN.set(key, c); return c;
}
function drawWeaponOverlay(sx, sy, w, p, fr) {
  const b = WEAPONS[w.key], len = (ART.weaponLen[w.key] || 26) * (ART.charScale || 1);
  const swing = b.melee ? meleeSwing(p, w) : 0;
  const d = Iso.dir(p.aim + swing);
  let ang = Math.atan2(d.y, d.x);
  const bk = !b.melee && p.backBody; // v1.50.3 등 모습: 총을 조준 방향 그대로 (세워도 어색하지 않음)
  if (!b.melee && !bk && !p.nbOn) { // v1.7.5 총은 수평에 가깝게: 몸 그림은 좌우만 보므로 거의 수직으로 세우면 몸과 따로 놀아 보임 (총알 방향은 그대로)
    const right = Math.cos(ang) >= 0, rel = right ? ang : Math.atan2(d.y, -d.x), r2 = clamp(rel * 0.75, -0.96, 0.96);
    ang = right ? r2 : Math.PI - r2; d.x = Math.cos(ang); d.y = Math.sin(ang);
  }
  const rc = !b.melee && p.recoilT > 0 ? (b.pellets || wbase(w.key) === 'sniper' ? 6 : 3) * p.recoilT / 0.07 : 0; // 반동
  const H = ART.height.player || 44, fw = H * (ART.handX ?? 0.1);
  // 손(가슴) 위치: 몸 그림의 이번 프레임 머리 위치 기준 (없으면 예전처럼 키 비율)
  let cx = sx, cy = sy - H * ART.handY;
  if (fr && fr.head) {
    const hf = p.nbOn ? ART.handFromHeadNB : ART.handFromHead; // v2.1.37 새 몸은 가슴 높이에 손
    cx = sx + fr.head.x * fr.sc * (fr.flip ? -1 : 1) + (fr.flip ? -1 : 1) * H * hf.x;
    cy = sy + fr.head.y * fr.sc + H * hf.y;
    if (bk) { cx = sx + fr.head.x * fr.sc * (fr.flip ? -1 : 1) + (fr.flip ? -1 : 1) * H * 0.1; cy = sy + fr.head.y * fr.sc + H * 0.26; } // 등 모습: 오른쪽 어깨 (개머리판을 어깨에 대고 총구는 화면 위 = 멀어지는 쪽)
  }
  const hx = cx + d.x * (fw - rc), hy = cy + d.y * (fw * 0.5 - rc);
  const art = ART.weapons[w.key] || ART.weapons[wbase(w.key)];
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
  if (bk) ctx.scale(0.7, 1); // 등 모습: 카메라에서 멀어지는 쪽이라 짧아 보이게
  if ((p.faceX ? p.faceX < 0 : Math.cos(ang) < 0) && !b.melee || b.melee && Math.cos(ang) < 0) ctx.scale(1, -1); // 왼쪽을 겨눌 때 무기가 뒤집혀 보이지 않게 · v1.50.6 몸과 같은 좌우 기준
  if (art && art.ready) {
    const [rx, ry, rw, rh] = art.rect || [0, 0, art.img.width, art.img.height]; // rect: 한 장 안의 위치
    const sc = len / rw, grip = art.grip ?? ART.weaponGrip[w.key] ?? 0.3, h = rh * sc * (ART.weaponThickArt ?? 1); // v1.7.6 그림은 원래 두께 그대로 (과장은 코드 총용)
    ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 2; // 어두운 테두리로 몸·바닥과 구분
    if ('filter' in ctx) ctx.filter = 'none';
    const bg = bk && backGun(art, w, p);
    if (bg) tintDraw(bg, 0, 0, rw, rh, -rw * sc * grip, -h / 2, rw * sc, h, playerGrade() || ''); else
    tintDraw(art.img, rx, ry, rw, rh, -rw * sc * grip, -h / 2, rw * sc, h, (WEAPON_TONE + ' ' + (bk ? 'brightness(0.82)' : '') + ' ' + (Sprites.grade || '')).trim()); // v2.1.69 손에 붙인 총 그림이 몸보다 밝고 선명해 튀던 것 (나무 산탄총 · 뒷모습은 몸 그늘이라 더 어둡게) · v2.1.78 미리 입힌 그림으로
    ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
    if (p.nbOn && !p.gunBack) { // v2.1.37 새 몸: 총 위에 장갑 낀 손을 덧그려 「쥐고 있는」 느낌 (뒤 몸일 땐 총이 몸 뒤라 생략)
      const gl = (gx, gy, r) => { ctx.fillStyle = '#2a2420'; ctx.strokeStyle = '#120e0b'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.ellipse(gx, gy, r * 1.15, r, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.beginPath(); ctx.ellipse(gx - r * 0.2, gy - r * 0.35, r * 0.6, r * 0.3, 0, 0, TAU); ctx.fill(); };
      const gw = rw * sc, g0 = -gw * grip; // 총 그림 앞 끝 = g0 + gw
      if (b.melee) gl(0, 0, 1.6);
      else if (wbase(w.key) === 'pistol') { gl(g0 + gw * 0.22, -0.8, 1.5); gl(g0 + gw * 0.36, -0.4, 1.4); }
      else { gl(g0 + gw * 0.30, -1.0, 1.6); gl(g0 + gw * 0.64, -1.4, 1.6); }
    }
  } else {
    ctx.lineCap = 'round';
    if (b.melee) { ctx.strokeStyle = w.key === 'katana' ? '#bfe6ff' : w.key === 'axe' ? '#b33' : '#999'; ctx.lineWidth = 3; }
    else { ctx.strokeStyle = '#151515'; ctx.lineWidth = 4; }
    ctx.beginPath(); ctx.moveTo(-len * 0.2, 0); ctx.lineTo(len * 0.8, 0); ctx.stroke();
    ctx.lineCap = 'butt'; ctx.lineWidth = 1;
  }
  ctx.restore();
}

// v1.6 은신 변이체: 가까이(150px) 오거나, 맞았거나(2.5초), 공격 준비·경직 중이면 보임
function enemyCloaked(e) {
  if (e.seen === false) return true; // v1.98.27 도전 던전 벽 너머 (조준 · 미니맵 · 동료도 못 봄)
  return !armorLegend('nightVision') && e.def.cloak && !e.bossName && !e.elite && !e.affix && !(e.revealT > 0) && e.stunT <= 0 && !(e.pounceT > 0) && !(e.leapT > 0) && !(e.windT > 0)
    && dist(e, G.player) > 150;
}
// v1.32 맞은 반응: 휘청(맞은 쪽 반대로 기울었다 돌아옴) · 넘어짐(쓰러졌다가 일어남)
// v1.46 적 표시: 작은 빛 (어두운 곳·어지러운 바닥에서도 보이게) · v1.98.8 발밑 붉은 고리는 뺌 (붉은 윤곽선과 겹쳐 오히려 바닥이 지저분해 보임 — 테스터 의견)
function enemyMark(e, sx, sy, k, hz) {
  if (Settings.foeMark === 'none') return;
  const ch = e.state === 'chase';
  if (Light.list.length < 90) addLight(sx, sy - 14 - (hz || 0), 52, ch ? 0.5 : 0.35);
}
function drawEnemy(e) {
  // v1.98.27 도전 던전: 벽 너머 적은 안 그림 · v1.98.29 툭 튀어나오지 않게 어둠 속에서 서서히 (약 0.3초)
  e.visA = e.visA ?? 1; e.visA += ((e.seen === false && e.hp > 0 ? 0 : 1) - e.visA) * 0.2;
  if (e.visA < 0.03) return;
  if (e.visA < 0.97) { const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * e.visA; try { drawEnemyMain(e); } finally { ctx.globalAlpha = a0; } return; }
  drawEnemyMain(e);
}
function drawEnemyMain(e) {
  if (e.asleep && !e._dim && 'filter' in ctx) { ctx.save(); ctx.filter = 'brightness(0.62) saturate(0.45)'; e._dim = true; try { drawEnemyMain(e); } finally { e._dim = false; ctx.restore(); } return; } // v2.1.144 꺼진 로봇은 어둡게
  const down = e.downT > 0 ? e.downT : 0, fl = e.flinchT > 0 ? e.flinchT / 0.16 : 0;
  if (e.joltT > 0) { e.joltT -= 1 / 60; } // v1.40 맞으면 그림이 맞은 쪽으로 툭 밀렸다 돌아옴
  if (e.joltT > 0 && !down && !e.nest) { const d = Iso.dir(e.joltA || 0), k = (e.joltT / 0.09) * (e.joltK || 3); ctx.save(); ctx.translate(d.x * k, d.y * k * 0.6); try { drawEnemyInner(e, down, fl); } finally { ctx.restore(); } return; }
  drawEnemyInner(e, down, fl);
}
function drawEnemyInner(e, down, fl) {
  if ((!down && !fl) || e.nest) return drawEnemyBody(e);
  const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y), dir = Iso.dir(e.flinchA || 0), sg = dir.x >= 0 ? 1 : -1;
  let rot, ox = 0;
  // v1.49.6 크게 맞으면: 서 있는 그림을 77° 눕히던 것(뻣뻣하게 뒤로 드러눕는 것처럼 보임) → 뒤로 크게 휘청 + 머리 위 별 (경직 1초는 그대로)
  if (down) { const t = 1.05 - down, env = t < 0.1 ? t / 0.1 : down < 0.3 ? down / 0.3 : 1; rot = sg * 0.16 * env; ox = dir.x * 8 * env; }
  else { rot = sg * 0.22 * fl; ox = dir.x * 3 * fl; }
  ctx.save(); ctx.translate(sx + ox, sy); ctx.rotate(rot); ctx.translate(-sx, -sy);
  e._noTags = true; try { drawEnemyBody(e); } finally { ctx.restore(); e._noTags = false; }
  const topY = e._topY ?? sy - 44;
  if (down && !enemyCloaked(e)) for (let i = 0; i < 3; i++) { const a = G.time * 6 + i * TAU / 3; ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(sx + ox + Math.cos(a) * 9, topY + 2 + Math.sin(a) * 3, 1.8, 0, TAU); ctx.fill(); }
  if (!enemyCloaked(e)) drawEnemyTags(e, sx, sy, topY);
}
function drawEnemyBody(e) {
  if (e.nest) return drawNest(e); // v1.10
  const sx = Iso.sx(e.x, e.y) + (e.stunT > 0 && !(e.downT > 0) ? Math.sin(G.time * 70) * 2 : 0), sy = Iso.sy(e.x, e.y); // 경직 중 흔들림
  if (sx < -120 || sy < -160 || sx > VW + 120 || sy > VH + 80) return;
  const flash = e.hitT > 0, f = e.face || 0;
  const walk = e.state === 'chase' || e.wandering ? G.time + e.x * 0.01 : 0;
  if (enemyCloaked(e)) { // v1.6 은신: 공기가 일렁이는 윤곽 + 희미한 눈빛만
    const wob = Math.sin(G.time * 9 + e.x) * 2;
    ctx.strokeStyle = 'rgba(210,170,255,0.28)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(sx + wob * 0.5, sy - 22, 8 + wob, 21, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = `rgba(230,80,255,${0.35 + Math.sin(G.time * 5 + e.y) * 0.2})`; ctx.fillRect(sx - 4, sy - 38, 2, 2); ctx.fillRect(sx + 2, sy - 38, 2, 2);
    return;
  }
  let topY = sy - 44;
  if (e.affix) { // 엘리트 오라
    const c = ELITE_AFFIXES[e.affix].color;
    groundGlow(sx, sy, e.r * 1.6, c, (e.visA ?? 1) * (0.32 + Math.sin(G.time * 3 + e.x) * 0.08)); // v2.1.86 테두리 고리 → 바닥에 번지는 색 (가장자리 없음)
    if (e.affix === 'commander') { ctx.strokeStyle = 'rgba(255,215,106,0.18)'; ctx.beginPath(); ctx.ellipse(sx, sy, 230 * ISO_K, 115 * ISO_K, 0, 0, TAU); ctx.stroke(); }
  }
  // 보스 전용 그림(e.art)이 있으면 그 그림을 제 크기로, 없으면 기본 적 그림을 e.scale 배로
  const ak = foeKey(e);
  const k = ak === e.type || ak === ZONE_ZOMBIE[World.map] ? e.scale || 1 : 1; // 네임드·엘리트: 크게
  if (k !== 1) { ctx.save(); ctx.translate(sx, sy); ctx.scale(k, k); ctx.translate(-sx, -sy); }
  if (Sprites.get(ak)) {
    const hz = e.def.flying ? (34 + Math.sin(G.time * 5 + e.x) * 4) * ISO_K : 0;
    drawShadow(sx + (ak === 'drowned' ? (Iso.dir(f).x < 0 ? 4 : -4) : 0), sy, e.r * (e.def.flying ? 0.8 : ak === 'drowned' ? 1.45 : 1) / k); if (ak === 'drowned') drawShadow(sx + (Iso.dir(f).x < 0 ? 4 : -4), sy, e.r * 1.0 / k); // 몸 밑은 더 짙게 (바닥에 닿은 느낌) // v2.0.111 물귀신은 몸이 길게 엎드려 있어 그림자도 몸 크기만큼 (작은 그림자 위로 몸이 떠 보임)
    enemyMark(e, sx, sy, k, hz);
    if (Settings.foeMark === 'ring' && !e.minion && e.hp > 0) { const rx = Math.max(9, Math.min(22, e.r * 0.75)), ch = e.state === 'chase'; ctx.save(); ctx.strokeStyle = `rgba(255,50,40,${ch ? 0.9 : 0.6})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(sx, sy, rx, rx * 0.5, 0, 0, TAU); ctx.stroke(); ctx.restore(); } // v2.0.48 발밑 작은 빨간 원
    if (e.def.boss) drawSoftShadow(sx, sy, e.r * 1.6, 0.35); // v2.1.86 보스 발밑 초록 원 → 넓고 옅은 그림자 (무게감)
    let [anim, at] = animState(walk !== 0 && e.stunT <= 0, e.stunT > 0 ? Math.min(0.1, e.stunT) : e.hitT, e.lastAtk, ak);
    let bobY = 0;
    if (ak === 'drowned') { // v2.0.121 물귀신: 기는 동작을 실제로 움직인 거리에 맞춤 (한 번 기는 데 몸길이의 절반) — 시간으로 돌리면 속도와 안 맞아 미끄러지듯 떠다님. 멈추면 동작도 멈춤 · 한 걸음마다 몸이 살짝 내려앉음
      const dd = e._wx === undefined ? 0 : Math.hypot(e.x - e._wx, e.y - e._wy); e._wx = e.x; e._wy = e.y; e._wd = (e._wd || 0) + Math.min(dd, 12);
      if (anim === 'walk') { at = e._wd / 44; const ph = (at * 8 / 4) % 1; bobY = 1 + 1.5 - Math.abs(Math.sin(ph * Math.PI)) * 1.5; }
    }
    Sprites.draw(ak, anim, at, sx, sy - hz + bobY, f, e.flashT > 0 ? 2 : flash, Settings.foeMark === 'outline' && !e.minion ? (e.state === 'chase' ? 0.95 : 0.7) : 0); if (e.flashT > 0) e.flashT -= 1 / 60;
    topY = sy - hz - (ART.height[ak] || 44) * (ART.charScale || 1) - 6;
  } else switch (e.type) {
    case 'zombie':
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy + 1, { s: 1, body: '#4f5e3a', skin: '#7f9a5c', legs: '#3b3328', aim: f, claws: true, flash, walk: walk * 0.6, eyes: '#e33' });
      break;
    case 'raider':
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy, { s: 1, body: '#7a3a2a', skin: '#c49a78', helmet: '#a82020', legs: '#2c2620', aim: f, gun: 20, flash, walk });
      break;
    case 'brute':
      drawShadow(sx, sy, e.r, true);
      if (e.elite === 'babel') drawHuman(sx, sy, { s: 1.7, body: '#2a1a3a', skin: '#7a4a9a', legs: '#1a0e24', aim: f, claws: true, flash, walk: walk * 0.5, eyes: '#ff50ff' }); // v1.6 바벨
      else if (e.labBoss) drawHuman(sx, sy, { s: 1.7, body: '#7a2a2a', skin: '#d8c0b0', legs: '#3a1a1a', aim: f, claws: true, flash, walk: walk * 0.5, eyes: '#40ff70' }); // 키메라: 벗겨진 피부 · 초록 눈
      else drawHuman(sx, sy, { s: 1.7, body: '#6a4578', skin: '#9a72a8', legs: '#3a2840', aim: f, claws: true, flash, walk: walk * 0.5, eyes: '#ff0' });
      topY = sy - 70;
      break;
    case 'dog': {
      drawShadow(sx, sy, e.r, true);
      const d = Iso.dir(f), ang = Math.atan2(d.y, d.x), leg = walk ? Math.sin(walk * 18) * 3 : 0;
      ctx.save(); ctx.translate(sx, sy - 11); ctx.rotate(ang * 0.35);
      ctx.fillStyle = flash ? '#fff' : '#5a3a26';
      ctx.fillRect(-9, 4, 3, 7 + leg); ctx.fillRect(6, 4, 3, 7 - leg);
      ctx.restore();
      ctx.fillStyle = flash ? '#fff' : e.def.color;
      ctx.beginPath(); ctx.ellipse(sx, sy - 12, 14, 7, ang * 0.35, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(sx + d.x * 14, sy - 16 + d.y * 6, 6, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ff4'; ctx.fillRect(sx + d.x * 17 - 1, sy - 18 + d.y * 6, 2, 2);
      topY = sy - 28;
      break;
    }
    case 'drone': {
      const hz = 34 + Math.sin(G.time * 5 + e.x) * 4;
      drawShadow(sx, sy, e.r * 0.8, true);
      const y = sy - hz * ISO_K;
      ctx.fillStyle = flash ? '#fff' : '#6d7f92'; ctx.fillRect(sx - 9, y - 5, 18, 10);
      ctx.fillStyle = flash ? '#fff' : e.def.color; ctx.fillRect(sx - 9, y - 9, 18, 5);
      ctx.fillStyle = 'rgba(200,220,240,0.45)';
      for (const ox of [-13, 13]) { ctx.beginPath(); ctx.ellipse(sx + ox, y - 10, 9, 3, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = e.state === 'chase' ? '#f33' : '#3f3'; ctx.beginPath(); ctx.arc(sx, y + 1, 2.5, 0, TAU); ctx.fill();
      topY = y - 18;
      break;
    }
    case 'merc': // v1.6 블랙선 용병: 검은 전술복 · 노란 견장 · 소총
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy, { s: 1.05, body: '#24272e', skin: '#b08a6a', helmet: '#1a1c20', legs: '#1c1e22', aim: f, gun: 24, flash, walk });
      ctx.fillStyle = '#d4a640'; ctx.fillRect(sx - 9, sy - 34, 4, 3);
      break;
    case 'shield': { // v1.6 방패 돌격병: 몸 앞에 큰 방패 (방패가 향한 쪽 = 정면)
      drawShadow(sx, sy, e.r, true);
      const d = Iso.dir(f), front = d.y > -0.2; // 방패가 화면 앞쪽이면 몸 위에 그림
      const shieldDraw = () => {
        const cx = sx + d.x * 14, cy = sy - 20 + d.y * 7, w = 13, perpX = -d.y, perpY = d.x * 0.5;
        poly([cx - perpX * w, cy - perpY * w - 16, cx + perpX * w, cy + perpY * w - 16, cx + perpX * w, cy + perpY * w + 14, cx - perpX * w, cy - perpY * w + 14], flash ? '#fff' : e.stunT > 0 ? '#6a6e74' : '#4a5260');
        ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - perpX * w * 0.7, cy - perpY * w * 0.7 - 6); ctx.lineTo(cx + perpX * w * 0.7, cy + perpY * w * 0.7 - 6); ctx.stroke(); ctx.lineWidth = 1;
      };
      if (!front) shieldDraw();
      drawHuman(sx, sy, { s: 1.12, body: '#3a3e46', skin: '#b08a6a', helmet: '#24272e', legs: '#24272e', aim: f, flash, walk: walk * 0.6 });
      if (front) shieldDraw();
      topY = sy - 54;
      break;
    }
    case 'stalker': // v1.6 은신 변이체: 가늘고 긴 팔다리, 보라빛 피부
      drawShadow(sx, sy, e.r * 0.8, true);
      drawHuman(sx, sy + 2, { s: 1.08, body: '#3a2a4a', skin: '#6a5a7a', legs: '#2a1e34', aim: f, claws: true, flash, walk: walk * 1.1, eyes: '#e050ff' });
      break;
    case 'subject': // v1.5 탈주 실험체: 창백한 피부, 구속복 조각, 긴 발톱
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy + 2, { s: 1.02, body: '#d8d4c8', skin: '#c8b8b0', legs: '#4a4644', aim: f, claws: true, flash, walk: walk * 0.9, eyes: '#ff3030' });
      break;
    case 'spitter': { // 산성 실험체: 부푼 초록 몸, 목에 빛나는 주머니
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy, { s: 1.15, body: '#5a7a34', skin: '#8fd14a', legs: '#33421e', aim: f, flash, walk: walk * 0.5, eyes: '#eaff5a' });
      const gl = 0.6 + Math.sin(G.time * 5 + e.x) * 0.3;
      ctx.fillStyle = `rgba(160,255,80,${gl})`; ctx.beginPath(); ctx.arc(sx, sy - 34, 5, 0, TAU); ctx.fill();
      if (Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, sy - 30, 60, 0.5, 'rgba(140,255,70,A)');
      topY = sy - 54;
      break;
    }
    case 'sentry': { // 보안 포탑: 바닥 고정 받침 + 회전 포신 + 붉은 눈
      drawShadow(sx, sy, e.r, true);
      const d = Iso.dir(f), x0 = e.x - 11, y0 = e.y - 11, x1 = e.x + 11, y1 = e.y + 11;
      drawBox(x0, y0, x1, y1, 14, flash ? '#fff' : '#6a727c', '#3a4048', '#4e555e', 0, 0, 0);
      ctx.fillStyle = flash ? '#fff' : '#9aa4b0'; ctx.beginPath(); ctx.ellipse(sx, sy - 20, 10, 7, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = flash ? '#fff' : '#2a2e34'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(sx, sy - 21); ctx.lineTo(sx + d.x * 20, sy - 21 + d.y * 10); ctx.stroke(); ctx.lineWidth = 1;
      const on = e.state === 'chase';
      ctx.fillStyle = on ? '#ff3030' : '#30ff60'; ctx.beginPath(); ctx.arc(sx + d.x * 6, sy - 23 + d.y * 3, 2.5, 0, TAU); ctx.fill();
      if (on && Settings.light && Light.list.length < LIGHT_CAP) addLight(sx, sy - 22, 50, 0.5, 'rgba(255,40,40,A)');
      topY = sy - 36;
      break;
    }
    case 'boss': {
      const pulse = 1 + Math.sin(G.time * 4) * 0.06;
      drawSoftShadow(sx, sy, e.r * 1.6, 0.35);
      drawShadow(sx, sy, e.r, true);
      drawHuman(sx, sy, { s: 2.8 * pulse, body: '#2f6a3a', skin: '#5fbf5a', legs: '#1f3a24', aim: f, claws: true, flash, walk: walk * 0.4, eyes: '#eaff5a' });
      topY = sy - 115;
      break;
    }
  }
  if (k !== 1) { ctx.restore(); topY = sy - (sy - topY) * k; }
  e._topY = topY; if (!e._noTags) drawEnemyTags(e, sx, sy, topY);
}
// 머리 위 표시 (「!」 · 이름 · 체력 바) — 넘어져 몸이 기울어도 똑바로
function hoverFoe() { // 마우스에 가장 가까운 적 하나 (프레임마다 한 번 계산)
  if (hoverFoe.t === G.time) return hoverFoe.e; hoverFoe.t = G.time; let best = null, bd = 30;
  for (const q of G.enemies) { if (q.def.boss || q.elite || q.bossName || q.hp <= 0) continue; const qx = Iso.sx(q.x, q.y), qy = Iso.sy(q.x, q.y) - 20 * (q.scale || 1), d = Math.hypot(input.mx - qx, (input.my - qy) * 1.3); if (d < bd) { bd = d; best = q; } }
  return (hoverFoe.e = best);
}
function drawEnemyTags(e, sx, sy, topY) {
  if (e.alertT > 0) { // v1.29 처음 알아챔 「!」 (튀어 오르며 나타남)
    const t = 0.9 - e.alertT, pop = t < 0.12 ? t / 0.12 * 1.15 : t < 0.2 ? 1.15 - (t - 0.12) / 0.08 * 0.15 : 1, by = topY - 20 - Math.min(t, 0.12) * 40;
    ctx.save(); ctx.globalAlpha = (e.visA ?? 1) * Math.min(1, e.alertT / 0.2); ctx.translate(sx, by); ctx.scale(pop, pop);
    ctx.fillStyle = FACTION[e.type] === 'machine' ? '#7fd8ff' : '#ffb040'; ctx.strokeStyle = 'rgba(12,11,8,0.9)'; ctx.lineWidth = 2.5; ctx.font = '13px GameHead, sans-serif'; // v2.1.86 크고 새빨간 ! → 작은 호박색 (조준 · 공격 예고의 빨강과 구분) ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText('!', 0, 0); ctx.fillText('!', 0, 0); ctx.restore();
  }
  if ((e.elite || e.bossName) && !(e === G.fieldBoss && !$('boss-bar').classList.contains('hidden'))) { // v2.1.120 위쪽 보스 막대에 이름이 나올 땐 머리 위 이름 생략
    nameTag(sx, topY - 2, `${e.bossName || ELITES[e.elite].name}`, '#ffa53a', 'bold 9.5px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'); // v2.0.111 몬스터 이름표 글씨 줄임 (화면 배율 2.6에서 너무 커 가시성이 떨어짐)
  } else if (e.affix) {
    const A = ELITE_AFFIXES[e.affix];
    nameTag(sx, topY - 4, `Lv${e.level} ${A.name} ${e.def.name}`, A.color, 'bold 9px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif');
    ctx.fillStyle = '#300'; ctx.fillRect(sx - 15, topY + 1, 30, 3);
    ctx.fillStyle = A.color; ctx.fillRect(sx - 15, topY + 1, 30 * e.hp / e.maxHp, 3);
  } else if (!e.def.boss) { // v1.28 일반 적은 이름표 없이 (마우스를 올리면 이름 · 레벨이 훨씬 높으면 붉은 !! · 맞으면 체력 바)
    const lvDiff = e.level - G.player.level, hover = !IS_TOUCH && hoverFoe() === e; // v2.0.111 마우스 밑 적은 한 마리만 이름 표시 (겹친 무리에서 이름이 층층이 쌓이던 것)
    if (hover) nameTag(sx, topY, `Lv${e.level} ${e.def.name}`, lvDiff >= 4 ? '#f66' : lvDiff >= 1 ? '#fc8' : lvDiff <= -4 ? '#999' : '#eee', '9px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif');
    else if (lvDiff >= 4) nameTag(sx, topY, '!!', '#f66', 'bold 9px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif');
    if (e.hp < e.maxHp && (hover || G.time - (e.hurtAt || -99) < 5)) { // v2.0.116 체력 바는 최근 5초 안에 맞은 적 · 마우스 밑 적만 (무리에서 빨간 줄이 쌓이던 것)
      ctx.fillStyle = '#300'; ctx.fillRect(sx - 12, topY + 4, 24, 3);
      ctx.fillStyle = '#e33'; ctx.fillRect(sx - 12, topY + 4, 24 * e.hp / e.maxHp, 3);
    }
  }
}

const NPC_BARKS = { // v2.1.94 캠프 사람들 혼잣말 (다가가면 한 줄)
  captain: ['무전기 배터리 확인했나? 늦으면 문 닫네.', '자네 없는 사이 정찰조가 또 하나 줄었네.', '지상은 해 떨어지면 딴 데가 되네.'],
  deploy: ['종로 쪽 약탈자가 늘었다. 조심해.', '탈출 지점은 미리 봐 둬.', '나갈 거면 말해.'],
  medic: ['총상보다 감염이 무서워. 붕대 아끼지 마.', '또 다쳐 왔어?', '물 많이 마셔.'],
  merchant: ['뭘 주웠든 가져와. 값은 쳐줄게.', '외상은 안 돼.', '좋은 건 늘 금방 나가.'],
  stash: ['네 짐은 네가 챙겨. 잃어버려도 난 모른다.', '창고 자리 모자라면 말해. 넓혀는 준다.'],
  mechanic: ['총열이 다 녹았네. 부품 있으면 던져 놔.', '고철 모아 오면 뭐라도 만들어 주지.'],
};
const NPC_TAG_R = 160; // v2.1.91 캠프 NPC 이름이 보이는 거리 (px · 대화 거리 75 보다 넓게)
function drawNpcTags() {
  for (const [n, sx, sy] of drawNpc.tags || []) {
    { const inR0 = !G.player.dead && dist(G.player, n) < NPC_TAG_R; // v2.1.94 처음 다가가면 한 줄 혼잣말 (한 사람당 25초에 한 번 · 창이 떠 있거나 이야기 카드 중엔 없음)
      if (inR0 && !n._inR && G.time - (n._barkT ?? -99) > 25 && !UI.anyOpen() && !G.story && NPC_BARKS[n.id]) { n._barkT = G.time; const L = NPC_BARKS[n.id]; barkText(n.x - 46, n.y - 46, L[Math.floor(Math.random() * L.length)], '#e0a040'); }
      n._inR = inR0; }
    // v2.1.86 이름표 다이어트: 평소엔 머리 위 작은 역할 아이콘만 · 가까이 가거나(대화 거리) 마우스를 올리면 이름 + [키] 대화 · 튜토리얼 차례인 사람은 이름 + 작은 ▼
    const foc = Tut.focusNpc(), near = !G.player.dead && nearestNpc() === n, headY = sy - 50 * (ART.charScale || 1) - 4,
      hov = !IS_TOUCH && Math.hypot(input.mx - sx, (input.my - (sy - 28)) * 1.25) < 32, F = 'GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif',
      inR = !G.player.dead && dist(G.player, n) < NPC_TAG_R, show = foc === n.id || near || hov || inR; // v2.1.91 일정 거리(NPC_TAG_R) 안이면 누구든 이름이 또렷하게
    if (foc && foc !== n.id && !inR && !hov) ctx.globalAlpha = 0.35; // 튜토리얼 차례가 아닌 사람은 멀리 있을 때만 흐리게 (가까이 가도 흐리던 것)
    let markY = headY - 4;
    if (show) {
      nameTag(sx, headY - (near ? 13 : 0), n.name, '#ffd76a', `bold 9px ${F}`);
      if (near) nameTag(sx, headY, IS_TOUCH ? '눌러서 대화' : `[${keyLabel(keyOf('interact'))}] 대화`, '#cfc6b0', `8.5px ${F}`);
      markY = headY - (near ? 13 : 0) - 20;
    }
    if (foc === n.id) { const by = markY - Math.abs(Math.sin(G.time * 3)) * 5; ctx.fillStyle = '#e0a040'; ctx.beginPath(); ctx.moveTo(sx - 5, by - 6); ctx.lineTo(sx + 5, by - 6); ctx.lineTo(sx, by); ctx.closePath(); ctx.fill(); markY -= 12; } // 작은 ▼
    let mark = null, hot = false;
    if (n.id === 'captain') { const p = G.player, c = Story.chapter(p); if (c && !p.quest.active && p.level >= c.minLevel) { mark = 'quest'; hot = true; } } // 새 장 시작 가능 (이것만 늘 또렷하게)
    else mark = { merchant: 'credits', medic: 'medkit', mechanic: 'settings', deploy: 'map', stash: 'box' }[n.id] || null;
    if (mark) { const a0 = ctx.globalAlpha; if (!hot && !show) ctx.globalAlpha = a0 * 0.7; const my = markY - 6 + (hot ? Math.sin(G.time * 3) * 2 : 0), R = hot ? 9 : 7.5; ctx.fillStyle = 'rgba(12,11,8,0.78)'; ctx.strokeStyle = hot ? '#e0a040' : 'rgba(224,160,64,0.55)'; ctx.lineWidth = hot ? 1.5 : 1; ctx.beginPath(); ctx.arc(sx, my, R, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 1; Icons.draw(mark, sx, my, R * 1.5); ctx.globalAlpha = a0; } // 어두운 동그란 받침 (아이콘 그림이 소품처럼 보이던 것)
    ctx.globalAlpha = 1;
  }
  if (drawNpc.tags) drawNpc.tags.length = 0;
}
function drawNpc(n) {
  const sx = Iso.sx(n.x, n.y), sy = Iso.sy(n.x, n.y);
  drawShadow(sx, sy, 12);
  const look = {
    merchant: { body: '#7a6420', helmet: '#3a2a10', legs: '#3a3020' },
    captain: { body: '#35507a', helmet: '#22324a', legs: '#262c36', gun: 18 },
    medic: { body: '#e8e8e8', helmet: '#c33', legs: '#555' },
    mechanic: { body: '#5a5a62', helmet: '#c98a20', legs: '#33333a', blade: '#aaa' },
  }[n.id];
  if (!Sprites.draw(n.id, 'idle', G.time + n.x * 0.01, sx, sy, angleTo(n, G.player), false))
    drawHuman(sx, sy, { s: 1.05, skin: '#d9b48f', aim: angleTo(n, G.player), ...look });
  (drawNpc.tags || (drawNpc.tags = [])).push([n, sx, sy]); // v2.1.86 이름표 · 아이콘은 소품 위에 따로 (drawNpcTags) — 뒤에 그려지는 게시판 · 상자에 가려지던 것
}

// ---------------- 조명 ----------------
// 어둠 레이어를 깔고 광원 위치만 지워서 밝힘. color 가 있는 광원은 색 번짐(가산)도 더함
const Light = { cv: document.createElement('canvas'), list: [] };
function fireFlick(s) { const t = G.time; return 0.9 + Math.sin(t * 11 + s) * 0.05 + Math.sin(t * 23.7 + s * 1.7) * 0.03 + Math.sin(t * 3.1 + s) * 0.03; } // v2.1.86 불빛 반경이 불규칙하게 출렁
function addLight(x, y, r, a = 1, color = null) { Light.list.push({ x, y, r, a, color }); }
function isBurningCar(tx, ty) { return hash2(tx * 7, ty * 13) < 0.18 && World.distTiles(tx * TILE, ty * TILE) > World.safeR + 4; }

// v2.1.31 조명 그림 캐시: 불빛마다 매 프레임 createRadialGradient + 색 문자열을 만들던 것 → 한 번 그려 둔 64px 그림을 크기 · 투명도만 바꿔 찍음
const LightSpr = { hole: null, tint: new Map() };
function lightHole() { // 검은 어둠 레이어를 뚫는 부드러운 원 (가운데 1 → 0.55 → 0)
  if (LightSpr.hole) return LightSpr.hole;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return (LightSpr.hole = c);
}
function lightTint(color) { // 색 번짐 (가운데 색 → 투명) — 색 문자열마다 하나
  let c = LightSpr.tint.get(color); if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, color.replace('A', '1')); gr.addColorStop(1, color.replace('A', '0')); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  LightSpr.tint.set(color, c); return c;
}
// v2.1.81 근접 궤적 (바닥 변환 안에서 그림 · 월드 좌표). 무기마다 색 · 두께 · 빠르기가 다름
//   도끼: 묵직하고 두꺼운 주황빛 초승달 · 블레이드: 얇고 빠른 청록 빛 (더하기 합성) · 쇠파이프 등: 회백색
const SWING_STYLE = {
  machete: { core: [248, 250, 252], edge: [150, 172, 198], thick: 0.5, trail: 0.75, ease: 3.6, delay: 0.02, dur: 0.15, add: false, spark: [235, 240, 250], plain: true }, // v2.1.140
  crowbar: { core: [236, 238, 244], edge: [120, 128, 146], thick: 0.72, trail: 0.6, ease: 2.2, delay: 0.06, dur: 0.2, add: false, spark: [255, 225, 170], plain: true },
  axe: { core: [255, 238, 205], edge: [255, 135, 45], thick: 0.8, trail: 0.7, ease: 2.2, delay: 0.06, dur: 0.2, add: false, spark: [255, 190, 110] },
  katana: { core: [240, 255, 255], edge: [40, 190, 245], thick: 0.5, trail: 0.85, ease: 4.5, delay: 0.01, dur: 0.15, add: false, spark: [170, 245, 255] },
  pipe: { core: [245, 242, 232], edge: [165, 170, 182], thick: 0.65, trail: 0.65, ease: 2.6, delay: 0.04, dur: 0.18, add: false, spark: [255, 235, 190] },
};
const SWING_Z = 15; // 궤적 높이 (월드 단위 · 바닥 변환에서 (-z, -z) 로 옮기면 화면에서 위로 z·ISO_K)
// v2.1.140 마체테 · 쇠지렛대: 도끼 궤적 그림에서 주황빛만 뺀 것 (한 번 만들어 둠)
function steelArt(part) {
  const s = ART.vfx && ART.vfx['mv_axe_' + part], n = 'mv_steel_' + part; if (!s || !s.ready) return null;
  if (!ART.vfx[n]) { const [x, y, w, h] = s.rect, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(s.img, x, y, w, h, 0, 0, w, h);
    g.globalCompositeOperation = 'color'; g.fillStyle = '#8c98a8'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#b9c2cc'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.drawImage(s.img, x, y, w, h, 0, 0, w, h); // 픽셀을 읽지 않음 (파일로 열어도 됨)
    ART.vfx[n] = { img: c, rect: [0, 0, w, h], ready: true }; }
  return n;
}
function meleeArt(st, part) { if (st.plain) return steelArt(part); const k = (st === SWING_STYLE.katana ? 'mv_blade_' : 'mv_axe_') + part; return ART.vfx && ART.vfx[k] && ART.vfx[k].ready ? k : null; } // v2.1.82 그림이 있으면 그 이름
function swingStyle(key) { return SWING_STYLE[key] || SWING_STYLE[wbase(key)] || (ART.weaponGroup[key] === 'blade' ? SWING_STYLE.katana : SWING_STYLE.axe); }
// (cx, cy) 둘레 반지름 r 의 초승달: a0(꼬리) → a1(머리) · 머리 쪽이 두껍고 진하며 꼬리 쪽으로 가늘고 옅어짐
function crescent(cx, cy, r, a0, a1, thick, rgb, alpha) {
  if (alpha <= 0.01 || Math.abs(a1 - a0) < 0.02) return;
  const N = 16, c = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},`;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * (t1 + 0.01), w0 = r * thick * (0.1 + 0.9 * t0), w1 = r * thick * (0.1 + 0.9 * t1);
    ctx.fillStyle = c + (alpha * (0.12 + 0.88 * t1 * t1)).toFixed(3) + ')';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(b0) * (r + w0 * 0.35), cy + Math.sin(b0) * (r + w0 * 0.35)); ctx.lineTo(cx + Math.cos(b1) * (r + w1 * 0.35), cy + Math.sin(b1) * (r + w1 * 0.35));
    ctx.lineTo(cx + Math.cos(b1) * (r - w1 * 0.65), cy + Math.sin(b1) * (r - w1 * 0.65)); ctx.lineTo(cx + Math.cos(b0) * (r - w0 * 0.65), cy + Math.sin(b0) * (r - w0 * 0.65));
    ctx.closePath(); ctx.fill();
  }
}
function drawSwing(p, w) {
  const st = swingStyle(w.key), rc = meleeReach(w), arc = (p.swingArc || rc.arc) * 1.15, r = (p.swingRange || rc.range) * 0.5, dir = p.swingDir || 1;
  const t = G.time - (p.lastAtk || -9) - st.delay; if (t < 0 || t > st.dur) return; // 몸 그림이 무기를 내리치는 순간에 맞춤 (무기마다 지연 · 길이)
  const k = clamp(t / st.dur, 0, 1), e = 1 - Math.pow(1 - k, st.ease), al = k < 0.65 ? 1 : (1 - k) / 0.35;
  if (meleeArt(st, 'arc')) { // v2.1.82 그림 궤적: 몸 앞 가슴 높이에서, 휘두르는 쪽으로 돌며 커지고 옅어짐 (2타는 위아래 뒤집어 반대로 지나감)
    const d = Iso.dir(p.aim), ang = Math.atan2(d.y, d.x), ww = st === SWING_STYLE.katana ? Math.min(46, (p.swingRange || rc.range) * 0.4) : (p.swingRange || rc.range) * 0.7, off = ww * 0.32;
    const wx = p.x + Math.cos(p.aim) * off, wy = p.y + Math.sin(p.aim) * off;
    ctx.save(); drawVfxZ(meleeArt(st, 'arc'), wx, wy, SWING_Z + 6, ww * (0.85 + 0.25 * e), al * Math.min(1, k * 5), ang + dir * (0.55 - 0.9 * e), dir < 0); ctx.restore();
    return;
  }
  const a0 = p.aim - dir * arc / 2, head = a0 + dir * arc * Math.min(1, e * 1.08), tail = a0 + dir * arc * Math.max(0, e * 1.08 - st.trail);
  ctx.save(); ctx.translate(-SWING_Z, -SWING_Z); if (st.add) ctx.globalCompositeOperation = 'lighter'; // 바닥이 아니라 가슴 높이에
  crescent(p.x, p.y, r, tail, head, st.thick, st.edge, 0.6 * al);
  crescent(p.x, p.y, r * 0.99, tail + (head - tail) * 0.3, head, st.thick * 0.42, st.core, 0.85 * al);
  if (k < 0.75) { const hx = p.x + Math.cos(head) * r, hy = p.y + Math.sin(head) * r, g = ctx.createRadialGradient(hx, hy, 0, hx, hy, r * 0.16); g.addColorStop(0, `rgba(${st.spark},${0.7 * al})`); g.addColorStop(1, `rgba(${st.spark},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, r * 0.16, 0, TAU); ctx.fill(); } // 날 끝의 빛
  ctx.restore();
}
// 마무리 일격: 도끼 = 한 바퀴 회전 베기 + 바닥 충격 고리 · 블레이드 = 앞으로 뻗는 빛의 창 + 잔상 · 그 밖 = 두꺼운 강타 궤적 + 섬광
function drawFinisher(ef) {
  const k = ef.t / ef.life, al = k < 0.6 ? 1 : (1 - k) / 0.4, kind = wbase(ef.kind) || ef.kind, st = swingStyle(ef.kind);
  if (meleeArt(st, 'arc')) { // v2.1.82 그림 마무리
    const d = Iso.dir(ef.a), ang = Math.atan2(d.y, d.x);
    if (st === SWING_STYLE.katana) { // 찌르기: 빛의 창이 앞으로 뻗음 + 끝에 X 섬광
      const e = 1 - Math.pow(1 - Math.min(1, k * 1.8), 3), len = Math.min(110, ef.r * 0.6) * (0.55 + 0.45 * e), mid = len * 0.5;
      drawVfxZ('mv_blade_thrust', ef.x + Math.cos(ef.a) * mid, ef.y + Math.sin(ef.a) * mid, SWING_Z + 6, len, al, ang);
      if (k > 0.25 && meleeArt(st, 'x')) drawVfxZ('mv_blade_x', ef.x + Math.cos(ef.a) * len * 0.9, ef.y + Math.sin(ef.a) * len * 0.9, SWING_Z + 6, 34 * (0.8 + 0.4 * k), al * Math.min(1, (k - 0.25) * 6), 0);
    } else if (ef.arc >= Math.PI * 1.9) { // 회전 베기: 소용돌이 고리 + 바닥 충격
      drawVfxZ('mv_axe_spin', ef.x, ef.y, SWING_Z - 4, ef.r * 1.5 * (0.75 + 0.35 * k), al, 0, Math.floor(k * 10) % 2 === 1);
      if (k > 0.3 && meleeArt(st, 'ground')) drawVfx('mv_axe_ground', ef.x, ef.y, ef.r * 1.25 * (0.8 + 0.3 * k), Math.min(1, (k - 0.3) * 5) * al, 0.62);
    } else drawVfxZ(meleeArt(st, 'arc'), ef.x + Math.cos(ef.a) * ef.r * 0.3, ef.y + Math.sin(ef.a) * ef.r * 0.3, SWING_Z + 6, ef.r * 0.9 * (0.9 + 0.3 * k), al, ang);
    return;
  }
  ctx.save(); ctx.translate(-SWING_Z, -SWING_Z); if (st.add) ctx.globalCompositeOperation = 'lighter';
  if (kind === 'katana' || st === SWING_STYLE.katana) {
    const c = Math.cos(ef.a), s = Math.sin(ef.a), px = -s, py = c, e = 1 - Math.pow(1 - Math.min(1, k * 1.6), 3), len = ef.r * (0.3 + 0.55 * e), base = 3.2;
    const spear = (wid, rgb, a, off) => { ctx.fillStyle = `rgba(${rgb},${a})`; ctx.beginPath(); ctx.moveTo(ef.x - c * 8 + px * (wid + off), ef.y - s * 8 + py * (wid + off)); ctx.lineTo(ef.x + c * len + px * off, ef.y + s * len + py * off); ctx.lineTo(ef.x - c * 8 - px * (wid - off), ef.y - s * 8 - py * (wid - off)); ctx.closePath(); ctx.fill(); };
    spear(base * 1.6, st.edge, 0.45 * al, 0); spear(base * 0.6, st.core, 0.9 * al, 0);
    spear(base * 0.45, st.edge, 0.3 * al * (1 - k), base * 1.8); spear(base * 0.45, st.edge, 0.3 * al * (1 - k), -base * 1.8); // 잔상
    if (k < 0.5) { const tx = ef.x + c * len, ty = ef.y + s * len, g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 14); g.addColorStop(0, `rgba(${st.core},${0.9 * (1 - k * 2)})`); g.addColorStop(1, `rgba(${st.edge},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, 14, 0, TAU); ctx.fill(); }
  } else if (ef.arc >= Math.PI * 1.9) { // 회전 베기
    const e = 1 - Math.pow(1 - Math.min(1, k * 1.3), 2.4), head = ef.a + TAU * 1.1 * e, r = ef.r * 0.5;
    crescent(ef.x, ef.y, r, head - Math.PI * 1.3, head, st.thick * 0.75, st.edge, 0.5 * al);
    crescent(ef.x, ef.y, r * 0.99, head - Math.PI * 0.8, head, st.thick * 0.38, st.core, 0.85 * al);
    ctx.strokeStyle = `rgba(${st.spark},${0.5 * (1 - k)})`; ctx.lineWidth = 3 * (1 - k) + 1; ctx.save(); ctx.translate(SWING_Z, SWING_Z); ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * (0.3 + 0.6 * k), 0, TAU); ctx.stroke(); ctx.restore(); ctx.lineWidth = 1; // 바닥 충격 고리 (바닥 높이)
  } else { // 강타
    const e = 1 - Math.pow(1 - Math.min(1, k * 1.5), 2.5), a0 = ef.a - ef.arc / 2 * 1.2, head = a0 + ef.arc * 1.2 * e;
    crescent(ef.x, ef.y, ef.r * 0.62, a0, head, st.thick * 1.2, st.edge, 0.55 * al); crescent(ef.x, ef.y, ef.r * 0.61, a0 + (head - a0) * 0.35, head, st.thick * 0.5, st.core, 0.9 * al);
    if (k < 0.55) { const hx = ef.x + Math.cos(ef.a) * ef.r * 0.75, hy = ef.y + Math.sin(ef.a) * ef.r * 0.75; ctx.fillStyle = `rgba(${st.spark},${0.4 * (1 - k / 0.55)})`; ctx.beginPath(); ctx.arc(hx, hy, 26 * (0.5 + k), 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// v2.1.78 그래픽 가속이 꺼진 기기 (Feedback.gpu: WebGL 이 소프트웨어 렌더러) — 화면 전체를 덮는 효과를 가볍게
function softGpu() { if (softGpu.v === undefined) softGpu.v = typeof Feedback !== 'undefined' && !!Feedback.gpu().soft; return softGpu.v; }
function renderLighting(dark) {
  if (!Settings.light) { // 조명 끔: 단순 어둠만 (저사양·모바일)
    ctx.fillStyle = `rgba(4,5,12,${dark * 0.45})`; ctx.fillRect(0, 0, VW, VH);
    Light.list.length = 0; return;
  }
  // 어둠 레이어는 부드러운 그라데이션뿐이라 절반 해상도로 그리고 확대 (성능)
  const q = softGpu() ? 4 : 2, c = Light.cv, LW = Math.ceil(VW / q) + 2, LH = Math.ceil(VH / q) + 2; // +2: 확대할 때 가장자리가 투명한 바깥과 섞여 밝아지지 않게 // v2.1.78 그래픽 가속이 없으면 1/4 해상도 (그라데이션뿐이라 티가 거의 안 남)
  if (c.width !== LW || c.height !== LH) { c.width = LW; c.height = LH; }
  const g = c.getContext('2d');
  g.setTransform(1 / q, 0, 0, 1 / q, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, LW * q, LH * q);
  g.fillStyle = `rgba(4,5,12,${dark})`; g.fillRect(0, 0, LW * q, LH * q);
  g.globalCompositeOperation = 'destination-out';
  for (const l of Light.list) {
    if (l.x < -l.r || l.y < -l.r || l.x > VW + l.r || l.y > VH + l.r) continue;
    g.globalAlpha = l.a; g.drawImage(lightHole(), l.x - l.r, l.y - l.r * 0.62, l.r * 2, l.r * 1.24); // 쿼터뷰 바닥에 맞춰 타원형 (세로 0.62)
  }
  g.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, VW / q, VH / q, 0, 0, VW, VH);
  // 색 번짐
  ctx.globalCompositeOperation = 'lighter';
  for (const l of Light.list) {
    if (!l.color || l.x < -l.r || l.y < -l.r || l.x > VW + l.r || l.y > VH + l.r) continue;
    const gr2 = l.r * 0.5;
    ctx.globalAlpha = 0.35 * l.a; ctx.drawImage(lightTint(l.color), l.x - gr2, l.y - gr2, gr2 * 2, gr2 * 2);
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  Light.list.length = 0;
}

// 불타는 폐차: 불꽃·연기 파티클 (월드가 멈춘 히트스톱 중에는 생성 안 함)
function burnFx(tx, ty) {
  const x = tx * TILE + 16, y = ty * TILE + 16, fl = 0.85 + Math.sin(G.time * 13 + tx) * 0.08 + Math.sin(G.time * 7.3 + ty) * 0.07;
  addLight(Iso.sx(x, y), Iso.sy(x, y, 18), 170 * fl, 0.85, 'rgba(255,140,40,A)');
  drawFx('smoke_col', Iso.sx(x, y), Iso.sy(x, y, 30), 22 + Math.sin(G.time * 0.8 + tx) * 2, 0, 0.42 + Math.sin(G.time * 1.3 + ty * 2) * 0.1, 0.5, 1); // v2.0.92 불타는 차 위로 오르는 연기 기둥
  propFlame(Iso.sx(x, y) - 7, Iso.sy(x, y, 13), 24, tx * 3 + ty); propFlame(Iso.sx(x, y) + 9, Iso.sy(x, y, 9), 17, tx + ty * 5); // v2.1.129 큰 네모 불티 → 불꽃 그림 + 작은 불티
  if (G.hitstop > 0 || G.particles.length > partCap()) return;
  if (Math.random() < 0.12) G.particles.push({ x: x + rand(-8, 8), y: y + rand(-8, 8), vx: rand(-8, 8), vy: rand(-8, 8), z: 20, vz: rand(30, 55), t: 0, life: rand(0.4, 0.8), color: pick(['#ff9a30', '#ffb45a', '#ff6a20']), size: rand(1, 2) });
}

// ---------------- 메인 렌더 ----------------
// v1.46 나무 뒤에 사람·적이 있으면 나무를 반투명하게 (잎에 가려 적이 안 보이던 것)
const Behind = {
  rf: -1, list: [],
  actors() {
    if (this.rf === G.rf) return this.list;
    this.rf = G.rf; const L = this.list; L.length = 0;
    const add = (o, imp) => { const sx = Iso.sx(o.x, o.y), sy = Iso.sy(o.x, o.y); if (sx > -60 && sx < VW + 60 && sy > -40 && sy < VH + 80) L.push({ sx, sy, d: (o.x + o.y) / TILE, imp }); };
    if (G.player && !G.player.dead) add(G.player, 1);
    if (G.comp && G.comp.state !== 'gone' && G.comp.map === World.map) add(G.comp, 1);
    for (const e of G.enemies) if (e.hp > 0 && !enemyCloaked(e)) add(e, e.state === 'chase' ? 1 : 0.6);
    return L;
  },
  // v1.47.1 탈것: 그림이 차지하는 화면 사각형 안에, 그림보다 먼저(뒤에) 그려지는 사람·적이 있으면 반투명
  vehicle(o, ak, px, py) {
    const a = propArt(ak); if (!a) return 1;
    const fit = ART.propFit[ak] || { w: 40, y: 4 }, [, , rw, rh] = a.rect || [0, 0, a.img.width, a.img.height], w = fit.w, h = rh * w / rw, base = py + fit.y, d = o.front + 1.1;
    for (const t of this.actors()) if (t.d < d && Math.abs(t.sx - px) < w * 0.5 && t.sy - 14 < base && t.sy - 14 > base - h) return 0.35;
    return 1;
  },
  // 나무 바닥점(o) · 화면 위치 · 잎 폭/높이 → 0.3~1 투명도
  alpha(o, sx, sy, w, h) {
    const d = (o.x + o.y) / TILE;
    for (const a of this.actors()) if (a.d < d + 0.3 && Math.abs(a.sx - sx) < w * 0.5 && a.sy < sy + 4 && a.sy > sy - h * 0.92) return 0.32;
    return 1;
  },
  // v1.59 큰 소품(성문 등): 화면 영역이 넓어 아무 적이나 뒤에 있으면 늘 반투명이던 것 → 나·동료가 뒤에 있을 때만 반쯤
  big(o, sx, sy, w, h) {
    const d = (o.x + o.y) / TILE, arch = /^br_side/.test(o.key || '');
    for (const a of this.actors()) if (a.imp === 1 && a.d < d + (arch ? 5 : 0.3) && Math.abs(a.sx - sx) < w * (arch ? 0.5 : 0.4) && a.sy < sy + (arch ? 60 : 0) && a.sy > sy - h * 0.85) return arch ? 0.4 : 0.5; // v2.1.146 다리 아치는 사람이 뒤에 서면 비침
    return 1;
  },
};

function render() {
  const p = G.player;
  G.rf = (G.rf || 0) + 1;
  Iso.reset();
  ctx.fillStyle = '#08080a'; ctx.fillRect(0, 0, VW, VH);

  // 화면에 보이는 타일 범위 (높은 건물을 위해 아래쪽 여유)
  const corners = [Iso.toWorld(0, -40), Iso.toWorld(VW, -40), Iso.toWorld(0, VH + 220), Iso.toWorld(VW, VH + 220)];
  const tx0 = Math.max(0, Math.floor(Math.min(...corners.map(c => c.x)) / TILE) - 1);
  const tx1 = Math.min(World.W - 1, Math.ceil(Math.max(...corners.map(c => c.x)) / TILE) + 1);
  const ty0 = Math.max(0, Math.floor(Math.min(...corners.map(c => c.y)) / TILE) - 1);
  const ty1 = Math.min(World.H - 1, Math.ceil(Math.max(...corners.map(c => c.y)) / TILE) + 1);
  const inView = (tx, ty, extraTop) => {
    const cx = (tx * TILE + 16), cy = (ty * TILE + 16);
    const sx = Iso.sx(cx, cy), sy = Iso.sy(cx, cy);
    return sx > -60 && sx < VW + 60 && sy > -40 && sy < VH + 40 + extraTop;
  };

  // 1) 바닥 (캐시된 청크) + 바닥 위 효과 (변환 행렬 사용)
  { // 바닥은 맵 바깥(OUT_PAD 칸)까지
    const gx = c => Math.floor(c / TILE);
    GroundCache.draw(Math.max(-OUT_PAD, gx(Math.min(...corners.map(c => c.x))) - 1), Math.max(-OUT_PAD, gx(Math.min(...corners.map(c => c.y))) - 1),
      Math.min(World.W + OUT_PAD, gx(Math.max(...corners.map(c => c.x))) + 1), Math.min(World.H + OUT_PAD, gx(Math.max(...corners.map(c => c.y))) + 1));
  }
  const solids = [];
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
    const t = World.tiles[ty * World.W + tx];
    if (G.inside && World.bid[ty * World.W + tx] !== G.inside.id) continue; // v2.0.98 상가 안에서는 바깥 건물 · 지붕을 그리지 않음
    const roof = (t === T.FLOOR || t === T.DOOR) && !insideBid(tx, ty); // 바깥에서 본 상가 지붕·문틀
    if ((!SOLID.has(t) && !roof) || t === T.LANDMARK || (t === T.LWALL && !World.height[ty * World.W + tx])) continue; // 연구소 암반(높이 0)은 그리지 않음
    const tall = t === T.BUILDING || t === T.WALL || t === T.PROP || t === T.LWALL || t === T.LPROP || roof ? tileHeight(tx, ty) * ISO_K + 20 : 30;
    if (inView(tx, ty, tall)) solids.push({ d: tx + ty + 1, tx, ty, t });
  }
  Iso.groundTransform();
  for (const d of G.decals) {
    if (d.scorch) { drawVfx('scorch', d.x, d.y, d.r * 2.9 * ISO_K, 0.85, 0.5, d.a > Math.PI); continue; } // v1.83 폭발 그을음
    if (!d.drop && d.r > 9 && drawVfx(d.v || 'blood', d.x, d.y, d.r * (d.v === 'vblood_streak' ? 3.6 : d.v ? 3 : 3.2) * ISO_K, d.v === 'vacid' ? 0.7 : 0.8, 0.5, d.a > Math.PI, d.v === 'vacid' ? null : 'rgba(40,6,6,0.6)')) continue; // v2.1.93 쓰러진 자리 피: 쨍한 빨강 → 마른 암적색 (아스팔트와 섞이게) // v1.83 쓰러진 자리 피 웅덩이 그림 · v2.1.19 웅덩이 · 자국 변형 (d.v)
    ctx.fillStyle = NO_GORE ? (d.drop ? 'rgba(96,92,84,0.5)' : 'rgba(84,80,72,0.4)') : d.drop ? 'rgba(110,12,12,0.6)' : 'rgba(90,10,10,0.45)'; // v2.1.95 마이작 모드: 회색 얼룩
    ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r, d.r * 0.6, d.a, 0, TAU); ctx.fill();
  }
  for (const h of World.hazards) { // 방사능 웅덩이 · v3.0 오염수(초록) · 갯벌(갈색)
    const pul = 0.75 + Math.sin(G.time * 2.5 + h.x) * 0.15, c = h.kind === 'toxic' ? [[120, 235, 70], [60, 170, 40], [20, 90, 10], '255,60,40'] : h.kind === 'mud' ? [[150, 120, 80], [110, 85, 55], [60, 45, 25], ''] : [[255, 215, 60], [240, 150, 30], [160, 70, 10], '255,60,40'];
    const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r);
    g.addColorStop(0, `rgba(${c[0]},${0.5 * pul})`); g.addColorStop(0.7, `rgba(${c[1]},${0.32 * pul})`); g.addColorStop(1, `rgba(${c[2]},0)`); // v1.64 초록 → 방사능 노랑·주황 + 빨간 점선 테두리
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.fill();
    if (c[3]) { ctx.strokeStyle = `rgba(${c[3]},${0.45 * pul})`; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1; }
  }
  Skill3.drawGround(); // v2.1.65 덫 · 포격 표식
  for (const f of G.fires) { // v1.11 소이탄 불길
    const a = Math.min(1, (f.life - f.t) / 0.6), fl = 0.85 + Math.sin(G.time * 13 + f.x) * 0.15;
    const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
    g.addColorStop(0, `rgba(255,190,70,${0.55 * a * fl})`); g.addColorStop(0.7, `rgba(240,90,30,${0.4 * a})`); g.addColorStop(1, 'rgba(120,30,10,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, TAU); ctx.fill();
    for (let i = 0; i < 6; i++) { const q = i * 2.4 + f.x * 0.013, rr = f.r * (i ? 0.55 : 0) * (0.5 + (i % 3) * 0.25), fx = f.x + Math.cos(q) * rr, fy = f.y + Math.sin(q) * rr; drawVfx('fire', fx, fy, (i ? 34 : 46) * ISO_K * (0.9 + 0.12 * Math.sin(G.time * 11 + i * 1.7)), 0.85 * a, 0.92, (i + Math.floor(G.time * 4)) % 2 === 0); } // v1.83 불길 그림 · v1.84.6 한 장을 크게 늘이던 것 → 작은 불꽃 여러 개 (너무 크고 뭉개져 보이던 것)
  }
  for (const pl of G.pools) { // 산성 장판
    const a = Math.min(1, (pl.life - pl.t) / 0.6);
    if (pl.gas) { const fl = 1 + Math.sin(G.time * 2 + pl.x) * 0.06; drawVfx('scorch', pl.x, pl.y, pl.r * 2.6 * ISO_K, 0.35 * a, 0.5, false, 'rgba(120,50,170,0.85)'); drawVfx('smoke', pl.x, pl.y, pl.r * 2.3 * ISO_K * fl, 0.55 * a, 0.75, pl.x % 2 > 1, 'rgba(150,80,210,0.6)'); } // v1.84 독가스: 보라 연기
    if (pl.gas ? !(ART.vfx && ART.vfx.smoke.ready) : !drawVfx('acid', pl.x, pl.y, pl.r * 2.9 * ISO_K, 0.85 * a, 0.5, pl.x % 2 > 1)) { ctx.fillStyle = pl.gas ? `rgba(150,70,200,${0.4 * a})` : `rgba(230,90,30,${0.38 * a})`; ctx.beginPath(); ctx.arc(pl.x, pl.y, pl.r, 0, TAU); ctx.fill(); } /* v1.64 초록 → 주황·빨강 · v1.83 산성은 그림 · 독가스는 보라 */
    if (Settings.cb) { ctx.beginPath(); ctx.arc(pl.x, pl.y, pl.r, 0, TAU); ctx.strokeStyle = `rgba(255,50,40,${(0.55 + Math.sin(G.time * 8) * 0.2) * a})`; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1; } // v1.98.35 장판 그림 밖 빨간 원은 뺌 (그림이 곧 범위) · 색약 모드에서만
  }
  for (const s of G.strikes) { // v2.1.86 예고 원 → 「전술 투영」: 얇은 바깥선 + 네 방향 눈금 + 안쪽이 차오르는 면과 그 앞선 · 떨어지기 0.3초 전에만 밝아짐 (빨간 굵은 원이 초당 3번 깜빡이던 것)
    const k = Math.min(1, s.t / s.delay), last = s.delay - s.t < 0.3, A = last ? 0.95 : 0.55;
    ctx.fillStyle = s.color + (0.1 + k * 0.16 + (last ? 0.1 : 0)) + ')'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * k, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(255,${last ? 120 : 150},70,${A})`; ctx.lineWidth = last ? 2.5 : 1.5;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.stroke();
    ctx.beginPath(); for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2, c = Math.cos(a), d = Math.sin(a); ctx.moveTo(s.x + c * s.r * 0.82, s.y + d * s.r * 0.82); ctx.lineTo(s.x + c * s.r * 1.1, s.y + d * s.r * 1.1); } ctx.stroke();
    ctx.strokeStyle = `rgba(255,200,130,${0.35 + k * 0.4})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * k, 0, TAU); ctx.stroke(); ctx.lineWidth = 1;
    if (Settings.cb) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.arc(s.x, s.y, s.r + 4, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1; } // v1.92 색약 모드: 밝은 점선 테두리 (색 말고 밝기로)
  }
  if (G.assault) { // 어설트 봉쇄선
    const l = G.assault.l;
    // v2.1.100 굵은 빨강 점선 깜빡임 → 폭격 예고와 같은 전술 투영 (얇은 테 + 눈금 12개)
    const ak = 0.5 + Math.sin(G.time * 2) * 0.15, R = ASSAULT_R;
    ctx.strokeStyle = `rgba(230,120,70,${0.25 + ak * 0.3})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(l.x, l.y, R, 0, TAU); ctx.stroke();
    ctx.beginPath(); for (let q = 0; q < 12; q++) { const a = q * TAU / 12 + G.time * 0.05, c = Math.cos(a), d = Math.sin(a); ctx.moveTo(l.x + c * R * 0.95, l.y + d * R * 0.95); ctx.lineTo(l.x + c * R * 1.04, l.y + d * R * 1.04); } ctx.lineWidth = 2.5; ctx.stroke(); ctx.lineWidth = 1;
  }
  if (World.bossTile) {
    const bx = World.bossTile.x * TILE + 16, by = World.bossTile.y * TILE + 16;
    // v2.1.100 빨강 점선 → 가장자리로 번지는 옅은 붉은 빛 + 얇은 테
    const R = 7.5 * TILE, gg = ctx.createRadialGradient(bx, by, R * 0.7, bx, by, R);
    gg.addColorStop(0, 'rgba(150,40,28,0)'); gg.addColorStop(1, 'rgba(150,40,28,0.16)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(bx, by, R, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(200,80,55,0.3)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.lineWidth = 1;
  }
  for (const e of G.exits || []) { // v1.3 탈출 지점: 초록 원 + 맥박
    const k = (G.time * 0.8) % 1;
    if (e.locked) { // v1.10 잠긴 특수 탈출: 주황 점선
      ctx.strokeStyle = 'rgba(255,170,60,0.6)'; ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.arc(e.x, e.y, EXTRACT_R, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
      ctx.fillStyle = 'rgba(255,170,60,0.08)'; ctx.beginPath(); ctx.arc(e.x, e.y, EXTRACT_R, 0, TAU); ctx.fill();
      continue;
    }
    const SC = Settings.cb ? '80,200,255' : '110,240,130'; // v1.92 색약 모드: 탈출은 하늘색 (빨강 위험 원과 헷갈리지 않게)
    ctx.strokeStyle = `rgba(${SC},0.7)`; ctx.lineWidth = 3; ctx.setLineDash([22, 12]); ctx.lineDashOffset = -G.time * 8; ctx.beginPath(); ctx.arc(e.x, e.y, EXTRACT_R, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; // v2.1.86 바닥 페인트처럼 끊어진 선 (천천히 돎)
    ctx.strokeStyle = `rgba(${SC},${0.6 * (1 - k)})`; ctx.beginPath(); ctx.arc(e.x, e.y, EXTRACT_R * k, 0, TAU); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = `rgba(${SC},0.12)`; ctx.beginPath(); ctx.arc(e.x, e.y, EXTRACT_R, 0, TAU); ctx.fill();
  }
  // 근접 공격 궤적 (v2.1.81 무기마다 다른 초승달 궤적이 휘두르는 방향으로 지나감 — 예전엔 흰 원호 한 줄이 한꺼번에 떴다 사라짐)
  const w = curWeapon();
  if (w && WEAPONS[w.key].melee && !p.dead && !p.swingFin && G.time - (p.lastAtk || -9) < 0.5) drawSwing(p, w);
  for (const ef of G.effects) if (ef.type === 'vfx') { // v2.1.19 그림 이펙트 (커지며 옅어짐)
    const k = ef.t / ef.life, al = (ef.a ?? 1) * (k < 0.15 ? 1 : 1 - (k - 0.15) / 0.85);
    if (ef.ground) drawVfx(ef.key, ef.x, ef.y, ef.w * (1 + k * (ef.grow || 0)), al, 0.5, !!ef.flip, /blood/.test(ef.key) ? 'rgba(40,6,6,0.6)' : null); // v2.1.93 바닥 피는 마른 암적색
    else drawVfxZ(ef.key, ef.x, ef.y, (ef.z ?? 18) + k * (ef.rise || 0), ef.w * (1 + k * (ef.grow || 0)), al, ef.rot || 0, !!ef.flip);
  }
  for (const ef of G.effects) if (ef.type === 'slash') drawFinisher(ef); // v1.9 근접 마무리 궤적 · v2.1.81 무기마다 다른 모양
  for (const ef of G.effects) {
    const k = ef.t / ef.life;
    if (ef.type === 'boom') {
      const W = ef.r * 1.8 * ISO_K; // v1.83 그림: 섬광 → 불덩이 → 연기 고리 · v1.84.6 2.9 → 1.8 (과하던 것)
      if (ART.vfx && ART.vfx.ball.ready) { if (ART.vfx.boom_ring && ART.vfx.boom_ring.ready) { drawVfx('boom_ring', ef.x, ef.y, W * (0.9 + k * 0.8), (1 - k) * 0.85, 0.5); if (k > 0.12) drawVfx('deb_concrete', ef.x, ef.y - k * 30, W * (0.7 + k * 0.5), (1 - k) * 0.8, 0.5); if (k > 0.35) drawVfx('ember', ef.x, ef.y - k * 40, W * (0.6 + k * 0.3), (1 - k) * 0.9, 0.7); } /* v2.0.92 70절 폭발 고리 · 파편 · 불씨 */ if (k < 0.25) drawVfx('flash', ef.x, ef.y, W * (0.55 + k * 1.4), 1 - k * 2); drawVfx('ball', ef.x, ef.y, W * (0.6 + k * 0.55), k < 0.08 ? k / 0.08 : 1 - Math.max(0, k - 0.45) / 0.55, 0.62); if (k > 0.45) drawVfx('ring', ef.x, ef.y, W * (0.8 + k * 0.4), Math.min(0.7, (k - 0.45) * 2.2), 0.55); continue; }
      ctx.fillStyle = `rgba(255,170,60,${0.55 * (1 - k)})`; ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * (0.4 + k * 0.6), 0, TAU); ctx.fill();
    } else if (ef.type === 'smoke') { // v1.83 큰 폭발 뒤 피어오르는 연기
      drawVfx('smoke', ef.x, ef.y - k * 24, ef.r * ISO_K * (0.9 + k * 0.5), 0.5 * Math.min(1, k * 4) * (1 - k), 0.8); // v1.84.6 1.6 → 0.9 · 진하기 0.75 → 0.5
    } else if (ef.type === 'bolt') { // v2.1.65 연쇄 번개
      ctx.strokeStyle = `rgba(190,230,255,${1 - k})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ef.x, ef.y);
      for (let q = 1; q < 6; q++) ctx.lineTo(lerp(ef.x, ef.x2, q / 6) + rand(-8, 8), lerp(ef.y, ef.y2, q / 6) + rand(-8, 8));
      ctx.lineTo(ef.x2, ef.y2); ctx.stroke(); ctx.lineWidth = 1;
    } else if (ef.type === 'ring') {
      ctx.strokeStyle = ef.color; ctx.globalAlpha = 1 - k; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(ef.x, ef.y, ef.r * k, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 1;
    }
  }
  for (const e of G.enemies) { // v0.16 일반 적 예고: 변이견 도약선 · 원거리 조준선
    if (e.pounceT > 0) teleLane(e.x, e.y, e.leapA, 140, e.r * 1.4, clamp((0.7 - e.pounceT) / 0.7, 0, 1)); // v1.33 도약 거리에 맞춤 · v2.1.86 굵은 빨간 줄 → 바닥 진로 + 화살촉
  }
  for (const e of G.enemies) if (e.charge > 0.8) teleLane(e.x, e.y, e.chargeA, 270, e.r * 1.6, 0.7); // 돌진 예고 (타이탄 · 필드 보스)
  // 아이템 바닥 빛
  for (const d of G.drops) if (d.kind === 'item') {
    ctx.fillStyle = RARITIES[d.item.rarity || 0].color; ctx.globalAlpha = 0.25 + Math.sin(G.time * 5) * 0.1;
    ctx.beginPath(); ctx.arc(d.x, d.y, 14, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  }
  Iso.reset();
  if (G.inside) { // v2.0.98 상가 안에 있으면 건물 밖은 그냥 빈 어둠 (안이 더 안 같게) — 바닥 위에 건물 모양만 남기고 덮음
    const b = G.inside, S = Iso.sx, Y = Iso.sy, x0 = b.x0 * TILE, y0 = b.y0 * TILE, x1 = (b.x1 + 1) * TILE, y1 = (b.y1 + 1) * TILE;
    ctx.save(); ctx.fillStyle = '#06070a'; ctx.beginPath(); ctx.rect(-60, -60, VW + 120, VH + 120);
    ctx.moveTo(S(x0, y0), Y(x0, y0)); ctx.lineTo(S(x1, y0), Y(x1, y0)); ctx.lineTo(S(x1, y1), Y(x1, y1)); ctx.lineTo(S(x0, y1), Y(x0, y1)); ctx.closePath(); ctx.fill('evenodd'); ctx.restore();
  }

  // 2) 입체 오브젝트 + 캐릭터 깊이 정렬
  const objs = solids;
  const pd = (p.x + p.y) / TILE, psx = Iso.sx(p.x, p.y), psy = Iso.sy(p.x, p.y, 18);
  // 플레이어와 추격 중인 적을 가리는 앞쪽 건물은 반투명 (v0.11 고층 건물 대응)
  const watch = [{ d: pd, sx: psx, sy: psy, w: 74 }, { d: pd, sx: psx, sy: psy - 50, w: 58 }, { d: pd, sx: psx, sy: psy + 40, w: 58 }]; // v2.0.87 반투명 범위 축소 (110 · 90 → 74 · 58) // v1.49.10 플레이어 둘레를 넓게 (위·아래 점까지): 가까운 건물이 시야를 막던 것
  for (const n of G.npcs) watch.push({ d: (n.x + n.y) / TILE, sx: Iso.sx(n.x, n.y), sy: Iso.sy(n.x, n.y, 18), w: 26 }); // v1.24 NPC도 가리면 반투명
  if (Settings.xray) for (const e of G.enemies) { // v2.0.90 투시를 켠 사람만 — 꺼져 있으면 적은 건물 뒤에 그냥 가려짐 (건물이 투명해지지도 않음) // v1.32 쫓지 않는 적도 (건물 뒤 배회하는 적이 안 보이던 것) · 가려진 적은 아래에서 투시 윤곽
    e.occl = false; if (e.hp <= 0 || e.nest) continue;
    { const dd = Math.hypot(e.x - p.x, e.y - p.y); if (dd > (e.state === 'chase' ? 520 : 340)) continue; } // v2.0.83 식별 거리 밖의 적은 건물 너머로 비치지도 않고 건물을 투명하게 만들지도 않음 (멀리 있는 적이 다 보여 긴장감이 없고 건물이 뭔지 안 보이던 것)
    const esx = Iso.sx(e.x, e.y), esy = Iso.sy(e.x, e.y, 18); if (esx < -80 || esx > VW + 80 || esy < -80 || esy > VH + 120) continue;
    watch.push({ d: (e.x + e.y) / TILE, sx: esx, sy: esy, w: 28 + e.r * 0.6, ent: e });
  }
  if (FadeA.sig !== World.map + ':' + World.H) { FadeA.clear(); FadeA.sig = World.map + ':' + World.H; }
  for (const o of solids) {
    if (o.t !== T.BUILDING && o.t !== T.LWALL && !SHOP_TILES.has(o.t)) continue;
    if (o.t === T.BUILDING && ringWall(o.tx, o.ty)) continue; // v2.1.30 둘레 담은 반투명하게 안 함
    if (World.part.has(o.ty * World.W + o.tx) || (o.t === T.PROP && insideBid(o.tx, o.ty))) continue; // v2.0.83 낮은 칸막이 · 실내 소품은 반투명하게 안 함 (가까이 가면 사라져서 왜 막혔는지 몰랐음)
    const cx = o.tx * TILE + 16, cy = o.ty * TILE + 16;
    const sx = Iso.sx(cx, cy), ht = tileHeight(o.tx, o.ty), top = Iso.sy(cx, cy, ht) - 20, bot = Iso.sy(cx, cy) + 20;
    let hit = false;
    for (const v of watch) if (o.d > v.d + 0.3 && Math.abs(sx - v.sx) < v.w && v.sy > top && v.sy < bot) { hit = true; if (v.ent) v.ent.occl = true; else break; }
    let target = hit ? 0.34 : 1;
    if (!hit && ht >= FLOOR_H * 4 && o.d > pd + 0.3 && Math.hypot(cx - p.x, cy - p.y) < 5 * TILE) target = 0.62; // v2.0.87 바로 옆 고층 건물은 살짝만 투명 (파밍할 때 시야를 덜 가림)
    const fk = o.ty * World.W + o.tx; let fa = FadeA.get(fk) ?? 1; fa += (target - fa) * 0.22; // v2.0.87 부드럽게 (딱딱 켜졌다 꺼지던 것이 어지러움)
    if (Math.abs(fa - 1) < 0.02) { FadeA.delete(fk); fa = 1; } else FadeA.set(fk, fa);
    o.fadeA = fa;
  }
  const depth = e => (e.x + e.y) / TILE;
  const inB = q => !G.inside || World.buildingAt(q.x, q.y) === G.inside; // v2.0.98 상가 안: 건물 밖 사람 · 적 · 물건은 그리지 않음
  for (const n of G.npcs) if (inB(n)) objs.push({ d: depth(n), draw: drawNpc, ent: n });
  for (const e of G.enemies) if (inB(e)) objs.push({ d: depth(e) + (e.def.flying ? 0.5 : 0), draw: drawEnemy, ent: e });
  for (const t of G.turrets) objs.push({ d: depth(t), draw: Turrets.drawOne, ent: t }); // v1.26 포탑
  Companion.collect(objs); // v1.41 동료
  Settlement.collect(objs); // v1.43 캠프 사람들 · 커지는 캠프
  for (const d of G.drops) if (inB(d)) objs.push({ d: depth(d), draw: drawDrop, ent: d });
  for (const c of G.corpses) if (inB(c)) objs.push({ d: depth(c) - 0.3, draw: drawCorpse, ent: c });
  if (G.inside) { for (const c of G.inside.crates) objs.push({ d: depth(c), draw: drawCrate, ent: c }); for (const o of interiorDeco(G.inside)) objs.push({ d: depth(o), draw: q => drawPropArt(q.key, Iso.sx(q.x, q.y), Iso.sy(q.x, q.y), q.flip), ent: o }); } // v1.25 실내 장식 (그림이 있을 때만)
  if (World.map !== 'camp' && !G.inside) { Scavenge.collect(objs); RaidEvents.collect(objs); } // v1.4 뒤질 곳 · 시체 가방 · v1.10 사건
  if (!G.inside) City.collect(objs, (x, y) => { const sx = Iso.sx(x, y), sy = Iso.sy(x, y); return sx > -120 && sx < VW + 120 && sy > -40 && sy < VH + 140; });
  else if (World.floorDec) for (const p of World.floorDec) if (p.bid === G.inside.id && inB(p)) objs.push({ d: depth(p) - 0.95, draw: drawFloorDecal, ent: p }); // v2.1.29 안에 들어와 있는 가게의 바닥 잡동사니
  if (!G.inside) for (const l of World.landmarks) {
    const sx = Iso.sx(l.x, l.y);
    if (sx < -400 || sx > VW + 400) continue;
    // 플레이어가 뒤에 있으면 반투명
    const top = Iso.sy(l.x, l.y, 380), bot = Iso.sy(l.x + l.size * 16, l.y + l.size * 16);
    l.fade = l.tx + l.ty + l.size > pd && Math.abs(psx - sx) < l.size * TILE * ISO_K && psy > top && psy < bot;
    objs.push({ d: l.tx + l.ty + l.size, draw: drawLandmark, ent: l });
  }
  if (!p.dead) objs.push({ d: pd, draw: drawPlayer, ent: p });
  objs.sort((a, b) => a.d - b.d);
  for (const o of objs) {
    if (o.draw) o.draw(o.ent);
    else { drawSolidTile(o); if (o.t === T.CAR && isBurningCar(o.tx, o.ty) && !City.carSkip.has(o.ty * World.W + o.tx)) burnFx(o.tx, o.ty); }
  }
  drawNpcTags();
  drawCampRoomLabels(); // v2.0.101 방 이름표는 물건 위에 (소품에 가려 안 읽히던 것)

  drawShopSigns(); drawDgMarks();
  drawXray();
  drawThrown();

  // v0.16 공격 예고: 조준선(원거리) · 붉은 ! (근접)
  for (const e of G.enemies) {
    if (e.hp <= 0) continue;
    if (e.aimT > 0) { // v2.1.86 조준 2단계: ① 흐리고 흔들리는 점선 (겨누는 중) → ② 쏘기 0.4초 전부터 고정 · 밝은 실선 + 끝 점 (빨간 직선 한 줄이 점점 굵어지던 것)
      const T = Monsters.TELE[e.type] || 0.3, k = 1 - e.aimT / T, lock = e.aimT < Math.min(0.4, T * 0.6), len = Math.min(e.def.range, 600);
      const a = e.aimA + (lock ? 0 : Math.sin(G.time * 9 + e.x) * 0.05 * (1 - k)), x2 = e.x + Math.cos(a) * len, y2 = e.y + Math.sin(a) * len;
      ctx.strokeStyle = lock ? `rgba(255,90,60,${0.7 + Math.sin(G.time * 30) * 0.15})` : `rgba(255,150,110,${0.18 + k * 0.25})`; ctx.lineWidth = lock ? 1.8 : 1;
      if (!lock) ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(Iso.sx(e.x, e.y), Iso.sy(e.x, e.y, 22)); ctx.lineTo(Iso.sx(x2, y2), Iso.sy(x2, y2, 22)); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
      if (lock) { ctx.fillStyle = 'rgba(255,120,80,0.9)'; ctx.beginPath(); ctx.arc(Iso.sx(x2, y2), Iso.sy(x2, y2, 22), 2.5, 0, TAU); ctx.fill(); }
    }
    if (e.windT > 0) { // v2.1.86 근접 예고: 붉은 고리 + 「!」 글자 → 때릴 방향 바닥에 부채꼴이 차오름
      const k = 1 - e.windT / (e.windMax || 0.3), P = G.player, fa = P ? Math.atan2(P.y - e.y, P.x - e.x) : 0, R = e.r + (e.def.range || 30) + 10;
      ctx.beginPath(); ctx.moveTo(Iso.sx(e.x, e.y), Iso.sy(e.x, e.y));
      for (let q = -6; q <= 6; q++) { const a = fa + q * 0.13, rr = R * (0.45 + 0.55 * k); ctx.lineTo(Iso.sx(e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr), Iso.sy(e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr)); }
      ctx.closePath(); ctx.fillStyle = `rgba(255,90,50,${0.12 + k * 0.28})`; ctx.fill(); ctx.strokeStyle = `rgba(255,160,110,${0.3 + k * 0.5})`; ctx.lineWidth = 1.2; ctx.stroke(); ctx.lineWidth = 1;
    }
  }
  drawDropBeams();

  // 3) 투사체 / 파티클 (위에 그림)
  for (const b of G.bullets) {
    const bz = bulletZ(b), sp = Math.hypot(b.vx, b.vy), sx = Iso.sx(b.x, b.y), sy = Iso.sy(b.x, b.y, bz);
    if (b.from === 'p' && b.tr) { // v2.1.18 +8 이상 금빛 예광탄 / +10 하얀 금빛 · 신화는 붉은 → 보라로 번지는 긴 꼬리 + 불씨
      const myth = b.tr === 'myth', L = myth ? 0.075 : b.tr === 'plus10' ? 0.058 : 0.048, tx = b.x - b.vx * L, ty = b.y - b.vy * L, ex = Iso.sx(tx, ty), ey = Iso.sy(tx, ty, bulletZ(b, sp * L));
      const g = ctx.createLinearGradient(sx, sy, ex, ey);
      if (myth) { g.addColorStop(0, 'rgba(255,90,70,0.95)'); g.addColorStop(0.5, 'rgba(210,60,160,0.6)'); g.addColorStop(1, 'rgba(120,60,255,0)'); }
      else { g.addColorStop(0, b.tr === 'plus10' ? 'rgba(255,250,225,0.95)' : 'rgba(255,215,100,0.95)'); g.addColorStop(1, 'rgba(255,170,40,0)'); }
      ctx.lineCap = 'round'; ctx.strokeStyle = g; ctx.globalAlpha = 0.45; ctx.lineWidth = myth ? 8 : 6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = myth ? 3.6 : 2.8; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = myth ? '#ffe3d0' : '#fffbe6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo((sx + ex) / 2, (sy + ey) / 2); ctx.stroke(); ctx.lineCap = 'butt';
      if (!G.paused && G.particles.length < partCap() && Math.random() < (myth ? 0.55 : b.tr === 'plus10' ? 0.4 : 0.25)) G.particles.push({ x: b.x - b.vx * 0.02 + rand(-3, 3), y: b.y - b.vy * 0.02 + rand(-3, 3), vx: rand(-14, 14), vy: rand(-14, 14), z: bz + rand(-2, 2), vz: rand(8, 40), drag: 0.95, t: 0, life: rand(0.25, 0.5), color: myth ? pick(['#ff5a3a', '#d04aff', '#ff9a6a']) : pick(['#ffd76a', '#fff3b0']), size: rand(1.2, 2.2), k: 'streak' });
    } else if (b.from === 'p') {
      const tx = b.x - b.vx * 0.032, ty = b.y - b.vy * 0.032, ex = Iso.sx(tx, ty), ey = Iso.sy(tx, ty, bulletZ(b, sp * 0.032)), mx = (sx + ex) / 2, my = (sy + ey) / 2; // v1.40 더 길고 밝은 예광
      // v2.1.92 굵은 색 막대(4~5px) → 얇은 예광: 꼬리는 옅게 · 앞쪽 반은 진하게 · 맨 앞 4분의 1은 하얀 심 (그라데이션 없이 세 토막 — 연사에도 가벼움)
      ctx.lineCap = 'round'; ctx.strokeStyle = b.color; ctx.lineWidth = b.crit ? 2.6 : 2;
      ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(mx, my); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.strokeStyle = '#fff8e0'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo((sx * 3 + ex) / 4, (sy * 3 + ey) / 4); ctx.stroke(); ctx.lineCap = 'butt';
    } else {
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(sx, sy, (b.r || 3) + 0.5, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(sx, sy, (b.r || 3) * 0.4, 0, TAU); ctx.fill();
    }
  }
  ctx.lineWidth = 1;
  for (const ef of G.effects) if (ef.type === 'tracer') {
    ctx.strokeStyle = ef.color; ctx.globalAlpha = 1 - ef.t / ef.life; ctx.lineWidth = ef.w || 1.5;
    ctx.beginPath(); ctx.moveTo(Iso.sx(ef.x, ef.y), Iso.sy(ef.x, ef.y, 22)); if (ef.mid) ctx.lineTo(Iso.sx(...ef.mid), Iso.sy(...ef.mid, ef.z2)); ctx.lineTo(Iso.sx(ef.x2, ef.y2), Iso.sy(ef.x2, ef.y2, ef.z2 ?? 18)); ctx.stroke();
    ctx.globalAlpha = 1; ctx.lineWidth = 1;
  }
  for (const ef of G.effects) if (ef.type === 'zap') { // 연쇄 타격 번개
    ctx.strokeStyle = `rgba(150,220,255,${1 - ef.t / ef.life})`; ctx.lineWidth = 3;
    const ax = Iso.sx(ef.x, ef.y), ay = Iso.sy(ef.x, ef.y, 20), bx = Iso.sx(ef.x2, ef.y2), by = Iso.sy(ef.x2, ef.y2, 20);
    ctx.beginPath(); ctx.moveTo(ax, ay);
    for (let k = 1; k < 4; k++) ctx.lineTo(lerp(ax, bx, k / 4) + rand(-6, 6), lerp(ay, by, k / 4) + rand(-6, 6));
    ctx.lineTo(bx, by); ctx.stroke(); ctx.lineWidth = 1;
  }
  Gadgets.draw(); // v1.14 지뢰
  Skill3.drawAir(); // v2.1.65 연막 · 포탄
  Juice.drawWorld(); // v1.28 탄피 · 총구 섬광
  for (const g of G.grenades) {
    drawShadow(Iso.sx(g.x, g.y), Iso.sy(g.x, g.y), 4);
    const gx = Iso.sx(g.x, g.y), gy = Iso.sy(g.x, g.y, 6 + g.h * 1.5);
    ctx.fillStyle = g.kind === 'molotov' ? '#6a8a4a' : g.kind === 'flash' ? '#8a919b' : '#4a5a3a'; ctx.beginPath(); ctx.arc(gx, gy, 4, 0, TAU); ctx.fill();
    if (g.kind === 'molotov') { ctx.fillStyle = `rgba(255,${140 + Math.random() * 80},40,0.9)`; ctx.beginPath(); ctx.arc(gx + 2, gy - 4, 2.5, 0, TAU); ctx.fill(); }
  }
  for (const pt of G.particles) {
    const al = 1 - pt.t / pt.life, px = Iso.sx(pt.x, pt.y), py = Iso.sy(pt.x, pt.y, pt.z ?? 16);
    if (pt.k === 'blob') { ctx.globalAlpha = Math.min(1, al * 1.6); ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(px, py, pt.size / 2, 0, TAU); ctx.fill(); }
    else if (pt.k === 'streak') { // v2.1.11 불꽃 줄: 속도 방향으로 늘어남 · 밝게 겹쳐 그림
      const bx = pt.x - pt.vx * 0.04, by = pt.y - pt.vy * 0.04; ctx.globalAlpha = Math.min(1, al * 1.4); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = pt.color; ctx.lineWidth = pt.size; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(Iso.sx(bx, by), Iso.sy(bx, by, (pt.z ?? 16) - (pt.vz || 0) * 0.04)); ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
    }
    else if (pt.k === 'puff') { // 가장자리가 옅어지는 연기 · 핏안개
      const rr = Math.max(2, pt.size / 2), c = pt.rgb || (pt.rgb = [parseInt(pt.color.slice(1, 3), 16), parseInt(pt.color.slice(3, 5), 16), parseInt(pt.color.slice(5, 7), 16)]), A = al * (pt.alpha ?? 0.5), g = ctx.createRadialGradient(px, py, 0, px, py, rr);
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${A})`); g.addColorStop(0.55, `rgba(${c[0]},${c[1]},${c[2]},${A * 0.55})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rr, 0, TAU); ctx.fill();
    }
    else { ctx.globalAlpha = al; ctx.fillStyle = pt.color; ctx.fillRect(px - pt.size / 2, py - pt.size / 2, pt.size, pt.size); }
  }
  ctx.globalAlpha = 1;

  // 4) 분위기 / 조명
  if (!p.dead) addLight(psx, psy, Math.max(VW, VH) * (World.def && World.def.tower ? 0.55 : World.def && World.def.lab ? 0.4 : 0.62), 0.97); // 연구소는 시야가 좁음 · v1.78 타워는 창이 있어 조금 넓게
  if (p.recoilT > 0 && World.def && World.def.lab) addLight(psx + Math.cos(p.aim) * 20, psy - 6, 260, 0.9); // 총구 섬광이 어둠을 밝힘
  for (const a of World.alarms) { // v1.5 붉은 비상등 (격리실은 빠르게)
    const sx = Iso.sx(a.x, a.y), sy = Iso.sy(a.x, a.y, 30);
    if (sx < -200 || sx > VW + 200 || sy < -200 || sy > VH + 200) continue;
    const k = 0.55 + 0.45 * Math.sin(G.time * (a.boss ? 6 : 2.2) + a.ph);
    addLight(sx, sy, 210, 0.55 + k * 0.4, 'rgba(255,30,20,A)');
  }
  if (p.recoilT > 0) addLight(psx + Math.cos(p.aim) * 20, psy - 6, 150, 0.9, 'rgba(255,200,110,A)');
  const cc = World.campCenter();
  if (World.map === 'camp') { // v2.0.55 벙커 조명: 천장 형광등 줄 (하나는 깜빡임) + 가운데 모닥불 따뜻한 빛
    addLight(Iso.sx(cc.x, cc.y), Iso.sy(cc.x, cc.y), 260 * fireFlick(1), 0.7, 'rgba(255,170,90,A)'); // v2.1.86 모닥불 빛 출렁임
    for (let i = 0; i < 12; i++) { const lx = cc.x + ((i % 4) - 1.5) * 190, ly = cc.y + (Math.floor(i / 4) - 1) * 220, fl = i === 5 ? (Math.sin(G.time * 17 + 1) > -0.3 ? 1 : 0.25) : 1; addLight(Iso.sx(lx, ly), Iso.sy(lx, ly, 70), 190, 0.5 * fl, 'rgba(205,225,235,A)'); }
  }
  for (const e of G.exits || []) if (!e.locked) addLight(Iso.sx(e.x, e.y), Iso.sy(e.x, e.y), 160, 0.9, Settings.cb ? 'rgba(80,200,255,A)' : 'rgba(110,240,130,A)'); // 탈출 지점
  for (const f of G.fires) addLight(Iso.sx(f.x, f.y), Iso.sy(f.x, f.y), f.r * 2.2 * fireFlick(f.x), 0.8, 'rgba(255,130,50,A)'); // v1.11 불길 · v2.1.86 출렁임
  for (const ef of G.effects) if (ef.type === 'boom') addLight(Iso.sx(ef.x, ef.y), Iso.sy(ef.x, ef.y), ef.r * 2.4 * (1 - ef.t / ef.life), 1, 'rgba(255,150,50,A)');
  for (const b of G.bullets) if (b.from === 'e') addLight(Iso.sx(b.x, b.y), Iso.sy(b.x, b.y, 22), 36, 0.6, b.r > 4 ? 'rgba(255,150,50,A)' : 'rgba(255,90,60,A)');
  for (const s of G.strikes) addLight(Iso.sx(s.x, s.y), Iso.sy(s.x, s.y), s.r * 1.8, 0.5 + 0.4 * s.t / s.delay, s.pool ? 'rgba(255,130,40,A)' : 'rgba(255,90,50,A)');
  for (const h of World.hazards) if (h.kind !== 'mud') addLight(Iso.sx(h.x, h.y), Iso.sy(h.x, h.y), h.r * 2.6, 0.75, h.kind === 'toxic' ? 'rgba(120,255,80,A)' : 'rgba(255,200,60,A)');
  for (const l of World.landmarks) {
    const lc = { cathedral: 'rgba(255,190,120,A)', bosingak: 'rgba(255,90,60,A)', base: 'rgba(230,240,255,A)', tower63: 'rgba(255,210,100,A)', coex: 'rgba(255,80,140,A)', lotte: 'rgba(200,120,255,A)' }[l.id];
    addLight(Iso.sx(l.x, l.y), Iso.sy(l.x, l.y, 20), l.size * 70, 0.8, lc);
  }
  if (G.boss) addLight(Iso.sx(G.boss.x, G.boss.y), Iso.sy(G.boss.x, G.boss.y), 230, 0.7, 'rgba(90,255,100,A)');
  for (const d of G.drops) if (d.kind === 'item' && (d.item.rarity || 0) >= 2) addLight(Iso.sx(d.x, d.y), Iso.sy(d.x, d.y), 70, 0.8, RARITIES[d.item.rarity].color.replace(/^#(..)(..)(..)$/, (m, r, g, b) => `rgba(${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)},A)`));
  renderLighting(World.map === 'camp' ? 0.8 : Math.min(0.9, G.darkness + 0.32)); // v2.0.55 벙커는 낮에도 어둡게 (형광등 · 모닥불)
  if (!(World.def && World.def.lab) && World.map !== 'camp') Ash.draw(); // v1.2 재 날림 (지하는 없음)
  drawLootGlints(); // v1.95 주울 것 · 뒤질 곳 반짝임 (조명 위 — 어두운 데서도)
  drawPlayerStatus(); // v1.94 캐릭터 옆 상태 (조명 위에 — 어두운 맵에서도 보이게)
  const tint = ZONES[G.zone].tint;
  if (tint) { ctx.fillStyle = tint; ctx.fillRect(0, 0, VW, VH); }
  if (p.hurtT > 0) { ctx.fillStyle = `rgba(200,0,0,${p.hurtT})`; ctx.fillRect(0, 0, VW, VH); }
  if ((G.tension || 0) > 0.15) { // v1.29 긴장도: 가장자리가 어둡고 붉어짐 (화면 가운데는 그대로)
    const T = G.tension, gv = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.3, VW / 2, VH / 2, VH * 0.95);
    gv.addColorStop(0, 'rgba(0,0,0,0)'); gv.addColorStop(1, `rgba(${Math.round(30 + T * 40)},0,0,${(T - 0.15) * 0.55})`);
    ctx.fillStyle = gv; ctx.fillRect(0, 0, VW, VH);
  }
  if (G.flash) { // v1.7.1 영웅·전설 드랍 번쩍임
    const f = G.flash; f.t += 1 / 60;
    if (f.t >= f.life) G.flash = null;
    else { ctx.globalAlpha = f.a * (1 - f.t / f.life); ctx.fillStyle = f.color; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
  }
  drawWeather(); // v2.1.19 비 · 안개 · 먼지
  drawVignette(); // v2.1.93 화면 가장자리를 은은하게 어둡게 (따로 그린 그림들이 한 화면에 붙어 보이게)
  if (!p.dead && p.hp < PlayerStats.maxHp(p) * 0.3) { // 저체력: 붉은 테두리가 맥박처럼
    const k = 0.25 + Math.max(0, Math.sin(G.time * 6)) * 0.25;
    const g3 = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.35, VW / 2, VH / 2, VH * 0.85);
    g3.addColorStop(0, 'rgba(160,0,0,0)'); g3.addColorStop(1, `rgba(160,0,0,${k})`);
    ctx.fillStyle = g3; ctx.fillRect(0, 0, VW, VH);
  }
  drawHitDirs(psx, psy); // v1.17 화면 밖에서 맞은 방향
  Juice.drawApproach(psx, psy); // v1.29 다가오는 적
  Juice.drawHUD(); canvas.classList.toggle('aim', G.running && !p.dead); // v1.28 조준선

  if (!(G.fade && G.fade.hold) && document.body.classList.contains('fade-hold')) document.body.classList.remove('fade-hold'); // v2.1.68 그림이 다른 길로 사라져도 HUD 복구
  if (G.fade && G.fade.hold) drawHoldFade(G.fade);
  else if (G.fade) { // v1.17 출격·귀환 화면 전환 (검게 → 밝게)
    G.fade.t += 1 / 60; const k = G.fade.t / G.fade.life;
    if (k >= 1) G.fade = null; else { ctx.fillStyle = `rgba(4,5,8,${1 - k})`; ctx.fillRect(0, 0, VW, VH);
      const fb = G.fade.bg && fadeBg(G.fade.bg); // v2.1.30 로딩 · 이동 화면 배경 그림 (프롬프트 98): 처음 0.6초는 또렷하게 → 서서히 걷힘
      if (fb && fb.complete && fb.naturalWidth) { const s = Math.max(VW / fb.naturalWidth, VH / fb.naturalHeight), dw = fb.naturalWidth * s, dh = fb.naturalHeight * s; ctx.globalAlpha = k < 0.3 ? 1 : 1 - (k - 0.3) / 0.7; ctx.drawImage(fb, (VW - dw) / 2, (VH - dh) / 2, dw, dh); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
      if (fb && G.fade.tip && k < 0.85) { ctx.globalAlpha = k < 0.3 ? 1 : 1 - (k - 0.3) / 0.55; ctx.textAlign = 'center'; ctx.font = '8.5px sans-serif'; ctx.fillStyle = '#d8cfb4'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; ctx.fillText(G.fade.tip, VW / 2, Math.max(VH - 96, VH / 2 + 34)); ctx.shadowBlur = 0; ctx.globalAlpha = 1; } if (G.fade.text && k < 0.7) { ctx.globalAlpha = 1 - k / 0.7; ctx.fillStyle = '#e8dcc0'; ctx.font = '26px GameHead, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(G.fade.text, VW / 2, VH / 2 - 10); ctx.font = '13px sans-serif'; ctx.fillStyle = '#a89c80'; ctx.fillText(G.fade.sub || '', VW / 2, VH / 2 + 16); ctx.globalAlpha = 1; } }
  }

  // 목표 방향 화살표 + 거리
  const tg = !p.dead && Story.target(p);
  if (!tg) FirstRun.drawArrow(psx, psy); // v1.45 첫 캠프: 윤 중위 · 첫 출격: 가까운 탈출 지점
  if (tg && dist(p, tg) > 260) navMarker(tg.x, tg.y, '#e0a040', dist(p, tg)); // v2.1.93 캐릭터 옆 화살표 + 「117m」 → 화면 가장자리(또는 목표 위) 작은 꺾쇠 + 작은 거리

  // 5) 떠오르는 텍스트
  ctx.textAlign = 'center';
  for (const t of G.texts) {
    const sx = Iso.sx(t.x, t.y), sy = Iso.sy(t.x, t.y, t.z);
    ctx.globalAlpha = 1 - t.t / t.life;
    if (t.bark) { // v2.1.86 적 외침: 어두운 작은 말풍선 (큰 색 글씨 대신)
      ctx.globalAlpha = Math.min(1, (t.life - t.t) / 0.3); ctx.font = `bold 11px GameSans, "Malgun Gothic", sans-serif`; ctx.textAlign = 'center';
      const w = ctx.measureText(t.text).width + 12; ctx.fillStyle = 'rgba(12,11,8,0.78)'; ctx.fillRect(sx - w / 2, sy - 12, w, 16);
      ctx.fillStyle = t.color; ctx.fillRect(sx - w / 2, sy - 12, 2, 16); ctx.fillStyle = '#e6dfcc'; ctx.fillText(t.text, sx + 1, sy); continue;
    }
    if (t.pop) { // v2.1.111 치명타 · 헤드샷 숫자: 크게 튀어나왔다가 제 크기로
      const k = Math.max(0, 1 - t.t / 0.14), s = 1 + t.pop * k * k; ctx.globalAlpha = Math.min(1, (t.life - t.t) / (t.life * 0.45));
      ctx.save(); ctx.translate(sx, sy); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.font = `${t.size}px GameHead, sans-serif`; ctx.lineWidth = t.head ? 4 : 3; ctx.strokeStyle = t.head ? '#240705' : '#0c0b08';
      ctx.strokeText(t.text, 0, 0); ctx.fillStyle = t.color; ctx.fillText(t.text, 0, 0);
      if (t.tag) { ctx.font = 'bold 10px GameSans, "Malgun Gothic", sans-serif'; ctx.lineWidth = 2.5; ctx.strokeText(t.tag, 0, -t.size + 1); ctx.fillText(t.tag, 0, -t.size + 1); }
      ctx.restore(); continue;
    }
    ctx.font = t.size >= 14 ? `${t.size}px GameHead, sans-serif` : `bold ${t.size}px GameSans, "Malgun Gothic", sans-serif`; ctx.lineJoin = 'round'; // v1.39 포스터 글꼴 + 외곽선 (v1.40.1 작은 글씨는 일반 굵은 글꼴)
    ctx.lineWidth = t.size >= 14 ? 3 : 2; ctx.strokeStyle = '#0c0b08'; ctx.strokeText(t.text, sx, sy); ctx.lineWidth = 1;
    ctx.fillStyle = t.color; ctx.fillText(t.text, sx, sy);
    if (t.icon) { const w = ctx.measureText(t.text).width, s = t.size + 8; Icons.draw(t.icon, sx - w / 2 - s / 2 - 2, sy - t.size * 0.35, s); } // v2.0.53 글자 왼쪽 아이콘
  }
  ctx.globalAlpha = 1;
}

// ---------------- 랜드마크 ----------------
// 여러 칸에 걸친 면에 32px 간격으로 창문
function boxWin(x0, y0, x1, y1, h, top, south, east, seed, z0 = 0) {
  drawBox(x0, y0, x1, y1, h, top, south, east, z0, z0, 0);
  if (!seed) return;
  for (let x = x0; x < x1 - 8; x += 32) drawWindows(x, y1, Math.min(x + 32, x1), y1, z0, h, seed + x, 0);
  for (let y = y0; y < y1 - 8; y += 32) drawWindows(x1, y, x1, Math.min(y + 32, y1), z0, h, seed + y * 3, 1);
}

const LM_KY = { coex: 0.69, tower63: 0.93 }, LM_PAD = { coex: 42 }; // v2.0.119 새 무역센터 그림(2000² → 1000²) 기준 // 발판 가장자리 기울기 0.66 · 0.56 → 0.5 쪽으로 · PAD: 그림 맨 아래 빈 줄(발판 아래 꼭짓점이 그림 바닥보다 위인 만큼)
function drawLandmark(l) {
  const x0 = l.tx * TILE, y0 = l.ty * TILE;
  let x1 = x0 + l.size * TILE, y1 = y0 + l.size * TILE;
  if (l.fade) ctx.globalAlpha = 0.35;
  const art = ART.landmarks[l.id];
  ctx.save();
  if (art && art.ready) { // Gemini 그림: 발판 너비에 맞춰 남쪽 꼭짓점 기준으로 그림
    const w = 2 * l.size * TILE * ISO_K, sc = w / art.img.width;
    const ky = LM_KY[l.id] || 1, hh = art.img.height * sc * ky; // v2.0.112 그림 속 발판이 쿼터뷰(가로 2 : 세로 1)보다 가팔라 바닥 칸과 안 맞고 떠 보이던 것 → 세로를 줄여 맞춤 (남쪽 꼭짓점 기준)
    ctx.drawImage(art.img, Iso.sx(l.x, l.y) - w / 2, Iso.sy(x1, y1) + 2 - hh + (LM_PAD[l.id] || 0) * sc * ky, w, hh);
  } else {
    // 기본 그래픽은 base 크기 기준으로 그리고 화면에서 size/base 배 확대 (등각 투영은 선형이라 그대로 커짐)
    const k = l.size / (l.base || l.size), ax = Iso.sx(x0, y0), ay = Iso.sy(x0, y0);
    ctx.translate(ax, ay); ctx.scale(k, k); ctx.translate(-ax, -ay);
    x1 = x0 + (l.base || l.size) * TILE; y1 = y0 + (l.base || l.size) * TILE;
  }
  if (art && art.ready) { /* 그림 사용 */ } else if (l.id === 'cathedral') {
    drawBox(x0 + 4, y0 + 4, x1 - 4, y1 - 4, 8, '#5a524a', '#3a342e', '#4a433c', 0, 0, 0);
    boxWin(x0 + 14, y0 + 10, x1 - 10, y1 - 30, 70, '#7a4636', '#4e2a20', '#633628', 911);
    drawBox(x0 + 26, y0 + 20, x1 - 22, y1 - 40, 96, '#3a2a26', '#2a1e1a', '#33241f', 70, 70, 0);
    boxWin(x0 + 12, y1 - 46, x0 + 50, y1 - 8, 150, '#80503c', '#52301f', '#6a3c2b', 313);
    drawBox(x0 + 22, y1 - 36, x0 + 40, y1 - 18, 210, '#3a2a26', '#2a1e1a', '#33241f', 150, 150, 0);
    const cx = Iso.sx(x0 + 31, y1 - 27), cy = Iso.sy(x0 + 31, y1 - 27, 210);
    ctx.strokeStyle = '#d9c9a0'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 22); ctx.moveTo(cx - 7, cy - 15); ctx.lineTo(cx + 7, cy - 15); ctx.stroke(); ctx.lineWidth = 1;
    drawBox(x1 - 40, y1 - 22, x1 - 6, y1 - 4, 14, '#5d5048', '#3a322c', '#4a3f38', 0, 0, 0); // 무너진 잔해
  } else if (l.id === 'bosingak') {
    drawBox(x0 + 4, y0 + 4, x1 - 4, y1 - 4, 16, '#8a8a84', '#5a5a56', '#6e6e6a', 0, 0, 0);
    for (const [px, py] of [[x0 + 20, y0 + 20], [x1 - 28, y0 + 20], [x0 + 20, y1 - 28], [x1 - 28, y1 - 28]])
      drawBox(px, py, px + 8, py + 8, 66, '#a8322a', '#6e1e18', '#8a2820', 16, 16, 0);
    drawBox(x0 + 44, y0 + 44, x1 - 44, y1 - 44, 56, '#5a3a20', '#3a2410', '#4a2e18', 16, 16, 0); // 종
    drawBox(x0 - 8, y0 - 8, x1 + 8, y1 + 8, 80, '#3c4a44', '#28322e', '#323e38', 66, 66, 0);
    drawBox(x0 + 14, y0 + 14, x1 - 14, y1 - 14, 100, '#2e3a35', '#1f2824', '#26302c', 80, 80, 0);
  } else if (l.id === 'base') {
    drawBox(x0 + 4, y0 + 4, x1 - 4, y0 + 14, 14, '#7a6a48', '#4e4430', '#625639', 0, 0, 0);
    drawBox(x0 + 4, y0 + 4, x0 + 14, y1 - 4, 14, '#7a6a48', '#4e4430', '#625639', 0, 0, 0);
    boxWin(x0 + 22, y0 + 22, x0 + 92, y0 + 78, 36, '#55603f', '#353d27', '#454f33', 0);
    drawBox(x1 - 34, y0 + 10, x1 - 14, y0 + 30, 92, '#4a4a44', '#2e2e2a', '#3c3c36', 0, 0, 0);
    drawBox(x1 - 40, y0 + 4, x1 - 8, y0 + 36, 106, '#55554e', '#33332e', '#44443e', 92, 92, 0);
    drawBox(x0 + 86, y0 + 96, x1 - 14, y1 - 26, 20, '#4b5530', '#2f361c', '#3d4526', 0, 0, 0); // 전차 차체
    drawBox(x0 + 100, y0 + 104, x0 + 130, y0 + 128, 32, '#525d36', '#343c22', '#434c2c', 20, 20, 0);
    ctx.strokeStyle = '#2f361c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(Iso.sx(x0 + 115, y0 + 116), Iso.sy(x0 + 115, y0 + 116, 28)); ctx.lineTo(Iso.sx(x0 + 115, y0 + 170), Iso.sy(x0 + 115, y0 + 170, 28)); ctx.stroke(); ctx.lineWidth = 1;
  } else if (l.id === 'coex') { // v1.6 무너진 무역센터(코엑스풍): 넓은 저층 몰 + 유리 아트리움 + 꺼진 대형 전광판
    boxWin(x0 + 6, y0 + 6, x1 - 6, y1 - 6, 52, '#5a6470', '#363e48', '#46505c', 1717);
    drawBox(x0 + 40, y0 + 40, x1 - 40, y1 - 40, 84, 'rgba(120,170,220,0.55)', 'rgba(70,110,150,0.6)', 'rgba(90,140,190,0.6)', 52, 52, 0);
    drawBox(x0 + 10, y1 - 30, x0 + 64, y1 - 20, 130, '#1a1c22', '#0e1014', '#14161a', 52, 52, 0);
    const k = Math.sin(G.time * 7) > 0.6; // 깜빡이는 전광판
    const S = Iso.sx, Y = Iso.sy;
    poly([S(x0 + 12, y1 - 20), Y(x0 + 12, y1 - 20, 76), S(x0 + 62, y1 - 20), Y(x0 + 62, y1 - 20, 76), S(x0 + 62, y1 - 20), Y(x0 + 62, y1 - 20, 126), S(x0 + 12, y1 - 20), Y(x0 + 12, y1 - 20, 126)], k ? '#ff3a6a' : '#3a1a2a');
    drawBox(x1 - 50, y0 + 10, x1 - 14, y0 + 40, 64, '#4a4048', '#2e282e', '#3a343a', 52, 52, 0); // 무너진 잔해
  } else if (l.id === 'lotte') { // v1.6 스카이타워 잔해: 가늘어지는 초고층 (꼭대기 부러짐) + 붉은 신호등
    boxWin(x0 + 8, y0 + 8, x1 - 8, y1 - 8, 220, '#8a96a8', '#4e5868', '#6a7688', 5555);
    boxWin(x0 + 18, y0 + 18, x1 - 18, y1 - 18, 420, '#9aa6b8', '#56606e', '#76829a', 777, 220);
    boxWin(x0 + 30, y0 + 30, x1 - 34, y1 - 30, 560, '#a8b4c4', '#5e6878', '#7e8aa0', 0, 420);
    const tx = Iso.sx(x0 + 60, y0 + 60), ty = Iso.sy(x0 + 60, y0 + 60, 590), on = Math.sin(G.time * 3) > 0;
    ctx.strokeStyle = '#3a3e46'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx, ty + 24); ctx.lineTo(tx + 6, ty - 10); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = on ? '#ff3030' : '#4a1010'; ctx.beginPath(); ctx.arc(tx + 6, ty - 12, 4, 0, TAU); ctx.fill();
    if (on && Settings.light) addLight(tx + 6, ty - 12, 160, 0.8, 'rgba(255,40,40,A)');
  } else if (l.id === 'pump') { // v2.0 한강 배수 펌프장 (코드 그림): 낮은 콘크리트 본관 + 제어탑 + 녹슨 배수관 3줄 + 노란 경고등
    drawBox(x0 + 4, y0 + 4, x1 - 4, y1 - 4, 10, '#4e5250', '#2e3230', '#3e4240', 0, 0, 0); // 기단
    boxWin(x0 + 8, y0 + 8, x1 - 8, y1 - 40, 96, '#7a7e78', '#4a4e48', '#5e625c', 4242, 10); // 본관
    boxWin(x0 + 12, y0 + 12, x0 + 52, y0 + 52, 168, '#868a84', '#52564e', '#6a6e66', 707, 96); // 제어탑
    for (let i = 0; i < 3; i++) { const py = y1 - 34 + i * 10; drawBox(x0 + 10, py, x1 - 10, py + 7, 26 - i * 4, '#7a4a2a', '#4a2a16', '#5e3820', 10, 10, 0); } // 배수관
    drawBox(x1 - 30, y0 + 12, x1 - 14, y1 - 46, 128, '#3e4a52', '#26303a', '#323c46', 96, 96, 0); // 수문 기둥
    const lx = Iso.sx(x0 + 32, y0 + 32), ly = Iso.sy(x0 + 32, y0 + 32, 176), on = Math.sin(G.time * 4) > 0;
    ctx.fillStyle = on ? '#ffc23a' : '#5a4010'; ctx.beginPath(); ctx.arc(lx, ly, 4, 0, TAU); ctx.fill();
    if (on && Settings.light) addLight(lx, ly, 140, 0.7, 'rgba(255,190,60,A)');
  } else if (l.id === 'tower63') {
    boxWin(x0 + 6, y0 + 6, x1 - 6, y1 - 6, 330, '#b8902a', '#7a5c16', '#9c7a20', 6363);
    boxWin(x0 + 22, y0 + 14, x1 - 34, y1 - 30, 372, '#c49a30', '#806018', '#a68226', 0, 330);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  if (G.player.found.includes(l.id)) nameTag(Iso.sx(l.x, l.y), Iso.sy(l.x, l.y) + l.size * 9, l.name, '#ffd76a', 'bold 12px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif');
}

// 희귀 이상 장비 빛기둥 (v0.16): 멀리서도 보이게
function drawDropBeams() {
  for (const d of G.drops) {
    if (d.kind !== 'item' || d.item.kind === 'cons' || !d.landed) continue; // v1.29 장비가 귀해진 만큼 일반·고급도 낮은 빛기둥
    if (d.item.rarity >= 4 && G.hitstop <= 0 && G.particles.length < partCap() && Math.random() < 0.5) // 전설: 빛 입자가 계속 솟아오름
      G.particles.push({ x: d.x + rand(-10, 10), y: d.y + rand(-10, 10), vx: 0, vy: 0, z: 6, vz: rand(50, 90), t: 0, life: rand(0.8, 1.4), color: pick(['#ffa53a', '#ffd76a', '#fff3c0']), size: rand(2, 4) });
    const r = d.item.rarity || 0, sx = Iso.sx(d.x, d.y), sy = Iso.sy(d.x, d.y), h = r < 2 ? 28 + r * 14 : 60 + r * 30, pul = (0.7 + Math.sin(G.time * 4 + d.x) * 0.3) * (r < 2 ? 0.5 : 1);
    const g = ctx.createLinearGradient(0, sy, 0, sy - h);
    const c = d.item.unique ? '#ff5aa0' : d.item.set ? SETS[d.item.set].color : RARITIES[r].color; // v1.12 고유 · 세트 색
    g.addColorStop(0, c + 'cc'); g.addColorStop(1, c + '00');
    ctx.globalAlpha = pul; ctx.fillStyle = g; ctx.fillRect(sx - 3 - r, sy - h, 6 + r * 2, h); ctx.globalAlpha = 1;
  }
}

// 보급 상자 (건물 안)
// v1.25 실내 바닥 질감: 상가 이름에 맞는 질감(2×2칸에 한 장) — 그림이 없으면 false (코드 마루)
function floorTex(tx, ty, x, y) {
  const bi = World.bid && World.bid[ty * World.W + tx]; if (bi === undefined || bi < 0) return false;
  const bd = World.buildings[bi], sa = bd && ART.shopArt[bd.name];
  let tex = sa && ART.tex[sa.floor];
  if (bd && bd.inst) { // v2.0.120 위험 건물 전용 바닥 6종 (77절): 가게 종류에 맞는 것(70%) 또는 다른 하나(30%) — 1 사무 카펫 · 2 병원 리놀륨 · 3 상가 타일 · 4 창고 콘크리트 · 5 공장 철판 · 6 낡은 마루
    const DG = { 편의점: [3, 4], 약국: [2, 3], 마트: [4, 3], 서점: [6, 1], 전자상가: [5, 1], 카페: [6, 3], 분식집: [6, 4], 노래방: [1, 6], 미용실: [3, 1], 은행: [1, 3], 병원: [2, 3], 파출소: [4, 1], 'PC방': [1, 5], 학원: [1, 2], 세탁소: [5, 4] }[bd.name] || [4, 5], o = bd.ret || bd;
    const k = DG[hash2((o.id || 0) * 13 + 5, (o.x0 || 0) * 7 + (o.y0 || 0)) < 0.7 ? 0 : 1], dt = ART.tex['dgf' + k];
    if (dt && dt.ready) tex = dt;
  }
  if (!tex || !tex.ready) return false;
  const [rx, ry, rw, rh] = tex.rect || [0, 0, tex.img.width, tex.img.height], hw = rw / 2, hh = rh / 2;
  ctx.drawImage(tex.img, rx + (tx & 1) * hw, ry + (ty & 1) * hh, hw, hh, x, y, TILE + 0.6, TILE + 0.6);
  ctx.fillStyle = 'rgba(12,18,30,0.34)'; ctx.fillRect(x, y, TILE + 0.6, TILE + 0.6); // v2.0.83 바닥을 차갑게 눌러 가구(같은 갈색)와 구분
  return true;
}
// v1.25 실내 장식: 바닥 칸에 드물게 (넘어진 의자 · 상자 · 잔해 · 상가별 장식). 그림이 있는 것만 · 충돌 없음
function interiorDeco(b) {
  if (!b.deco) {
    b.deco = []; const extra = ART.shopArt[b.name] && ART.shopArt[b.name].deco;
    for (let ty = b.y0 + 1; ty < b.y1; ty++) for (let tx = b.x0 + 1; tx < b.x1; tx++) {
      if (World.tileAt(tx, ty) !== T.FLOOR || b.crates.some(c => c.tx === tx && c.ty === ty) || (b.hall && b.hall.has(ty * World.W + tx))) continue; // v2.0.101 복도에는 장식도 안 놓음
      const h = hash2(tx * 31 + 7, ty * 17 + 3);
      const key = extra && h < 0.04 ? (Array.isArray(extra) ? extra[Math.floor(h * 997) % extra.length] : extra) : h < 0.07 ? 'in_chair' : h < 0.1 ? 'in_boxes' : h < 0.13 ? 'in_debris' : null;
      if (key) b.deco.push({ key, x: tx * TILE + 16, y: ty * TILE + 16, flip: h * 1000 % 2 < 1 });
    }
  }
  return b.deco.filter(o => propArt(o.key));
}

function drawCrate(c) {
  const x0 = c.x - 11, y0 = c.y - 9, x1 = c.x + 11, y1 = c.y + 9, open = G.time - c.openT <= CRATE_RESTOCK;
  drawShadow(Iso.sx(c.x, c.y), Iso.sy(c.x, c.y), 14);
  if (c.big && !open) { ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(G.time * 3) * 0.15; ctx.fillStyle = '#ff9a3a'; ctx.beginPath(); ctx.ellipse(Iso.sx(c.x, c.y), Iso.sy(c.x, c.y), 26, 13, 0, 0, TAU); ctx.fill(); ctx.restore(); } // v2.0.78 큰 상자 불빛
  if (drawPropArt(open ? 'in_crate_open' : 'in_crate', Iso.sx(c.x, c.y), Iso.sy(c.x, c.y))) { // v1.25 그림
    if (!open) { ctx.fillStyle = '#e0c070'; ctx.globalAlpha = 0.5 + Math.sin(G.time * 4) * 0.3; ctx.beginPath(); ctx.arc(Iso.sx(c.x, c.y), Iso.sy(c.x, c.y, 26), 3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
    return;
  }
  drawBox(x0, y0, x1, y1, 16, open ? '#3a3024' : '#8a6a3a', '#5a4424', '#6e5430', 0, 0, 0);
  if (!open) {
    ctx.fillStyle = '#e0c070'; ctx.globalAlpha = 0.5 + Math.sin(G.time * 4) * 0.3;
    ctx.beginPath(); ctx.arc(Iso.sx(c.x, c.y), Iso.sy(c.x, c.y, 26), 3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  }
}

// v1.47 가게 종류 → 문 위 판 (0 노란 철판 · 1 관공서 파랑·흰색 · 2 초록+차양 · 3 나무)
const DOOR_SIGN = { 파출소: 1, 병원: 1, 은행: 1, 약국: 1, 카페: 3, 서점: 3, 분식집: 2, 세탁소: 2, 마트: 2, PC방: 0, 전자상가: 0, 편의점: 0, 노래방: 0, 미용실: 3, 학원: 1 };
function doorSignVar(name) { return DOOR_SIGN[name] ?? 0; }
// v2.0.83 입장 가능한 위험 건물 표시: 가까워지면 문 앞 바닥에 주황 불빛 + 「▼ [E] 입장」 (처음 가까이 가면 미니맵에도 표시)
// v2.0.89 쉘터 방 이름표 (방 가운데 바닥 근처에 흐리게)
function drawCampRoomLabels() {
  if (World.map !== 'camp') return;
  const c = World.campCenter(), p = G.player;
  for (const k in CAMP_ROOMS) {
    const R = CAMP_ROOMS[k], x = c.x + R.at[0] * TILE, y = c.y + R.at[1] * TILE, d = Math.hypot(p.x - x, p.y - y), sx = Iso.sx(x, y), sy = Iso.sy(x, y);
    if (sx < -100 || sx > VW + 100 || sy < -40 || sy > VH + 60) continue;
    ctx.save(); ctx.globalAlpha = clamp(1.15 - d / 420, 0.38, 0.9); ctx.font = 'bold 12px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(R.name).width + 14; ctx.fillStyle = 'rgba(10,12,16,0.62)'; ctx.fillRect(sx - w / 2, sy - 9, w, 18); ctx.strokeStyle = 'rgba(224,192,112,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(sx - w / 2 + 0.5, sy - 8.5, w - 1, 17);
    ctx.fillStyle = '#e8d9a8'; ctx.fillText(R.name, sx, sy + 1); ctx.restore();
  }
}
function drawDgMarks() {
  const p = G.player; if (G.inside) return;
  for (const b of World.buildings) {
    if (!b.sealed) continue;
    const d = Math.hypot(p.x - b.outX, p.y - b.outY); if (d > 700) continue;
    if (d < 520) b.found = true;
    const sx = Iso.sx(b.outX, b.outY), sy = Iso.sy(b.outX, b.outY), pu = 0.5 + Math.sin(G.time * (b.dg ? 4 : 2)) * 0.5, c1 = b.dg ? '#ff7a2a' : '#e0c070', c2 = b.dg ? '#ffb060' : '#f3dc9a'; // v2.1.22 큰 건물 입구는 노란빛 (위험 건물은 주황)
    ctx.save(); ctx.globalAlpha = (b.dg ? 0.25 : 0.15) + pu * (b.dg ? 0.3 : 0.15); ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(sx, sy, 34, 17, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = b.dg ? 0.7 : 0.5; ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(sx, sy, 34 + pu * 6, 17 + pu * 3, 0, 0, TAU); ctx.stroke(); ctx.restore();
    if (d < 400) nameTag(sx, sy - 56 - pu * 4, b.dg ? '[E] 위험 건물 입장' : `[E] ${b.name}`, c2, 'bold 13px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif', 'door');
  }
}
// 상가 이름 (바깥에서 가까이 가면 출입문 위에 표시)
function drawShopSigns() {
  const p = G.player;
  for (const b of World.buildings) {
    if (b === G.inside || Math.hypot(p.x - b.doorX, p.y - b.doorY) > 420) continue;
    const ready = b.crates.some(c => G.time - c.openT > CRATE_RESTOCK);
    const [dx, dy] = b.door[0]; // 문 위 노란 간판에 상호
    ctx.save(); City.faceTransform(dx, dy, b.south ? 's' : 'e', 54 + 22); if (!b.south) ctx.translate(-TILE, 0);
    const da = City.signArt('door'); ctx.fillStyle = da ? da.ink[doorSignVar(b.name)] : '#2a1c08'; // v1.47 판 색에 맞는 글자색
    ctx.font = 'bold 11px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; signText(ctx, b.name, TILE, 8 + (da && da.bo ? da.bo[doorSignVar(b.name)] * 16 / da.bh[doorSignVar(b.name)] : 0)); ctx.restore(); // v2.0.99 판이 아래쪽에 있는 그림(나무 판 위 기와)은 글자도 내려줌
    nameTag(Iso.sx(b.doorX, b.doorY), Iso.sy(b.doorX, b.doorY, 92), `${b.name}${b.dg ? ' · 위험' : ''}${ready ? ' ·상자' : ''}`, b.dg ? '#ff8a5a' : '#e0c070', 'bold 12px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif', b.dg ? 'warn' : 'door'); // v2.1.85 ⚠ 이모지 → 경고 아이콘
  }
}

// v1.32 건물에 가려진 적: 건물 위에 붉은 투시 윤곽 (모습은 그대로 보이게 반투명으로 한 번 더)
const Xray = { c: null };
function drawXray() {
  if (!Settings.xray) return; // v1.37 설정
  const list = G.enemies.filter(e => e.occl && e.hp > 0 && !enemyCloaked(e));
  if (!list.length) return;
  const W = canvas.width, H = canvas.height;
  if (!Xray.c || Xray.c.width !== W || Xray.c.height !== H) { Xray.c = document.createElement('canvas'); Xray.c.width = W; Xray.c.height = H; }
  const g = Xray.c.getContext('2d'), saved = ctx;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(ZOOM * RES, 0, 0, ZOOM * RES, 0, 0);
  ctx = g; try { for (const e of list) drawEnemy(e); } finally { ctx = saved; }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop';
  g.fillStyle = 'rgba(255,70,50,0.5)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.62; ctx.drawImage(Xray.c, 0, 0); ctx.restore();
}

function drawCorpse(c) {
  const t = G.time - c.t0, s = Sprites.get(c.key);
  if (!s) return;
  const fade = Math.max(0, 1 - Math.max(0, t - Sprites.dur(s, 'death') - 2.5) / 1.5);
  const sx = Iso.sx(c.x, c.y), sy = Iso.sy(c.x, c.y), at = c.kind === 'fin' ? t * 1.7 : c.kind === 'blast' && c.z > 0 ? 0 : t; // v1.32 죽는 모습 종류별
  if (c.z > 0) drawShadow(sx, sy, 9);
  ctx.save(); ctx.globalAlpha = fade;
  if (c.kind === 'burn') ctx.filter = `brightness(${Math.max(0.35, 1 - t * 1.4)}) sepia(0.5)`; // 불: 검게 그을림
  if (c.kind === 'blast' && c.z > 0) { const py = Iso.sy(c.x, c.y, c.z); ctx.translate(sx, py - 14); ctx.rotate(t * c.spin); ctx.translate(-sx, -(py - 14)); Sprites.draw(c.key, 'hit', 0, sx, py, c.face, false); }
  else Sprites.draw(c.key, 'death', at, sx, Iso.sy(c.x, c.y, c.z || 0), c.face, false);
  ctx.restore();
  if (c.kind === 'burn' && t < 2.2) drawVfx('fire', c.x, c.y, 30 * ISO_K * (1 - t / 2.2 * 0.5), Math.min(1, (2.2 - t) * 1.2) * 0.9, 0.9, Math.floor(G.time * 5) % 2 === 0); // v1.84.7 불탄 시체 위 작은 불꽃
  if (c.kind === 'burn' && t < 2.2 && !G.paused && G.particles.length < partCap() + 100 && Math.random() < 0.35) G.particles.push({ x: c.x + rand(-6, 6), y: c.y + rand(-6, 6), vx: 0, vy: 0, t: 0, life: 0.6, color: Math.random() < 0.5 ? '#ff8a2a' : '#555', size: rand(2, 4), z: rand(4, 14), vz: 40 });
}
// v1.32 던진 수류탄: 포물선으로 날아감 (떨어질 자리엔 이미 주황 원 예고)
function drawThrown() {
  for (const ef of G.effects) {
    if (ef.type !== 'nade') continue;
    const k = Math.min(1, ef.t / ef.life), x = lerp(ef.x, ef.x2, k), y = lerp(ef.y, ef.y2, k), z = 18 + Math.sin(Math.PI * k) * 90 - k * 18;
    if (k >= 1) continue;
    drawShadow(Iso.sx(x, y), Iso.sy(x, y), 3);
    const sx = Iso.sx(x, y), sy = Iso.sy(x, y, z);
    ctx.fillStyle = '#3a4030'; ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffb040'; ctx.fillRect(sx - 0.8 + Math.cos(G.time * 30) * 2, sy - 0.8 + Math.sin(G.time * 30) * 2, 1.6, 1.6);
  }
}

function drawDrop(d) { // v2.0.107 떨어진 것은 바닥에 놓인 느낌으로: 둥둥 뜨며 흔들리지 않고 · 아래에 그림자 · 그림 아랫부분이 바닥에 닿음 (예전엔 6px 위에서 위아래로 떠다녀 공중에 뜬 것처럼 보였음)
  const air = d.landed ? 0 : d.z || 0, sx = Iso.sx(d.x, d.y), gy = Iso.sy(d.x, d.y, air), sy = gy;
  if (air > 2) drawShadow(sx, Iso.sy(d.x, d.y), 5 * Math.max(0.4, 1 - air / 120));
  const GD = { credits: 'gd_cash', ammo_pistol: 'gd_ammo_pistol', ammo_auto: 'gd_ammo_auto', ammo_shell: 'gd_ammo_shell', ammo_sniper: 'gd_ammo_sniper', medkit: 'gd_medkit', stim: 'gd_pills', ammo: 'gd_ammo_sniper', scrap: 'gd_scrap', att: 'gd_case' }; // v2.0.115 바닥 전용 그림 (74절 · 등록되면 UI 아이콘 대신)
  const put = (key, size) => { // 바닥 그림자 + 아이콘 (아랫변이 바닥에서 살짝 위)
    const gk = GD[key.startsWith('att_') ? 'att' : key];
    if (gk && ART.props && ART.props[gk] && ART.props[gk].ready && propArt(gk)) { if (d.landed) { ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(sx, gy, size * 0.36, size * 0.14, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; } drawPropArt(gk, sx, gy, false); return; }
    if (d.landed) { ctx.globalAlpha = 0.38; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(sx, gy, size * 0.42, size * 0.17, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
    Icons.draw(key, sx, gy - size * 0.42, size);
  };
  if (d.kind === 'credits') {
    put('credits', 17);
  } else if (d.kind === 'ammo') {
    if (!d.ammo) d.ammo = ammoPick(G.player);
    put('ammo_' + d.ammo, 22);
  } else {
    const r = d.item.rarity || 0, c = RARITIES[r].color;
    if (r >= 2 && d.landed) { // 희귀 이상: 멀리서도 보이는 빛기둥 (착지 후)
      const gy = Iso.sy(d.x, d.y), hgt = 40 + r * 25;
      const g = ctx.createLinearGradient(0, gy - hgt, 0, gy);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, c);
      ctx.globalAlpha = 0.28 + Math.sin(G.time * 4) * 0.06; ctx.fillStyle = g;
      ctx.fillRect(sx - 1.5 - r * 0.5, gy - hgt, 3 + r, hgt); ctx.globalAlpha = 1;
    }
    put(d.item.kind === 'att' ? 'att_' + d.item.key : d.item.key, (d.item.kind === 'att' ? 24 : 20) + (r >= 3 ? 4 : 0)); // v2.0.107 총기 부품은 그림 아이콘(att_) 으로
    if (d.landed) { // v2.1.93 바닥 장비 이름: 가까이(150px) 가거나 마우스를 올렸을 때만 · 영웅 이상은 늘 (작게) — 주운 적 없는 이름이 화면에 크게 떠 있던 것
      const gy2 = Iso.sy(d.x, d.y), near = dist(G.player, d) < 150, hov = !IS_TOUCH && Math.hypot(input.mx - sx, input.my - (gy2 - 12)) < 26;
      if (near || hov || r >= 3) nameTag(sx, gy2 - 24 - (r >= 3 ? 4 : 0), itemName(d.item), c, `${r >= 3 ? 'bold ' : ''}${near || hov ? 10.5 : 9.5}px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`);
    }
  }
}

// 미니맵 (쿼터뷰 방향에 맞춰 회전)
function drawMinimapIso(mm) {
  const g = mm.getContext('2d'), p = G.player, k = mm.width / 200 * (World.map === 'camp' ? 3.4 : IS_TOUCH ? 2.7 : 2.2), z = 2.5 * mm.width / 400 / k * 1.35; // v2.1.119 지도 전체 → 내 주변을 2배 가까이 (전체는 M 큰 지도) · z = 표시 크기를 화면 기준으로
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#000'; g.fillRect(0, 0, mm.width, mm.height);
  const px = p.x / TILE, py = p.y / TILE;
  g.setTransform(k, k / 2, -k, k / 2, mm.width / 2 - (px - py) * k, mm.height / 2 - (px + py) * k / 2);
  g.imageSmoothingEnabled = false;
  const ib = G.inside && G.inside.inst ? G.inside : null; // v2.0.81 위험 건물 내부는 내부 지도
  g.drawImage(ib ? (ib.mm || (ib.mm = World.mmCanvas())) : World.minimapBase, 0, 0);
  const dot = (x, y, c, r) => { r *= z; g.fillStyle = c; g.fillRect(x / TILE - r / 2, y / TILE - r / 2, r, r); };
  for (const n of G.npcs) dot(n.x, n.y, '#ffd76a', 3);
  for (const e of G.enemies) if (!enemyCloaked(e)) dot(e.x, e.y, e.def.boss ? '#d4f' : '#f44', e.def.boss ? 6 : 2.5); // 은신 중이면 미니맵에도 없음
  if (G.fieldBoss && Math.sin(G.time * 8) > -0.3) dot(G.fieldBoss.x, G.fieldBoss.y, '#ff3020', 8); // 필드 보스 깜빡임
  if (G.echoBoss && G.echoBoss.hp > 0 && Math.sin(G.time * 8) > -0.3) dot(G.echoBoss.x, G.echoBoss.y, '#ff3020', 8); // v1.98.16 던전 메아리 보스
  if (World.bossTile) dot(World.bossTile.x * TILE, World.bossTile.y * TILE, 'rgba(80,255,90,0.85)', 5);
  const lb = World.labBoss; // v1.5 격리실 (키메라를 잡기 전까지 붉은 테두리)
  if (lb && !G.labBossDone) { g.strokeStyle = `rgba(255,50,40,${0.5 + Math.sin(G.time * 5) * 0.3})`; g.lineWidth = 1; g.strokeRect(lb.x0, lb.y0, lb.x1 - lb.x0 + 1, lb.y1 - lb.y0 + 1); }
  if (G.labBoss && G.labBoss.hp > 0) dot(G.labBoss.x, G.labBoss.y, '#ff3020', 7);
  for (const d of G.drops) if (d.kind === 'item' && (d.item.rarity || 0) >= 3 && d.landed && Math.sin(G.time * 7) > -0.2) dot(d.x, d.y, RARITIES[d.item.rarity].color, 5); // 영웅 이상 드랍 위치
  if (G.grave && Math.sin(G.time * 5) > -0.3) { g.fillStyle = '#ff3030'; g.fillRect(G.grave.x / TILE - 0.6, G.grave.y / TILE - 2.5, 1.2, 5); g.fillRect(G.grave.x / TILE - 2.5, G.grave.y / TILE - 0.6, 5, 1.2); } // 시체 가방
  RaidEvents.minimap(g, z); // v1.10 사건
  Pop.minimap(g, z); // v1.17 마지막 적들
  if (Math.sin(G.time * 4) > -0.5) for (const e of G.exits || []) { g.strokeStyle = e.locked ? '#ffaa3c' : Settings.cb ? '#50c8ff' : '#6ef082'; g.lineWidth = 1.2 * z; g.beginPath(); g.arc(e.x / TILE, e.y / TILE, 3.4 * z, 0, TAU); g.stroke(); } // 탈출 지점
  for (const h of World.hazards) dot(h.x, h.y, h.kind === 'toxic' ? 'rgba(130,240,80,0.75)' : h.kind === 'mud' ? 'rgba(150,120,80,0.7)' : 'rgba(255,190,50,0.7)', 3); // v1.64 방사능 = 노랑
  for (const l of World.landmarks) dot(l.x, l.y, p.found.includes(l.id) ? '#ffd76a' : '#888', 5);
  if (ib) { // 내부: 입구(초록) · 안 연 보급 상자(노랑 · 큰 상자는 주황)
    if (Math.sin(G.time * 4) > -0.5) { g.strokeStyle = '#6ef082'; g.lineWidth = 1.2 * z; g.beginPath(); g.arc(ib.doorX / TILE, ib.doorY / TILE, 3.4 * z, 0, TAU); g.stroke(); }
    for (const c of ib.crates) if (G.time - c.openT > CRATE_RESTOCK) dot(c.x, c.y, c.big ? (ib.keyGot ? '#ff9a3a' : '#996a40') : (c.tier >= 2 ? '#ffd76a' : '#e0c070'), c.big ? 5 : 3);
    for (const e of G.enemies) if (e.instBld === ib && e.hp > 0) dot(e.x, e.y, '#d4f', 6); // 열쇠를 든 엘리트
  }
  for (const b of World.buildings) if (b.big && !b.inst && b.found) { g.strokeStyle = 'rgba(224,192,112,0.7)'; g.lineWidth = 1; g.strokeRect(b.x0, b.y0, b.x1 - b.x0 + 1, b.y1 - b.y0 + 1); } // v2.1.22 큰 건물 (노랑)
  for (const b of World.buildings) if (b.dg && !b.inst && b.found) { g.strokeStyle = `rgba(255,140,60,${0.55 + Math.sin(G.time * 4) * 0.25})`; g.lineWidth = 1; g.strokeRect(b.x0, b.y0, b.x1 - b.x0 + 1, b.y1 - b.y0 + 1); } // v2.0.78 위험 건물 표시
  const tg = Story.target(p); // 현재 목표 (깜빡임)
  if (tg && Math.sin(G.time * 6) > -0.3) { g.strokeStyle = '#ffd76a'; g.lineWidth = z; g.beginPath(); g.arc(tg.x / TILE, tg.y / TILE, 4.4 * z, 0, TAU); g.stroke(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  // v2.1.119 미니맵 밖의 탈출 지점 · 목표 · 시체 가방: 가장자리에 방향 표시 + 나는 조준 방향 화살촉
  const Q = mm.width / 200, C = mm.width / 2, edge = (o, c) => { const dx = ((o.x - p.x) - (o.y - p.y)) / TILE * k, dy = ((o.x - p.x) + (o.y - p.y)) / TILE * k / 2, M = C - 11 * Q, f = M / Math.max(Math.abs(dx), Math.abs(dy)); if (f >= 1) return; g.save(); g.translate(C + dx * f, C + dy * f); g.rotate(Math.atan2(dy, dx)); g.beginPath(); g.moveTo(7 * Q, 0); g.lineTo(-4 * Q, -6 * Q); g.lineTo(-4 * Q, 6 * Q); g.closePath(); g.strokeStyle = '#0c0b08'; g.lineWidth = 2.5 * Q; g.stroke(); g.fillStyle = c; g.fill(); g.restore(); };
  if (!ib) { for (const e of G.exits || []) edge(e, e.locked ? '#ffaa3c' : Settings.cb ? '#50c8ff' : '#6ef082'); if (G.grave) edge(G.grave, '#ff6a50'); if (tg) edge(tg, '#ffd76a'); }
  { const a = p.aim || 0; g.save(); g.translate(C, C); g.rotate(Math.atan2((Math.cos(a) + Math.sin(a)) / 2, Math.cos(a) - Math.sin(a))); g.beginPath(); g.moveTo(7.5 * Q, 0); g.lineTo(-5 * Q, -5 * Q); g.lineTo(-2.5 * Q, 0); g.lineTo(-5 * Q, 5 * Q); g.closePath(); g.strokeStyle = '#0c0b08'; g.lineWidth = 3 * Q; g.stroke(); g.fillStyle = '#f4efe0'; g.fill(); g.restore(); }
}

// v2.0.33 적 그림 고르기: 보스 전용 그림 > 지역 감염자 외형 > 기본 그림
function foeKey(e) {
  if (e.art && Sprites.get(e.art)) return e.art;
  if (e.type === 'zombie') { const v = ZONE_ZOMBIE[World.map]; if (v && Sprites.get(v)) return v; }
  return e.type;
}

// v2.1.19 날씨 · 공기 (86절): 검정 배경 그림을 밝게 겹치기(screen)로 화면 위에 흘려 보냄. 지역마다 다름 · 설정에서 끔 · 저사양(해상도 낮음)이면 하나만
const WX_IMG = {};
function wxImg(k) { let im = WX_IMG[k]; if (!im) { im = WX_IMG[k] = new Image(); im.onerror = () => { if (!im.fb) { im.fb = 1; im.src = 'assets/fx_' + k + '.png?v=' + (typeof GAME_VERSION !== 'undefined' ? GAME_VERSION.split(' ')[0] : ''); } }; im.src = 'assets/fx_' + k + '.webp?v=' + (typeof GAME_VERSION !== 'undefined' ? GAME_VERSION.split(' ')[0] : ''); } return im.complete && im.naturalWidth ? im : null; }
const WEATHER = { // 지도 → [종류, 세기, 흐르는 속도 x, y]
  myeongdong: [['dust', 0.55, -8, 6]], jongno: [['dust', 0.6, -10, 8]], yongsan: [['dust', 0.7, -14, 10]],
  yeouido: [['rain', 0.45, -90, 520], ['fog', 0.22, 6, 0]], gangnam: [['rain', 0.38, -80, 480]], jamsil: [['fog', 0.28, 8, 0], ['dust', 0.4, -6, 6]],
  hangang: [['fog', 0.4, 10, 0]], namdong: [['fog', 0.3, 7, 0], ['dust', 0.35, -8, 5]], chinatown: [['dust', 0.45, -8, 6]],
};
// v2.1.93 비네팅: 화면 크기마다 한 번 그려 둔 그림을 찍기만 함 (매 프레임 그라데이션을 만들지 않음) · 그래픽 가속이 없으면 생략
function drawVignette() {
  if (!G.running || softGpu()) return;
  const V = drawVignette, key = VW + 'x' + VH;
  if (V.key !== key) { V.key = key; const c = V.c || (V.c = document.createElement('canvas')); c.width = Math.ceil(VW / 2); c.height = Math.ceil(VH / 2);
    const g = c.getContext('2d'), gr = g.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.42, c.width / 2, c.height / 2, Math.hypot(c.width, c.height) * 0.55);
    gr.addColorStop(0, 'rgba(8,7,6,0)'); gr.addColorStop(0.6, 'rgba(8,7,6,0.16)'); gr.addColorStop(1, 'rgba(8,7,6,0.46)'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); }
  ctx.save(); Iso.reset && Iso.reset(); ctx.drawImage(V.c, 0, 0, VW, VH); ctx.restore();
}
function drawWeather() {
  if (typeof Settings !== 'undefined' && Settings.weather === false) return;
  if (!G.running || G.inside || !World.map || World.map === 'camp' || (World.def && (World.def.lab || World.def.tower))) return;
  let L = WEATHER[World.map]; if (!L) return;
  if (softGpu()) return; // v2.1.78 그래픽 가속이 없으면 날씨(화면 전체를 덮는 비 · 안개 · 먼지)는 생략 — 한 겹만으로도 측정 28 → 37fps 차이
  if (resLevel() >= 2) L = L.slice(0, 1);
  ctx.save(); Iso.reset && Iso.reset(); ctx.globalCompositeOperation = 'screen';
  for (const [k, a, vx, vy] of L) {
    const im = wxImg(k); if (!im) continue;
    const W = Math.max(VW, VH * 16 / 9) * (k === 'rain' ? 0.9 : 1.15), H = W * im.naturalHeight / im.naturalWidth, t = G.time;
    let ox = ((t * vx) % W + W) % W, oy = ((t * vy) % H + H) % H;
    ctx.globalAlpha = a * (k === 'fog' ? 0.85 + Math.sin(t * 0.3) * 0.15 : 1);
    for (let y = oy - H; y < VH; y += H) for (let x = ox - W; x < VW; x += W) ctx.drawImage(im, x, y, W, H);
  }
  ctx.restore();
}
