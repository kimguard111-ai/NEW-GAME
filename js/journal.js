// 도감 · 업적 · 기록 (v1.15): 임무 창(J)의 탭
// 도감: 처치한 적(이름 기준) · 손에 넣은 장비 종류(최고 등급) · 고유 장비 · 세트 조각
// 업적: 조건을 채우면 알림 + 작은 보상 (2초마다 확인)

const ACHIEVEMENTS = [ // v2.1.104 초반 업적 크레딧 줄임: 적 100 300→150 · 연속 25 1000→300 · 1장 500→200
  { id: 'k100',   name: '첫 소탕',        desc: '적 100마리 처치',       ok: p => p.totalKills >= 100, r: { credits: 150 } },
  { id: 'k1000',  name: '도시의 청소부',   desc: '적 1,000마리 처치',     ok: p => p.totalKills >= 1000, r: { credits: 2000, chip: 3 } },
  { id: 'k5000',  name: '전설의 생존자',   desc: '적 5,000마리 처치',     ok: p => p.totalKills >= 5000, r: { credits: 10000, chip: 10 } },
  { id: 'combo25', name: '연쇄 반응',      desc: '연속 처치 25',          ok: p => (p.bestCombo || 0) >= 25, r: { credits: 300 } },
  { id: 'combo50', name: '멈추지 않는 손', desc: '연속 처치 50',          ok: p => (p.bestCombo || 0) >= 50, r: { credits: 3000, chip: 3 } },
  { id: 'ext1',   name: '살아 돌아오다',   desc: '첫 탈출 성공',          ok: p => (p.rec.extracts || 0) >= 1, r: { credits: 200 } },
  { id: 'ext50',  name: '베테랑 수색대',   desc: '탈출 50회',             ok: p => (p.rec.extracts || 0) >= 50, r: { credits: 5000, chip: 5 } },
  { id: 'raid10m', name: '오래 버티기',    desc: '한 출격에서 10분 이상 버티고 탈출', ok: p => (p.rec.longRaid || 0) >= 600, r: { credits: 2000 } },
  { id: 'rich',   name: '한탕',            desc: '한 출격에서 크레딧 5,000 이상 들고 탈출', ok: p => (p.rec.bestRaidCr || 0) >= 5000, r: { chip: 4 } },
  { id: 'fb1',    name: '사냥꾼',          desc: '필드 보스 처치',        ok: p => (p.fieldBossKills || 0) >= 1, r: { credits: 500 } },
  { id: 'fb25',   name: '보스 사냥 전문가', desc: '필드 보스 25마리 처치', ok: p => (p.fieldBossKills || 0) >= 25, r: { credits: 6000, chip: 6 } },
  { id: 'titan',  name: '군주 토벌',       desc: '타이탄 처치',           ok: p => (p.bossKills || 0) >= 1, r: { credits: 3000, chip: 4 } },
  { id: 'chimera', name: '격리 해제',      desc: '키메라 처치',           ok: p => (p.labKills || 0) >= 1, r: { credits: 3000, chip: 4 } },
  { id: 'story',  name: '서울의 영웅',     desc: '이야기 6장 완료',       ok: p => p.quest && p.quest.ch >= 6, r: { credits: 10000, chip: 10 } }, // v2.0 7장이 생겨도 6장 기준
  { id: 'lv30',   name: '정점',            desc: 'Lv30 달성',             ok: p => p.level >= 30, r: { chip: 10 } },
  { id: 'seoulEnd', name: '강 너머',       desc: '제7장 완료 · 서울 편 끝 (v2.0)', ok: p => !!p.seoulEnd, r: { chip: 20 } },
  { id: 'lv40',   name: '정점 너머',       desc: 'Lv40 달성 (v2.0)',      ok: p => p.level >= 40, r: { chip: 20 } },
  { id: 'leg1',   name: '빛나는 것',       desc: '전설 장비 손에 넣기',   ok: p => Object.values(p.codex.items).some(r => r >= 4), r: { credits: 1000 } },
  { id: 'cx2',    name: '희귀 도감',       desc: '도감 희귀 등급 장비 칸 모두 밝히기', ok: p => Journal.gearKeys().every(k => (p.codex.items[k] ?? -1) >= 2), r: { credits: 3000, chip: 5 } }, // v1.68 도감 등급 완성
  { id: 'cx3',    name: '영웅 도감',       desc: '도감 영웅 등급 장비 칸 모두 밝히기', ok: p => Journal.gearKeys().every(k => (p.codex.items[k] ?? -1) >= 3), r: { credits: 10000, chip: 15 } },
  { id: 'cx4',    name: '전설 도감',       desc: '도감 전설 등급 장비 칸 모두 밝히기', ok: p => Journal.gearKeys().every(k => (p.codex.items[k] ?? -1) >= 4), r: { credits: 40000, chip: 40 } },
  { id: 'cxFoe',  name: '서울 생태 보고서', desc: '도감의 적 모두 쓰러뜨리기', ok: p => Journal.foeList().every(f => p.codex.kills[f.key]), r: { credits: 15000, chip: 15 } },
  { id: 'labB5',  name: '심연',            desc: '여의도 지하 연구소 B5 도달',   ok: p => (p.labBest || 0) >= LAB_FLOORS, r: { credits: 10000, chip: 10 } }, // v1.77
  { id: 'towerTop', name: '하늘 끝',        desc: '스카이타워 옥상의 바벨 원형체 처치', ok: p => (p.towerKills || 0) >= 1, r: { credits: 25000, chip: 25 } }, // v1.78
  { id: 'uniq1',  name: '전리품',          desc: '보스 고유 장비 손에 넣기', ok: p => Object.keys(p.codex.uniq).length >= 1, r: { chip: 5 } },
  { id: 'uniqAll', name: '수집가',         desc: '보스 고유 장비 9종 모두', ok: p => Object.keys(p.codex.uniq).length >= Object.keys(UNIQUES).length, r: { credits: 30000, chip: 30 } },
  { id: 'set3',   name: '세트 완성',       desc: '세트 3부위 착용',       ok: p => Object.keys(SETS).some(k => setCount(p, k) >= 3), r: { chip: 5 } },
  { id: 'plus10', name: '장인의 손길',     desc: '+10 강화 장비',         ok: p => Raid.allItems().concat(p.stash).some(it => (it.plus || 0) >= 10), r: { chip: 8 } },
  { id: 'camp',   name: '재건',            desc: '캠프 시설 하나를 3단계로', ok: p => Object.values(p.camp || {}).some(l => l >= 3), r: { credits: 3000 } },
  { id: 'campAll', name: '서울의 새 심장', desc: '캠프 시설 전부 3단계',  ok: p => Object.keys(FACILITIES).every(k => (p.camp || {})[k] >= 3), r: { credits: 20000, chip: 20 } },
  { id: 'tier5',  name: '위협 제압',       desc: '어설트 악몽 클리어',  ok: p => Object.values(p.assaults || {}).some(a => (a.tier || 1) >= 5), r: { chip: 6 } },
  { id: 'tier10', name: '불가능한 작전',   desc: '어설트 헬 클리어', ok: p => Object.values(p.assaults || {}).some(a => (a.tier || 1) >= 8), r: { credits: 20000, chip: 20 } },
  { id: 'ev20',   name: '현장 대응',       desc: '출격 사건 20개 완료',   ok: p => (p.rec.events || 0) >= 20, r: { credits: 3000, chip: 3 } },
  { id: 'clear1', name: '완전 소탕',       desc: '출격 맵의 적을 모두 처치', ok: p => (p.rec.clears || 0) >= 1, r: { credits: 3000, chip: 4 } },
  // v2.1.0 Steam 업적용 새 업적 6개 (나머지 12개는 위의 기존 업적에 연결 — STEAM_ACH)
  { id: 'ch1',    name: '첫 발걸음',       desc: '이야기 1장 완료',       ok: p => p.quest && p.quest.ch >= 1, r: { credits: 200 } },
  { id: 'myth1',  name: '신의 무기',       desc: '신화 무기 손에 넣기',   ok: p => Object.keys(p.codex.myth || {}).length >= 1 || Object.values(p.codex.items).some(r => r >= 5), r: { chip: 10 } },
  { id: 'dgKey',  name: '열쇠의 주인',     desc: '위험 건물의 큰 보급 상자 열기', ok: p => (p.rec.dgBig || 0) >= 1, r: { credits: 3000, chip: 3 } },
  { id: 'asl1',   name: '작전 개시',       desc: '어설트 처음 클리어',    ok: p => Object.keys(p.assaults || {}).length >= 1, r: { credits: 1500 } },
  { id: 'hs100',  name: '정조준',          desc: '헤드샷 100번 맞히기',   ok: p => (p.rec.headshots || 0) >= 100, r: { credits: 1500 } },
  { id: 'parts12', name: '부품 수집가',    desc: '총기 부품 12종 모두 손에 넣기', ok: p => Object.keys(p.rec.parts || {}).length >= 12, r: { credits: 5000, chip: 10 } },
  { id: 'perk6',  name: '완성된 생존자',   desc: '특성 6개 모두 선택',    ok: p => p.perks.filter(Boolean).length >= 6, r: { chip: 6 } },
];
if (!V2_OPEN) for (const id of ['lv40', 'seoulEnd']) ACHIEVEMENTS.splice(ACHIEVEMENTS.findIndex(a => a.id === id), 1); // v2.0 잠금

