// v2.1.144 사건 현장 꾸미기 + 지역별 새 사건 6종
// 1) EvScene: 사건 둘레에 소품 · 바닥 자국을 묶음으로 놓음 (출격할 때마다 맵이 새로 만들어져서 치울 필요 없음)
// 2) NEW_EV: 명동 1 · 종로 1 · 용산 2 · 잠실 2 — 지역 이야기를 끝낸 뒤 새로 볼 것이 없던 구간을 채움 (봇 측정: 용산은 약 30분 동안 새로운 것 없음)
// 사건이 나오는 횟수와 장비 확률(45% 이하)은 예전과 같음

// 칸 단위 [그림, 오른쪽 아래로, 왼쪽 아래로, 옵션] · n 막는 칸 · s 막음 · fl 바닥 자국 · f 좌우 반전 · id 끝나면 바꿀 것
const EV_SCENE = {
  airdrop: [['rubble_b', -2, -1, { s: 1 }], ['cm_barrier', -1, -2, { s: 1, k: 1.5 }], ['cone', 1, -2], ['cone', 2, -1], ['dc_oil', 2, 1, { fl: 1 }]], // 누가 막아 둔 낙하 지점
  safe: [['handcart', -2, 0, { s: 1 }], ['cm_pallet', 0, -2, { s: 1, k: 2 }], ['fd_coins', 1, 0, { fl: 1 }], ['fd_receipt', 0, 1, { fl: 1 }], ['dc_oil', -1, 1, { fl: 1 }], ['sh_offdesk', -2, -2, { s: 1 }]],
  generator: [['barrel', -1, -1, { s: 1 }], ['tires', 1, -2, { s: 1 }], ['dc_oil', 0, 1, { fl: 1 }], ['cm_trafo', -2, 1, { s: 1 }]],
  nest: [['dc_moss', -1, 1, { fl: 1 }], ['dc_moss', 1, -1, { fl: 1 }], ['dc_ash', 1, 1, { fl: 1 }], ['cm_wheelchair', 3, 0], ['cm_stroller', -1, 3], ['debris', -3, -1], ['rubble_b', -3, -3, { s: 1 }]],
  u_myeongdong: [['subway', -2, -2, { n: 2, s: 1, must: 1 }], ['md_shutter', -0.35, -0.35, { id: 'gate', free: 1 }], ['md_bags', -1, 2, { s: 1 }], ['md2_cones', 2, 1], ['cart', 3, -1, { s: 1 }], ['fd_receipt', 1, 1, { fl: 1 }], ['dc_glass', 1, -1, { fl: 1 }]],
  u_jongno: [['fp_rd_lookout', -3, -3, { s: 1 }], ['fp_rd_barricade', -4, 1, { s: 1 }], ['fp_rd_barricade', 1, -4, { s: 1, f: 1 }], ['campfire', 2, 2, { fire: 1 }], ['in_chair', 3, 1], ['tires', -1, 4, { s: 1 }], ['dc_ash', 2, 2, { fl: 1 }], ['fd_glass', 0, 3, { fl: 1 }]],
  u_yongsan: [['container', -2, -2, { n: 2, s: 1, k: 1.3, must: 1 }], ['fp_mil_crates', 1, -2, { s: 1 }], ['sandbags', -2, 2, { s: 1 }], ['ys_wire', 3, -1], ['fp_mil_sentry', 3, 2, { s: 1 }], ['dc_oil', 1, 1, { fl: 1 }]],
  u_yeouido: [['cb_tank', -2, -1, { s: 1 }], ['lab_barrels', -1, -3, { s: 1 }], ['lab_hazmat', 1, -2, { s: 1 }], ['hg2_gantry', -3, 2, { s: 1 }], ['dc_drain', 1, 1, { fl: 1 }], ['dc_oil', -1, 1, { fl: 1 }]],
  u_gangnam: [['fp_bs_container', -3, -3, { n: 2, s: 1 }], ['lab_server', -1, -2, { s: 1 }], ['lab_server', 0, -2, { s: 1 }], ['fp_bs_cart', -2, 1, { s: 1 }], ['fp_bs_cases', 2, -2], ['ys_generator', 3, 1, { s: 1 }], ['fd_receipt', 1, 1, { fl: 1 }]],
  u_hangang: [['hg2_boat', -3, -3, { n: 3, s: 1, k: 1.7, must: 1 }], ['hg2_lifebuoy', 2, -2], ['hg_reeds', -3, 2], ['fd_umbrella', 1, 1, { fl: 1 }], ['dc_oil', 0, 1, { fl: 1 }], ['cm_crates', -1, 2, { s: 1 }]],
  u_jamsil: [['js_balloon', -1, -5, { s: 1 }], ['js_mascot', -5, -1, { s: 1 }], ['dc_moss', 0, 0, { fl: 1 }], ['dc_moss', 2, 1, { fl: 1 }], ['dc_ash', -1, 2, { fl: 1 }], ['cm_stroller', 4, -1], ['js_turnstile', -4, 2, { s: 1 }]],
  u_md_relief: [['tent_medic', -3, -3, { n: 2, s: 1, must: 1 }], ['ck_water', -3, 0, { s: 1 }], ['cf_cot', 0, -3, { s: 1 }], ['cone', 3, -2], ['cone', -2, 3], ['fd_receipt', 1, 1, { fl: 1 }], ['cm_wheelchair', 3, 2]],
  u_jn_runner: [['campfire', 2, 1, { fire: 1 }], ['dc_ash', 2, 1, { fl: 1 }], ['cm_tent', -2, -1, { s: 1 }], ['fp_rd_stall', -1, -3, { s: 1 }], ['in_chair', 3, 0], ['handcart', -2, 2, { s: 1 }]],
  u_ys_sleep: [['ys_camonet', -2, -2, { n: 2, s: 1, must: 1 }], ['ys_crates', 0, -2, { s: 1 }], ['ys_barrier', -4, 2, { s: 1 }], ['ys_barrier', 2, -4, { s: 1, f: 1 }], ['ys_generator', -4, -1, { s: 1 }], ['dc_oil', 1, 2, { fl: 1 }], ['dc_oil', 2, 0, { fl: 1 }]],
  u_ys_relay: [['ys_jeep', -3, 0, { n: 2, s: 1 }], ['ys_nest', 1, -4, { s: 1 }], ['cf_antenna', -1, -2, { s: 1 }], ['ys_generator', 0, 3, { s: 1 }], ['sandbags', 3, 1, { s: 1 }], ['dc_oil', -1, 1, { fl: 1 }]],
  u_js_trail: [['dc_moss', 0, 0, { fl: 1 }], ['fd_umbrella', 1, 0, { fl: 1 }], ['bag', -1, 0], ['fd_cups', 0, 1, { fl: 1 }]],
  lair: [['cm_tent', -2, -1, { s: 1 }], ['dc_moss', 0, 0, { fl: 1 }], ['dc_ash', 1, 1, { fl: 1 }], ['md_luggage', -1, -2, { s: 1 }], ['bag', 1, -1], ['cm_stroller', -2, 2], ['debris', 2, 1]],
  u_js_lure: [['fp_bs_cart', -2, 0], ['fp_bs_cases', 0, -2], ['lab_cage', -2, -3], /* 막지 않게: 소품 뒤의 적도 폭발에 맞도록 */ ['cone', 2, 1], ['cone', 1, 2], ['dc_oil', 1, 0, { fl: 1 }], ['dc_crack', 0, 1, { fl: 1 }]],
};
const EvScene = {
  OPEN: new Set([T.ROAD, T.WALK, T.GRASS, T.RUBBLE]), SOFT: new Set(['tree', 'paper', 'trash', 'cone', 'scooter']),
  // 이 자리에 놓을 수 있으면 칸 목록
  cells(s, q, mir) {
    const o = q[3] || {}, n = o.n || 1, tx = Math.floor(s.x / TILE) + Math.round(mir ? q[2] : q[1]), ty = Math.floor(s.y / TILE) + Math.round(mir ? q[1] : q[2]), out = [];
    for (let y = ty; y < ty + n; y++) for (let x = tx; x < tx + n; x++) { const t = World.tileAt(x, y); if (!this.OPEN.has(t) || SOLID.has(t) || World.buildingAt(x * TILE + 16, y * TILE + 16)) return null; out.push([x, y]); }
    if (o.fl || o.free) return out;
    const cx = (tx + n / 2) * TILE, cy = (ty + n / 2) * TILE, R = n > 2 ? 68 : n > 1 ? 52 : 34;
    if ((G.exits || []).some(e => Math.hypot(e.x - cx, e.y - cy) < 150) || Math.hypot(G.player.x - cx, G.player.y - cy) < 120) return null;
    if (Scavenge.list.some(c => Math.hypot(c.x - cx, c.y - cy) < R + 14)) return null;
    if (City.props.some(p => !p.flat && !p.evp && !this.SOFT.has(p.type) && Math.abs(p.x - cx) < R && Math.abs(p.y - cy) < R)) return null;
    return out;
  },
  // 자리 고르기: 몇 곳을 뽑아 소품이 가장 많이 들어가는 곳
  spot(minD, key) {
    const S = EV_SCENE[key]; if (!S || (World.def && World.def.lab)) return RaidEvents.spot(minD);
    let best = null, bn = -1;
    const sea = key === 'u_hangang', deep = c => { for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) if (World.tileAt(Math.floor(c.x / TILE) + x, Math.floor(c.y / TILE) + y) === T.DEEP) return true; return false; };
    for (let i = 0; i < (sea ? 90 : 24) && bn < S.length + (sea ? 2 : 0); i++) {
      const c = RaidEvents.spot(minD); if (!c) break;
      const hid = Math.min(6, Raid.startOcclusion(c) * 0.12); // 높은 건물 뒤는 덜 고름
      for (const mir of [false, true]) { const n = S.reduce((a, q) => a + (this.cells(c, q, mir) ? 1 : q[3] && q[3].must ? -9 : 0), 0) + Math.random() * 0.5 - hid - this.front(c) * 1.5 + (sea ? (deep(c) ? 3 : -3) : key === 'u_gangnam' && World.tileAt(Math.floor(c.x / TILE), Math.floor(c.y / TILE)) === T.ROAD ? -2 : 0); if (n > bn) { bn = n; best = { ...c, mir }; } }
    }
    return best;
  },
  // 화면 앞쪽(남동)에서 가리는 나무 · 가로등 · 신호등 수
  front(c) { let n = 0; for (const p of City.props) { const dx = (p.x - c.x) / TILE, dy = (p.y - c.y) / TILE; if (dx + dy > 0 && dx + dy < 8 && Math.abs(dx - dy) < 1.6 && (p.type === 'tree' || p.type === 'lamp' || p.type === 'signal' || p.key === 'floodlight')) n++; } return n; },
  place(s, key) {
    const S = EV_SCENE[key], refs = {}; if (!S || !s || (World.def && World.def.lab)) return refs;
    const W = World.W, put = [];
    for (const q of S) {
      const o = q[3] || {}, cs = this.cells(s, q, s.mir), n = o.n || 1; if (!cs || !(ART.props && ART.props[q[0]])) continue; /* 그림이 아직 덜 왔어도 자리는 잡아 둠 */
      if (NO_GORE && q[0] === 'dc_blood') continue;
      let x, y;
      if (o.free) { x = s.x + (s.mir ? q[2] : q[1]) * TILE; y = s.y + (s.mir ? q[1] : q[2]) * TILE; }
      else { const j = o.s ? 2 : 6; x = (cs[0][0] + n / 2) * TILE + rand(-j, j); y = (cs[0][1] + n / 2) * TILE + rand(-j, j); }
      const own = new Set(cs.map(c => c[1] * W + c[0]));
      if (put.some(i => own.has(i)) && !o.fl && !o.free) continue;
      if (!o.fl) { City.props = City.props.filter(p => p.evp || !this.SOFT.has(p.type) || !own.has(Math.floor(p.y / TILE) * W + Math.floor(p.x / TILE))); if (!o.free) put.push(...own); }
      const p = { type: o.fire ? 'campfire' : 'deco', key: q[0], x, y, flip: !!o.f !== !!s.mir, flat: !!o.fl, k: o.k ? o.k : q[0] === 'dc_oil' ? 0.55 : /^dc_/.test(q[0]) ? 0.8 : 1, noShadow: true, evp: true }; City.props.push(p); if (o.id) refs[o.id] = p;
      if (o.s) for (const i of own) if (!SOLID.has(World.tiles[i])) { City.groundOf.set(i, World.tiles[i]); World.tiles[i] = T.CAR; City.carSkip.add(i); City.busCells.add(i); }
    }
    return refs;
  },
  // 막힌 칸을 피해 떨굴 자리
  free(x, y, r = 26) { for (let i = 0; i < 14; i++) { const a = rand(0, TAU), d = r * (0.6 + i * 0.12), nx = x + Math.cos(a) * d, ny = y + Math.sin(a) * d; if (!World.circleBlocked(nx, ny, 9)) return { x: nx, y: ny }; } return { x: G.player.x, y: G.player.y }; },
};

