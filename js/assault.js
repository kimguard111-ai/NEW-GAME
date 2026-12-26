// 어설트: 랜드마크 거점 탈환전 (v0.9)
// 랜드마크 앞에서 [E] → 봉쇄 구역 안에서 웨이브 3개 + 거점 보스 → 클리어 시간으로 등급(S/A/B)·보상
// 별도 맵 없이 기존 도시 위에서 진행 (봉쇄선 밖으로 나갈 수 없음)

const ASSAULTS = {
  cathedral: { name: '성당 탈환전', level: 4, minLevel: 3, par: 70, limit: 240,
    waves: [{ zombie: 6, dog: 2 }, { zombie: 8, dog: 4 }, { zombie: 6, brute: 1, elites: 1 }],
    boss: { name: '변이 거한 「파수꾼」', art: 'warden', base: 'brute', hpMul: 7, dmgMul: 1.2, scale: 1.35, patterns: ['glutton'] } },
  bosingak: { name: '보신각 소탕전', level: 9, minLevel: 7, par: 90, limit: 240,
    waves: [{ raider: 4, dog: 3 }, { raider: 6, dog: 3 }, { raider: 5, zombie: 4, elites: 2 }],
    boss: { name: '약탈자 처형인 「도살자」', art: 'butcher', base: 'raider', hpMul: 12, dmgMul: 1.3, scale: 1.3, fireMul: 0.5, patterns: ['panther', 'glutton'] } },
  base: { name: '용산 기지 재점령', level: 14, minLevel: 12, par: 75, limit: 270,
    waves: [{ drone: 3, raider: 3, dog: 2 }, { brute: 2, drone: 4, dog: 2 }, { drone: 3, raider: 3, brute: 2, elites: 2 }],
    boss: { name: '방어 시스템 「케르베로스」', art: 'cerberus', base: 'drone', hpMul: 16, dmgMul: 1.2, scale: 1.8, fireMul: 0.35, patterns: ['argos', 'panther'] } },
  tower63: { name: '금빛타워 정화 작전', level: 19, minLevel: 16, par: 85, limit: 300,
    waves: [{ zombie: 8, brute: 2 }, { drone: 4, raider: 3, zombie: 4 }, { brute: 3, drone: 3, zombie: 4, elites: 3 }],
    boss: { name: '방사능 변이체 「군체」', art: 'colony', base: 'brute', hpMul: 9, dmgMul: 1.3, scale: 1.6, patterns: ['glutton', 'argos'], affix: 'commander' } },
};
// v1.6 강남 · 잠실
ASSAULTS.coex = { name: '무역센터 탈환전', level: 24, minLevel: 21, par: 85, limit: 300,
  waves: [{ merc: 4, shield: 2 }, { merc: 4, drone: 3, shield: 2 }, { merc: 4, shield: 3, drone: 2, elites: 2 }],
  boss: { name: '블랙선 중화기병 「모루」', art: 'anvil', base: 'shield', hpMul: 10, dmgMul: 1.3, scale: 1.4, patterns: ['quake', 'dash', 'fan'] } };
ASSAULTS.lotte = { name: '잠실 쇼핑몰 탈환전', /* v2.0.2 도전 던전 「스카이타워」와 이름이 겹쳐 헷갈림 — 타워 바깥(쇼핑몰 · 광장) 진압 */ level: 29, minLevel: 26, par: 90, limit: 300,
  waves: [{ stalker: 4, zombie: 6 }, { stalker: 4, brute: 2, spitter: 3 }, { stalker: 5, brute: 3, zombie: 4, elites: 3 }],
  boss: { name: '포식 변이체 「여왕」', art: 'queen', base: 'brute', hpMul: 10, dmgMul: 1.35, scale: 1.7, patterns: ['glutton', 'brood', 'quake'] } };
// v1.98.23 한강 (v2.0): 배수 펌프장 — 한강에만 어설트가 없던 것 · 보스 그림 heuksu (v1.98.24 · GEMINI 53-1)
if (V2_OPEN) ASSAULTS.pump = { name: '배수 펌프장 탈환전', level: 34, minLevel: 31, par: 90, limit: 300,
  waves: [{ drowned: 6, dog: 3 }, { drowned: 5, merc: 3, spitter: 2 }, { drowned: 6, brute: 2, merc: 3, elites: 3 }],
  boss: { name: '물귀신 어미 「흑수」', art: 'heuksu', base: 'brute', hpMul: 11, dmgMul: 1.35, scale: 1.6, speedMul: 1.1, patterns: ['brood', 'dash', 'quake'] } };