// v2.1.0 Steam 업적 이름 → 게임 업적 (docs/STEAM_ACHIEVEMENTS.md · 앱 ID 가 나오면 Steamworks 에 같은 API 이름으로 등록)
const STEAM_ACH = { first_raid: 'ext1', survivor: 'ext50', chapter1: 'ch1', seoul_end: 'story', hangang: 'seoulEnd', level40: 'lv40', legendary: 'leg1', mythic: 'myth1', dungeon_key: 'dgKey', assault: 'asl1', lab_b5: 'labB5', skytower: 'towerTop', kills100: 'k100', combo20: 'combo25', headshot100: 'hs100', parts12: 'parts12', enhance10: 'plus10', camp_full: 'campAll' };
const steamUnlock = id => { try { if (window.desktop && window.desktop.steamAch) for (const [s, a] of Object.entries(STEAM_ACH)) if (a === id) window.desktop.steamAch(s); } catch (e) { /* Steam 없으면 무시 */ } };

const Journal = {
  t: 0, tab: 'quest',

  // ---------- 기록 ----------
  ensure(p) {
    p.codex = p.codex || { kills: {}, items: {}, uniq: {}, sets: {} };
    for (const k of ['kills', 'items', 'uniq', 'sets', 'myth']) p.codex[k] = p.codex[k] || {}; if (p.codex.blade === undefined) p.codex.blade = Math.min(5, (p.codex.items.katana ?? -1) + 1); // v2.1.142 블레이드가 신화 칸으로 옮겨 가도 그동안 밝힌 칸만큼의 도감 보너스는 남김 // v1.63 myth = 탈출해서 확보한 신화 무기
    if (!p.mythChk) { p.mythChk = true; for (const it of [...(p.inventory || []), ...Object.values(p.equip || {}), ...(p.stash || [])]) if (it && it.rarity === 5 && !it.raid && WEAPONS[it.key]) p.codex.myth[it.key] = true; } // 이미 가진 것
    if (Lang.code === 'en' && !p.codex.koKey) { p.codex.koKey = true; for (const L of [ENEMIES, ELITES]) for (const d of Object.values(L)) if (d.ko && d.ko !== d.name && p.codex.kills[d.name]) { p.codex.kills[d.ko] = (p.codex.kills[d.ko] || 0) + p.codex.kills[d.name]; delete p.codex.kills[d.name]; } } // v2.1.137 시험판 영어로 하던 때 영어 이름으로 쌓인 처치 기록을 합침
    p.rec = p.rec || {}; p.ach = p.ach || {};
  },
  // v1.98.22 영구 보너스 (v2.0 새 시즌부터): 업적 1개 = 피해 · 최대 체력 +0.3% · 도감 10칸 = 치명타 +0.3%p · 받는 피해 -0.3%
  JB: { achDmg: 0.003, achHp: 0.003, cxStep: 10, cxCrit: 0.003, cxDr: 0.003 } /* 업적 35개 = +10.5% · 도감 164칸 = 16단계 치명타 +4.8%p · 받는 피해 -4.8% */,
  cxCells(p) { const c = p.codex, gk = this.gearKeys(); return gk.reduce((a, k) => a + Math.min(5, Math.max(0, (c.items[k] ?? -1) + 1)), 0) + this.foeList().filter(f => c.kills[f.key]).length + Object.keys(c.uniq).length + Object.keys(c.sets).length + Object.keys(c.myth || {}).length + (c.blade || 0); },
  calcBonus(p) {
    if (!V2_OPEN) { p.jb = null; return; }
    const a = ACHIEVEMENTS.filter(x => p.ach[x.id]).length, c = this.cxCells(p), st = Math.floor(c / this.JB.cxStep), J = this.JB;
    const prev = p.jb; p.jb = { a, c, st, dmg: a * J.achDmg, hp: a * J.achHp, crit: st * J.cxCrit, dr: st * J.cxDr };
    if (prev && st > prev.st && G.running) { UI.toast(`도감 ${c}칸 · 영구 보너스`, `치명타 +${(J.cxCrit * 100).toFixed(1)}%p · 받는 피해 -${(J.cxDr * 100).toFixed(1)}% (합계 치명타 +${(p.jb.crit * 100).toFixed(1)}%p · 받는 피해 -${(p.jb.dr * 100).toFixed(1)}%)`); SFX.play('quest'); }
  },
  bonusLine(p) { const b = p.jb; if (!b) return ''; const J = this.JB, nx = J.cxStep - b.c % J.cxStep;
    return `<div class="jb-line">영구 보너스 · 업적 ${b.a}개: <b>피해 · 최대 체력 +${(b.dmg * 100).toFixed(1)}%</b> · 도감 ${b.c}칸: <b>치명타 +${(b.crit * 100).toFixed(1)}%p · 받는 피해 -${(b.dr * 100).toFixed(1)}%</b> <span class="muted">(업적 하나마다 +${(J.achDmg * 100).toFixed(1)}% · 도감 ${J.cxStep}칸마다 · 다음까지 ${nx}칸)</span></div>`; },
  enemyName(e) { return e.bossName || (e.elite && ELITES[e.elite] && ELITES[e.elite].name) || (e.nest ? e.def.name : null) || e.def.name; },
  foeKey(e) { const E = !e.bossName && e.elite && ELITES[e.elite], d = E || e.def; return e.bossName || d.ko || d.name; }, // v2.1.137 저장용 이름: 화면 언어와 상관없이 늘 한국어
  onKill(e) {
    const p = G.player; this.ensure(p);
    const n = this.foeKey(e); p.codex.kills[n] = (p.codex.kills[n] || 0) + 1;
  },
  onItem(it) {
    const p = G.player; if (!p || !it || it.kind === 'cons') return; this.ensure(p);
    const prev = p.codex.items[it.key] ?? -1, r = it.rarity || 0;
    p.codex.items[it.key] = Math.max(prev, r);
    if (r > prev && r <= 4 && p.raid && this.gearKeys(true).includes(it.key)) { // v1.70 도감 새 칸 알림 (출격 중 주운 것만 · 신화는 따로 연출)
      const n = r - prev, R = RARITIES[r]; floatText(p.x, p.y - 58, `도감 +${n}`, R.color, 13);
      log(`${ICON('quest')} 도감 새 칸: ${R.name} ${GEAR_DEFS(it.key).name}${n > 1 ? ` (아래 등급 ${n - 1}칸 포함)` : ''}`, R.color); p.cxNew = true; this.badge();
    }
    if (r === 5 && p.raid && it.raid && !Object.values(p.equip).includes(it) && !p.mythTip) { p.mythTip = true; setTimeout(() => UI.toast('신화 무기는 끼고 있자', '무기 칸(1·2번)에 끼워 둔 신화 무기는 죽어도 남는다. 가방에 넣어 두면 시체 가방행이다.'), 1500); } // v1.70 v1.69 규칙 안내 (한 번)
    if (it.unique && !p.codex.uniq[it.unique] && p.raid) { log(`${ICON('quest')} 도감 새 칸: 고유 ${UNIQUES[it.unique].name}`, '#ff5aa0'); p.cxNew = true; this.badge(); }
    if (it.unique) p.codex.uniq[it.unique] = true;
    if (it.set) for (const [slot, key] of Object.entries(SETS[it.set].pieces)) if (key === it.key) p.codex.sets[it.set + ':' + slot] = true;
  },
  // v1.63 신화 확보: 들고 탈출한 순간 (주웠을 때가 아니라 내 것이 됐을 때) — 처음이면 크게
  onMythSecured(items) {
    const p = G.player; this.ensure(p);
    for (const it of items.filter(it => it.rarity === 5 && WEAPONS[it.key] && WEAPONS[it.key].myth)) {
      const first = !p.codex.myth[it.key]; p.codex.myth[it.key] = true;
      const n = Object.keys(p.codex.myth).length, all = Object.keys(WEAPONS).filter(k => WEAPONS[k].myth).length, mc = RARITIES[5].color;
      UI.toast(`신화 무기 확보${first ? '' : ' (중복)'}`, `${itemName(it)} · 신화 ${n} / ${all}${n === all && first ? ' · 전부 모았다!' : ''}`);
      log(`신화 무기를 들고 살아 돌아왔다: ${itemName(it)} (${n}/${all})`, mc);
      if (first) { G.flash = { color: mc, t: 0, life: 1.0, a: 0.4 }; SFX.play('legend', 3); }
    }
  },
  onExtract(r, credits) {
    const p = G.player; this.ensure(p);
    p.rec.extracts = (p.rec.extracts || 0) + 1;
    p.rec.longRaid = Math.max(p.rec.longRaid || 0, Math.round(r.t));
    p.rec.bestRaidCr = Math.max(p.rec.bestRaidCr || 0, credits);
    p.rec.bestRaidKills = Math.max(p.rec.bestRaidKills || 0, r.kills || 0);
  },
  onEvent() { const p = G.player; this.ensure(p); p.rec.events = (p.rec.events || 0) + 1; },

  // ---------- 업적 확인 ----------
  update(dt) {
    if ((this.t -= dt) > 0) return;
    this.t = 2;
    const p = G.player; if (!p || p.dead) return;
    this.ensure(p); this.calcBonus(p);
    if (!this.steamSynced && window.desktop && window.desktop.steamAch) { this.steamSynced = true; for (const id of Object.keys(p.ach)) steamUnlock(id); } // 켤 때 이미 달성한 업적도 Steam 에 맞춤
    for (const a of ACHIEVEMENTS) {
      if (p.ach[a.id]) continue;
      let ok = false; try { ok = a.ok(p); } catch (e) { ok = false; }
      if (!ok) continue;
      p.ach[a.id] = Date.now(); steamUnlock(a.id);
      if (a.r.credits) p.credits += a.r.credits;
      if (a.r.chip) Workshop.gain(0, a.r.chip);
      const rw = [a.r.credits ? `+${fmt(a.r.credits)}₵` : '', a.r.chip ? `전자 부품 +${a.r.chip}` : '', V2_OPEN ? `영구 피해 · 체력 +${(this.JB.achDmg * 100).toFixed(1)}%` : ''].filter(Boolean).join(' · '); this.calcBonus(p);
      UI.toast(`업적: ${a.name}`, `${a.desc} · ${rw}`);
      log(`${ICON('star')} 업적: ${a.name} (${a.desc}) ${rw}`, '#ffd76a');
      SFX.play('quest');
      return; // 한 번에 하나씩
    }
  },

  // ---------- 화면 (임무 창 탭) ----------
  tabsHtml() {
    const t = (id, name) => `<button class="jtab${this.tab === id ? ' on' : ''}" data-jtab="${id}">${name}</button>`;
    const p = G.player; this.ensure(p);
    const n = ACHIEVEMENTS.filter(a => p.ach[a.id]).length;
    return `<div class="jtabs">${t('quest', '임무')}${t('codex', '도감')}${t('ach', `업적 ${n}/${ACHIEVEMENTS.length}`)}${t('rec', '기록')}</div>`;
  },
  badge() { const b = document.querySelector('#menu-buttons [data-panel="quest"]'); if (b) b.classList.toggle('new', !!(G.player && G.player.cxNew)); }, // v1.70 미션 버튼 점 = 도감에 새 칸
  gearKeys(all) { return [...Object.keys(WEAPONS).filter(k => !WEAPONS[k].myth && (all || !(WEAPONS[k].elite || WEAPONS[k].side))), /* v2.1.131 고렙 총은 도감에 보이지만(all) 도감 보너스 · 등급 업적 계산에는 안 넣음 (수치 그대로) */ ...Object.keys(ARMORS), ...Object.keys(HELMETS)]; }, // v1.68 도감 장비 목록
  // v1.68 도감 적 목록: g = 등급 (0 일반 · 1 정예 · 2 필드 보스 · 3 어설트 보스 · 4 최종) · art = 초상화 그림 키
  foeList() {
    if (this._foes) return this._foes;
    const V2X = V2_OPEN ? [] : ['drowned', 'sumun', 'leech', 'heuksu']; // v1.98.32 v2.0 잠겨 있을 땐 v2.0 적은 도감에서 뺌 (하누라님: 일반 · 정예 · 필드 보스 칸 하나씩이 안 채워짐)
    const L = [], seen = new Set(), add = (d, art, g, hint) => { const key = d.ko || d.name; if (!seen.has(key) && !V2X.includes(art)) { seen.add(key); L.push({ name: d.name, key, art, g, hint }); } }; // key = 처치 기록에 쓰는 한국어 이름
    for (const [k, d] of Object.entries(ENEMIES)) if (!d.boss) add(d, d.art || k, 0);
    for (const [k, d] of Object.entries(ELITES)) add(d, k, 1, '??? · 이야기 중 나타나는 정예');
    for (const d of Object.values(FIELD_BOSSES)) add(d, d.art, 2, '미확인 · 필드 보스');
    for (const a of Object.values(ASSAULTS)) add(a.boss, a.boss.art, 3, '??? · 어설트 작전의 끝');
    for (const [k, d] of Object.entries(ENEMIES)) if (d.boss) add(d, d.art || k, 4, '??? · 방사능 지대의 군주');
    add(LAB_BOSS, LAB_BOSS.art, 4, '??? · 격리 연구소 깊은 곳');
    add(TOWER_BOSS, TOWER_BOSS.art, 4, '??? · 스카이타워 옥상'); // v1.78
    return (this._foes = L);
  },
  // v1.68 적 초상화: 서 있는 그림 첫 칸을 작게 (그림이 없거나 덜 읽혔으면 빈 칸 · 다음에 다시)
  portrait(key) {
    const P = this._por || (this._por = {}); if (P[key]) return P[key];
    const s = ART.sprites[key];
    if (!s || !s.ready) return 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
    try {
      const cw = s.w || s.cell, row = (s.anims.idle || Object.values(s.anims)[0])[0], t = document.createElement('canvas'); t.width = cw; t.height = s.cell;
      const tg = t.getContext('2d'); tg.drawImage(s.img, 0, row * s.cell, cw, s.cell, 0, 0, cw, s.cell);
      const d = tg.getImageData(0, 0, cw, s.cell).data; let x0 = cw, y0 = s.cell, x1 = 0, y1 = 0; // 그림이 있는 범위만 잘라 크게
      for (let y = 0; y < s.cell; y++) for (let x = 0; x < cw; x++) if (d[(y * cw + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < x0) { x0 = y0 = 0; x1 = cw - 1; y1 = s.cell - 1; }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, k = 60 / Math.max(bw, bh), c = document.createElement('canvas'); c.width = c.height = 64;
      c.getContext('2d').drawImage(t, x0, y0, bw, bh, (64 - bw * k) / 2, 62 - bh * k, bw * k, bh * k);
      return (P[key] = c.toDataURL());
    } catch (e) { return (P[key] = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='); }
  },
  bodyHtml() {
    const p = G.player; this.ensure(p);
    if (this.tab === 'codex') { if (p.cxNew) { p.cxNew = false; this.badge(); } // v1.68 도감: 장비는 등급(티어)별 · 못 찾은 것은 실루엣 · 적은 등급별 초상화
      const sub = this.cxTab || 'gear', st = (id, name) => `<button class="jtab cxsub${sub === id ? ' on' : ''}" data-cxtab="${id}">${name}</button>`;
      const tile = (on, img, name, col, tip, extra = '') => `<div class="cxt${on ? '' : ' no'}" title="${tip}" style="${on && col ? `border-color:${col}55` : ''}">${img}<span style="${on && col ? `color:${col}` : ''}">${on ? name : '???'}</span>${extra}</div>`;
      const head = (name, got, all, col, note = '') => `<div class="cxh"><b style="color:${col}">${name}</b> <span class="muted">${got} / ${all}${note ? ' · ' + note : ''}</span>${got >= all ? ' <span class="cxdone">완성</span>' : ''}</div><div class="cxbar"><i style="width:${Math.round(got / all * 100)}%;background:${col}"></i></div>`;
      const gk = this.gearKeys(true), cnt = t => gk.filter(k => (p.codex.items[k] ?? -1) >= t).length;
      const fs = this.foeList(), fGot = fs.filter(f => p.codex.kills[f.key]).length;
      const uk0 = Object.keys(UNIQUES), mk0 = Object.keys(WEAPONS).filter(k => WEAPONS[k].myth);
      let h = this.bonusLine(p) + `<div class="jtabs cxsubs">${st('gear', `장비 ${gk.reduce((a, k) => a + Math.max(0, (p.codex.items[k] ?? -1) + 1), 0)}/${gk.length * 5}`)}${st('rare', `고유 · 신화 ${uk0.filter(k => p.codex.uniq[k]).length + mk0.filter(k => p.codex.myth[k]).length}/${uk0.length + mk0.length}`)}${st('foe', `적 ${fGot}/${fs.length}`)}</div>`; // v2.1.90 고유 · 신화 · 세트는 따로 (한 탭에 다 있어 길게 스크롤되던 것)
      if (sub === 'foe') { h += `<div class="muted cxnote" id="cx-tip">${IS_TOUCH ? '칸을 누르면' : '칸에 마우스를 올리면'} 처치 수 · 힌트.</div>`;
        for (const [g, gname, col] of [[0, '일반 적', '#cfcfcf'], [1, '정예', '#ffd76a'], [2, '필드 보스', '#ff9a4a'], [3, '어설트 보스', '#ff6a5a'], [4, '최종 보스', RARITIES[5].color]]) {
          const L = fs.filter(f => f.g === g); if (!L.length) continue;
          h += head(gname, L.filter(f => p.codex.kills[f.key]).length, L.length, col) + '<div class="cxg foe">';
          for (const f of L) { const c = p.codex.kills[f.key]; h += tile(c, `<img class="cxp" src="${this.portrait(f.art)}" alt="">`, f.name, col, c ? `${f.name} · ${fmt(c)}마리 처치` : (f.hint || '아직 쓰러뜨리지 못한 적'), c ? `<em>${fmt(c)}</em>` : ''); }
          h += '</div>';
        }
        return h;
      }
      if (sub === 'gear') { // v2.1.90 등급은 한 번에 하나 (다섯 등급 110칸이 한 줄로 이어져 스크롤되던 것)
        const cr = this.cxR ?? 0;
        h += `<div class="jtabs cxsubs cxr">${[0, 1, 2, 3, 4].map(t => `<button class="jtab${cr === t ? ' on' : ''}" data-cxr="${t}" style="color:${RARITIES[t].color}">${RARITIES[t].name} ${cnt(t)}/${gk.length}</button>`).join('')}</div>`;
        h += `<div class="muted cxnote" id="cx-tip">같은 장비라도 더 높은 등급을 손에 넣어야 칸이 밝혀진다. ${IS_TOUCH ? '칸을 누르면' : '칸에 마우스를 올리면'} 힌트.</div>`;
        const R = RARITIES[cr]; h += head(R.name, cnt(cr), gk.length, R.color) + '<div class="cxg">';
        for (const k of gk) { const D = GEAR_DEFS(k), on = (p.codex.items[k] ?? -1) >= cr; h += tile(on, ICON(D.icon || k), D.name, R.color, on ? `${R.name} ${D.name}` : `??? · Lv${D.lvl || 1}+ 장비`); }
        return h + '</div>';
      }
      h += `<div class="muted cxnote" id="cx-tip">${IS_TOUCH ? '칸을 누르면' : '칸에 마우스를 올리면'} 힌트.</div>`;
      const uk = Object.keys(UNIQUES), ug = uk.filter(k => p.codex.uniq[k]).length;
      h += head('고유', ug, uk.length, '#ff5aa0', '필드·지역 보스 전용') + '<div class="cxg">';
      for (const k of uk) { const U = UNIQUES[k], on = p.codex.uniq[k]; h += tile(on, ICON(WEAPONS[U.key] ? WEAPONS[U.key].icon || U.key : U.key), U.name, '#ff5aa0', on ? `${U.name} — ${U.desc}` : `??? · ${U.boss}에게서`); }
      const mk = Object.keys(WEAPONS).filter(k => WEAPONS[k].myth), mc = RARITIES[5].color, mg = mk.filter(k => p.codex.myth[k]).length;
      h += '</div>' + head('신화', mg, mk.length, mc, 'Lv34부터 · 키메라 · 스카이타워 옥상 · 던전 하드 · 어설트 헬 A 이상 · 탈출해야 등록') + '<div class="cxg myth">';
      for (const k of mk) { const on = p.codex.myth[k]; h += tile(on, ICON(WEAPONS[k].icon || k), WEAPONS[k].name, mc, on ? `${WEAPONS[k].name} — ${WEAPONS[k].role || ''}` : '??? · 신화 무기'); }
      h += '</div><div class="cxh"><b>세트</b></div><div class="codex">';
      for (const [sid, S] of Object.entries(SETS)) h += `<div class="cx"><span style="color:${S.color}">${S.name}</span><span>${['weapon', 'armor', 'helmet'].map(sl => p.codex.sets[sid + ':' + sl] ? '■' : '□').join('')}</span></div>`;
      return h + '</div>';
    }
    if (this.tab === 'ach') {
      let h = this.bonusLine(p) + '<div class="muted">조건을 채우면 보상은 알아서 들어온다.</div>';
      for (const a of ACHIEVEMENTS) {
        const ok = p.ach[a.id], rw = [a.r.credits ? `${fmt(a.r.credits)}₵` : '', a.r.chip ? `전자 부품 ${a.r.chip}` : ''].filter(Boolean).join(' · ');
        h += `<div class="ach${ok ? ' ok' : ''}">${ok ? ICON('star') : ICON('star', 'dim')} <b>${a.name}</b> <span class="muted">${a.desc} (${rw})</span></div>`;
      }
      return h;
    }
    if (this.tab === 'rec') {
      const r = p.rec, pt = p.playTime || 0;
      const row = (k, v) => `<div class="stat-row"><span>${k}</span><b>${v}</b></div>`;
      return row('플레이 시간', `${Math.floor(pt / 3600)}시간 ${Math.floor(pt % 3600 / 60)}분`) + row('처치', fmt(p.totalKills)) + row('최대 연속 처치', p.bestCombo || 0)
        + row('사망 횟수', p.deaths || 0) + row('탈출 성공', r.extracts || 0) + row('가장 오래 버틴 출격', `${Math.floor((r.longRaid || 0) / 60)}분 ${(r.longRaid || 0) % 60}초`)
        + row('한 출격 최대 크레딧', `₵${fmt(r.bestRaidCr || 0)}`) + row('한 출격 최대 처치', r.bestRaidKills || 0) + row('완료한 출격 사건', r.events || 0) + row('맵 완전 소탕', r.clears || 0)
        + row('필드 보스 / 타이탄 / 키메라', `${p.fieldBossKills || 0} / ${p.bossKills || 0} / ${p.labKills || 0}`)
        + row('여의도 지하 연구소 최고 층', p.labBest ? `B${p.labBest}${p.labBest >= LAB_FLOORS ? ' (끝까지)' : ''}` : '-') // v1.77
        + row('스카이타워 최고 층', p.towerBest ? `${DUNGEONS.tower.label(p.towerBest)}${p.towerBest >= DUNGEONS.tower.floors ? ' (끝까지)' : ''}` : '-') + row('바벨 원형체 처치', p.towerKills || 0) // v1.78
        + row('고유 장비', `${Object.keys(p.codex.uniq).length} / ${Object.keys(UNIQUES).length}`) + row('신화 무기', `${Object.keys(p.codex.myth || {}).length} / ${Object.keys(WEAPONS).filter(k => WEAPONS[k].myth).length}`) // v1.63
        + row('어설트 최고 난이도 · S 등급', (() => { const a = Object.values(p.assaults || {}); return a.length ? `${OP_DIFF[opDiff(Math.max(...a.map(x => x.tier || 1)))].name} · S ${a.filter(x => x.best === 'S').length}곳` : '-'; })()) + row('업적', `${ACHIEVEMENTS.filter(a => p.ach[a.id]).length} / ${ACHIEVEMENTS.length}`);
    }
    return null; // 임무 탭은 기존 내용
  },
  bind(root) {
    root.querySelectorAll('[data-jtab]').forEach(b => { b.onclick = () => { this.tab = b.dataset.jtab; SFX.play('ui'); UI.refreshQuest(); }; });
    root.querySelectorAll('.cxt[title]').forEach(t => { t.onclick = () => { const tip = root.querySelector('#cx-tip'); if (tip) { tip.textContent = t.title; tip.classList.remove('muted'); } }; }); // v1.70 폰은 마우스 힌트가 없어서 누르면 위에 표시
    root.querySelectorAll('[data-cxtab]').forEach(b => { b.onclick = () => { this.cxTab = b.dataset.cxtab; SFX.play('ui'); UI.refreshQuest(); }; }); // v1.68 도감 장비 / 적
    root.querySelectorAll('[data-cxr]').forEach(b => { b.onclick = () => { this.cxR = +b.dataset.cxr; SFX.play('ui'); UI.refreshQuest(); }; }); // v2.1.90 도감 장비 등급
  },
};