// ---------- 어떤 사건이 나올지 ----------
const MAP_EVENT_POOL = { myeongdong: ['myeongdong', 'md_relief'], jongno: ['jongno', 'jn_runner'], yongsan: ['yongsan', 'ys_sleep', 'ys_relay'], jamsil: ['jamsil', 'js_trail', 'js_lure'] };
const EvPick = {
  // 이 지역 이야기를 끝냈고 아직 못 본 새 사건
  fresh(map) { const p = G.player, seen = p.evSeen || {}; return MAPS[map] && p.quest && p.quest.ch > (MAPS[map].chapter ?? 99) ? (MAP_EVENT_POOL[map] || []).filter(k => k !== map && !seen[k]) : []; },
  // 못 본 것이 있으면 이번 출격에 꼭 (대신 다른 사건 하나를 뺌 → 한 출격의 사건 수는 그대로)
  due(map) { return this.fresh(map).length > 0; },
  kind(map) {
    const p = G.player, f = this.fresh(map); if (f.length) return f[0];
    if (!(p.quest && p.quest.ch > (MAPS[map].chapter ?? 99))) return map; // 이야기 중에는 원래 사건만
    const L = MAP_EVENT_POOL[map] || [map], last = (p.evLast || {})[map], q = L.filter(k => k !== last); return pick(q.length ? q : L);
  },
  saw(map, k) { const p = G.player; (p.evSeen = p.evSeen || {})[k] = 1; (p.evLast = p.evLast || {})[map] = k; },
};