// v2.1.28 어설트 · 작전이 보상에 비해 너무 쉬움 (사람들): 적 체력 ×1.7 · 피해 ×1.15 · 수 ×1.5 · 2웨이브부터 엘리트 +1 · 보스 체력 ×1.5
const ASSAULT_HARD = { hp: 2.1, dmg: 1.3, count: 1.8, elite: 1, boss: 1.6, time: 1.5 }; // v2.1.104 상향 (예전 hp 1.7 · dmg 1.15 · count 1.5 · boss 1.2 · time 1.3) · 경험치 ×3 — 봇 측정: hp 2.2 · dmg 1.4 · 적 ×2 는 성당 사망 86% 라 이 값 (14%)
// (예전 주석)  // 보스는 add() 의 ×1.7 도 받음 (합계 약 ×2) · 적이 많아진 만큼 S 기준 · 제한 시간 ×1.3
const ASSAULT_R = 13 * TILE; // 봉쇄 구역 반지름
// v2.1.149 위협 1~10 → 노말 · 악몽 · 헬 세 가지 (사용자: 「작전 난이도를 노말 악몽 헬로 · 보상을 올려 렙업 루트로」)
// 저장 기록(p.assaults[id].tier)은 그대로 숫자: 노말 = 1 · 악몽 = 6 · 헬 = 8 (예전에 위협 2~5 를 깬 기록도 그대로 남음 · 의뢰 · 업적 · 훈장 식이 같은 숫자를 씀)
// 악몽 · 헬: 적 레벨 = 시작할 때 내 레벨 (거점 레벨보다 낮아지진 않음) · 경험치 = 지금 한 레벨의 pct (A 등급 기준 · S ×1.25 · B ×0.83) — 레벨이 높을수록 한 판이 하찮아지던 것 (한강 노말 = 3%)
// 봇 측정 (v2.1.149): 스킬 · 장비를 다 키운 봇 = 악몽 100% · 2~3분 · 처치까지 합쳐 한 레벨의 18~20%  /  헬 = 한강 약 50% · 4분 · 24~25%  /  스킬 없는 봇은 악몽 실패
// 장비: 영웅 이상 특별 보상은 난이도마다 첫 클리어만 · 되풀이하면 나올 확률은 노말과 같고 등급만 조금 높음 + 부품 (장비는 귀하게)
const OP_DIFF = [
  { name: '노말', tier: 1, hp: 1, dmg: 1, par: 1, color: '#cfc6b0' },
  { name: '악몽', tier: 6, lvl: 22, need: 1, hp: 1.7, dmg: 1.15, par: 1.3, pct: 0.12, uniq: 0.10, color: '#ff9a3a' },
  { name: '헬', tier: 8, lvl: 34, need: 5, hp: 3.4, dmg: 2, par: 2, pct: 0.18, uniq: 0.20, color: '#d9553a' },
];
const opDiff = t => t >= 8 ? 2 : t >= 6 ? 1 : 0;
const opLock = (p, id, i) => { const D = OP_DIFF[i], rec = p.assaults[id]; return !i ? '' : !rec || (rec.tier || 1) < D.need ? `${OP_DIFF[i - 1].name} 클리어` : p.level < D.lvl ? `Lv${D.lvl}` : ''; }; // 빈 글자 = 열림
// v2.1.150 레벨 차이 나는 작전은 보상을 확 줄임 (사용자: 「레벨차이나는 작전은 보상을 확 줄여버리면」 — 다 키우고 노말 성당만 돌아 훈장 100개 = 신화를 받던 길)
// 노말: 거점이 내 레벨보다 10 이상 낮으면 경험치 · 크레딧 · 장비 · 재료 · 구급상자 1/5 · 훈장 1개 / 악몽 · 헬: 적이 내 레벨이므로 거점이 쉬운 만큼만 (최대 절반쯤 · 성당은 한강의 절반 시간에 끝남) — 경험치 · 크레딧 · 훈장 · 고유 · 신화
const OP_GAP = 10;
const opCut = (lv, id, i) => i ? 0.45 + 0.55 * Math.min(1, ASSAULTS[id].level / Math.max(1, lv - 4)) : lv - ASSAULTS[id].level >= OP_GAP ? 0.2 : 1;
const opPct = (p, id, i) => OP_DIFF[i].pct * opCut(p.level, id, i);
const aLvl = (a, t) => !opDiff(t) ? a.level : Math.max(a.level, (G.assault && G.assault.pl) || G.player.level),
  tierHp = t => OP_DIFF[opDiff(t)].hp;
