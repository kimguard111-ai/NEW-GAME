// 건물 내부 (v0.13): 들어가면 지붕·벽이 잘려 보이고, 실내 적과 보급 상자가 있음
// 모든 건물이 아니라 큰 단독 건물 일부(상가)만 입장 가능 — 출입문 위 간판으로 구분

const CRATE_RESTOCK = 600; // 상자 재보급 (초)
const SHOP_RESPAWN = 300;  // (v1.16부터 쓰지 않음: 실내 적은 출격당 한 번)

const Interiors = {
  // 플레이어가 지금 들어가 있는 건물 (실내 바닥·출입문 위)
  update() {
    const p = G.player, b = World.buildingAt(p.x, p.y);
    const prev = G.inside;
    G.inside = b && !p.dead ? b : null;
    if (G.inside && G.inside !== prev) this.enter(G.inside);
  },

  enter(b) {
    const p = G.player, z = World.zoneIndex(b.cx, b.cy), zone = ZONES[z];
    const ready = b.crates.filter(c => G.time - c.openT > CRATE_RESTOCK).length;
    if (!b.spawned && zone.spawns.length) { // 실내 적 (출입문에서 먼 곳) · v1.16 출격당 한 번 (재등장 없음)
      b.spawned = true; b.spawnT = G.time;
      const jn = World.zoneIndex() === 2 ? 2 : 0, n = b.inst && b.dg ? 19 + Math.floor(Math.random() * 4) : b.inst ? 7 + jn + Math.floor(Math.random() * 4) : b.dg ? 9 + jn + Math.floor(Math.random() * 3) : 4 + jn + Math.floor(Math.random() * 3); // v2.1.104 들어가는 가게 · 건물 적 늘림: 가게 2~4 → 4~6 · 큰 건물 5~8 → 7~10 · 위험 7~9 → 9~11 (종로 +2) // v2.0.78 던전 건물은 적이 많음 · v2.1.22 위험 건물 14~17 → 19~22 · 큰 건물(일반) 5~8
      for (let i = 0, tries = 0; i < n && tries < (b.inst ? 300 : b.dg ? 160 : 40); tries++) {
        const tx = b.x0 + 1 + Math.floor(Math.random() * (b.x1 - b.x0 - 1)), ty = b.y0 + 1 + Math.floor(Math.random() * (b.y1 - b.y0 - 1));
        const x = tx * TILE + 16, y = ty * TILE + 16;
        if (World.tileAt(tx, ty) !== T.FLOOR || Math.hypot(x - p.x, y - p.y) < 200) continue;
        const type = weighted(zone.spawns.filter(s => s[0] !== 'drone')) || 'zombie';
        const lvl = zone.lvl[0] + Math.floor(Math.random() * (zone.lvl[1] - zone.lvl[0] + 1)) + (b.inst && b.dg ? 2 : b.dg ? 2 : 1); // v2.1.22 위험 건물 내부 Lv+2 · v2.1.104 모든 건물 안 Lv+1 · 위험 건물 Lv+2
        const e = makeEnemy(type, x, y, lvl);
        if (World.circleBlocked(x, y, e.r)) continue;
        if (!b.dg && !b.inst && i === 0 && Math.random() < (jn ? 0.5 : 0.25)) Monsters.makeElite(e, Monsters.rollAffix(type)); // v2.1.104 가게에도 가끔 엘리트 (종로 50%)
        G.enemies.push(e); i++;
      }
    }
    if (b.inst && b.dg && !b.guardsMade) { // v2.1.22 위험 건물: 돌아다니는 엘리트 2마리 더 (안쪽 절반에서)
      b.guardsMade = true; let made = 0;
      for (let tries = 0; tries < 200 && made < 2; tries++) {
        const tx = b.x0 + 1 + Math.floor(Math.random() * (b.x1 - b.x0 - 1)), ty = b.y0 + 1 + Math.floor(Math.random() * (b.y1 - b.y0 - 1)), x = tx * TILE + 16, y = ty * TILE + 16;
        if (World.tileAt(tx, ty) !== T.FLOOR || Math.hypot(x - b.doorX, y - b.doorY) < 10 * TILE) continue;
        const type = weighted(zone.spawns.filter(s => s[0] !== 'drone')) || 'zombie', e = makeEnemy(type, x, y, zone.lvl[1] + 1);
        if (World.circleBlocked(x, y, e.r)) continue;
        Monsters.makeElite(e, Monsters.rollAffix(type)); G.enemies.push(e); made++;
      }
    }
    if (b.inst && b.keyAt && !b.eliteMade) { // v2.0.82 가장 안쪽에 열쇠를 가진 엘리트 (잡아야 큰 상자가 열림)
      b.eliteMade = true;
      for (let tries = 0; tries < 40; tries++) {
        const x = b.keyAt.x + rand(-90, 90), y = b.keyAt.y + rand(-90, 90), tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
        if (World.tileAt(tx, ty) !== T.FLOOR || World.bid[ty * World.W + tx] !== b.id) continue;
        const type = weighted(zone.spawns.filter(s => s[0] !== 'drone')) || 'zombie', lvl = zone.lvl[1] + 2, e = makeEnemy(type, x, y, lvl);
        if (World.circleBlocked(x, y, e.r)) continue;
        Monsters.makeElite(e, Monsters.rollAffix(type)); e.keyCarrier = true; e.evGuard = true; e.instBld = b; G.enemies.push(e); break;
      }
    }
    if (b.dg && !b.dgSeen) { b.dgSeen = true; UI.toast(`위험 건물 · ${b.name}`, b.inst ? '엘리트 셋 · 가장 안쪽 엘리트가 열쇠를 가졌다 · 안쪽 방일수록 좋은 상자' : '적이 많다 · 가장 안쪽 방에 큰 보급 상자'); }
    log(`${ICON('door')} ${b.name}${b.dg ? ' (위험 건물)' : ''} 안으로 들어왔다.${ready ? ` 보급 상자 ${ready}개` : ''}`, '#c9b27a');
  },

  // 같은 공간(같은 건물 안 / 둘 다 바깥)에 있는지 — 다르면 적이 쫓아오지 않음
  sameSpace(e) {
    const b = World.buildingAt(e.x, e.y);
    return (b || null) === (G.inside || null);
  },

  // v2.0.79 위험 건물 입장/퇴장 ([E]) — 별도 내부는 맵 아래쪽에 이어 붙인 구역 (바깥 상태는 그대로 두고 위치만 옮김)
  gate() {
    const p = G.player; if (p.dead || !Raid.inRaid()) return null;
    if (G.inside) return G.inside.inst && Math.hypot(p.x - G.inside.doorX, p.y - G.inside.doorY) < 80 ? { out: true, b: G.inside } : null;
    for (const b of World.buildings) if (b.sealed && Math.hypot(p.x - b.outX, p.y - b.outY) < 64) return { b };
    return null;
  },
  hint(g) { return g.out ? '밖으로 나가기' : g.b.dg ? '위험 건물 입장 (매우 위험 · 큰 보상)' : `${g.b.name} 들어가기`; },
  useGate(g) {
    const p = G.player;
    if (g.out) { const o = g.b.ret; p.x = o.outX; p.y = o.outY; log(`${ICON('door')} ${o.name}에서 나왔다.`, '#c9b27a'); }
    else {
      const o = g.b; if (!o.inst) o.inst = this.build(o); if (!o.inst) return;
      const ib = o.inst, [d0] = ib.door;
      p.x = ib.south ? (d0[0] + 1) * TILE : (ib.x1 - 1) * TILE + 16; p.y = ib.south ? (ib.y1 - 1) * TILE + 16 : (d0[1] + 1) * TILE;
    }
    if (G.comp && G.comp.state !== 'gone' && G.comp.state !== 'down') { G.comp.x = p.x + 30; G.comp.y = p.y + 20; }
    G.fade = { t: 0, life: g.b.dg || (g.b.ret && g.b.ret.dg) ? 0.9 : 0.5, text: g.out ? '' : `${g.b.name}${g.b.dg ? ' · 위험 건물' : ''}`, sub: g.out ? '' : g.b.dg ? '엘리트 셋 · 가장 안쪽에 잠긴 큰 보급 상자' : '' };
    this.update();
  },
  // 별도 내부 구역: 맵 아래에 행을 이어 붙여(배열 확장) 넓은 상가를 하나 만듦 — 문 밖은 막힌 벽
  build(ob) {
    const sz = !ob.dg && BIG_SIZE[ob.name], W = World.W, IW = sz ? sz[0] : 30, IH = sz ? sz[1] : 24, PAD = 2, rows = IH + 2 * PAD + 4, y0r = World.H, nH = y0r + rows; // v2.1.22 큰 건물은 종류별 크기
    if (W < IW + 8) return null;
    const grow = (A, fill) => { const n = new A.constructor(W * nH); if (fill !== undefined) n.fill(fill); n.set(A); return n; };
    World.tiles = grow(World.tiles, T.BUILDING); World.shade = grow(World.shade); World.height = grow(World.height); World.bid = grow(World.bid, -1);
    World.H = nH; World.tiles.fill(T.BUILDING, W * y0r); World.height.fill(60, W * y0r);
    if (typeof GroundCache !== 'undefined') GroundCache.clear(); // v2.1.83 맵 아래에 행을 붙이면, 전에 「맵 밖(검정)」으로 그려 둔 바닥 조각을 다시 그림 (위험 건물에 들어가면 바닥 절반이 검게 잘리던 것)
    const x0 = 4, x1 = x0 + IW - 1, by0 = y0r + PAD + 2, by1 = by0 + IH - 1;
    for (let y = by0 - PAD; y <= by1 + PAD; y++) for (let x = x0 - PAD; x <= x1 + PAD; x++) World.tiles[y * W + x] = T.RUBBLE;
    const rng = mulberry32(ob.id * 977 + 13 + W);
    const n0 = World.buildings.length;
    World.makeShop(x0, by0, x1, by1, ob.id * 0.37 % 1, rng, { name: ob.name, inst: true, calm: !ob.dg });
    for (let y = by0 - PAD; y <= by1 + PAD; y++) for (let x = x0 - PAD; x <= x1 + PAD; x++) { const i = y * W + x; if (World.bid[i] < 0) { World.tiles[i] = T.BUILDING; World.height[i] = 60; } } // 바깥 한 바퀴는 벽
    const ib = World.buildings[n0]; if (!ib || World.buildings.length === n0) return null;
    ib.inst = true; ib.dg = !!ob.dg; ib.ret = ob;
    if (!ob.dg) { // v2.1.22 큰 건물(일반): 상자 4~5개 (안쪽일수록 좋음) · 열쇠 · 잠긴 큰 상자 없음
      const dist = new Map(), q = [[ib.door[0][0] + (ib.south ? 0 : -1), ib.door[0][1] + (ib.south ? -1 : 0)]]; dist.set(q[0][1] * W + q[0][0], 0);
      for (let qi = 0; qi < q.length; qi++) { const [cx, cy] = q[qi], d = dist.get(cy * W + cx); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + ax, ny = cy + ay, k = ny * W + nx; if (dist.has(k) || World.bid[k] !== ib.id || World.tiles[k] !== T.FLOOR) continue; dist.set(k, d + 1); q.push([nx, ny]); } }
      const maxD = Math.max(1, ...dist.values()), cand = [...dist.entries()].filter(([k, d]) => d >= 5 && !World.part.has(k) && !(ib.hall && ib.hall.has(k))).sort(() => rng() - 0.5), crates = [], want = 4 + (rng() < 0.5 ? 1 : 0);
      for (const [k, d] of cand) { const x = k % W, y = Math.floor(k / W); if (crates.length >= want) break; if (crates.some(c => Math.abs(c.tx - x) + Math.abs(c.ty - y) < 6)) continue; crates.push({ tx: x, ty: y, x: x * TILE + 16, y: y * TILE + 16, openT: -1e9, tier: d / maxD < 0.6 ? 0 : 1 }); }
      ib.crates = crates; return ib;
    }
    // v2.0.82 출입문에서의 걸음 수(깊이)로 보급 상자 배치 · 안쪽일수록 좋은 보상(tier 0~2) · 가장 먼 곳 큰 상자는 잠금 (안쪽 엘리트의 열쇠)
    const dist = new Map(), q = [[ib.door[0][0] + (ib.south ? 0 : -1), ib.door[0][1] + (ib.south ? -1 : 0)]]; dist.set(q[0][1] * W + q[0][0], 0);
    for (let qi = 0; qi < q.length; qi++) { const [cx, cy] = q[qi], d = dist.get(cy * W + cx); for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + ax, ny = cy + ay, k = ny * W + nx; if (dist.has(k) || World.bid[k] !== ib.id || World.tiles[k] !== T.FLOOR) continue; dist.set(k, d + 1); q.push([nx, ny]); } }
    const maxD = Math.max(1, ...dist.values()), cand = [...dist.entries()].filter(([k, d]) => d >= 5 && !World.part.has(k) && !(ib.hall && ib.hall.has(k))).sort(() => rng() - 0.5), crates = [];
    for (const [k, d] of cand) { const x = k % W, y = Math.floor(k / W); if (crates.length >= 8) break; if (crates.some(c => Math.abs(c.tx - x) + Math.abs(c.ty - y) < 7)) continue; crates.push({ tx: x, ty: y, x: x * TILE + 16, y: y * TILE + 16, openT: -1e9, tier: d / maxD < 0.45 ? 0 : d / maxD < 0.8 ? 1 : 2 }); }
    let far = null, fd = -1; for (const [k, d] of dist) if (d > fd && World.tiles[k] === T.FLOOR) { fd = d; far = k; }
    if (far !== null) { const x = far % W, y = Math.floor(far / W); for (let i = crates.length - 1; i >= 0; i--) if (Math.abs(crates[i].tx - x) + Math.abs(crates[i].ty - y) < 4) crates.splice(i, 1); crates.push({ tx: x, ty: y, x: x * TILE + 16, y: y * TILE + 16, openT: -1e9, big: true, locked: true, tier: 3 }); ib.keyAt = { x: x * TILE + 16, y: y * TILE + 16 }; }
    ib.crates = crates;
    return ib;
  },

  onKeyKill(e) {
    const b = e.instBld; if (!b || b.keyGot) return;
    b.keyGot = true; floatText(e.x, e.y - 40, '열쇠 획득', '#ffd76a', 18);
    log(`${ICON('door')} 열쇠를 손에 넣었다. 안쪽의 큰 보급 상자를 열 수 있다.`, '#ffd76a');
  },
  nearCrate() {
    const p = G.player, b = G.inside;
    if (!b || p.dead) return null;
    for (const c of b.crates) if (G.time - c.openT > CRATE_RESTOCK && Math.hypot(p.x - c.x, p.y - c.y) < 48) return c;
    return null;
  },

  openCrate(c) {
    const p = G.player, b = G.inside, z = Math.max(1, World.zoneIndex(b.cx, b.cy)), zone = ZONES[z];
    if (c.locked && !b.keyGot) { log('잠겨 있다. 가장 안쪽의 엘리트가 열쇠를 가지고 있다.', '#ff8a5a'); return; }
    c.openT = G.time;
    const lvl = Math.max(p.level, zone.lvl[0]);
    const drop = (kind, extra) => G.drops.push({ x: c.x + rand(-18, 18), y: c.y + rand(-18, 18), kind, t: 0, ...extra });
    const big = !!c.big; if (big) { const pp = G.player; pp.rec = pp.rec || {}; pp.rec.dgBig = (pp.rec.dgBig || 0) + 1; } // v2.1.0 업적 // v2.0.78 던전 건물의 큰 상자: 크레딧 ×4 · 장비 2개 · 부품 · 구급상자 확정
    const tm = 1 + 0.6 * Math.min(2, c.tier || 0); // v2.0.82 깊을수록 보상 ×1 · ×1.6 · ×2.2
    drop('credits', { amount: Math.round(zone.lvl[1] * rand(8, 16) * tm) * (big ? 4 : 1) });
    if (big) { if (Math.random() < 0.22) drop('item', { item: randomGear(lvl + 1, 1.2, 2, zone.gear) }); /* v2.1.14 확정 2개 → 22% 1개 (큰 상자 8~9개 = 장비 16개가 가방을 채움) */ if (Math.random() < 0.35) drop('item', { item: randomAttach(lvl) }); drop('item', { item: makeConsumable('medkit', 1) }); drop('ammo', { amount: randInt(60, 100) }); }
    if (Math.random() < 0.6) drop('ammo', { amount: randInt(20, 45) });
    if (Math.random() < 0.03) drop('item', { item: makeConsumable('medkit', 1) }); // v1.98.26 30% → 10% · v2.1.104 → 3% (파밍으로 거의 안 나옴)
    { const fs = Needs.SHOP[b.name], fr = Math.random(), n = fs ? (fr < 0.35 ? 0 : fr < 0.8 ? 1 : 2) : fr < 0.18 ? 1 : 0; /* v2.1.34 먹을거리는 건물 상자에서만 · v2.1.49 너무 흔해 줍는 맛이 없음 → 가게 1~3개(평균 2) → 0~2개(평균 0.85) · 그 밖 건물 55% → 18% */ for (let i = 0; i < n; i++) drop('item', { item: makeConsumable(Needs.roll(fs), 1) }); } // v2.1.23 먹을거리 (편의점 · 마트 · 분식집은 1~3개)
    if (Math.random() < 0.07 * ECON.gear * tm) drop('item', { item: randomGear(lvl, 0.9, 0, zone.gear) }); // v1.7.1 0.12 → 0.07
    { const bg = rollBagDrop(big ? [0.08, 0.03, 0.01] : [0.012 * tm, 0.003 * tm, 0], p.level); if (bg) drop('item', { item: bg }); } // v2.1.50 가방: 건물 상자에서 아주 가끔 (큰 상자는 더 자주)
    if (Math.random() < 0.06 * tm) drop('item', { item: randomAttach(lvl) }); // v1.50 부품: 건물 안 보급 상자 · v1.51 15% → 6%
    Workshop.gain(randInt(2, 4), Math.random() < 0.15 ? 1 : 0);
    floatText(c.x, c.y - 30, big ? '큰 보급 상자' : '보급 상자', '#e0c070', 14);
    burst(c.x, c.y, '#c9a24a', 10, 100, 0.4);
    log(`${b.name}의 보급 상자를 열었다.`, '#c9b27a');
    Bounty.on('crate');
  },
};