function wakeGuards(e) { for (const o of G.enemies) if (o.asleep && o.nap === e.nap) { o.asleep = false; o.state = 'chase'; o.heard = true; o.alertT = 0.9; } if (e.nap && !e.nap.woke) { e.nap.woke = true; log('경비 로봇이 깨어났다.', '#ff8a5a'); SFX.play('warn'); } }
// 유인기에 끌린 적: 플레이어보다 유인기 쪽으로
function lureMove(e, dt, d) {
  if (!((e.lureT || 0) > G.time) || !e.lure || d < 56) return false;
  const a = Math.atan2(e.lure.y - e.y, e.lure.x - e.x), L = Math.hypot(e.lure.x - e.x, e.lure.y - e.y); e.face = a; e.wandering = true;
  if (L > 46 + (e.r || 12)) tryMoveSmart(e, a, e.speed * 1.15 * dt); return true;
}

// ---------- 새 사건 ----------
// c: { s, lvl, bias, p, drop(x, y, kind, extra), base, done(e, 제목, 한 줄), gear(확률, 등급 보정, 최소 등급) }
const NEW_EV = {
  // 명동: 상자 셋 중 하나만
  md_relief(c) {
    const { s, lvl, base } = c, group = [], K = [['ammo', '탄약', 'in_crate', -1.6, 1.6], ['part', '부품', 'cm_crates', 0, 0], ['med', '약', 'labcase', 1.6, -1.6]];
    for (const [k, nm, art, dx, dy] of K) {
      const at = EvScene.free(s.x + dx * TILE, s.y + dy * TILE, 4);
      const e = { ...base, ...at, art, nm, group, hint: `[E] ${nm} 상자 열기 (2초)`, dur: 2, main: k === 'part', draw: drawReliefBox,
        onFinish: e => {
          for (const o of group) o.done = true; e.opened = true; SFX.play('beep'); SFX.play('open');
          if (k === 'ammo') for (let i = 0; i < 3; i++) c.drop(e.x, e.y, 'ammo', { amount: 60 }); else if (k === 'part') Workshop.gain(4, 1, '구호소'); else c.drop(e.x, e.y, 'item', { item: makeConsumable('medkit', 1) });
          c.drop(e.x, e.y, 'credits', { amount: lvl * 50 }); c.gear(e, 0.4, 1.0, 1);
          RaidEvents.squad(s.x, s.y, 4, { r0: 320, r1: 440, chase: true }); log('잠금 경보. 감염자가 온다. 나머지 상자는 잠겼다.', '#ff8a5a');
          c.done(e, '구호소 물자', `${nm} 상자를 골랐다`);
        } };
      if (!e.main) { e.track = () => null; e.mini = null; } else e.track = () => '구호소 물자: 셋 중 하나만 열린다';
      group.push(e);
    }
    for (const e of group) if (!e.main) RaidEvents.list.push(e);
    return group.find(e => e.main);
  },
  // 종로: 들키면 달아나는 짐꾼
  jn_runner(c) {
    const { s, lvl, base, p } = c, at = EvScene.free(s.x, s.y, 20), r = makeEnemy('raider', at.x, at.y, lvl); r.bossName = '약탈자 짐꾼'; r.evGuard = true; r.hp = r.maxHp = Math.round(r.maxHp * 2.4); r.wandering = false; G.enemies.push(r);
    for (let i = 0; i < 2; i++) { const fx = City.props.find(q => q.type === 'campfire' && q.evp && Math.hypot(q.x - s.x, q.y - s.y) < 140); let g = EvScene.free(s.x, s.y, 60); for (let k = 0; k < 12 && fx && Math.hypot(g.x - fx.x, g.y - fx.y) < 44; k++) g = EvScene.free(s.x, s.y, 64); const m = makeEnemy(i ? 'hunter' : 'raider', g.x, g.y, lvl); m.evGuard = true; G.enemies.push(m); }
    const e = { ...base, open: true, carrier: r, state: 'idle', t: 45, drop: 2.5, spilt: 0, draw: drawRunner, track: e => e.state === 'run' ? `짐꾼이 달아난다: ${Math.max(0, Math.ceil(e.t))}초` : '약탈자 짐꾼 (미니맵 주황 표시)' };
    r.ctl = (o, dt, d) => {
      if (e.state === 'idle') { if (o.hp < o.maxHp || o.heard || (d < 300 && World.lineOfSight(o, p))) { e.state = 'run'; o.alertT = 0.9; barkText(o.x, o.y - 50, '튀어!', '#ffb060'); log('짐꾼이 짐을 메고 달아난다. 놓치면 끝이다.', '#ff9a3a'); SFX.play('shout'); for (const g of G.enemies) if (g.evGuard && dist(g, o) < 260) { g.state = 'chase'; g.heard = true; } } else { o.wandering = false; return true; } }
      // 플레이어에게서 먼 길로 (길찾기 지도의 거꾸로)
      if ((o.fleeT = (o.fleeT || 0) - dt) <= 0) { o.fleeT = 0.22; const W = World.W, tx = Math.floor(o.x / TILE), ty = Math.floor(o.y / TILE), D = Nav.dist, away = Math.atan2(o.y - p.y, o.x - p.x); let bs = -1e9, ba = away;
        for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, dx = Math.round(Math.cos(a)), dy = Math.round(Math.sin(a)); let sc = 0; for (let k = 1; k <= 3; k++) { const x = tx + dx * k, y = ty + dy * k; if (x < 2 || y < 2 || x >= W - 2 || y >= World.H - 2 || SOLID.has(World.tileAt(x, y)) || World.tileAt(x, y) === T.DEEP) { sc -= 40; break; } const v = D ? D[y * W + x] : -1; sc += v >= 0 ? v : 30; } sc += Math.cos(a - away) * 6 + Math.cos(a - (o.fleeA ?? a)) * 3; if (sc > bs) { bs = sc; ba = Math.atan2(dy, dx); } }
        o.fleeA = ba; }
      o.face = o.fleeA; o.wandering = true; tryMoveSmart(o, o.fleeA, PlayerStats.speed(p) * (e.t <= 0 ? 1.3 : d > 380 ? 0.55 : d > 200 ? 0.78 : 0.86) * dt);
      return true;
    };
    e.tick = (e, dt) => {
      if (e.done) return; e.x = r.x; e.y = r.y;
      if (r.hp > 0 && !G.enemies.includes(r)) { e.done = e.failed = true; return; } // 어설트가 근처 적을 치웠을 때
      if (r.hp <= 0) { c.drop(r.x, r.y, 'credits', { amount: Math.max(lvl * 20, lvl * 70 - e.spilt) }); // 흘린 만큼 빼서 합계는 옛 검문소와 같게
        c.drop(r.x, r.y, 'ammo', { amount: 90 }); Workshop.gain(2, 1, '짐꾼'); c.gear(e, 0.45, 1.3, 2); c.done(e, '짐꾼 처치', '크레딧 · 탄약 · 부품 (장비는 운)'); return; }
      if (e.state !== 'run') return;
      if (e.t > 0 && (e.drop -= dt) <= 0) { e.drop = 3; e.spilt += lvl * 3; G.drops.push({ x: r.x, y: r.y, kind: 'credits', t: 0, amount: lvl * 3 }); }
      if ((e.t -= dt) <= 0 && (dist(r, p) > 420 || e.t < -10)) { e.done = e.failed = true; r.hp = 0; r.gone = true; UI.toast('짐꾼을 놓쳤다', '흘린 돈만 남았다'); }
    };
    return e;
  },
  // 용산: 총소리를 내면 깨는 경비 로봇
  ys_sleep(c) {
    const { s, lvl, base } = c, nap = { woke: false }, bots = [];
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5, at = EvScene.free(s.x + Math.cos(a) * 84, s.y + Math.sin(a) * 84, 6), b = makeEnemy('walker', at.x, at.y, lvl); b.asleep = true; b.nap = nap; b.evGuard = true; b.face = a; G.enemies.push(b); bots.push(b); }
    return { ...base, bots, nap, art: 'crates', hint: '[E] 보급 상자 열기 (4초 · 조용함)', dur: 4, draw: drawEvMain,
      onStart: e => { if (nap.woke && bots.some(b => b.hp > 0 && dist(b, e) < 420)) { log('깨어난 로봇부터 처리해야 한다.', '#aaa'); SFX.play('empty'); return false; } return true; },
      onFinish: e => { const quiet = !nap.woke; for (let i = 0; i < 2; i++) c.drop(e.x, e.y, 'ammo', { amount: 80 }); Workshop.gain(1, quiet ? 2 : 0, quiet ? '들키지 않음' : '보급 상자'); c.gear(e, 0.45, 1.3, 2); c.done(e, '보급 상자', quiet ? '로봇을 깨우지 않았다 · 전자 부품 추가' : '탄약 · 부품 (장비는 운)'); },
      track: () => nap.woke ? '경비 로봇이 깨어났다' : '잠든 경비 로봇: 총을 쏘지 말 것' };
  },
  // 용산: 켜고 자리 지키기
  ys_relay(c) {
    const { lvl, base, p } = c, R = 130, HOLD = 25;
    const e = { ...base, art: 'ys_radio', state: 'off', t: HOLD, wave: 0, hint: '[E] 중계기 켜기 (2초)', dur: 2, draw: drawEvMain,
      onFinish: e => { e.state = 'hold'; e.hint = null; log('중계기 켜짐. 25초 동안 떠나지 말 것.', '#7fd8ff'); SFX.play('beep'); },
      tick: (e, dt) => {
        if (e.done || e.state !== 'hold') return;
        const near = dist(p, e) < R && !p.dead; e.near = near; if (near) e.t -= dt;
        if (near && (e.bp = (e.bp || 0) - dt) <= 0) { e.bp = 1.6; SFX.play('beep', 0.5); }
        if (e.wave < 3 && e.t <= [25, 17, 9][e.wave]) { const n = 2 + (e.wave > 1 ? 1 : 0); for (let i = 0; i < n; i++) for (let k = 0; k < 8; k++) { const a = rand(0, TAU), x = e.x + Math.cos(a) * 400, y = e.y + Math.sin(a) * 400; if (World.solidAt(x, y) || !World.groundOk(x, y)) continue; const m = makeEnemy(e.wave === 1 ? 'walker' : 'drone', x, y, Math.max(1, lvl - 1)); if (!m.def.flying && World.circleBlocked(x, y, 16)) continue; m.evGuard = true; m.state = 'chase'; m.heard = true; G.enemies.push(m); break; } e.wave++; }
        if (e.t <= 0) { const L = Scavenge.list.filter(q => !q.looted).sort((a, b) => dist(a, e) - dist(b, e)).slice(0, 5); for (const q of L) q.marked = true; Workshop.gain(1, 1, '중계기'); c.gear(e, 0.45, 1.3, 2); c.done(e, '중계기 복구', `뒤질 곳 ${L.length}군데 표시 (미니맵 노란 점)`); }
      },
      floor: e => { if (e.state === 'hold' && !e.done) groundGlow(Iso.sx(e.x, e.y), Iso.sy(e.x, e.y), R * 1.25, e.near ? '#7fb8d8' : '#b88a5a', 0.3); },
      track: e => e.state === 'hold' ? `중계기: ${Math.ceil(e.t)}초${e.near ? '' : ' · 자리를 떠났다'}` : '군용 중계기 (미니맵 주황 표시)' };
    return e;
  },
  // 잠실: 발자국 따라가기
  js_trail(c) {
    const { s, lvl, base, p } = c; let pts = [], mir = false;
    for (let t = 0; t < 12 && pts.length < 5; t++) { // 은신처 자리가 건물에 가리지 않고 소품이 다섯 개 이상 들어갈 때까지
    pts = [{ x: s.x, y: s.y }]; let a = Math.atan2(World.H * TILE / 2 - s.y, World.W * TILE / 2 - s.x) + rand(-0.8, 0.8) * (1 + t * 0.25);
    for (let i = 0; i < 6; i++) { const q = pts[pts.length - 1]; let ok = null; for (let k = 0; k < 40 && !ok; k++) { const aa = a + rand(-0.5, 0.5) * (1 + k * 0.12), r = rand(150, 200), n = { x: q.x + Math.cos(aa) * r, y: q.y + Math.sin(aa) * r }; if (World.circleBlocked(n.x, n.y, 18) || World.buildingAt(n.x, n.y) || !World.groundOk(n.x, n.y) || !World.lineOfSight(q, n) || (G.exits || []).some(e => dist(e, n) < 260)) continue; ok = n; a = aa; } if (!ok) break; pts.push(ok); }
      while (pts.length >= 5) { const q = pts[pts.length - 1], fit = m => EV_SCENE.lair.filter(k => EvScene.cells(q, k, m)).length, A = fit(false), B = fit(true); if (Raid.startOcclusion(q) === 0 && Math.max(A, B) >= 5) { mir = B > A; break; } pts.pop(); }
    }
    if (pts.length < 5) return null;
    const end = pts[pts.length - 1]; EvScene.place({ ...end, mir }, 'lair');
    return { ...base, pts, i: 1, state: 'track', draw: drawTrailTag,
      tick: (e, dt) => {
        if (e.done) return; const q = e.pts[e.i];
        if (e.state === 'track') { const d = dist(p, e.pts[e.i - 1]); if (d < 110 || dist(p, q) < 110) { if (e.i < e.pts.length - 1) { e.i++; SFX.play('ui', 0.6); } else if (dist(p, end) < 230) { e.state = 'lair';
          const h = EvScene.free(end.x + (end.x - p.x) * 0.5, end.y + (end.y - p.y) * 0.5, 30), m = makeEnemy('stalker', h.x, h.y, lvl); Monsters.makeElite(m, Monsters.rollAffix('stalker')); m.bossName = '발자국 주인'; m.evGuard = true; m.hp = m.maxHp = Math.round(m.maxHp * 1.3); m.state = 'chase'; m.heard = true; G.enemies.push(m); e.foe = m;
          for (let k = 0; k < 2; k++) { const g = EvScene.free(end.x, end.y, 90), z = makeEnemy('pouncer', g.x, g.y, Math.max(1, lvl - 2)); z.evGuard = true; z.state = 'chase'; z.heard = true; G.enemies.push(z); } log('발자국이 끊겼다. 뒤에 있다.', '#ff8a5a'); SFX.play('growl'); } } const g = e.pts[Math.min(e.i, e.pts.length - 1)]; e.x = g.x; e.y = g.y; }
        else if (e.foe.hp > 0 && !G.enemies.includes(e.foe)) e.done = e.failed = true;
        else if (e.foe.hp <= 0) { c.drop(e.foe.x, e.foe.y, 'credits', { amount: lvl * 60 }); Workshop.gain(2, 1, '은신처'); e.x = e.foe.x; e.y = e.foe.y; c.gear(e, 0.45, 1.3, 2); c.done(e, '은신처 정리', '크레딧 · 부품 (장비는 운)'); }
      },
      floor: drawTrail,
      track: e => e.state === 'track' ? `발자국 따라가기 ${e.i} / ${e.pts.length - 1}` : '발자국 주인 처치' };
  },
  // 잠실: 몰아 놓고 터뜨리기
  js_lure(c) {
    const { lvl, base, p } = c;
    return { ...base, art: 'cm_trafo', state: 'off', t: 12, hint: '[E] 유인기 켜기 (3초)', dur: 3, draw: drawEvMain,
      onFinish: e => { e.state = 'count'; e.hint = null; RaidEvents.squad(e.x, e.y, 6, { r0: 420, r1: 620, chase: true }); log('유인기 작동. 12초 뒤 터진다. 물러설 것.', '#ff8a5a'); SFX.play('warn'); },
      tick: (e, dt) => {
        if (e.done || e.state !== 'count') return; e.t -= dt;
        if ((e.sc = (e.sc || 0) - dt) <= 0) { e.sc = 0.4; for (const o of G.enemies) if (o.hp > 0 && !o.def.boss && !o.elite && !o.fieldBoss && !o.nest && !o.bossName && FACTION[o.type] === 'infected' && dist(o, e) < 900) { o.lure = e; o.lureT = G.time + 0.9; } }
        if ((e.bp = (e.bp || 0) - dt) <= 0) { e.bp = Math.max(0.18, e.t / 12); SFX.play('beep', 0.7); }
        if (e.t > 0) return;
        const R = 190, before = G.enemies.filter(o => o.hp > 0 && dist(o, e) < R + o.r); explode(e.x, e.y, Math.round(makeEnemy('brute', e.x, e.y, lvl).maxHp * 1.1), R, { knock: 60, stagger: 0.6 });
        if (dist(p, e) < 140 && !p.dead) damagePlayer(PlayerStats.maxHp(p) * 0.3, e.x, e.y);
        const n = before.filter(o => o.hp <= 0).length; c.drop(e.x, e.y, 'credits', { amount: lvl * 45 }); Workshop.gain(1, 2, '유인기'); if (n >= 4) c.gear(e, 0.45, 1.3, 2);
        c.done(e, '유인기 폭발', `${n}마리 처치${n >= 4 ? '' : ' · 4마리 이상 모으면 장비가 나올 수 있다'}`);
      },
      floor: e => { if (e.state === 'count' && !e.done) groundGlow(Iso.sx(e.x, e.y), Iso.sy(e.x, e.y), 200, '#c8693a', 0.18 + 0.14 * (1 - e.t / 12) + Math.sin(G.time * (6 + (12 - e.t))) * 0.05); },
      track: e => e.state === 'count' ? `유인기: ${Math.ceil(e.t)}초 뒤 폭발` : '블랙선 유인기 (미니맵 주황 표시)' };
  },
};

