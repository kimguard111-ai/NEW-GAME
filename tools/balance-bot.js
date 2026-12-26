// 밸런스 측정 봇 (v1.7): 실제 출격 루프(캠프 정비·상점 → 레벨에 맞는 맵 출격 → 이야기 목표 → 탈출/사망)를 Lv1부터 자동으로 돌려
// 레벨 도달 시간 · 맵별 사망률 · 사망 원인 · 분당 처치를 출력. 봇은 조준이 사람보다 정확하고 엄폐를 안 함 → 시간은 대략 ×3 하면 사람 기준
// 실행: npm i playwright (최초 1회) 후  node tools/balance-bot.js <게임 분> [구르기 성공률 0~1] [시작 레벨] [고정 맵]
//   예) node tools/balance-bot.js 300 0.5          → Lv1부터 300분
//       node tools/balance-bot.js 60 0.5 22 gangnam → Lv22·상점 희귀+4 장비로 강남만 60분
//       EN=1 node tools/balance-bot.js 20 0.5 → 영어로 플레이 · 저장에 영어가 새는 곳과 아직 번역 안 된 글을 출력 (v2.1.135)
//       COMP=assault node tools/balance-bot.js 30 0.5 8 jongno → 동료(박 상병)와 함께 (v1.46)
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const MIN = +process.argv[2] || 60, DODGE = process.argv[3] !== undefined ? +process.argv[3] : 0.5;
const START = +process.argv[4] || 0, FIXMAP = process.argv[5] || ''; // 시나리오: 이 레벨·상점 장비로 시작해서 한 맵만 반복 (이야기 끝난 상태)
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 720 } }); pg.setDefaultTimeout(300000); // v1.51 그림을 다 받을 때까지 시작 버튼이 막혀 있음
  const errs = []; pg.on('pageerror', e => errs.push(e.message + ' @ ' + (e.stack || '').split('\n')[1])); pg.on('dialog', d => d.accept());
  await pg.goto('file://' + require('path').resolve(__dirname, '../index.html') + (FIXMAP === 'hangang' || process.env.V2 ? '?v2' : '')); /* v2.0 잠금 중엔 ?v2 로 열어서 측정 */ await pg.evaluate(en => { localStorage.clear(); localStorage.setItem('seoul2049-lang', en ? 'en' : 'ko'); }, !!process.env.EN); await pg.reload();
  if (process.env.DIFF) await pg.evaluate(d => { window.__DIFF = d; }, +process.env.DIFF); // v1.98.13 던전 하드
  if (process.env.WEAPON) await pg.evaluate(w => { window.__WEAPON = w; }, process.env.WEAPON); // v1.98.10 무기 비교
  if (process.env.FLOOR) await pg.evaluate(f => { window.__FLOOR = f; }, +process.env.FLOOR);
  if (process.env.GEARR) await pg.evaluate(r => { window.__GEARR = r; }, +process.env.GEARR);
  if (process.env.QUEST) await pg.evaluate(q => { window.__QUEST = q; }, process.env.QUEST);
  if (process.env.TIER) await pg.evaluate(t => { window.__TIER = t; }, +process.env.TIER); // v1.63 TIER=<위협 등급> (ASSAULT 와 함께)
  if (process.env.OPS) await pg.evaluate(() => { window.__OPS = 1; }); // v2.1.149 OPS=1: 작전처럼 거점 안에서 바로 시작 (ASSAULT 와 함께)
  await pg.click('#btn-new'); await pg.waitForTimeout(900);
  if (process.env.GEARDBG) await pg.evaluate(() => { window.__gc = {}; const o = randomGear; randomGear = function (...a) { const st = (new Error().stack.split('\n')[2] || '').trim().replace(/^at /, '').replace(/\(.*[\/\\]/, '(').slice(0, 70); window.__gc[st] = (window.__gc[st] || 0) + 1; return o.apply(this, a); }; }); // v2.0.21 장비 생성 출처 집계 (GEARDBG=1) await pg.evaluate(() => UI.close('dialog')); // v1.15 첫 안내 창 닫기
  await pg.evaluate(([DODGE, START, FIXMAP, FULL, COMP, AS]) => {
    window.AS_TIER = +(window.__TIER || 1);
    Settings.tips = false;
    const p = G.player;
    window.B = { raids: [], lvlT: { 1: 0 }, field: null, fieldKey: '', cur: null, seen: new WeakSet(), dodges: 0, dodgeTry: 0, enh: 0, bought: 0 };
    // v1.51 ASSAULT=<랜드마크 id>: 출격할 때마다 그 어설트를 한 번 하고 탈출 (결과는 B.as)
    B.as = [];
    if (AS) { const oc = Assault.clear.bind(Assault), oe = Assault.end.bind(Assault);
      Assault.clear = () => { const s = G.assault, e0 = B.earned, x0 = p.exp + PlayerStats.expNext(p.level) * 0; B.as.push({ ok: true, tier: s.tier, t: Math.round(s.t), rank: Assault.rank(Math.round(s.t), ASSAULTS[s.id], s.tier), minHp: Math.round(B.asMin * 100), lv: p.level }); const lv0 = p.level, ex0 = p.exp; oc(); const a = B.as[B.as.length - 1]; a.cr = Math.round(B.earned - e0); a.exp = p.level > lv0 ? 'lvup' : p.exp - ex0; a.all = Math.round(((B.xpAll || 0) - B.asX) / PlayerStats.expNext(lv0) * 100) + '%'; /* v2.1.149 처치까지 합친 경험치 (한 레벨의 %) */ if (START) { p.level = START; p.exp = 0; } };
      Assault.end = (ok, why) => { const s = G.assault; if (s && !ok) B.as.push({ ok: false, why, t: Math.round(s.t), wave: s.wave, minHp: Math.round(B.asMin * 100), lv: p.level }); oe(ok, why); }; }
    // 목표 칸까지 거리 지도 (BFS)
    B.makeField = (x, y) => {
      const W = World.W, H = World.H, d = new Int32Array(W * H).fill(-1), q = new Int32Array(W * H);
      let h = 0, n = 0; const gx = Math.floor(x / TILE), gy = Math.floor(y / TILE);
      for (let r = 0; r <= 8 && !n; r++) for (let yy = gy - r; yy <= gy + r; yy++) for (let xx = gx - r; xx <= gx + r; xx++) { // 목표가 막힌 칸(랜드마크)이면 가장 가까운 빈 칸들에서 시작
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const i = yy * W + xx; if (d[i] < 0 && !NAV_BLOCK(World.tiles[i])) { d[i] = 0; q[n++] = i; } }
      while (h < n) { const i = q[h++], cx = i % W; for (const j of [i - 1, i + 1, i - W, i + W]) { if (j < 0 || j >= W * H || d[j] >= 0 || NAV_BLOCK(World.tiles[j])) continue; if ((j === i - 1 && cx === 0) || (j === i + 1 && cx === W - 1)) continue; d[j] = d[i] + 1; q[n++] = j; } }
      return d;
    };
    B.goField = (f, sp) => {
      const W = World.W, tx = Math.floor(p.x / TILE), ty = Math.floor(p.y / TILE), here = f[ty * W + tx];
      let best = here < 0 ? 1e9 : here, bx = 0, by = 0;
      for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const v = f[(ty + oy) * W + tx + ox]; if (v >= 0 && v < best) { best = v; bx = ox; by = oy; } }
      if (!bx && !by) return here === 0;
      const a = Math.atan2((ty + by + 0.5) * TILE - p.y, (tx + bx + 0.5) * TILE - p.x);
      if (!World.move(p, Math.cos(a) * sp, Math.sin(a) * sp)) World.move(p, Math.cos(a + 0.8) * sp, Math.sin(a + 0.8) * sp);
      return false;
    };
    B.mapFor = () => {
      const L = p.level, want = L < 5 ? 'myeongdong' : L < 10 ? 'jongno' : L < 15 ? 'yongsan' : L < 20 ? 'yeouido' : L < 25 ? 'gangnam' : L < 30 || !Raid.unlocked('hangang') ? 'jamsil' : 'hangang';
      const story = CHAPTER_MAP[p.quest.ch]; // 이야기 맵이 열려 있고 레벨이 되면 우선
      const last3 = B.raids.slice(-3); // 3번 연속 사망하면 한 단계 쉬운 맵에서 정비 (사람처럼)
      if (last3.length === 3 && last3.every(r => !r.ok) && !B.retreat) B.retreat = 2;
      if (B.retreat > 0) { B.retreat--; const order = ['myeongdong', 'jongno', 'yongsan', 'yeouido', 'gangnam', 'jamsil'], i = order.indexOf(B.raids[B.raids.length - 1].map); return order[Math.max(0, i - 1)]; }
      if (story && Raid.unlocked(story) && Story.chapter(p) && p.level >= Story.chapter(p).minLevel) return story;
      if (Raid.unlocked(want)) return want;
      return [...MAP_ORDER].reverse().find(id => id !== 'lab' && Raid.unlocked(id));
    };
    // 캠프 정비: 장착·판매·보충·강화·능력치
    B.camp = () => {
      p.hp = PlayerStats.maxHp(p); // v1.57 의무병 치료 (출격 때 체력을 채워 주지 않게 바뀜)
      for (const s of SKILLS) if (p.level >= s.lvl && !p.skills[s.id] && p.sp >= SKILL_SP.root) { p.sp -= SKILL_SP.root; p.skills[s.id] = true; p.srank[s.id] = 1; } // v1.25 스킬 포인트
      for (const s of SKILLS) while (p.skills[s.id] && srank(s.id) < SKILL_RANKS && p.level >= rankLvl(s, srank(s.id) + 1) && p.sp >= SKILL_SP.root) { p.sp -= SKILL_SP.root; p.srank[s.id] = srank(s.id) + 1; } // v1.26 등급
      for (const s of SKILLS) if (p.stree[s.id + '_r2'] && srank(s.id) >= SKILL_RANKS && !p.smodOwned[s.id + '_a'] && !p.smodOwned[s.id + '_b'] && p.sp >= SKILL_SP.a) { p.sp -= SKILL_SP.a; p.smodOwned[s.id + '_a'] = true; p.skillMods[s.id] = 'a'; } // v1.25 갈래
      for (const s of SKILLS) for (const k of ['r1', 'r2', 'cap']) { const n = SKILL_TREE[s.id][k]; if (p.skills[s.id] && !p.stree[s.id + '_' + k] && UI.treeNode(s, k).pre && p.level >= n.lvl && p.sp >= SKILL_SP[k]) { p.sp -= SKILL_SP[k]; p.stree[s.id + '_' + k] = true; } } // v1.22 스킬 트리 · v1.25 SP
      for (const b of Object.keys(PASSIVES)) PASSIVES[b].forEach((n, i) => { if (!p.passive[n.id] && (i === 0 || p.passive[PASSIVES[b][i - 1].id]) && p.level >= n.lvl && p.credits >= n.price + 2500) { p.credits -= n.price; p.passive[n.id] = true; B.skillBuy = (B.skillBuy || 0) + n.price; } }); // v1.23 패시브 단련
      UI.openShop(); // 상인 진열품 중 더 좋은 것 구매 (사람처럼)
      for (const it of G.shopStock) if (p.level >= itemReqLevel(it) && isUpgrade(p, it) && p.credits >= it.value + 300) { const c = JSON.parse(JSON.stringify(it)); c.id = nextItemId++; UI.buy(c, it.value); B.shop = (B.shop || 0) + it.value; }
      for (const it of [...p.inventory]) if (it.kind !== 'cons' && !(window.__WEAPON && it.kind === 'weapon') && p.level >= itemReqLevel(it) && isUpgrade(p, it)) UI.equip(it, it.kind === 'weapon' ? (WEAPONS[it.key].melee ? 'w2' : 'w1') : it.kind);
      for (const it of [...p.inventory]) if (it.kind !== 'cons' && !isUpgrade(p, it)) { p.credits += itemSellPrice(it); removeItem(it); }
      const med = p.inventory.find(i => i.key === 'medkit'); let mc = med ? med.count : 0;
      const m3 = (typeof medPrice === 'function' ? medPrice(p.level) : 40) * 3; while (mc < 6 && p.credits >= m3 * 1.5) { addItem(makeConsumable('medkit', 3)); p.credits -= m3; mc += 3; B.bought += m3; } // v1.98.26 구급상자 값이 레벨 따라 · 6개까지
      for (const t of gunAmmoTypes(p)) while (p.ammo[t] < AMMO[t].pack * 3.3 && p.credits >= AMMO[t].price + 50) { p.ammo[t] += AMMO[t].pack; p.credits -= AMMO[t].price; B.bought += AMMO[t].price; } // v1.33 탄약 4종
      for (const slot of ['w1', 'armor', 'helmet']) { const it = p.equip[slot]; let k = 0; while (it && it.plus < 6 && p.credits > enhanceCost(it) * 2 && k++ < 10) { UI.doEnhance(it); B.enh++; } }
      while (p.statPoints > 0) { p.stats[['dex', 'vit', 'agi'][p.statPoints % 3]]++; p.statPoints--; }
      PERK_TIERS.forEach((t, i) => { if (p.level >= t.lvl && !p.perks[i]) p.perks[i] = ['thickSkin', 'runner', 'steadyAim', 'lastStand', 'secondWind', 'apex'][i]; }); // v1.16 봇도 특성 선택 (생존 위주)
      UI.closeAll();
    };
    B.deploy = () => {
      B.camp();
      const id = B.mapFor();
      if (window.__DIFF) { G.player.labKills = Math.max(1, G.player.labKills || 0); G.player.towerKills = Math.max(1, G.player.towerKills || 0); } Raid.deploy(id, window.__DIFF || 0); $('raid-summary').classList.add('hidden'); if (window.__FLOOR && DUNGEONS[id]) for (let f = 1; f < window.__FLOOR; f++) Raid.descend(); // v1.98.21 FLOOR=<층>: 던전 그 층부터 (봇은 계단을 안 내려감) // v1.98.13 DIFF=1 던전 하드
      B.cur = { map: id, t0: G.time, k0: p.totalKills, lv0: p.level, exp0: p.exp, cr0: p.credits, plan: rand(300, 480) };
      B.field = null; B.fieldKey = '';
    };
    B.endRaid = ok => {
      const c = B.cur; if (!c) return;
      const w = p.equip.w1;
      B.raids.push({ map: c.map, ok, min: ((G.time - c.t0) / 60).toFixed(1), kills: p.totalKills - c.k0, lv: `${c.lv0}→${p.level}`, dps: Math.round(weaponDps(p, w)), def: PlayerStats.def(p), hp: PlayerStats.maxHp(p), ch: `${p.quest.ch}-${p.quest.step}`, cr: p.credits, w: `${w.name}+${w.plus}`, t: (G.time / 60).toFixed(0) });
      B.cur = null;
    };
    B.tick = () => {
      if (p.dead) { B.endRaid(false); respawn(); $('raid-summary').classList.add('hidden'); return B.deploy(); }
      if (World.map === 'camp') { if (B.cur) B.endRaid(true); return B.deploy(); }
      const c = B.cur, mh = PlayerStats.maxHp(p);
      const med = (p.inventory.find(i => i.key === 'medkit') || { count: 0 }).count;
      const w0 = curWeapon(), W0 = WEAPONS[w0.key];
      let leave = G.time - c.t0 > c.plan || Bag.used() >= Bag.cells() - 4 || (med === 0 && p.hp < mh * 0.5) || (!W0.melee && (w0.loaded || 0) <= 0 && (p.ammo[W0.ammo] || 0) <= 0); // v2.1.128 총알이 바닥나면 빈 총을 쏘며 서 있지 않고 탈출
      if (AS) leave = !G.assault && c.asDone; // v1.51 어설트 측정: 어설트 끝나면 바로 탈출
      if (G.assault) B.asMin = Math.min(B.asMin, p.hp / mh);
      if (G.assault && p.hp < mh * 0.45 && med > 0 && !(p.medT > 0)) quickMedkit();
      // 적 고르기 (가까운 것, 시야 우선)
      let best = null, bd = 1e9;
      for (const e of G.enemies) { if (e.hp <= 0) continue; const d = dist(e, p) + (World.lineOfSight(p, e) ? 0 : 400); if (d < bd) { bd = d; best = e; } }
      const w = curWeapon(), W = WEAPONS[w.key], range = W.melee ? W.range : W.range * 0.8;
      const sp = PlayerStats.speed(p) / 30 * World.slow(p.x, p.y);
      // 예고 공격 반응: 한 번의 예고마다 DODGE 확률로 구르기
      for (const e of G.enemies) {
        const tele = (e.windT > 0 && dist(e, p) < 70) || (e.pounceT > 0 && dist(e, p) < 260) || (e.aimT > 0 && e.aimT < 0.2 && dist(e, p) < 500) || (e.slamT > 0 && dist(e, p) < 110);
        if (tele && !e._tele) { B.dodgeTry++; if (Math.random() < DODGE && !((p.rollCd || 0) > 0)) { dodge(); B.dodges++; } }
        e._tele = tele;
      }
      for (const s of G.strikes) if (Math.hypot(p.x - s.x, p.y - s.y) < s.r + 14 && Math.random() < DODGE * 0.1) { const aa = Math.atan2(p.y - s.y, p.x - s.x); World.move(p, Math.cos(aa) * sp * 1.5, Math.sin(aa) * sp * 1.5); }
      // 이동 목표: 탈출 / 이야기(도착·네임드) / 전투 / 줍기 / 배회
      const st = Story.step(p), tg = Story.target(p);
      let goal = null;
      // v2.1.128 제자리에 8초 넘게 묶이면(벽 너머 상자 · 적에게 직진) 다른 빈 자리로 길을 찾아 돌아감. 지형에 갇힌 게 아니라 봇 판단 문제 (전 맵 확인)
      if (B.ankMap !== c || Math.hypot(p.x - B.ax, p.y - B.ay) > 70 || G.assault || G.search) { B.ankMap = c; B.ax = p.x; B.ay = p.y; B.at = G.time; }
      else if (G.time - B.at > 8 && !(B.detT > G.time)) {
        B.stuckN = (B.stuckN || 0) + 1; B.at = G.time; B.detT = G.time + 6;
        for (const q of Scavenge.list) if (!q.looted && dist(q, p) < 500 && !World.lineOfSight(p, q)) q.botSkip = true;
        for (let k = 0; k < 40; k++) { const a = rand(0, TAU), rr = rand(250, 600), x = p.x + Math.cos(a) * rr, y = p.y + Math.sin(a) * rr; if (!World.circleBlocked(x, y, 14) && !World.buildingAt(x, y)) { B.detF = B.makeField(x, y); if (B.detF[Math.floor(p.y / TILE) * World.W + Math.floor(p.x / TILE)] > 3) break; } }
      }
      if (AS && !G.assault && !c.asDone) { const l = World.landmarks.find(x => x.id === AS); if (l) { if (window.__OPS && dist(p, l) > ASSAULT_R) for (let k = 0; k < 40; k++) { const an = rand(0, TAU), r = ASSAULT_R * rand(0.4, 0.7), x = l.x + Math.cos(an) * r, y = l.y + Math.sin(an) * r; if (World.groundOk(x, y) && !World.circleBlocked(x, y, p.r)) { p.x = x; p.y = y; break; } } if (dist(p, l) < (window.__OPS ? ASSAULT_R : l.size * TILE / 2 + 80)) { if (!p.found.includes(AS)) p.found.push(AS); B.asMin = 1; B.asX = B.xpAll || 0; Assault.start(l, +(window.AS_TIER || 1)); c.asDone = true; } else goal = ['as', l.x, l.y]; } }
      if (leave) { const ex = G.exits.filter(q => !q.locked).sort((a, b2) => dist(a, p) - dist(b2, p))[0]; goal = ['ex', ex.x, ex.y]; }
      else if (!goal && !G.assault && tg && st && (st.type === 'reach' || st.type === 'hunt' || (st.type === 'kill' && st.target === 'boss')) && !(st.type === 'hunt' && G.elite && dist(G.elite, p) < 500) && !(st.target === 'boss' && G.boss && dist(G.boss, p) < 500)) goal = ['st' + st.type, tg.x, tg.y];
      // 목표(탈출·이야기)가 있으면 이동은 목표 쪽, 사격은 따로 (사람처럼 쏘면서 이동). 바로 붙은 적만 상대
      if (B.detT > G.time && B.detF) { input.down = false; if (B.goField(B.detF, sp)) B.detT = 0; }
      else if (goal && !(best && bd < 140)) {
        if (best && bd < 600) { input.mx = Iso.sx(best.x, best.y); input.my = Iso.sy(best.x, best.y, 20); input.down = World.lineOfSight(p, best) && bd < range + best.r; } else input.down = false; input.aim = !!input.down; // v2.0.26 PC 는 조준 사격이 기본 (조준 안 하면 크게 퍼짐)
        const key = goal[0] + Math.round(goal[1]) + ',' + Math.round(goal[2]);
        if (B.fieldKey !== key) { B.field = B.makeField(goal[1], goal[2]); B.fieldKey = key; }
        B.goField(B.field, sp * 0.85);
      } else if (best && bd < (leave ? 220 : 650)) {
        input.mx = Iso.sx(best.x, best.y) + Math.sin(G.time * 3.1) * 30; input.my = Iso.sy(best.x, best.y, 20) + Math.cos(G.time * 2.3) * 20;
        const los = World.lineOfSight(p, best); input.down = los && bd < range + best.r; input.aim = !!input.down;
        const a = angleTo(p, best);
        if (!input.down) { if (!World.move(p, Math.cos(a) * sp, Math.sin(a) * sp)) World.move(p, Math.cos(a + 1.2) * sp, Math.sin(a + 1.2) * sp); }
        else if (bd < 120 && !W.melee) World.move(p, -Math.cos(a) * sp * 0.8, -Math.sin(a) * sp * 0.8);
        for (let i = 0; i < SKILLS.length; i++) if (p.skills[SKILLS[i].id] && (p.skillCd[i] || 0) <= 0 && bd < 320 && i !== 2) useSkill(i);
      } else {
        input.down = false;
        const dr = !leave && G.drops.filter(d => d.kind === 'item' && dist(d, p) < 450 && World.lineOfSight(p, d)).sort((a, b2) => dist(a, p) - dist(b2, p))[0];
        if (dr) { const a = angleTo(p, dr); World.move(p, Math.cos(a) * sp, Math.sin(a) * sp); }
        else if (goal) {
          const key = goal[0] + Math.round(goal[1]) + ',' + Math.round(goal[2]);
          if (B.fieldKey !== key) { B.field = B.makeField(goal[1], goal[2]); B.fieldKey = key; }
          B.goField(B.field, sp);
        } else {
          const sc = Scavenge.near(); if (sc && !G.search && !sc.grave) Scavenge.start(sc);
          else if (!G.search) { // 근처 안 뒤진 곳으로, 없으면 배회
            const cc = Scavenge.list.filter(q => !q.looted && !q.botSkip && dist(q, p) < 500)[0];
            if (cc) { const a = angleTo(p, cc); World.move(p, Math.cos(a) * sp, Math.sin(a) * sp); }
            else { // v1.16 맵 인구가 정해져 있으니 남은 적(가장 가까운 적 · 아직 안 깨어난 구역) 쪽으로
              const fe = G.enemies.filter(e => e.hp > 0 && !e.def.boss).sort((a, b2) => dist(a, p) - dist(b2, p))[0];
              const pc = Pop.cells.filter(c => c.n > 0).sort((a, b2) => dist(a, p) - dist(b2, p))[0];
              const tgt = fe && (!pc || dist(fe, p) < dist(pc, p) + 300) ? fe : pc;
              if (tgt) { const key = 'hunt' + Math.round(tgt.x / 200) + ',' + Math.round(tgt.y / 200); if (B.fieldKey !== key) { B.field = B.makeField(tgt.x, tgt.y); B.fieldKey = key; } B.goField(B.field, sp); }
              else { B.wa = (B.wa ?? rand(0, TAU)) + rand(-0.15, 0.15); if (!World.move(p, Math.cos(B.wa) * sp, Math.sin(B.wa) * sp)) B.wa += 1.5; }
            }
          }
        }
      }
      if (G.grave && dist(G.grave, p) < 45 && !G.search) Scavenge.start({ grave: true });
      if (p.hp < mh * 0.4) { if (p.skillCd[2] <= 0 && p.skills.heal) useSkill(2); else quickMedkit(); }
      while (p.statPoints > 0) { p.stats[['dex', 'vit', 'agi'][p.statPoints % 3]]++; p.statPoints--; }
      const L0 = p.level;
      update(1 / 30);
      if (p.level > L0) B.lvlT[p.level] = +(G.time / 60).toFixed(1);
    };
    // 경험치 출처 집계: 처치 / 그 외(이야기·랜드마크·의뢰·어설트)
    B.exp = { kill: 0, other: 0 }; B.src = 'other';
    const gx = gainExp; window.gainExp = n => { B.exp[B.src] += n; B.xpAll = (B.xpAll || 0) + n; gx(n); };
    const ke = killEnemy; window.killEnemy = e => { B.src = 'kill'; try { ke(e); } finally { B.src = 'other'; } };
    // 사망 원인: 죽기 전 8초 동안 받은 피해를 적 종류·공격 방식별로 합산
    B.hits = []; B.cause = {}; B.curE = null;
    const ma = Monsters.attack.bind(Monsters); Monsters.attack = (e, ...r) => { B.curE = e; try { return ma(e, ...r); } finally { B.curE = null; } };
    const mn = Monsters.updateNamed.bind(Monsters); Monsters.updateNamed = (e, ...r) => { B.curE = e; try { return mn(e, ...r); } finally { B.curE = null; } };
    const ms = Monsters.strike.bind(Monsters); Monsters.strike = (...r) => { ms(...r); G.strikes[G.strikes.length - 1].src = B.curE ? (B.curE.elite || B.curE.bossName ? '★' : '') + B.curE.type : 'boss?'; };
    const sb = spawnEnemyBullet; window.spawnEnemyBullet = (e, ...r) => { sb(e, ...r); G.bullets[G.bullets.length - 1].src = (e.elite || e.bossName ? '★' : '') + e.type; };
    const dp = damagePlayer; window.damagePlayer = (dmg, ...r) => {
      const hp0 = p.hp; dp(dmg, ...r); const d = hp0 - Math.max(0, p.hp); if (d <= 0) return;
      const st = new Error().stack; let src = '?';
      if (st.includes('updateBullets')) { const bl = G.bullets.filter(b => b.from === 'e').sort((a, b2) => dist(a, p) - dist(b2, p))[0]; src = (bl && bl.src || '?') + ' 총알'; }
      else if (st.includes('updateHazards')) { const s2 = G.strikes.filter(s => s.t >= s.delay).sort((a, b2) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b2.x - p.x, b2.y - p.y))[0]; src = s2 ? s2.src + (s2.pool ? ' 장판' : ' 폭발') : '장판'; }
      else if (B.curE) src = (B.curE.elite || B.curE.bossName ? '★' : '') + B.curE.type + ' 근접';
      else if (st.includes('updateEnemies')) src = '돌진/보스';
      B.hits.push([G.time, src, d]);
    };
    const pd = playerDie; window.playerDie = () => {
      const recent = B.hits.filter(h => G.time - h[0] < 8), tot = {};
      for (const [, s3, d] of recent) tot[s3] = (tot[s3] || 0) + d;
      const top = Object.entries(tot).sort((a, b2) => b2[1] - a[1]).slice(0, 2).map(x => x[0]);
      for (const t of top) { const k = World.map + ': ' + t; B.cause[k] = (B.cause[k] || 0) + 1; }
      B.hits = []; pd();
    };
    if (START) { // 시나리오 시작: 레벨·능력치·상점 희귀 장비 +4
      p.level = START; p.statPoints = (START - 1) * 3; p.quest = { ch: 6, step: 0, active: false, progress: 0 }; p.finalEnd = p.ended = true;
      while (p.statPoints > 0) { p.stats[['dex', 'vit', 'agi'][p.statPoints % 3]]++; p.statPoints--; }
      p.credits = 1e7; G.shopLevel = -1; UI.openShop(); for (const it of G.shopStock) if (isUpgrade(p, it)) { const c = JSON.parse(JSON.stringify(it)); c.id = nextItemId++; c.plus = 4; addItem(c); UI.equip(c, c.kind === 'weapon' ? (WEAPONS[c.key].melee ? 'w2' : 'w1') : c.kind); }
      for (const s of SKILLS) p.skills[s.id] = true; // v1.16 시나리오: 스킬 모두 배운 상태
      if (FULL) { // v1.31 시나리오 FULL=1: 스킬 5등급 · 트리 · 갈래 a · 특성(공격 갈래) · 패시브 단련 전부 — 다 키운 캐릭터 측정
        for (const s of SKILLS) { p.srank[s.id] = SKILL_RANKS; p.smodOwned[s.id + '_a'] = true; p.skillMods[s.id] = 'a'; for (const k of ['r1', 'r2', 'cap']) p.stree[s.id + '_' + k] = true; }
        PERK_TIERS.forEach((t, i) => { if (START >= t.lvl) p.perks[i] = t.perks.find(k => PERK_BRANCH[k.id] === 'atk').id; });
        for (const b of Object.keys(PASSIVES)) for (const n of PASSIVES[b]) if (START >= n.lvl) p.passive[n.id] = true;
        p.skillbar = [0, 1, 2, 3].map(i => 'sk' + i); // v1.51 벨트는 소모품만 (v1.50)
        p.equip.belt = makeBelt(3, 20);
      }
      if (window.__WEAPON) { const w = makeWeapon(window.__WEAPON, START, 2); w.plus = 5; p.equip.w1 = w; p.weapon = 'w1'; p.ammo[WEAPONS[w.key].ammo] = ammoCap(p, WEAPONS[w.key].ammo); } // v1.98.10 WEAPON=<총 키>: 그 총만 쓰기 (무기 비교 · 근접은 봇 움직임이 달라 제외)
      if (window.__GEARR) for (const sl of ['w1', 'armor', 'helmet']) { const o = p.equip[sl]; if (o) { const n = makeGear(o.key, START, window.__GEARR); n.plus = 6; p.equip[sl] = n; } } // v1.98.21 GEARR=<등급>: 장착 장비를 그 등급 +6 으로 (3 = 영웅 · 끝까지 키운 사람 기준)
      p.credits = 5000; UI.closeAll();
    }
    { let c0 = p.credits; B.earned = 0; Object.defineProperty(p, 'credits', { get: () => c0, set: v => { if (v > c0) B.earned += v - c0; c0 = v; }, enumerable: true, configurable: true }); } // v1.31 크레딧 수입 측정
    if (FIXMAP) B.mapFor = () => FIXMAP;
    if (window.__QUEST) { const [c, st] = window.__QUEST.split('-').map(Number); p.quest = { ch: c, step: st, active: true, progress: 0 }; p.finalEnd = p.ended = false; } // v1.62 QUEST=<장>-<단계> (0부터): 그 이야기 단계부터
    if (COMP) { p.compHired = [COMP]; p.comp = COMP; } // v1.46 동료와 함께 (COMP=assault|sniper|medic)
    B.deploy();
  }, [DODGE, START, FIXMAP, !!process.env.FULL, process.env.COMP || '', process.env.ASSAULT || '']);
  let shown = 0;
  for (let m = 0; m < MIN; m += 10) {
    const r = await pg.evaluate(() => { for (let i = 0; i < 30 * 600; i++) B.tick(); input.down = false; return { raids: B.raids, p: { lv: G.player.level, ch: G.player.quest.ch + '-' + G.player.quest.step, cr: G.player.credits, map: World.map } }; });
    for (; shown < r.raids.length; shown++) { const x = r.raids[shown]; console.log(`${x.t.padStart(4)}분 ${x.ok ? '탈출' : '사망'} ${x.map.padEnd(10)} ${x.min}분 처치${x.kills} Lv${x.lv} 장${x.ch} ${x.w} dps${x.dps} 방어${x.def} HP${x.hp} ₵${x.cr}`); }
  }
  const s = await pg.evaluate(() => ({ shop: B.shop || 0, expSrc: B.exp, lvlT: B.lvlT, dodge: `${B.dodges}/${B.dodgeTry}`, enh: B.enh, bought: B.bought, p: G.player.level }));
  console.log('끝 상태:', JSON.stringify(await pg.evaluate(() => ({ t: (G.time / 60).toFixed(0), map: World.map, ch: G.player.quest.ch + '-' + G.player.quest.step, lv: G.player.level, raidMin: B.cur ? ((G.time - B.cur.t0) / 60).toFixed(1) : null, pos: [Math.round(G.player.x / TILE), Math.round(G.player.y / TILE)], paused: !G.running })))); // v1.98.19 출격이 안 끝나는지 확인
  console.log('레벨 도달(게임 분):', JSON.stringify(s.lvlT));
  console.log('경험치 출처:', JSON.stringify(s.expSrc));
  console.log('사망 원인 (죽기 전 8초 피해 1·2위):'); for (const [k, v] of Object.entries(await pg.evaluate(() => B.cause)).sort((a, b) => b[1] - a[1]).slice(0, 14)) console.log('  ' + k + ' ×' + v);
  console.log('상점 구매 ₵' + s.shop + ' · 막혀서 돌아간 횟수 ' + await pg.evaluate(() => B.stuckN || 0));
  { const e = await pg.evaluate(() => [B.earned, G.time / 60]); console.log(`크레딧 수입 ₵${Math.round(e[0])} · 분당 ₵${Math.round(e[0] / e[1])} (판매·보상·주운 것 모두)`); } // v1.31
  console.log(`구르기 ${s.dodge} · 강화 시도 ${s.enh} · 보급 구매 ₵${s.bought}`);
  const R = await pg.evaluate(() => B.raids);
  const by = {}; for (const x of R) { const o = by[x.map] = by[x.map] || { n: 0, die: 0, min: 0, kills: 0 }; o.n++; if (!x.ok) o.die++; o.min += +x.min; o.kills += x.kills; }
  for (const k in by) { const o = by[k]; console.log(`${k.padEnd(10)} 출격 ${o.n} · 사망률 ${Math.round(100 * o.die / o.n)}% · 평균 ${(o.min / o.n).toFixed(1)}분 · 분당 처치 ${(o.kills / o.min).toFixed(1)}`); }
  for (const a of await pg.evaluate(() => B.as)) console.log('어설트', JSON.stringify(a));
  if (process.env.GEARDBG) console.log('장비 생성 출처:', JSON.stringify(await pg.evaluate(() => window.__gc), null, 1));
  if (process.env.EN) { // 저장 데이터에 영어 글이 들어갔는지 (it.name 은 화면에 안 쓰므로 뺌) · 번역 안 된 글
    const r = await pg.evaluate(() => { const en = new Set(Object.values(EN_DICT)), leak = new Set(); const go = (o, path) => { for (const k of Object.keys(o || {})) { const v = o[k]; if (en.has(k) && / |^[A-Z]/.test(k)) leak.add(path + ' 키 ' + k); if (typeof v === 'string') { if (/[A-Z]/.test(v) && (en.has(v) || / /.test(v)) && !(k === 'name' && o.kind)) leak.add(path + '.' + k + ' = ' + v.slice(0, 80)); } else if (v && typeof v === 'object') go(v, path + '.' + (/^\d+$/.test(k) ? '#' : k)); } }; saveGame(); go(JSON.parse(localStorage.getItem(saveKey())).p, 'p'); return { leak: [...leak], miss: [...Lang.miss] }; });
    console.log('저장에 들어간 영어:', r.leak.length ? r.leak.join('\n  ') : '없음'); console.log('번역 안 된 글', r.miss.length + '개 (예)', r.miss.slice(0, +process.env.EN > 1 ? 9999 : 12).join(' | '));
  }
  console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].slice(0, 8).join('\n') : 'NO ERRORS');
  await b.close();
})();