const tierLimit = (a, t = 1) => Math.round(a.limit * 1.6 /* v2.1.104 적이 늘어난 만큼 1.3 → 1.6 */) + 60 * opDiff(t);
// v1.15 변형 규칙 (주마다 순서가 바뀜): 악몽 1개 · 헬 3개
const MUTATORS = {
  swift:    { name: '질주', desc: '적 이동 속도 +25%' },
  armored:  { name: '장갑', desc: '적이 받는 피해 -20%' },
  volatile: { name: '폭발', desc: '적이 쓰러질 때 그 자리 폭발 (0.8초 뒤)' },
  regen:    { name: '재생', desc: '적이 초당 최대 체력 2% 회복' },
  horde:    { name: '대군', desc: '웨이브마다 적 +3 · 엘리트 +1' },
  dark:     { name: '암흑', desc: '시야가 크게 어두워짐' },
  frenzy:   { name: '광분', desc: '적 피해 +20%' },
};
const weekNo = () => Math.floor(((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5 + 3) / 7); // 월요일 기준 주 번호 · v1.84.3 기기 현지 자정 기준 (일일 의뢰와 같게 — 한국은 월요일 오전 9시에 바뀌던 것)
function weekMutators() {
  const rng = mulberry32(weekNo() * 7919), keys = Object.keys(MUTATORS);
  for (let i = keys.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
  return keys.slice(0, 5);
}
const tierMutators = t => weekMutators().slice(0, Math.max(0, t - 5));
const RANKS = { S: { gear: 2, bonus: 1.5, min: 2, mul: 1.5, color: '#ffd76a' }, A: { gear: 1, bonus: 1.0, min: 1, mul: 1.2, color: '#c77dff' }, B: { gear: 1, bonus: 0.5, min: 0, mul: 1, color: '#9fd' } };

const Assault = {
  // 지금 [E]로 시작할 수 있는 어설트 (랜드마크 앞에 있을 때)
  available() {
    const p = G.player;
    if (G.assault || p.dead) return null;
    for (const l of World.landmarks) {
      if (ASSAULTS[l.id] && p.found.includes(l.id) && dist(p, l) < l.size * TILE / 2 + 90) return l;
    }
    return null;
  },
  hint(l) {
    const a = ASSAULTS[l.id], rec = G.player.assaults[l.id];
    return `[E] 어설트: ${a.name} (권장 Lv${a.minLevel}+${rec ? ` · 최고 ${rec.best} ${rec.time}초 · ${OP_DIFF[opDiff(rec.tier || 1)].name} 클리어` : ' · 첫 클리어 보너스'})`;
  },
  // 난이도 선택 (한 번이라도 깬 어설트)
  choose(l) {
    const p = G.player, a = ASSAULTS[l.id], rec = p.assaults[l.id];
    if (!rec) return this.start(l, 1);
    const btns = [];
    OP_DIFF.forEach((D, i) => { if (!opLock(p, l.id, i)) btns.push([`${D.name} (적 Lv${aLvl(a, D.tier)})`, () => { UI.close('dialog'); this.start(l, D.tier); }]); });
    btns.push(['취소', () => UI.close('dialog')]);
    UI.dialog(a.name, Ops.rules(p) + OP_DIFF.map((D, i) => { const w = opLock(p, l.id, i); return w ? `<div class="muted">${ICON('lock')} ${D.name} · ${w}</div>` : ''; }).join(''), btns);
  },

  start(l, tier = 1) {
    const p = G.player, a = ASSAULTS[l.id];
    if (p.level < a.minLevel - 2) { log(`${a.name}: Lv${a.minLevel - 2}부터 도전할 수 있다.`, '#f88'); return; }
    // 봉쇄 구역 안 일반 적은 철수 (이후 일반 스폰 중지)
    G.enemies = G.enemies.filter(e => e.def.boss || dist(e, l) > 1400);
    G.assault = { id: l.id, l, wave: -1, phase: 'ready', t: 0, wait: 3, boss: null, tier, pl: p.level, muts: tierMutators(tier) };
    if (G.assault.muts.length) log(`변형 규칙: ${G.assault.muts.map(m => `${MUTATORS[m].name}(${MUTATORS[m].desc})`).join(' · ')}`, '#ff8a5a');
    UI.toast(`어설트: ${a.name}${tier > 1 ? ` · ${OP_DIFF[opDiff(tier)].name}` : ''}`, `웨이브 ${a.waves.length}개 + 거점 보스 · 제한 시간 ${tierLimit(a, tier)}초 · 봉쇄선 밖으로 나갈 수 없음`);
    log(`어설트 개시: ${a.name}. 첫 웨이브 3초 전.`, '#ff9a5a');
    G.effects.push({ type: 'ring', x: l.x, y: l.y, t: 0, life: 1, color: '#ff6a4a', r: ASSAULT_R });
  },

  update(dt) {
    Ops.update(dt); // v1.98.28 작전 귀환 헬기
    const s = G.assault;
    if (!s) return;
    const p = G.player, a = ASSAULTS[s.id], l = s.l;
    if (p.dead) return this.end(false, '전투 불능');
    s.t += dt;
    if (s.t > tierLimit(a, s.tier)) return this.end(false, '제한 시간 초과');
    // 봉쇄선: 밖으로 나갈 수 없음
    const d = dist(p, l);
    if (d > ASSAULT_R - p.r) {
      const k = (ASSAULT_R - p.r) / d, nx = l.x + (p.x - l.x) * k, ny = l.y + (p.y - l.y) * k;
      if (!World.circleBlocked(nx, ny, p.r)) { p.x = nx; p.y = ny; }
    }
    const live = G.enemies.filter(e => e.assault && e.hp > 0), alive = live.length;
    // 동시에 최대 6마리, 원거리는 최대 3마리 (원거리 집중 사격으로 순삭 방지)
    if (s.queue && s.queue.length && (s.qT -= dt) <= 0 && alive < 6) {
      const ranged = live.filter(e => e.def.ranged).length, i = s.queue.findIndex(q => !ENEMIES[q.type].ranged || ranged < 3);
      if (i >= 0) { s.qT = 0.5; this.spawnOne(s.queue.splice(i, 1)[0]); }
    }
    this.unstick(dt);
    if (s.phase === 'fight' && !G.enemies.some(e => e.assault && e.hp > 0) && !(s.queue && s.queue.length)) { // v1.84.2 외부 점검: 마지막 대기 적을 방금 낸 프레임에 (스폰 전 수로) 웨이브 끝으로 보던 것
      if (s.wave === a.waves.length) return this.clear();
      s.phase = 'ready'; s.wait = 2.5;
      floatText(p.x, p.y - 40, '웨이브 정리!', '#9fd', 16);
    }
    if (s.phase === 'ready' && (s.wait -= dt) <= 0) {
      s.wave++; s.phase = 'fight';
      if (s.wave < a.waves.length) this.spawnWave(a.waves[s.wave], aLvl(a, s.tier));
      else this.spawnBoss(a);
    }
  },

  spot(r0, r1, rad) { // 봉쇄 구역 안 빈 자리
    const l = G.assault.l;
    for (let i = 0; i < 30; i++) {
      const ang = rand(0, TAU), r = rand(r0, r1), x = l.x + Math.cos(ang) * r, y = l.y + Math.sin(ang) * r;
      if (!World.circleBlocked(x, y, rad) && !World.buildingAt(x, y) && dist({ x, y }, G.player) > 140) return { x, y };
    }
    return null;
  },
  add(e) {
    const k = tierHp(G.assault.tier);
    e.assault = true; e.state = 'chase'; e.hp = e.maxHp = Math.round(e.maxHp * k * ASSAULT_HARD.hp); e.dmg *= ASSAULT_HARD.dmg * OP_DIFF[opDiff(G.assault.tier)].dmg; // v2.1.28 어설트 강화
    const m = G.assault.muts || []; // v1.15 변형 규칙
    if (m.includes('swift')) e.speed *= 1.25;
    if (m.includes('frenzy')) e.dmg *= 1.2;
    if (m.includes('armored')) e.armorMut = true;
    if (m.includes('volatile')) e.volatile = true;
    if (m.includes('regen')) e.regenMut = true;
    G.enemies.push(e); return e;
  },

  // 웨이브는 큐에 넣고 0.5초 간격으로 봉쇄선 가장자리에서 투입 (엘리트는 마지막에)
  spawnWave(w, lvl) {
    const s = G.assault, list = [];
    for (const [type, n] of Object.entries(w)) if (type !== 'elites') for (let i = 0; i < Math.round(n * ASSAULT_HARD.count); i++) list.push({ type, lvl: lvl + randInt(-1, 0) });
    for (let i = list.length - 1; i > 0; i--) { const j = randInt(0, i); [list[i], list[j]] = [list[j], list[i]]; }
    if ((s.muts || []).includes('horde')) { const t0 = Object.keys(w).find(k => k !== 'elites'); for (let i = 0; i < 3; i++) list.push({ type: t0, lvl }); }
    const el = (w.elites || 0) + (s.wave >= 1 ? ASSAULT_HARD.elite : 0) + ((s.muts || []).includes('horde') ? 1 : 0);
    for (let i = 0; i < Math.min(el, list.length); i++) list[list.length - 1 - i].elite = true;
    s.queue = list; s.qT = 0;
    log(`웨이브 ${s.wave + 1} / ${ASSAULTS[s.id].waves.length}, 적 ${list.length}`, '#ff9a5a');
    UI.toast(`웨이브 ${s.wave + 1}`, `적 ${list.length}${w.elites ? ` · 엘리트 ${w.elites}` : ''}`);
  },
  spawnOne(q) {
    const at = this.spot(ASSAULT_R * 0.55, ASSAULT_R * 0.9, ENEMIES[q.type].r + 4);
    if (!at) { G.assault.queue.push(q); return; }
    const e = this.add(makeEnemy(q.type, at.x, at.y, q.lvl));
    if (q.elite) Monsters.makeElite(e, Monsters.rollAffix(e.type));
    burst(e.x, e.y, '#ff6a4a', 8, 120, 0.4);
  },
  // 건물 뒤에 끼어 오래 안 보이는 적은 플레이어가 보이는 자리로 옮김 (진행 막힘 방지)
  unstick(dt) {
    const p = G.player;
    for (const e of G.enemies) {
      if (!e.assault || e.hp <= 0) continue;
      e.hideT = World.lineOfSight(e, p) ? 0 : (e.hideT || 0) + dt;
      if (e.hideT < 6) continue;
      for (let i = 0; i < 20; i++) {
        const at = this.spot(160, ASSAULT_R * 0.9, e.r + 4);
        if (at && World.lineOfSight(at, p)) { e.x = at.x; e.y = at.y; e.hideT = 0; burst(e.x, e.y, '#ff6a4a', 8, 120, 0.4); break; }
      }
    }
  },

  spawnBoss(a) {
    const b = a.boss, br = ENEMIES[b.base].r * b.scale + 4, at = this.spot(ASSAULT_R * 0.35, ASSAULT_R * 0.7, br) || this.spot(60, ASSAULT_R, br) || this.spot(0, ASSAULT_R * 1.2, Math.min(br, 24)) || { x: G.assault.l.x, y: G.assault.l.y + G.assault.l.size * TILE }; // v1.84.2 외부 점검: 자리를 못 찾으면 범위를 넓혀 다시 (벽 속 고정 좌표는 마지막 수단)
    const e = makeEnemy(b.base, at.x, at.y, aLvl(a, G.assault.tier) + 1);
    e.bossName = b.name; e.art = b.art; e.patterns = b.patterns; e.scale = b.scale; e.expMul = 6;
    e.hp = e.maxHp = Math.round(e.maxHp * b.hpMul * ASSAULT_HARD.boss); e.dmg *= b.dmgMul;
    e.r = Math.round(e.r * b.scale); e.fireMul = b.fireMul || 1; e.weight = e.def.weight * 5;
    if (b.affix) { e.affix = b.affix; e.announced = true; }
    this.add(e); G.assault.boss = e;
    log(`${ICON('warn')} 거점 보스 ${b.name} 출현!`, '#ffa53a');
    UI.bossIntro(b.name, '거점 보스', '#ffa53a'); // v2.1.12
    G.shake = Math.max(G.shake, 10);
  },

  par(a, tier = 1) { return Math.round(a.par * ASSAULT_HARD.time * OP_DIFF[opDiff(tier)].par); }, // 어려울수록 S 기준 시간 완화
  rank(t, a, tier = 1) { const par = this.par(a, tier); return t <= par ? 'S' : t <= par * 1.4 ? 'A' : 'B'; },

  clear() {
    const s = G.assault, p = G.player, a = ASSAULTS[s.id], l = s.l;
    const tier = s.tier || 1, t = Math.round(s.t), rk = this.rank(t, a, tier), R = RANKS[rk];
    const rec = p.assaults[s.id], first = !rec, dif = opDiff(tier), D = OP_DIFF[dif], lvl = aLvl(a, tier), cut = opCut(s.pl || p.level, s.id, dif), low = !dif && cut < 1, tm = 1 + 0.5 * (tier - 1);
    const exp = Math.round(dif ? PlayerStats.expNext(Math.min(p.level, MAX_LEVEL - 1)) * D.pct * cut * R.mul / 1.2 : cut * lvl * lvl * 81 /* v2.1.105 54 → 81 (Lv10 S 등급 = 한 레벨의 약 30%) · v2.1.104 18 → 54 */ * R.mul), credits = Math.round(lvl * 70 * R.mul * tm * cut);
    gainExp(exp); p.credits += credits;
    const zone = ZONES[l.zone].gear;
    const drop = it => G.drops.push({ x: p.x + rand(-40, 40), y: p.y + rand(-40, 40), kind: 'item', t: 0, item: it });
    // v2.1.14 확정 장비 없앰: 기본 장비는 등급에 따라 확률 · 특별 보상은 영웅 이상 확률 1개 — 못 받으면 부품으로 보상
    // v2.1.149 특별 보상은 난이도마다 첫 클리어만 (위협 6+ 는 깰 때마다 70% 라 렙업하며 되풀이하면 쏟아짐) · 기본 장비도 악몽 · 헬이라고 영웅 이상으로 올리지 않음
    const newDif = dif > 0 && opDiff((rec && rec.tier) || 1) < dif, special = first || newDif;
    let gotGear = false;
    if (Math.random() < ({ S: 0.75, A: 0.5, B: 0.3 }[rk] || 0.3) * (low ? cut : 1)) { gotGear = true; drop(randomGear(lvl + 1, R.bonus + 0.3 * dif + (rk === 'S' ? 0.5 : 0), R.min, zone)); }
    if (special && Math.random() < 0.6 + 0.1 * dif) { gotGear = true; drop(randomGear(lvl + 1, 2 + 0.3 * dif, 3, zone)); }
    if (!gotGear && !low) { Workshop.gain(6 + 2 * tier, 2 + dif, '작전 보급'); log('이번엔 쓸 만한 장비가 없었다. 대신 부품을 더 챙겼다.', '#aaa'); }
    if (tier >= 6) Weekly.on('mutator', tier); // v1.15 변형 규칙
    { const M = MYTH_DROP.assault; if (tier >= M.tier && 'SAB'.indexOf(rk) <= 'SAB'.indexOf(M.rank)) Math.random() < cut && rollMyth('assault', lvl, (k, o) => drop(o.item)); } // v1.53 신화: v2.1.149 헬 A 등급 이상 (예전 위협 5+)
    if (dif) { // v1.98.11 지역 필드 보스 고유 장비 — v2.1.149 악몽 10% · 헬 20% · S +5%p (예전 위협 6 = 36~51% · 8 = 60~75%)
      const pool = Object.keys(UNIQUES).filter(k => ECHO_ARTS.includes(UNIQUES[k].from));
      if (Math.random() < (D.uniq + (rk === 'S' ? 0.05 : 0)) * cut) { const it = makeUnique(pick(pool), lvl + 1); drop(it); log(`${ICON('star')} 작전 보상: ${it.name}`, '#ffb84a'); }
    }
    if (!low || Math.random() < cut) drop(makeConsumable('medkit', 1)); // v1.98.26 2 → 1
    if (low) Workshop.gain(1, 0, '작전 보급'); else Workshop.gain(4 + 'BAS'.indexOf(rk) * 3 + 2 * (tier - 1), 1 + 'BAS'.indexOf(rk) + (tier - 1), '작전 보급'); // 재료: 등급·위협 비례
    const better = !rec || 'SAB'.indexOf(rk) < 'SAB'.indexOf(rec.best) || t < rec.time;
    p.assaults[s.id] = { best: rec && 'SAB'.indexOf(rec.best) < 'SAB'.indexOf(rk) ? rec.best : rk,
      time: rec ? Math.min(rec.time, t) : t, clears: (rec ? rec.clears : 0) + 1, tier: Math.max(tier, (rec && rec.tier) || 1) };
    Bounty.on('assault', tier);
    const opNote = Ops.onClear(s.id, rk, tier, lvl, drop); // v1.98.28 작전 훈장
    UI.toast(`어설트 완료, 등급 ${rk}${dif ? ` · ${D.name}` : ''}`, `${t}초 (S ≤ ${this.par(a, tier)}초) · EXP +${fmt(exp)} · +${fmt(credits)}₵${first ? ' · 첫 클리어 보너스!' : ''}${opNote}`);
    log(`어설트 완료: ${a.name} ${D.name} 등급 ${rk} (${t}초)${better && rec ? ' 기록 갱신!' : ''}`, R.color);
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 1.2, color: R.color, r: 160 });
    burst(p.x, p.y, R.color, 40, 220, 0.9, 4);
    G.assault = null;
    saveGame();
  },

  end(ok, why) {
    const s = G.assault;
    for (const e of G.enemies) if (e.assault) e.hp = 0; // 남은 어설트 적 철수 (보상 없음)
    G.enemies = G.enemies.filter(e => e.hp > 0);
    log(`어설트 실패: ${why}`, '#f66'); if (G.op) { G.op = null; log('작전 실패. 걸어서 탈출 지점으로 나가야 한다.', '#f88'); }
    if (!G.player.dead) UI.toast('어설트 실패', why);
    G.assault = null;
  },

  trackerHtml() {
    const s = G.assault, a = ASSAULTS[s.id];
    const left = G.enemies.filter(e => e.assault && e.hp > 0).length, rem = Math.max(0, Math.ceil(tierLimit(a, s.tier) - s.t));
    const stage = s.wave >= a.waves.length ? '거점 보스' : s.wave < 0 ? '준비' : `웨이브 ${s.wave + 1} / ${a.waves.length}`;
    return `<b class="c-danger">${ICON('swords')} ${a.name}${s.tier > 1 ? ` · ${OP_DIFF[opDiff(s.tier)].name}` : ''}</b><br>${stage}${s.phase === 'fight' ? ` · 남은 적 <b>${left}</b>` : ''}`
      + `<br><span class="muted">${Math.floor(s.t)}초 · 예상 등급 ${this.rank(s.t, a, s.tier)} · 남은 시간 ${rem}초</span>`;
  },

  panelHtml(p) {
    let h = '<hr style="border-color:#333"><b>어설트 (거점 탈환전)</b> <span class="muted">발견한 랜드마크 앞에서 [E]</span>';
    for (const l of World.landmarks) {
      const a = ASSAULTS[l.id], rec = p.assaults[l.id];
      if (!a) continue;
      const state = !p.found.includes(l.id) ? `${ICON('lock')} ${l.name} 발견 필요` : rec ? `<b style="color:${RANKS[rec.best].color}">${rec.best}</b> 최고 ${rec.time}초 · ${rec.clears}회 · ${OP_DIFF[opDiff(rec.tier || 1)].name}` : '미도전 · 첫 클리어 시 영웅 장비';
      h += `<div class="step-row">${a.name} <span class="muted">Lv${a.minLevel}+</span> ${state}</div>`;
    }
    return h;
  },
};