// ---------- 그리기 ----------
const EV_FONT = 'bold 11px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
function evSeen(sx, sy) { return sx > -90 && sx < VW + 90 && sy > -170 && sy < VH + 90; }
function drawEvMain(e) {
  const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y); if (!evSeen(sx, sy)) return;
  if (e.kind === 'u_js_lure' && e.done) return;
  drawSoftShadow(sx, sy, 15, 0.4); const on = e.state === 'hold' || e.state === 'count', j = on ? Math.sin(G.time * 38) * 0.5 : 0;
  drawPropArt(e.done && e.art === 'crates' ? 'in_crate_open' : e.art, sx + j, sy, !!e.mir);
  if (e.done) return;
  if (Settings.light) addLight(sx, sy - 18, on ? 120 : 80, on ? 0.75 : 0.5, e.state === 'hold' ? 'rgba(127,184,216,A)' : 'rgba(255,154,58,A)');
  nameTag(sx, sy - 56, on ? `${Math.max(0, Math.ceil(e.t))}초` : e.name, on ? '#e8dcc0' : '#ff9a3a', EV_FONT);
}
function drawReliefBox(e) {
  const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y); if (!evSeen(sx, sy)) return;
  drawSoftShadow(sx, sy, 12, 0.38); if (e.done && !e.opened) ctx.globalAlpha = 0.75; drawPropArt(e.opened ? 'in_crate_open' : e.art, sx, sy, !!e.mir, e.art === 'cm_crates' && !e.opened ? 1.1 : 0.95); ctx.globalAlpha = 1;
  if (!e.done) nameTag(sx, sy - 30, e.nm, '#ffd9a0', EV_FONT);
}
function drawRunner(e) { // 어깨에 멘 짐
  const r = e.carrier; if (e.done || r.hp <= 0) return; const sx = Iso.sx(r.x, r.y), sy = Iso.sy(r.x, r.y); if (!evSeen(sx, sy)) return;
  const d = Iso.dir(r.face || 0), b = e.state === 'run' ? Math.abs(Math.sin(G.time * 11)) * 2 : 0; drawPropArt('bag', sx - Math.sign(d.x || 1) * 9, sy - 17 - b, d.x < 0, 0.9);
}
function drawTrail(e) {
  const n = e.state === 'track' ? e.i : e.pts.length - 1, fade = e.done ? 0.35 : 1;
  for (let i = 0; i < n; i++) { const a = e.pts[i], b = e.pts[i + 1], rot = Math.atan2(b.y - a.y, b.x - a.x); const side = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2; for (const t of [0.08, 0.24, 0.4, 0.56, 0.72, 0.88]) { const w = (Math.round(t * 100) / 16 | 0) % 2 ? 5 : -5, x = a.x + (b.x - a.x) * t + Math.cos(side) * w, y = a.y + (b.y - a.y) * t + Math.sin(side) * w; if (!evSeen(Iso.sx(x, y), Iso.sy(x, y))) continue; ctx.save(); ctx.globalAlpha = fade * (i === n - 1 ? 1 : 0.7); if ('filter' in ctx) ctx.filter = 'brightness(1.25)'; drawFloorDecal({ key: 'fd_track', x, y, rot, k: 1.3 }); ctx.restore(); } }
}
function drawTrailTag(e) { if (e.done || e.state !== 'track') return; const q = e.pts[e.i], sx = Iso.sx(q.x, q.y), sy = Iso.sy(q.x, q.y); if (!evSeen(sx, sy)) return; if (Settings.light) addLight(sx, sy, 60, 0.4, 'rgba(255,190,120,A)'); if (e.i === 1) nameTag(sx, sy - 26, '발자국', '#ffb884', EV_FONT); }
