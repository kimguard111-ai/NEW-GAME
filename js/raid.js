// 출격 · 탈출 (v1.3, Escape from Duckov 방식)
// 캠프(거점)에서 맵을 골라 출격 → 맵 가장자리의 탈출 지점에 5초 머물면 귀환
// 이번 출격에서 주운 장비(it.raid)·크레딧은 탈출해야 확정. 죽으면 그것만 잃음 (장착하고 있어도 이번 출격에서 주운 것이면 잃음)
// 캠프에서 가져간 장비·창고·이야기 보상·재료는 안전

const EXTRACT_TIME = 5;   // 탈출 지점에 머무는 시간 (초)
const EXTRACT_R = 70;     // 탈출 지점 반경 (px)
const STASH_SIZE = 48; // 기본값 — v1.13부터 실제 크기는 Camp.stashSize() (창고 증축)

// v1.56 맵마다 첫 재난문자 (실제 기관·상호 없이 그 시절 문자 말투)
const MAP_SMS = {
  myeongdong: '[서울특별시] 중구 일대 감염체 무리 이동 중. 지하상가 진입 금지. 생존자는 시청역 대피소로 이동 바랍니다.',
  jongno: '[서울특별시] 종로구 무장 약탈 집단 출몰. 단독 이동을 자제하고 큰길을 이용하십시오.',
  yongsan: '[군 당국] 용산 일대 무인 경비 체계 오작동. 철조망·검문소 접근 금지.',
  yeouido: '[서울특별시] 영등포구 방사능 수치 위험 단계. 방독면 없이 장시간 체류 금지.',
  gangnam: '[서울특별시] 강남구 민간 군사회사 무단 점거. 교전 위험 지역입니다.',
  jamsil: '[서울특별시] 송파구 변이체 둥지 확산. 호수 주변 접근을 금지합니다.',
  lab: '[방역 당국] 지하 연구시설 격리 해제 경보. 생물학적 위험. 즉시 대피하십시오.',
};
const Raid = {
  // v2.1.34 처음 세 지역은 앞 지역에서 출격을 2번(탈출 · 사망 모두) 마쳐야 열림 — 첫 출격만에 다음 맵까지 가던 것 (이미 지나간 사람 · Lv15+ 는 그대로)
  runsOf(id) { const r = G.player.rec; return (r && r.runs && r.runs[id]) || 0; },
  runsNeed(id) { const p = G.player, i = CHAPTER_MAP.indexOf(id); if (i < 1 || i > 3 || p.quest.ch > i || p.level >= 15 || this.runsOf(id) > 0 || (typeof TEST_BUILD !== 'undefined' && TEST_BUILD && p.god)) return null; const prev = CHAPTER_MAP[i - 1], n = this.runsOf(prev); return n >= 2 ? null : { prev, n }; },
  runsNote(id) { const q = this.runsNeed(id); return q ? `「${MAPS[q.prev].name}」 출격 2번 필요 (${q.n}/2)` : ''; },
  unlocked(id) { const d = MAPS[id]; return !!d && !demoShut(id) && !this.runsNeed(id) && (V2_MAP || id !== 'hangang') && (d.chapter === undefined || G.player.quest.ch >= d.chapter) && (!d.minLv || G.player.level >= d.minLv) && (!d.needLab || (G.player.labKills || 0) >= 1) && (!d.needSeoul || G.player.quest.ch >= 7) && (!d.needCh || G.player.quest.ch >= d.needCh || (typeof TEST_BUILD !== 'undefined' && TEST_BUILD && G.player.god)); }, // v1.77 연구소는 Lv30부터 · v1.78 타워는 키메라 처치 뒤
  inRaid() { return World.map !== 'camp'; },

  // 출격 지도 (작전 장교 대화)
  openMap() {
    const p = G.player, btns = [], med = (p.inventory.find(i => i.key === 'medkit') || { count: 0 }).count;
    let h = '<div class="mc-intro">"어디로 나갈 건가? 뭘 줍든 살아서 돌아와야 네 거야." <span class="muted">카드를 누르면 바로 나간다</span></div>'
      + `<div class="prep">출격 준비: 체력 <b style="color:${p.hp < PlayerStats.maxHp(p) * 0.7 ? '#ff8a8a' : 'inherit'}">${Math.round(p.hp)}/${PlayerStats.maxHp(p)}</b>${p.hp < PlayerStats.maxHp(p) * 0.7 ? ' <span class="c-danger">(의무관 서진에게 치료부터)</span>' : ''} · ${ICON('medkit')} 구급상자 <b>${med}</b> · 탄약 ${Object.entries(AMMO).map(([k, a]) => `<span title="${a.name}">${ICON('ammo_' + k)} <b>${fmt(p.ammo[k] || 0)}</b></span>`).join(' ')} · 가방 <b>${Bag.used()}/${Bag.cells()}칸</b> · ₵${fmt(p.credits)}</div>`;
    const mn = Math.min(3, medRoom()), m3 = medPrice(p.level) * mn; if (mn > 0) btns.push([`${ICON('medkit')} +${mn} (${fmt(m3)}₵)`, () => { if (p.credits < m3) return log('크레딧이 모자란다.', '#f88'); if (!addItem(makeConsumable('medkit', mn))) return log('가방이 꽉 찼다.', '#f88'); p.credits -= m3; SFX.play('coin'); this.openMap(); }]);
    for (const [k, a] of Object.entries(AMMO)) btns.push([`${ICON('ammo_' + k)} ${a.name} +${a.pack} (${a.price}₵)`, () => { if ((p.ammo[k] || 0) >= ammoCap(p, k)) return log(`${josa(a.name, '은는')} 더 들 수 없다 (최대 ${ammoCap(p, k)})`, '#f88'); if (p.credits < a.price) return log('크레딧이 모자란다.', '#f88'); addAmmo(p, k, a.pack); p.credits -= a.price; SFX.play('ammo'); this.openMap(); }]); // v1.33 탄약 4종
    const TAB = Ops.on() ? (this.mapTab || 'go') : 'go', opList = Ops.on() ? Ops.list(p) : [], opNew = (p.opSeen = (p.opSeen || []).filter(id => opList.includes(id)), opList).some(id => !(p.opSeen || []).includes(id)); // v2.0.5 새 작전을 발견하면 탭에 「!」 // v2.0.4 출격 · 작전 · 도전 탭
    if (Ops.on()) h += `<div class="jtabs mtabs">${[['go', '출격'], ['ops', `작전${opNew && TAB !== 'ops' ? ' <b class="mtab-new">!</b>' : ''}`], ['chal', '도전']].map(([id, n]) => `<button class="jtab${TAB === id ? ' on' : ''}" data-mtab="${id}">${n}</button>`).join('')}</div>`;
    // v1.53.1 3×2 카드 (지하 연구소는 아래 가로 한 줄) · 지금 갈 곳에 「추천」 — 한 줄 목록이라 출격 버튼을 못 찾던 것
    const story = CHAPTER_MAP[p.quest.ch], rec = story && this.unlocked(story) ? story : [...MAP_ORDER].reverse().find(id => !MAPS[id].lab && this.unlocked(id) && ZONES[MAPS[id].zone].lvl[0] <= p.level) || 'myeongdong';
    const card = (id, feat) => {
      const d = MAPS[id], z = ZONES[d.zone], ok = this.unlocked(id), gr = p.graves[id], lm = d.card ? { file: d.card } : d.landmark && ART.landmarks[d.landmark];
      const ev = ok && Camp.lv('radio') >= 1 && Camp.planFor(id).length ? `<div class="mc-ev">${ICON('radio')} ${Camp.planFor(id).map(k => EVENT_DEFS[k].name).join(' · ')}</div>` : ''; // v1.13 무전실 미리 보기
      return `<div class="map-card${ok ? ' go' : ' locked'}${id === rec && ok ? ' rec' : ''}${d.lab || feat ? ' wide' : ''}"${ok ? ` data-map="${id}"` : ''}>`
        + (lm ? `<img class="mc-art${d.card ? ' scene' : ''}" src="${artURL(lm.file)}" alt="">` : `<div class="mc-art ico-art">${ICON(d.tower ? 'warn' : d.lab ? 'chip' : 'map')}</div>`)
        + `<div class="mc-body"><div class="mc-name">${ok ? '' : ICON('lock') + ' '}${d.name}${d.lab ? ' <span class="mc-chal">도전</span>' : ''}${id === rec && ok ? ' <span class="mc-rec">추천</span>' : ''}</div>`
        + `<div class="mc-lv">${d.lab ? (D => `도전 · ${D.label(1)}~${D.label(D.floors)} · 적 Lv${D.lv(1)}~${D.lv(D.floors)}${p[D.best] ? ` · 최고 ${D.label(p[D.best])}` : ''}${gr && gr.floor ? ` · 가방 ${D.label(gr.floor)}` : ''}`)(DUNGEONS[id]) : `Lv${z.lvl[0]}~${z.lvl[1]}`}</div><div class="mc-desc"${ok && d.short ? ` title="${z.desc}"` : ''}>${ok ? (d.short || z.desc) : demoShut(id) ? '정식판에서 이어진다' : this.runsNote(id) || d.lock || `「${CHAPTERS[d.chapter].title}」에서 해금`}</div>`
        + (gr ? `<div class="mc-grave">${ICON('skull')} 시체 가방 (장비 ${gr.items.length})</div>` : '') + ev
        + (ok && diffOpen(p, id) > 0 ? `<div class="mc-diff">${DIFFS.map((D, i) => `<span class="dbtn" data-diff="${i}" style="border-color:${D.color};color:${D.color}">${D.name}${i ? ` <small>경험치 ×${D.exp} · 신화 ×${D.myth}</small>` : ''}</span>`).join('')}</div>` : ok && DIFF_MAPS.includes(id) ? `<div class="muted" style="font-size:11px">${ICON('lock')} 하드: ${id === 'lab' ? 'B5 키메라' : '옥상 뿌리'}를 쓰러뜨리면</div>` : '') // v1.98.13 던전 하드 (전: 잠실 하드 · 헬)
        + (ok ? '<div class="mc-go">출격</div>' : '') + '</div></div>';
    };
    const norm = MAP_ORDER.filter(id => !MAPS[id].lab), chal = MAP_ORDER.filter(id => MAPS[id].lab);
    const soon = (t, d) => `<div class="map-card locked"><div class="mc-art ico-art">${ICON('lock')}</div><div class="mc-body"><div class="mc-name">${ICON('lock')} ${t}</div><div class="mc-lv">${d}</div></div></div>`;
    if (TAB === 'ops') h += `<div class="mc-intro muted" style="margin:6px 0">네가 한 번 뚫은 거점으로 바로 들어간다. 끝나면 헬기를 보내지.</div>` + Ops.html(p);
    else if (TAB === 'chal') h += `<div class="sum-head">서울 · 여의도 지하 · 스카이타워 <span class="muted">층마다 강해지는 도전 · 클리어하면 하드</span></div><div class="map-grid dun chal">${chal.map(card).join('')}</div>`
      + `<div class="sum-head">다른 도시 <span class="muted">새 도시가 열리면 여기에 도전이 하나씩 생겨</span></div><div class="map-grid dun chal">${soon('??? 도전', '인천 편에서 공개')}${soon('??? 도전', '부산 편에서 공개')}</div>`;
    else { const fe = norm.includes(rec) && this.unlocked(rec) ? rec : null; // v2.0.5 지금 갈 곳 추천 1개를 위에 크게 + 나머지 6개를 3×2 (지역 7곳 = 이야기 7장 — 지울 수 없어 배치로 맞춤)
      const rest = norm.filter(id => id !== fe);
      if (V3_OPEN) { // v2.0.71 PART 1 · PART 2 를 탭으로 (한 번에 한 파트만 보임 · 기본은 추천 지역이 있는 파트)
        const pt = this.partTab || partOfMap(rec), ids = rest.filter(id => partOfMap(id) === pt), fe2 = fe && partOfMap(fe) === pt ? fe : null;
        h += `<div class="jtabs ptabs">${PARTS.map(P => `<button class="jtab${pt === P.n ? ' on' : ''}" data-ptab="${P.n}">${partLabel(P.n)}</button>`).join('')}</div>`
          + (fe2 ? `<div class="map-grid one">${card(fe2, true)}</div>` : '') + `<div class="map-grid">${ids.map(id => card(id)).join('')}</div>`;
      }
      else h += (fe ? `<div class="map-grid one">${card(fe, true)}</div>` : '') + `<div class="map-grid">${rest.map(id => card(id)).join('')}</div>`; }
    btns.push(['닫기', () => UI.close('dialog')]);
    UI.dialog('윤 중위', h, btns); $('panel-dialog').classList.add('mapdlg');
    $('dialog-text').querySelectorAll('[data-map]').forEach(r => { r.onclick = () => { UI.close('dialog'); FirstRun.rules(() => this.deploy(r.dataset.map)); }; }); // v1.22 맵 이름을 눌러 바로 출격
    if (TAB === 'ops') p.opSeen = opList.slice(); // 작전 탭을 열면 새 작전 표시 끔
    Ops.bind($('dialog-text'));
    $('dialog-text').querySelectorAll('[data-ptab]').forEach(b => { b.onclick = () => { this.partTab = +b.dataset.ptab; this.openMap(); }; });
    $('dialog-text').querySelectorAll('[data-mtab]').forEach(b => { b.onclick = () => { this.mapTab = b.dataset.mtab; this.openMap(); }; });
    $('dialog-text').querySelectorAll('[data-diff]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); UI.close('dialog'); FirstRun.rules(() => this.deploy(b.closest('[data-map]').dataset.map, +b.dataset.diff)); }; }); // v1.66 난이도 골라 출격
    this.fitMap();
  },
  // v2.0.19 출격창이 낮은 화면에서 스크롤 없이 한눈에 보이게: 1) 소개글 숨김 · 카드 줄임 2) 더 줄임 3) 그래도 넘치면 통째로 축소
  fitMap() {
    const dlg = $('panel-dialog'), el = $('dialog-text'); if (!dlg || !el) return;
    dlg.classList.remove('mc1', 'mc2'); el.style.removeProperty('--mfit');
    const over = () => el.scrollHeight > el.clientHeight;
    if (!over()) return; dlg.classList.add('mc1');
    if (!over()) return; dlg.classList.add('mc2');
    if (!over()) return;
    const k = Math.max(0.5, Math.floor(el.clientHeight / el.scrollHeight * 100) / 100); el.style.setProperty('--mfit', k);
  },

  // v2.1.33 시작 시야: 카메라가 남동쪽에서 보므로, 플레이어 앞(x · y 가 큰 쪽)에 높은 건물이 빽빽하면 시작하자마자 화면이 벽으로 막힘 (종로 · 용산 · 강남 · 남동 …)
  // → 앞쪽 7×7 칸의 높은 건물 수(가까울수록 크게)를 세어 가장 트인 곳들 중에서 고름 (맵 바깥 둘레 담은 세지 않음)
  startOcclusion(q) {
    const W = World.W, H = World.H, tx = Math.floor(q.x / TILE), ty = Math.floor(q.y / TILE); let s = 0;
    for (let dy = 0; dy <= 7; dy++) for (let dx = 0; dx <= 7; dx++) {
      if (!dx && !dy) continue; const x = tx + dx, y = ty + dy;
      if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue;
      if (World.tiles[y * W + x] === T.BUILDING && (World.height[y * W + x] || 60) >= 44) s += 9 - Math.max(dx, dy);
    }
    return s;
  },
  openStart(sp) {
    const sc = sp.map(q => this.startOcclusion(q)), best = Math.min(...sc), pool = sp.filter((q, i) => sc[i] <= best + 8);
    return pool[Math.floor(Math.random() * pool.length)];
  },
  deploy(id, diff = 0) {
    const p = G.player; G.hurtLog = []; Needs.ready(p); // v2.1.103 허기 · 목마름 이어짐 (30% 아래만 배급) · v1.70 사망 원인 기록 초기화
    // v1.7 비상 보급: 구급상자도 돈도 없으면 2개, 예비 탄약이 바닥이면 120발 (죽음의 악순환 방지 — 봇 측정에서 발견)
    const med = p.inventory.find(i => i.key === 'medkit');
    if (!med && p.credits < medPrice(p.level) && addItem(makeConsumable('medkit', 1))) log('윤 중위: "빈손으로 보낼 순 없지." (비상 구급상자 1개)', '#8cf'); // v1.98.26 2 → 1
    for (const t of gunAmmoTypes(p)) if ((p.ammo[t] || 0) < AMMO[t].pack / 2) { addAmmo(p, t, AMMO[t].pack); log(`윤 중위: 비상 ${AMMO[t].name} ${AMMO[t].pack}발 지급`, '#8cf'); }
    if (Camp.medkits() && addItem(makeConsumable('medkit', Camp.medkits()))) log(`의무실: 구급상자 ${Camp.medkits()}개 지급`, '#8cf'); // v1.13
    if (perk('supplyLine')) { for (const t of Object.keys(AMMO)) p.ammo[t] = Math.max(p.ammo[t] || 0, ammoCap(p, t)); if (addItem(makeConsumable('medkit', 2))) log('보급선: 탄약 가득 · 구급상자 2개', '#8cf'); } // v2.x
    saveGame();
    if (MAPS[id].lab) this.labFloor(1, id); // v1.77 첫 층부터 (v1.78 타워 포함)
    World.generate(id);
    this.resetWorld();
    const pts = World.edgePts, sp = World.river ? pts.filter(q => q.side === 'S') : pts, start = MAPS[id].lab ? sp[Math.floor(Math.random() * sp.length)] : this.openStart(sp); // v2.1.33 시작 자리는 앞(화면 오른쪽 아래)에 높은 건물이 적은 곳 중에서
    G.exits = World.river ? pts.filter(q => q.side === 'N') : pts.filter(q => q !== start); // v2.0.69 한강은 무조건 강 건너 탈출
    if (MAPS[id].lab) G.exits = [dunExitPick(G.exits, start)];
    else { const n = FirstRun.rookie() ? 2 : Math.random() < 0.5 ? 1 : 2; G.exits = G.exits.sort(() => Math.random() - 0.5).slice(0, n); } // v1.82 일반 맵 탈출 지점 3 → 1~2 (첫 출격은 2) // v1.81 도전 던전: 탈출구 하나 (시작 자리에서 가장 먼 방)
    p.x = start.x; p.y = start.y;
    { const Wd = World.W, tx0 = Math.floor(p.x / TILE), ty0 = Math.floor(p.y / TILE), bad = (x, y) => SOLID.has(World.tiles[y * Wd + x]) || World.tiles[y * Wd + x] === T.DEEP; // v2.0.20 시작 칸이 막혀 있으면 가장 가까운 빈 칸으로 (안전장치)
      if (bad(tx0, ty0)) for (let r = 1, done = false; r <= 8 && !done; r++) for (let dy = -r; dy <= r && !done; dy++) for (let dx = -r; dx <= r && !done; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && !bad(tx0 + dx, ty0 + dy)) { p.x = (tx0 + dx) * TILE + 16; p.y = (ty0 + dy) * TILE + 16; done = true; } }
    p.hp = Math.max(1, Math.min(p.hp, PlayerStats.maxHp(p))); p.stam = 100; // v1.57 출격 때 체력을 채워 주지 않음 (의무병 · 구급상자 의미)
    p.raid = { map: id, credits: 0, items: 0, t: 0, kills: 0, diff: Math.max(0, Math.min(diff, diffOpen(p, id))), floor: MAPS[id].lab ? 1 : 0 }; // v1.66 잠실 난이도 · v1.77 연구소 층
    if (FirstRun.rookie()) G.fbT = 1e9; // v1.45 첫 출격엔 필드 보스 없음
    G.extractT = 0; G.search = null;
    Scavenge.generate(); // v1.4 뒤질 곳
    G.grave = p.graves[id] || null; // v1.4 지난번 시체 가방
    if (G.grave && MAPS[id].lab && (G.grave.floor || 1) !== 1) G.grave = null; // v1.77 연구소: 쓰러진 층까지 내려가야 보임
    if (G.grave && World.def.lab) { // v1.5 연구소는 출격마다 구조가 바뀜 → 가장 가까운 바닥으로 옮김
      let best = null, bd = 1e9;
      for (let ty = 1; ty < World.H - 1; ty++) for (let tx = 1; tx < World.W - 1; tx++) {
        if (World.tiles[ty * World.W + tx] !== T.LFLOOR) continue;
        const d = Math.hypot(tx * TILE + 16 - G.grave.x, ty * TILE + 16 - G.grave.y);
        if (d < bd) { bd = d; best = [tx * TILE + 16, ty * TILE + 16]; }
      }
      if (best) [G.grave.x, G.grave.y] = best;
    }
    if (G.grave && !World.def.lab && World.circleBlocked(G.grave.x, G.grave.y, 12)) { // v2.1.145 맵 배치가 바뀌어 가방 자리가 막혔으면 가장 가까운 빈 바닥으로
      let ok = null; for (let r = 16; r <= 320 && !ok; r += 16) for (let i = 0; i < 16 && !ok; i++) { const x = G.grave.x + Math.cos(i / 16 * TAU) * r, y = G.grave.y + Math.sin(i / 16 * TAU) * r; if (!World.circleBlocked(x, y, 12) && World.groundOk(x, y)) ok = [x, y]; }
      if (ok) [G.grave.x, G.grave.y] = ok;
    }
    if (G.grave) log(`${ICON('skull')} 지난번에 쓰러진 자리에 시체 가방이 남아 있다. (미니맵 붉은 십자)`, '#ff8a8a');
    { const D = DIFFS[p.raid.diff]; UI.toast(MAPS[id].name + (p.raid.diff ? ` · ${D.name}` : ''), p.raid.diff ? `적 Lv+${diffLv(D, id)} · 체력 ×${D.hp} · 피해 ×${D.dmg} · 경험치 ×${D.exp} · 신화 ×${D.myth} · 바벨이 스카이타워에 나타남` : `탈출구 ${G.exits.length}곳, 미니맵 초록 원`); } // v1.39 · v1.66 난이도
    UI.smsQ = []; if (MAP_SMS[id]) UI.sms(MAP_SMS[id], 2.5); // v1.56 출격 시작 재난문자
    log(`${MAPS[id].name}. 나갈 길은 ${G.exits.filter(e => e.side).map(e => ({ N: '북', E: '동', S: '남', W: '서' })[e.side]).join(', ')}쪽 ${World.def.lab ? "비상구" : "끝"}.`, '#8cf'); // v1.39
    RaidEvents.generate(); // v1.10 돌발 사건 · 특수 탈출
    if (World.def.lab) { this.labLiftEvent(); const D = DUNGEONS[id]; p[D.best] = Math.max(p[D.best] || 0, 1); } // v1.77 승강기
    Pop.generate(start); Bosses.echo(); // v1.16 맵 인구 (무한 스폰 없음) · v1.98.11 던전 첫 층 메아리 보스
    Hangang.reset(); // v2.0
    G.fade = { bg: 'bg_load1.webp', tip: loadTip(), t: 0, hold: 5.0, life: 5.9, wait: true, text: MAPS[id].name + (p.raid.diff ? ' · ' + DIFFS[p.raid.diff].name : '') + (p.raid.floor ? ' ' + DUNGEONS[id].label(p.raid.floor) : ''), sub: `Lv${ZONES[MAPS[id].zone].lvl[0]}~${ZONES[MAPS[id].zone].lvl[1]} · 적 약 ${Pop.total || '?'} · 탈출 지점 ${G.exits.length}곳` }; // v1.17
    if (World.def.lab) log(World.def.tower ? `스카이타워 20층. 바벨의 뿌리가 벽을 타고 올라간다. 가운데 방의 위층 계단(미니맵 계단 표시)으로 오를수록 적이 강해진다. 옥상에 무언가 있다. 층마다 비상구(초록 원)가 한 곳 있다.` : `비상 전원만 남은 연구소 B1. 가운데 방의 승강기(미니맵 하늘색)로 내려갈수록 적이 강해진다. B${LAB_FLOORS} 격리실에 무언가 있다. 층마다 비상구(초록 원)가 한 곳 있다.`, '#ff8a8a'); // v1.77 · v1.78
    saveGame();
  },

  // ---------- v1.77 지하 연구소 층 · v1.78 도전 던전 공통 (연구소 ▼ · 스카이타워 ▲) ----------
  labFloor(f, id = World.map) { World.labFloor = f; const D = DUNGEONS[id], lv = D.lv(f), Z = ZONES[MAPS[id].zone]; Z.lvl = [lv, f >= D.floors ? lv : lv + 1]; Z.spawns0 = Z.spawns0 || Z.spawns; Z.spawns = D.extra && f >= D.extra.f ? [...Z.spawns0, D.extra.spawn] : Z.spawns0; }, // v1.83 깊은 층부터 전용 적
  labLiftEvent() {
    for (const ex of G.exits || []) if (ex.side) RaidEvents.list.push({ ext: true, kind: 'dun_exit', x: ex.door ? ex.door.x : ex.x - 40, y: ex.door ? ex.door.y : ex.y - 40, face: ex.door && ex.door.face, draw: drawDunExit }); // v1.79 비상 계단 그림 · v1.80 뒷벽에 붙임
    const L = World.labLift, p = G.player; if (!L || !p.raid) return;
    const f = p.raid.floor, D = DUNGEONS[World.map];
    const P = World.labLiftSpot; // v1.80 뒷벽 자리 (없으면 방 가운데)
    RaidEvents.list.push({ ext: true, kind: 'lab_lift', x: P ? (P.x + P.fx) / 2 : (L.cx + 0.5) * TILE, y: P ? (P.y + P.fy) / 2 : (L.cy + 0.5) * TILE, ax: P ? P.x : null, ay: P ? P.y : null, face: P && P.face, /* [E] 는 벽 앞에서 · 그림은 벽에 */ get hint() { return G.echoBoss && G.echoBoss.hp > 0 ? `${D.lift} 잠김. 이 층 보스부터 잡아야 한다 (미니맵 붉은 점)` : `[E] ${D.lift}: ${D.label(f + 1)}로 ${D.verb} (3초 · 적 Lv${D.lv(f + 1)})`; }, dur: 3, open: true, onStart: () => { if (G.echoBoss && G.echoBoss.hp > 0) { log(`${ICON('warn')} ${josa(D.lift, '이가')} 잠겨 있다. 이 층의 보스 「${G.echoBoss.bossName}」를 먼저 처치해야 한다 (미니맵 붉은 점).`, '#ff8a5a'); SFX.play('empty'); return false; } return true; }, // v2.1.28 보스를 잡아야 다음 층
      onFinish: e => { e.done = true; this.descend(); },
      track: () => G.echoBoss && G.echoBoss.hp > 0 ? `${D.label(f)} · 보스 「${G.echoBoss.bossName}」 처치하면 ${D.lift} 열림. 또는 비상구(초록 원)로 탈출` : `${D.label(f)} · ${D.lift}(미니맵 ${D.arrow})로 ${D.label(f + 1)} · 또는 비상구(초록 원)로 탈출`,
      mini: (g, e, b) => { g.fillStyle = b ? D.col : '#555'; g.fillRect(e.x / TILE - 3, e.y / TILE - 3, 6, 6); },
      draw: drawLabLift });
  },
  // 다음 층: 주운 것 · 크레딧 · 체력은 그대로, 층만 새로 (더 강한 적 · 더 좋은 전리품)
  descend() {
    const p = G.player, r = p.raid; if (!r) return;
    const id = r.map, D = DUNGEONS[id], last = () => r.floor >= D.floors;
    r.floor++; this.labFloor(r.floor, id);
    const rec = r.floor > (p[D.best] || 1); // v1.84 처음 오른(내려간) 층이면 신기록 알림
    p[D.best] = Math.max(p[D.best] || 0, r.floor);
    const bonus = Math.round(r.floor * (id === 'tower' ? 500 : 400) * ((curDiff() || {}).floorCr || 1)); // v1.98.13 하드 ×1.5 r.credits += bonus; p.credits += bonus; // 층 보상 (탈출해야 확정 — 죽으면 이번 출격 크레딧처럼 잃음)
    World.generate(id); this.resetWorld();
    const pts = World.edgePts, start = pts[Math.floor(Math.random() * pts.length)];
    G.exits = [dunExitPick(pts.filter(q => q !== start), start)]; p.x = start.x; p.y = start.y; // v1.81 탈출구 하나
    G.grave = p.graves[id] && (p.graves[id].floor || 1) === r.floor ? p.graves[id] : null; // 이 층에서 쓰러졌던 가방
    if (G.grave) { let best = null, bd = 1e9; for (let ty = 1; ty < World.H - 1; ty++) for (let tx = 1; tx < World.W - 1; tx++) { if (World.tiles[ty * World.W + tx] !== T.LFLOOR) continue; const d = Math.hypot(tx * TILE + 16 - G.grave.x, ty * TILE + 16 - G.grave.y); if (d < bd) { bd = d; best = [tx * TILE + 16, ty * TILE + 16]; } } if (best) [G.grave.x, G.grave.y] = best; log(`${ICON('skull')} 이 층에 지난번 시체 가방이 있다. (미니맵 붉은 십자)`, '#ff8a8a'); }
    if (G.comp && G.comp.state !== 'gone' && G.comp.state !== 'down') { G.comp.x = p.x + 30; G.comp.y = p.y + 20; }
    Scavenge.generate(); RaidEvents.generate(); this.labLiftEvent(); Pop.generate(start); Bosses.echo(); // v1.98.11 층마다 메아리 보스
    const bossName = id === 'tower' ? '바벨 원형체' : '키메라';
    G.fade = { t: 0, life: 1.6, text: `${MAPS[id].name} ${D.label(r.floor)}`, sub: `적 Lv${ZONES[MAPS[id].zone].lvl[0]}${last() ? ` · 마지막 층 · ${D.bossRoom}에 ${bossName}` : ''} · 층 보상 ₵${fmt(bonus)} (탈출해야 내 것)` };
    if (rec) setTimeout(() => UI.toast(`신기록 · ${MAPS[id].name} ${D.label(r.floor)}`, last() ? '마지막 층' : '최고 기록 갱신'), 1700);
    const nf = D.extra && r.floor === D.extra.f && ENEMIES[D.extra.spawn[0]]; // v1.84 전용 적이 처음 섞이는 층에서 한 줄 안내
    if (nf) log(`${ICON('warn')} 이 층부터 ${josa(nf.name, '이가')} 나온다. ${nf.gasDeath ? '쓰러지면 등의 가스통이 터져 보라 독가스가 남는다. 근접 처치 뒤엔 바로 물러서자.' : '정면 장갑이 두껍다. 옆이나 뒤를 노리거나 폭발물로.'}`, '#ffc890');
    SFX.play('quest'); log(`${ICON('warn')} ${D.label(r.floor)}. ${last() ? `마지막 층 — ${D.bossRoom}(미니맵 붉은 방)에 ${bossName}가 있다.` : `적이 강해졌다.`} 비상구는 층마다 한 곳 (미니맵 초록 원).`, '#ff8a8a');
    saveGame();
  },

  // 맵을 바꿀 때 월드 상태 초기화
  resetWorld() {
    G.op = null; G.opT = 0; // v1.98.28 작전
    G.enemies = []; G.bullets = []; G.drops = []; G.particles = []; G.texts = []; G.effects = []; G.decals = []; G.grenades = []; G.fires = []; G.mines = []; G.turrets = []; G.corpses = []; Skill3.reset(); Juice.reset(); G.camF = null;
    G.boss = null; G.elite = null; G.strikes = []; G.pools = []; G.assault = null; G.fieldBoss = null; G.echoBoss = null; G.fbT = 150; G.inside = null;
    G.labBoss = null; G.labBossDone = false; G.grave = null; // v1.5 · v1.84.1 캠프로 돌아와도 지난 출격의 가방 표시가 남던 것 (출격·층 이동 땐 이 뒤에 다시 연결)
    G.exits = []; Pop.cells = []; RaidEvents.list = []; RaidEvents.alert = 0; G.extractT = 0; G.zone = World.zoneIndex(); G.bossT = Math.min(G.bossT, 0);
    if (World.map === 'camp') setupCampNpcs(); else G.npcs = [];
    GroundCache.clear(); Nav.dist = null; Nav.t = 0;
  },

  // 매 프레임: 탈출 지점에 머물기
  update(dt) {
    const p = G.player;
    if (!this.inRaid() || p.dead || !p.raid) return;
    p.raid.t += dt;
    const ex = G.exits.find(e => !e.locked && Math.hypot(p.x - e.x, p.y - e.y) < EXTRACT_R); // v1.10 잠긴 특수 탈출은 안 됨
    if (!ex || G.assault) { if (G.extractT > 0) log('탈출이 취소되었다.', '#aaa'); G.extractT = 0; return; }
    const need = ex.time || EXTRACT_TIME; G.extractNeed = need;
    if (G.extractT === 0) log(`탈출 중… ${need}초만 버텨라.`, '#7fe08a');
    G.extractT += dt;
    if (G.extractT >= need) this.extract();
  },

  // 주운 것 확정 후 캠프로
  extract() {
    const p = G.player, r = p.raid;
    if (r) { p.rec = p.rec || {}; p.rec.runs = p.rec.runs || {}; p.rec.runs[r.map] = (p.rec.runs[r.map] || 0) + 1; } // v2.1.34 지역별 출격 횟수
    Companion.onExtract(r); // v1.44 동료 개인 부탁
    Settlement.onExtract(r); // v1.43 구한 사람 합류 · 캠프 사람들이 물건을 모아 둠
    const items = this.allItems().filter(it => it.raid);
    const unsealed = items.filter(isSealed); // v2.0.35 봉인 해제(개봉) 목록
    for (const it of items) delete it.raid;
    this.lastUnsealed = unsealed;
    if (unsealed.length) { UI.toast('봉인 해제', unsealed.map(itemName).join(' · ')); SFX.play('item', 4); log(`${ICON('unlock')} 봉인 해제: ${unsealed.map(itemName).join(', ')}. 이제 낄 수 있다.`, '#c77dff'); }
    const firstExtract = !(p.rec && p.rec.extracts) && !p.smgGift; // v2.0.23 첫 탈출 → 정찰조 기관단총 지급
    Journal.onExtract(r, r.credits); // v1.15 기록
    p.raid = null;
    this.toCamp();
    let gift = null;
    if (firstExtract) { p.smgGift = true; const g = gift = makeGear('smg', Math.max(p.level, WEAPONS.smg.lvl || 3), 0); g.isNew = true; if (!addItem(g)) { p.stash = p.stash || []; p.stash.push(g); } log(`정찰조가 남긴 장비를 받았다: ${g.name}`, '#ffd76a'); }
    this.summary(true, r, items, gift); // v2.1.96 첫 탈출이면 보상 칸을 결과 화면 맨 위에 (예전엔 화면이 닫힌 뒤 기록창 한 줄)
    Journal.onMythSecured(items); // v1.63 신화 확보 (캠프로 돌아온 뒤 — 출격 중이면 알림이 밀림)
    log(`탈출 성공. 이번 출격: 장비 ${items.length}개, 크레딧 ${fmt(r.credits)} 확보.`, '#7fe08a');
    SFX.play('quest'); Music.sting('sting_extract'); // v1.76 탈출 음악
    UI.flashFx('rgba(150,255,190,.85)', 900); // v2.1.15 탈출 성공 번쩍임
    Bounty.on('extract');
    saveGame();
  },

  // 사망: 이번 출격에서 주운 것을 잃음 (playerDie 에서 호출)
  onDeath() {
    const p = G.player, r = p.raid;
    if (!r) return '';
    p.rec = p.rec || {}; p.rec.runs = p.rec.runs || {}; p.rec.runs[r.map] = (p.rec.runs[r.map] || 0) + 1; // v2.1.34
    const lostItems = [], kept = [];
    for (const k of Object.keys(p.equip)) { const it = p.equip[k]; if (it && it.raid && it.rarity === 5) { delete it.raid; kept.push(it); } } // v1.69 장착한 신화 무기는 죽어도 지킴 (손에 든 채로 확보)
    for (const k of Object.keys(p.equip)) if (p.equip[k] && p.equip[k].raid) { lostItems.push(p.equip[k]); p.equip[k] = null; }
    lostItems.push(...p.inventory.filter(it => it.raid));
    p.inventory = p.inventory.filter(it => !it.raid);
    if (!p.equip.bag) { // v2.1.50 이번 출격에서 주운 가방을 메고 있었으면 잃음 → 가져온 가방(가방 안에 있던 것) 중 가장 큰 것으로, 없으면 천가방으로 돌아감
      const alt = p.inventory.filter(i => i.kind === 'bag').sort((a, b) => b.rarity - a.rarity)[0];
      if (alt) { p.inventory = p.inventory.filter(i => i !== alt); p.equip.bag = alt; } else p.equip.bag = makeBag(0);
      let pos = Bag.plan(p.inventory); while (!pos && p.inventory.length) { lostItems.push(p.inventory.pop()); pos = Bag.plan(p.inventory); } if (pos) Bag.apply(pos);
    }
    if (!p.equip.w1) p.equip.w1 = makeWeapon('pistol', 1, 0); // 주무기가 비면 기본 권총
    if (!p.equip[p.active]) p.active = 'w1';
    const lost = Math.min(p.credits, r.credits);
    p.credits -= lost;
    for (const it of lostItems) delete it.raid;
    Scavenge.makeGrave(lostItems, 0); // v1.4: 다음 출격 때 같은 맵에서 장비 회수 · v2.0.35 이번 출격에서 번 크레딧은 시체 가방에도 안 남고 사라짐
    p.raid = null;
    this.lastDeath = { r, items: lostItems, credits: lost, kept };
    return lostItems.length || lost ? `${lostItems.length ? `이번에 주운 장비 ${lostItems.length}개는 시체 가방에 남았다. 「${MAPS[r.map].name}」에 다시 나가면 찾을 수 있다.` : ''}${lost ? ` 이번에 번 ₵${fmt(lost)}는 날아갔다.` : ''}` : '캠프로 돌아왔다.';
  },

  toCamp(died) {
    const p = G.player;
    World.generate('camp');
    this.resetWorld();
    Object.assign(p, World.campCenter()); clearInput(); p.rollT = 0; p.kbx = p.kby = 0; // v1.98.33
    G.fade = { bg: Math.random() < 0.6 ? 'bg_load2.webp' : 'bg_load3.webp', tip: loadTip(), t: 0, hold: 2.6, life: 3.5, text: '시청역 생존자 캠프', sub: '' }; // v1.17 · v2.1.30 배경 그림
    Needs.back(p, died); // v2.1.103 탈출하면 그대로 · 죽으면 최소 50%
    p.dead = false; p.hp = Math.max(1, Math.min(p.hp, PlayerStats.maxHp(p))); p.stam = 100; // v1.57 돌아와도 체력 그대로 → 의무관 서진(무료 · 바로) 또는 캠프에서 천천히 회복
    if (p.hp < PlayerStats.maxHp(p) * 0.7) log('의무관 서진한테 가면 바로 고쳐 준다. 캠프에 가만히 있어도 조금씩 낫는다.', '#8f8');
    UI.refreshAll();
  },

  // 출격 결과 (탈출 성공 / 사망)
  summary(ok, r, items, gift = null) {
    const li = items.length ? items.map((it, i) => `<div class="r${it.rarity || 0}" style="--i:${Math.min(i, 14)}">${ok && (this.lastUnsealed || []).includes(it) ? ICON('unlock') + ' ' : ''}${itemIcon(it)} ${itemName(it)}</div>`).join('') : '<span class="muted">없음</span>';
    $('summary-title').textContent = gift ? '첫 탈출 성공' : ok ? '탈출 성공' : '사망';
    $('summary-title').className = ok ? (gift ? 'ok first' : 'ok') : 'bad';
    const myth = ok ? items.filter(it => it.rarity === 5) : (this.lastDeath && this.lastDeath.kept) || [], mc = RARITIES[5].color; // v1.63 신화 확보는 결과 카드 맨 위에
    $('summary-body').innerHTML = myth.map(it => `<div class="sum-row" style="border:1px solid ${mc};padding:4px 6px;margin-bottom:6px"><span style="color:${mc}">신화 무기 ${ok ? '확보' : '지킴 (장착 중)'}</span><b style="color:${mc}">${itemName(it)}</b></div>`).join('') + `<div class="sum-row"><span>맵</span><b>${MAPS[r.map].name}${(D => D ? ` · ${D.label(r.floor || 1)}${G.player[D.best] ? ` <span class="muted" style="font-weight:normal">(최고 ${D.label(G.player[D.best])})</span>` : ''}` : '')(DUNGEONS[r.map])}</b></div>`
      + (ok ? '' : (dc => dc.length ? `<div class="sum-row"><span>쓰러뜨린 것</span><b class="c-danger">${dc.map(([n, d], i) => i ? `<span class="muted" style="font-weight:normal">${n} ${fmt(Math.round(d))}</span>` : `${n} ${fmt(Math.round(d))}`).join(' · ')}</b></div>` : '')(deathCause())) // v1.70 사망 원인 (마지막 6초 피해)
      + `<div class="sum-row"><span>시간</span><b>${Math.floor(r.t / 60)}분 ${Math.floor(r.t % 60)}초</b></div>`
      + `<div class="sum-row"><span>처치</span><b>${r.kills || 0}</b></div>`
      + `<div class="sum-row"><span>${ok ? '확보한 크레딧' : '잃은 크레딧 (회수 불가)'}</span><b>₵${fmt(ok ? r.credits : this.lastDeath.credits)}</b></div>`
      + `<div class="sum-head">${ok ? '가져온 장비' : '시체 가방에 남은 장비'} (${items.length})</div><div class="sum-items">${li}</div>`
      + (ok ? ((this.lastUnsealed || []).length ? `<div class="sum-row"><span>${ICON('unlock')} 봉인 해제</span><b>${this.lastUnsealed.length}개</b></div>` : '') : `<div class="muted">「${MAPS[r.map].name}」에 다시 나가면 쓰러진 자리(미니맵 붉은 십자)에서 장비를 찾을 수 있다. 크레딧은 못 찾는다. 또 죽으면 그 가방은 새것으로 바뀐다.</div>`);
    if (gift) { // v2.1.96 첫 탈출 보상 칸: 정찰조 기관단총 · 업적 ₵ · 영구 보너스 — 도장 찍히듯 나타나고 한 줄씩 (결과 화면 맨 위)
      const A = typeof ACHIEVEMENTS !== 'undefined' && ACHIEVEMENTS.find(a => a.id === 'ext1'), J = Journal.JB;
      $('summary-body').insertAdjacentHTML('afterbegin', `<div class="sum-first"><div class="sf-head">첫 탈출 보상</div>`
        + `<div class="sf-row" style="--i:1">${itemIcon(gift)}<b>${itemName(gift)}</b><span class="muted">정찰조가 남긴 것 · 가방에 넣어 둠</span></div>`
        + (A && A.r.credits ? `<div class="sf-row" style="--i:2">${ICON('credits')}<b>₵${fmt(A.r.credits)}</b><span class="muted">업적 「${A.name}」</span></div>` : '')
        + `<div class="sf-row" style="--i:3">${ICON('star')}<b>영구 보너스</b><span class="muted">업적 하나마다 피해 · 최대 체력 +${(J.achDmg * 100).toFixed(1)}%</span></div>`
        + `<div class="sf-note">들고 나온 건 이제 네 것이다. 죽어도 안 잃는다.</div></div>`);
      setTimeout(() => SFX.play('item', 1.6), 450); setTimeout(() => SFX.play('coin'), 700);
    }
    $('raid-summary').classList.toggle('ok', !!ok); $('raid-summary').classList.toggle('bad', !ok); // v1.83 50절 배경 그림
    $('raid-summary').classList.remove('hidden');
  },

  allItems() { const p = G.player; return [...p.inventory, ...Object.values(p.equip).filter(Boolean)]; },

  trackerLine() {
    const p = G.player;
    if (!p.raid) return '';
    const loot = this.allItems().filter(it => it.raid), n = loot.length, val = loot.reduce((v, it) => v + itemSellPrice(it), 0), ex = G.extractT > 0 ? ` · <b class="c-ok">탈출 ${Math.ceil((G.extractNeed || EXTRACT_TIME) - G.extractT)}초</b>` : '';
    return `<br><span class="muted">${ICON('box')} 미확정 장비 ${n}개 (₵${fmt(val)}) · 크레딧 ₵${fmt(p.raid.credits)}${ex}</span>`
      + (Pop.total ? `<br><span class="muted">${ICON('skull')} 남은 적 약 ${Pop.remaining()} / ${Pop.total}</span>` : ''); // v1.16
  },
};

// 창고 (캠프): 가방 ↔ 창고 옮기기
const Stash = {
  open() { UI.open('stash'); this.render(); },
  render() {
    const p = G.player;
    const grid = (el, list, size, onClick) => {
      el.innerHTML = '';
      for (let i = 0; i < size; i++) {
        const it = list[i], c = document.createElement('div');
        c.className = 'inv-cell' + (it ? ' bc' + (it.rarity || 0) : '');
        if (it) { c.innerHTML = UI.itemCell(it); c.onclick = () => { ItemTip.hide(); onClick(it); }; ItemTip.attach(c, it); } // v1.47 툴팁
        el.appendChild(c);
      }
      if (!IS_TOUCH) for (let i = size; i < 96; i++) { const c = document.createElement('div'); c.className = 'stash-no'; c.title = '창고 증축으로 열림'; el.appendChild(c); } // v2.1.124 아직 못 쓰는 칸
    };
    if (IS_TOUCH) $('stash-tip').textContent = typeof T === 'function' ? T('· 길게 누르면 정보') : '· 길게 누르면 정보';
    $('stash-bag-n').textContent = `${Bag.used()} / ${Bag.cells()}칸`; $('stash-n').textContent = `${p.stash.length} / ${Camp.stashSize()}`;
    Bag.render($('stash-bag'), it => { if (!p.inventory.includes(it)) return; if (p.stash.length >= Camp.stashSize()) return log('창고가 꽉 찼다.', '#f88'); removeItem(it); delete it.gx; delete it.gy; p.stash.push(it); this.after(); }, { drag: true, grow: true }); // v1.87 가방은 칸 격자 (PC 끌어 놓기 · 누르면 창고로)
    grid($('stash-grid'), p.stash, Camp.stashSize(), it => { if (!p.stash.includes(it) || p.inventory.includes(it)) return; /* v1.96.3 두 번 눌림 */ if (!Bag.place(it)) return log('가방에 자리가 없다.', '#f88'); p.stash.splice(p.stash.indexOf(it), 1); p.inventory.push(it); this.after(); });
  },
  after() { this.render(); UI.refreshInventory(); saveGame(); SFX.play('ui'); },
};

// v1.77 연구소 승강기 (그림이 오기 전까지 코드 그림: 철제 문 + 노란 경고 띠 + 하늘색 불)
function drawLabLift(e) {
  if (e.done) return;
  const ex = e.ax ?? e.x, ey = e.ay ?? e.y, sx = Iso.sx(ex, ey), sy = Iso.sy(ex, ey); if (sx < -80 || sx > VW + 80 || sy < -140 || sy > VH + 60) return;
  const k = 0.5 + Math.sin(G.time * 3) * 0.5, tw = World.def && World.def.tower;
  if (!drawPropArt(tw ? 'dx_up' : 'dx_lift', sx, sy, e.face === 'w')) { // 서쪽 벽이면 좌우 뒤집어 벽을 등지게 // v1.79 그림 (45절) · 없으면 코드 상자
    drawBox(ex - 22, ey - 14, ex + 22, ey + 14, 56, '#5a6068', '#2e3238', '#444a52', 0, 0, 0);
    ctx.fillStyle = '#d8b030'; ctx.fillRect(sx - 18, sy - 6, 36, 4);
    ctx.fillStyle = `rgba(122,208,255,${0.5 + k * 0.5})`; ctx.fillRect(sx - 3, sy - 62, 6, 4);
  }
  if (Settings.light) addLight(sx, sy - 30, 110, 0.5 + k * 0.2, tw ? 'rgba(255,200,110,A)' : 'rgba(122,208,255,A)');
  { const D = DUNGEONS[World.map] || DUNGEONS.lab, f = G.player.raid ? G.player.raid.floor : 1; nameTag(sx, sy - 72, `${D.lift} ${D.arrow} ${D.label(f + 1)}`, D.col, 'bold 12px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'); }
}

// v1.79 던전 비상 계단 (탈출 지점 뒤에 세움 · 45절)
function drawDunExit(e) {
  const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y); if (sx < -90 || sx > VW + 90 || sy < -160 || sy > VH + 60) return;
  if (!drawPropArt('tw_door', sx, sy, e.face === 'w')) drawPropArt(World.def && World.def.tower ? 'dx_twexit' : 'dx_labexit', sx, sy, e.face === 'w'); // v1.81 계단 없는 비상구 문 (위층 계단과 헷갈리지 않게)
}

// v1.81 도전 던전 탈출구: 후보 중 시작 자리에서 가장 먼 하나
function dunExitPick(list, start) { return list.slice().sort((a, b) => Math.hypot(b.x - start.x, b.y - start.y) - Math.hypot(a.x - start.x, a.y - start.y))[0]; }