// v1.98.28 작전 (v2.0 과 같이 열림 · V2_OPEN): 어설트를 「해도 그만」 곁다리에서 메인 축으로
// ① 작전 출격: 그 거점 어설트를 걸어가서 한 번 깨면(v2.1.149 · 예전엔 발견만) 출격 지도에서 바로 → 바로 어설트 → 클리어하면 15초 뒤 헬기 귀환 (그동안 전리품 줍기)
// ② 작전 훈장: 클리어마다 (S 3 · A 2 · B 1 · 악몽 +2 · 헬 +3) → 윤 중위 「훈장 교환」 (구급상자 · 영웅 보급 상자 · 고유 · 신화)
// ③ 주간 작전: 매주 거점 하나 — 훈장 ×2 · 그 주 첫 S 클리어에 전설 장비
const OPS_SHOP = [
  { name: '구급상자 2개', cost: 2, give: p => makeConsumable('medkit', 2) },
  { name: '작전 보급 상자 · 영웅 이상 장비 (내 레벨)', cost: 8, give: p => randomGear(p.level, 2, 3, null, false) /* v2.1.131 고렙 총은 훈장으로도 못 삼 */ },
  { name: '고유 장비 · 아직 없는 것부터 (내 레벨)', cost: 25, give: p => { const all = Object.keys(UNIQUES), had = (p.codex && p.codex.uniq) || {}, fresh = all.filter(k => !had[k]); return makeUnique(pick(fresh.length ? fresh : all), p.level); } }, // v2.0.25 아직 없는 것부터
  { name: '신화 무기 · 아직 없는 것부터', cost: 100, /* v2.0.3 60 → 100 */ lvl: MYTH_MIN, give: p => { const all = Object.keys(WEAPONS).filter(k => WEAPONS[k].myth), had = (p.codex && p.codex.myth) || {}, fresh = all.filter(k => !had[k]); return makeMyth(pick(fresh.length ? fresh : all), p.level); } },
];
const Ops = {
  on: () => V2_OPEN,
  mapOf(lid) { return Object.keys(MAPS).find(id => MAPS[id].landmark === lid && !MAPS[id].lab); },
  list(p) { return Object.keys(ASSAULTS).filter(id => p.assaults[id] && this.mapOf(id) && Raid.unlocked(this.mapOf(id))); },
  shut(p) { return Object.keys(ASSAULTS).filter(id => p.found.includes(id) && !p.assaults[id] && this.mapOf(id) && !demoShut(this.mapOf(id))); }, // 찾았지만 아직 못 깬 거점
  rules(p) { const m = weekMutators().map(k => MUTATORS[k].name); return p.level < OP_DIFF[1].lvl ? '' : `<div class="muted" style="margin:2px 0 6px">이번 주 변형 · 악몽 <b class="c-accent">${m[0]}</b> · 헬 <b class="c-accent">${m.slice(0, 3).join(' · ')}</b></div>`; },
  weekly() { const k = Object.keys(ASSAULTS); return k[weekNo() % k.length]; },
  medals(rk, tier, id, lv = G.player.level) { const i = opDiff(tier), c = opCut(lv, id, i), n = !i && c < 1 ? 1 : Math.max(1, Math.round(({ S: 3, A: 2, B: 1 }[rk] + Math.floor((tier - 1) / 2)) * c)); return id === this.weekly() ? n * 2 : n; },
  // 출격 지도 아래 「작전」 줄
  html(p) {
    if (!this.on()) return '';
    const L = this.list(p), wk = this.weekly();
    let h = `<div class="sum-head">${ICON('swords')} 작전 · 거점 탈환 <span class="muted">훈장 ${fmt(p.medals || 0)}개</span> <span class="dbtn ops-shop" data-opshop="1">훈장 교환</span></div>`;
    const X = this.shut(p);
    if (!L.length && !X.length) return h + '<div class="muted" style="margin:2px 0 8px">아직 뚫은 거점이 없다. 출격 중에 랜드마크를 찾아 어설트를 한 번 깨면 여기서 바로 나갈 수 있다.</div>';
    h += this.rules(p);
    h += '<div class="ops-grid">';
    for (const id of L) {
      const a = ASSAULTS[id], rec = p.assaults[id];
      h += `<div class="ops-card${id === wk ? ' wk' : ''}"><div class="mc-name">${a.name} <b style="color:${RANKS[rec.best].color}">${rec.best}</b>${id === wk ? ' <span class="mc-rec">이번 주 · 훈장 ×2</span>' : ''}</div>`
        + `<div class="mc-lv">${MAPS[this.mapOf(id)].name} · 권장 Lv${a.minLevel}+</div>`
        + `<div class="mc-diff">${OP_DIFF.map((D, i) => { const w = opLock(p, id, i); return w ? `<span class="dbtn off">${ICON('lock')} ${D.name}${w[0] === 'L' ? ` <small>${w}</small>` : ''}</span>` : `<span class="dbtn" data-op="${id}" data-tier="${D.tier}" style="border-color:${D.color};color:${D.color}">${D.name}${D.pct && p.level < MAX_LEVEL ? ` <small>경험치 ${Math.round(opPct(p, id, i) * 100)}%</small>` : !i && opCut(p.level, id, 0) < 1 ? ' <small>보상 적음</small>' : ''}</span>`; }).join('')}</div></div>`;
    }
    for (const id of X) h += `<div class="ops-card locked"><div class="mc-name">${ICON('lock')} ${ASSAULTS[id].name}</div><div class="mc-lv">${MAPS[this.mapOf(id)].name} · 권장 Lv${ASSAULTS[id].minLevel}+</div><div class="muted">어설트 1회 성공하면 열림</div></div>`;
    return h + '</div>';
  },
  bind(root) {
    root.querySelectorAll('[data-op]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); UI.close('dialog'); FirstRun.rules(() => this.go(b.dataset.op, +b.dataset.tier)); }; });
    root.querySelectorAll('[data-opshop]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); this.shop(); }; });
  },
  go(id, tier) {
    const p = G.player, m = this.mapOf(id); if (!this.list(p).includes(id) || opLock(p, id, opDiff(tier))) return;
    Raid.deploy(m, 0);
    const l = World.landmarks.find(x => x.id === id); if (!l) return;
    for (let k = 0; k < 24; k++) { const an = rand(0, TAU), r = ASSAULT_R * rand(0.45, 0.7), x = l.x + Math.cos(an) * r, y = l.y + Math.sin(an) * r; if (World.groundOk(x, y) && !World.circleBlocked(x, y, p.r)) { p.x = x; p.y = y; break; } }
    G.op = { id, tier }; G.exits = G.exits || [];
    Assault.start(l, tier);
  },
  // Assault.clear 에서: 훈장 · 주간 보너스 · 작전 출격이면 헬기
  onClear(id, rk, tier, lvl, drop) {
    if (!this.on()) return '';
    const p = G.player, n = this.medals(rk, tier, id, (G.assault && G.assault.pl) || p.level); p.medals = (p.medals || 0) + n;
    let note = ` · 작전 훈장 +${n}`;
    if (id === this.weekly() && rk === 'S' && (p.opWeek || 0) !== weekNo()) { p.opWeek = weekNo(); drop(randomGear(lvl + 1, 2.5, 4)); note += ' · 주간 작전 S 보상 (전설 장비)'; }
    if (G.op && G.op.id === id) { G.opT = 15; log('작전 완료. 15초 뒤 헬기가 내린다. 주변 전리품부터 챙겨라.', '#9fd'); }
    return note;
  },
  update(dt) {
    if (!(G.opT > 0)) return;
    const p = G.player; G.opT -= dt;
    if (Math.ceil(G.opT) !== Math.ceil(G.opT + dt) && G.opT <= 5 && G.opT > 0) floatText(p.x, p.y - 50, `헬기 ${Math.ceil(G.opT)}`, '#9fd', 14);
    if (G.opT <= 0) { G.opT = 0; G.op = null; if (p.raid && !p.dead) { for (const d of G.drops) if (d.kind === 'item' && !d.gone && dist(d, p) < ASSAULT_R * 1.5) pickupItem(d); Raid.extract(); } } // 못 주운 작전 보상은 헬기에 실어 감 (가방 자리만큼)
  },
  shop() {
    const p = G.player, btns = OPS_SHOP.map(o => [`${o.name} · 훈장 ${o.cost}${o.lvl && p.level < o.lvl ? ` · Lv${o.lvl}부터` : ''}`, () => {
      if (o.lvl && p.level < o.lvl) return log(`Lv${o.lvl}부터 바꿀 수 있다.`, '#f88');
      if ((p.medals || 0) < o.cost) return log('작전 훈장이 모자란다.', '#f88');
      const it = o.give(p); if (!addItem(it)) { if ((p.stash || []).length >= Camp.stashSize()) return log('가방도 창고도 꽉 찼다.', '#f88'); p.stash.push(it); log(`가방이 차서 창고로: ${itemName(it)}`, '#8cf'); }
      p.medals -= o.cost; Journal.onItem(it); SFX.play('coin'); log(`훈장 교환: ${itemName(it)}`, it.rarity >= 3 ? RARITIES[it.rarity].color : '#8cf'); saveGame(); this.shop(); }]);
    btns.push(['돌아가기', () => Raid.openMap()]);
    UI.dialog('훈장 교환 · 윤 중위', `"작전 뛰고 온 놈한테는 줄 게 있지." <span class="muted">가진 훈장 <b class="c-accent">${fmt(p.medals || 0)}</b>개 · 훈장은 어설트를 깰 때마다 (S 3 · A 2 · B 1 · 악몽 +2 · 헬 +3 · 이번 주 작전 ×2)</span>`, btns);
  },
};
