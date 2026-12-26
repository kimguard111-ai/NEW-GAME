// DOM 기반 UI (HUD, 패널, 상점, 대화)
// v2.1.90 PC: 가방 창 물건 설명을 가방 밑 → 오른쪽 세로 칸으로 (스크롤 없이 다 보이게) · 폰은 그대로
if (!IS_TOUCH) { const d = document.getElementById('item-detail'), ib = document.querySelector('#panel-inventory .inv-body'); if (d && ib) ib.appendChild(d); }
const $ = id => document.getElementById(id);

// 일시정지 · 엔딩 (v1.0)
const Pause = {
  toggle() {
    if (!G.running || G.player.dead) return;
    G.paused = !G.paused; input.down = false; input.keys = {};
    $('pause-screen').classList.toggle('hidden', !G.paused);
    if (G.paused) { UI.closeAll(); $('pause-stats').innerHTML = Pause.statsHtml(); $('pause-sitrep').innerHTML = Pause.sitrep(); saveGame(); }
  },
  // v2.1.100 지금 상황 한 줄 (지역 · 출격 시간 · 미확정 장비 · 크레딧)
  sitrep() {
    const p = G.player, M = MAPS[World.map], name = World.map === 'camp' ? '시청역 캠프' : M ? M.name : '';
    if (!p.raid) return `<span class="c-dim">위치</span> ${name}`;
    const t = Math.floor(p.raid.t || 0), loot = Raid.allItems().filter(it => it.raid);
    return `<span class="c-dim">출격 중</span> ${name} · ${Math.floor(t / 60)}분 ${String(t % 60).padStart(2, '0')}초 · <span class="c-accent">미확정 장비 ${loot.length}개</span> · ₵${fmt(p.raid.credits || 0)}`;
  },
  statsHtml() {
    const p = G.player, m = Math.floor(p.playTime / 60);
    return `${p.name} · Lv${p.level} · 플레이 ${Math.floor(m / 60)}시간 ${m % 60}분 · 처치 ${fmt(p.totalKills)} · 사망 ${p.deaths} · 최고 콤보 ${p.bestCombo}`;
  },
  // v2.x kind 'seoul' = 7장 끝 「서울 편」 마지막 엔딩 (파트 2 예고) · 기본 = 6장 바벨 엔딩
  ending(kind) {
    const h2 = $('ending-h2'), lore = $('ending-lore');
    const note = $('ending-note');
    if (!this.endTxt) this.endTxt = [h2.textContent, lore.innerHTML, note.innerHTML];
    if (kind === 'seoul') { h2.textContent = 'PART 1 · 서울 끝, 강 너머'; lore.innerHTML = '수문장이 쓰러지고 배수 펌프장이 20년 만에 다시 돌았다. 한강의 물길이 열리자 펌프장 통신기에 흐릿한 목소리가 걸렸다.<br>「…인천항… 배가 남아 있다… 바다로…」<br>시청역 캠프는 처음으로 서울 밖을 이야기하기 시작했다. <b>PART 2 · 인천으로 이어진다</b>'; note.innerHTML = '서울에서 할 일은 남아 있다. 여의도 지하 연구소 · 스카이타워 하드 · 어설트 · 작전. 그리고 바다 건너 다음 도시가 기다린다.'; }
    else if (kind === 'demo') { // v2.1.151 체험판 끝 (뒷장까지 갔던 사람은 바뀐 까닭을)
      const far = G.player.quest.ch > DEMO_CH; h2.textContent = far ? '웹판은 이제 체험판이다' : '체험판은 여기까지';
      lore.innerHTML = (far ? '여기서는 명동과 종로까지만 나갈 수 있다. 지금까지의 기록은 지워지지 않는다.' : '종로 보급로가 열렸다. 용산 기지에서는 주인 없는 드론이 아직 하늘을 돈다.') + '<br>용산 · 여의도 · 강남 · 잠실 · 한강과 도전 던전 두 곳은 정식판에서 이어진다.';
      note.innerHTML = '명동과 종로는 계속 나갈 수 있다. 저장은 설정의 세이브 코드로 정식판에 옮긴다.'; }
    else { h2.textContent = this.endTxt[0]; lore.innerHTML = this.endTxt[1]; note.innerHTML = this.endTxt[2]; }
    const p = G.player, best = Object.values(p.assaults).reduce((a, r) => Math.max(a, r.tier || 1), 0);
    G.paused = true; input.down = false;
    $('ending-stats').innerHTML = kind === 'demo' ? `<p>${Pause.statsHtml()}</p>` : `<p>${Pause.statsHtml()}<br>필드 보스 ${p.fieldBossKills || 0} · 어설트 최고 난이도 ${best ? OP_DIFF[opDiff(best)].name : '-'} · 타이탄 처치 ${p.bossKills} · 키메라 처치 ${p.labKills || 0}</p>`;
    $('ending-thanks').textContent = testersText(); // v1.95.1
    $('ending-screen').classList.remove('hidden'); Music.ending(true); // v1.76 엔딩 곡
    SFX.play('levelup');
  },
  init() {
    $('btn-resume').onclick = () => Pause.toggle();
    $('btn-pause').onclick = () => Pause.toggle();
    $('btn-save').onclick = () => { saveGame(false); $('pause-stats').innerHTML = Pause.statsHtml() + '<br>저장했다.'; };
    $('btn-pause-settings').onclick = () => { Pause.toggle(); UI.open('settings'); };
    $('btn-title').onclick = () => { saveGame(); location.reload(); };
    $('btn-summary-ok').onclick = () => $('raid-summary').classList.add('hidden');
    $('btn-ending-continue').onclick = () => { $('ending-screen').classList.add('hidden'); G.paused = false; Music.ending(false); };
  },
};

const UI = {
  selected: null, hudT: 0, shopOpen: false,

  // v2.0.68 창 옮기기: 제목줄을 끌어 옮김 · 누르면 맨 앞 · 더블클릭 = 원래 자리 · 열 때 이미 열린 창이 있으면 조금 비껴 열림 (PC만)
  panelOrder: [], panelPos: {},
  front(p) { UI.panelOrder = UI.panelOrder.filter(q => q !== p); UI.panelOrder.push(p); UI.panelOrder.forEach((q, i) => { q.style.zIndex = 20 + i; }); },
  pin(p, l, t, z) { p.style.left = l / z + 'px'; p.style.top = t / z + 'px'; p.style.right = 'auto'; p.style.bottom = 'auto'; p.style.transform = 'none'; p.style.margin = '0'; },
  placePanel(name) {
    const p = $('panel-' + name); if (document.body.classList.contains('touch') || name === 'dialog') return;
    UI.front(p); const z = parseFloat(getComputedStyle(p).zoom) || 1, sp = UI.panelPos[name];
    if (sp) { UI.pin(p, sp.l, sp.t, z); return; }
    ['left', 'top', 'right', 'bottom', 'transform', 'margin'].forEach(k => { p.style[k] = ''; });
    const n = UI.panelOrder.filter(q => q !== p && !q.classList.contains('hidden') && q.id !== 'panel-dialog').length;
    if (n && !(UI.shopOpen && (name === 'inventory' || name === 'shop'))) { const r = p.getBoundingClientRect(); UI.pin(p, Math.min(r.left + 34 * n, innerWidth - 120), Math.min(r.top + 26 * n, innerHeight - 60), z); } // 겹쳐 열리면 제목줄이 보이게 비껴 놓음 · v2.1.90 상점 + 가방은 나란히 놓이는 짝이라 비끼지 않음 (가방이 화면 밖으로 밀리던 것)
  },
  initDrag() {
    document.querySelectorAll('.panel').forEach(p => {
      const name = p.id.replace('panel-', ''), head = p.querySelector('.panel-head'); if (!head || name === 'dialog') return;
      p.addEventListener('pointerdown', () => { if (!document.body.classList.contains('touch')) UI.front(p); }, true);
      head.style.cursor = 'move'; head.title = '끌어서 옮기기 · 더블클릭: 원래 자리로';
      head.addEventListener('pointerdown', e => {
        if (document.body.classList.contains('touch') || e.button !== 0 || e.target.closest('.close')) return;
        const z = parseFloat(getComputedStyle(p).zoom) || 1, r = p.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top;
        UI.pin(p, r.left, r.top, z); try { head.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
        const mv = ev => { UI.pin(p, clamp(ev.clientX - ox, 0, innerWidth - 80), clamp(ev.clientY - oy, 0, innerHeight - 40), z); };
        const up = ev => { head.removeEventListener('pointermove', mv); head.removeEventListener('pointerup', up); UI.panelPos[name] = { l: clamp(ev.clientX - ox, 0, innerWidth - 80), t: clamp(ev.clientY - oy, 0, innerHeight - 40) }; };
        head.addEventListener('pointermove', mv); head.addEventListener('pointerup', up); e.preventDefault();
      });
      head.addEventListener('dblclick', e => { if (e.target.closest('.close')) return; delete UI.panelPos[name]; ['left', 'top', 'right', 'bottom', 'transform', 'margin'].forEach(k => { p.style[k] = ''; }); });
    });
  },
  init() {
    Pause.init(); UI.initDrag();
    document.querySelectorAll('.panel .close').forEach(el => {
      el.onclick = () => UI.close(el.closest('.panel').id.replace('panel-', ''));
    });
    document.querySelectorAll('#menu-buttons button[data-panel]').forEach(b => { b.onclick = () => UI.toggle(b.dataset.panel); });
    document.querySelectorAll('.equip-slot').forEach(el => { el.onclick = () => UI.selectEquip(el.dataset.slot); });
  },

  isOpen(name) { return !$('panel-' + name).classList.contains('hidden'); },
  open(name) {
    if ($('panel-' + name).classList.contains('hidden') && name !== 'dialog') SFX.play('open'); // v1.35
    $('panel-' + name).classList.remove('hidden'); UI.placePanel(name);
    if (name === 'inventory') { UI.refreshInventory(); const p = G.player; if (p && p.rec && p.rec.extracts && World.map === 'camp') p.tutEquip = true; } // v1.54 처음 할 일: 탈출 뒤 캠프에서 가방 열기
    if (name === 'stats') UI.refreshStats();
    if (name === 'quest') UI.refreshQuest();
    if (name === 'settings') UI.refreshSettings();
    if (name === 'skills') UI.renderSkills(); // v1.26
  },
  close(name) {
    ItemTip.hide();
    if (!$('panel-' + name).classList.contains('hidden') && name !== 'dialog') SFX.play('close'); // v1.35
    $('panel-' + name).classList.add('hidden');
    if (name === 'stats') UI.statDraft = null; // v2.1.34 적용 안 한 능력치 변경은 창을 닫으면 취소
    if (name === 'shop') { UI.shopOpen = false; document.body.classList.remove('shop-open'); UI.refreshInventory(); }
  },
  toggle(name) { UI.isOpen(name) ? UI.close(name) : UI.open(name); },
  anyOpen() { return ['inventory', 'stats', 'skills', 'quest', 'shop', 'dialog', 'enhance', 'settings', 'stash'].some(n => UI.isOpen(n)); },
  closeAll() { ['inventory', 'stats', 'skills', 'quest', 'shop', 'dialog', 'enhance', 'settings', 'stash'].forEach(n => UI.close(n)); },
  refreshAll() { UI.refreshInventory(); UI.refreshStats(); UI.refreshQuest(); },

  // 내용이 바뀔 때만 innerHTML 교체 (아이콘 이미지 다시 읽기·깜빡임 방지)
  html(id, h) { const el = $(id); if (el._h !== h) { el._h = h; el.innerHTML = cbText(h); } },
  log(msg, color) {
    const el = document.createElement('div');
    el.innerHTML = cbText(msg); el.style.color = color; // v1.5.1 아이콘(<img>) 포함 가능
    const box = $('log');
    box.appendChild(el);
    while (box.children.length > 8) box.removeChild(box.firstChild);
    setTimeout(() => { el.style.transition = 'opacity 1s'; el.style.opacity = '0'; }, 9000);
    setTimeout(() => el.remove(), 10000);
  },

  // ---------------- HUD ----------------
  buildHotbar() { // v1.50 [벨트 = 소모품 칸] (하단 가운데) · [스킬 퀵바 4칸] (PC: 그 옆 · 모바일: 오른쪽 아래 둥근 버튼) · 회피
    const p = G.player, hb = $('hotbar'), n = beltSlots(p);
    hb.innerHTML = '';
    const belt = document.createElement('div'); belt.className = 'hb-group cons'; belt.innerHTML = '<span class="hb-label">벨트 · 소모품</span>'; hb.appendChild(belt);
    for (let i = 0; i < n; i++) {
      const k = p.hotbar[i], d = document.createElement('div'), key = `<span class="key">${IS_TOUCH ? '' : BELT_KEYS[i]}</span>`;
      d.dataset.slot = i; d.dataset.act = k || 'empty';
      if (k) { const c = CONSUMABLES[k], cnt = consCount(k); d.className = 'hot' + (cnt ? '' : ' empty'); d.title = `${c.name}: ${c.desc}`; d.innerHTML = `${key}<div class="icon">${ICON(c.icon)}</div>${c.name}<span class="cnt" data-cnt="${k}">${cnt}</span>${k === 'medkit' ? '<div class="cd" data-medcd></div>' : ''}`; } // v1.57 구급상자 쿨타임 표시
      else { d.className = 'hot free'; d.title = '빈 칸. 눌러서 소모품 등록 (B)'; d.innerHTML = `${key}<div class="icon">＋</div>비어 있음`; }
      belt.appendChild(d);
    }
    const ed = document.createElement('div'); ed.className = 'hot edit'; ed.dataset.act = 'edit'; ed.title = `벨트 「${p.equip.belt ? p.equip.belt.name : '맨몸'}」 ${n}칸. 칸 등록 (B)`;
    ed.innerHTML = `<span class="key">${IS_TOUCH ? '' : 'B'}</span><div class="icon">${ICON('belt')}</div>등록`; belt.appendChild(ed);
    const learned = SKILLS.some(s => p.skills[s.id]);
    if (!IS_TOUCH) {
      const sk = document.createElement('div'); sk.className = 'hb-group skills'; sk.innerHTML = '<span class="hb-label">스킬</span>'; hb.appendChild(sk);
      for (let i = 0; i < SKILLBAR; i++) {
        const a = p.skillbar[i], d = document.createElement('div'), key = `<span class="key">${i + 1}</span>`;
        d.dataset.sk = i;
        if (a) { const si = +a.slice(2), s = SKILLS[si]; d.className = 'hot'; d.title = `${s.name} - ${skillDesc(s, p)}`; d.innerHTML = `${key}<div class="icon">${ICON(s.icon)}</div>${s.name}<div class="cd" id="cd${si}"></div>`; }
        else { d.className = 'hot free'; d.title = learned ? '빈 스킬 칸. 눌러서 등록' : '스킬은 스킬 창(K)에서 배운다'; d.innerHTML = `${key}<div class="icon">＋</div>스킬`; }
        sk.appendChild(d);
      }
      const r = document.createElement('div'); // 회피 (오른쪽 클릭으로도)
      r.className = 'hot'; r.dataset.act = 'roll'; r.title = '회피: 무적으로 미끄러져 빠져나감 · 재사용 5초' + (Settings.rmbAim ? '' : ' · 오른쪽 클릭으로도');
      r.innerHTML = `<span class="key">${keyOf('dodge') === ' ' ? 'SPC' : keyLabel(keyOf('dodge'))}</span><div class="icon">${ICON('roll')}</div>회피<div class="cd" id="cdroll"></div>`;
      hb.appendChild(r);
      hb.onclick = e => {
        const hot = e.target.closest('.hot'); if (!hot) return;
        if (hot.dataset.act === 'edit') return Hotbar.edit();
        if (hot.dataset.act === 'roll') return dodge();
        if (hot.dataset.sk !== undefined) return Hotbar.useSkill(+hot.dataset.sk);
        Hotbar.use(+hot.dataset.slot);
      };
    } else { // 모바일: 스킬은 오른쪽 아래 엄지 자리
      let ts = $('touch-skills');
      if (!ts) { ts = document.createElement('div'); ts.id = 'touch-skills'; $('hud').appendChild(ts);
        ts.addEventListener('touchstart', e => { const h = e.target.closest('[data-sk]'); if (!h) return; e.preventDefault(); if (!G.running || G.player.dead) return; if (h.dataset.sk === 'edit') Hotbar.edit(undefined, 'skill'); else { const a = G.player.skillbar[+h.dataset.sk], sd = a && SKILLS[+a.slice(2)]; if (sd && sd.id === 'grenade' && G.player.skills[sd.id] && !(G.player.skillCd[+a.slice(2)] > 0) && G.player.level >= sd.lvl) ThrowAim.begin(e, () => Hotbar.useSkill(+h.dataset.sk)); else Hotbar.useSkill(+h.dataset.sk); } }, { passive: false }); }
      ts.innerHTML = '';
      for (let i = 0; i < SKILLBAR; i++) { const a = p.skillbar[i]; if (!a) continue; const si = +a.slice(2), s = SKILLS[si], d = document.createElement('div'); d.className = 'tsk'; d.dataset.sk = i; d.innerHTML = `${ICON(s.icon)}<span>${s.name}</span><div class="cd" id="cd${si}"></div>`; ts.appendChild(d); }
      if (learned) { const d = document.createElement('div'); d.className = 'tsk mini'; d.dataset.sk = 'edit'; d.innerHTML = '<b>＋</b><span>스킬</span>'; ts.appendChild(d); }
    }
  },

  updateHUD(dt) {
    UI.hudT -= dt; UI.mapT = (UI.mapT || 0) - dt;
    if (UI.mapT <= 0) { UI.mapT = 0.066; UI.drawMinimap(); }
    BigMap.update(dt); // v2.1.119
    if (!IS_TOUCH && (UI.topT = (UI.topT || 0) - dt) <= 0) { UI.topT = 0.5; const z = $('hud-zone'), zv = z && z.offsetParent && (z.classList.contains('zfade') ? z.querySelector('.zone-rad') : z), zb = zv ? zv.getBoundingClientRect().bottom : 10, ts = parseFloat(getComputedStyle(document.body).getPropertyValue('--ts')) || 1, tt = Math.round(zb + 6) + 'px', bt = Math.round(zb + 6 + 52 * ts + 8) + 'px', T = $('toast'), B = $('boss-bar'); if (T.style.top !== tt) T.style.setProperty('--mtop', tt); if (B.style.top !== bt) B.style.top = bt; } // v1.84.9 PC: 업적 알림 · 보스 체력바를 지역 띠의 실제 아래 끝부터 차례로 (화면이 크면 띠가 커져 겹치던 것)
    if (IS_TOUCH && (UI.sideT = (UI.sideT || 0) - dt) <= 0) { UI.sideT = 0.5; const wp = $('hud-weapon'), sd = $('touch-side'); if (wp && sd && wp.offsetParent) { const W = wp.getBoundingClientRect(), sk = [...document.querySelectorAll('#touch-skills .tsk')].map(e => e.getBoundingClientRect().top).filter(t => t > 0), skTop = sk.length ? Math.min(...sk) : innerHeight, under = true; /* v2.0.37 항상 무기 창 아래 (옆으로 올라와 화면을 가리던 것) */ const t = Math.round(under ? W.bottom + 6 : W.bottom - 36) + 'px', r = under ? '' : Math.round(innerWidth - W.left + 6) + 'px'; if (sd.style.top !== t) sd.style.top = t; if (sd.style.right !== r) sd.style.right = r; } } // 아래 자리가 스킬과 겹치면 무기 창 왼쪽에 // v1.84.8 E·Q·R 은 무기 창 바로 아래 (글자 크기를 키우면 무기 창이 커져 겹치던 것) // v1.84.1 외부 점검: 미니맵은 초당 15번만 (매 프레임 다시 그리던 것)
    if (UI.hudT > 0) return;
    UI.hudT = 0.08;
    const p = G.player, mh = PlayerStats.maxHp(p), next = PlayerStats.expNext(p.level);
    $('hud-name').textContent = `Lv.${p.level} ${p.name}`; // v2.0.37 프로필에 레벨
    $('hud-lv').textContent = `Lv.${p.level}`;
    { const cd = Math.max(0, p.rollCd || 0), mx = p.rollCdMax || ROLL.cd; $('st-fill').style.width = (100 * (1 - cd / mx)) + '%'; $('st-text').textContent = cd > 0 ? `회피 ${cd.toFixed(1)}초` : '회피 준비'; } // v1.33 기력 막대 → 회피 재사용
    if ((UI.portT = (UI.portT || 0) - 0.08) <= 0) { UI.portT = 0.4; drawPlayerInto($('portrait'), 3.6, 210, 0.75); } // 초상화 (상반신)
    $('mm-label').textContent = G.zone === 0 && Lang.code === 'en' ? 'Camp' : ZONES[G.zone].name.split(' ')[0];
    { const t = IS_TOUCH ? '지도' : `${keyLabel(keyOf('map'))} 지도`, e = $('mm-key'); if (e.textContent !== t) e.textContent = t; } // v2.1.119
    $('hp-fill').style.width = clamp(100 * p.hp / mh, 0, 100) + '%';
    $('hp-text').textContent = `${Math.ceil(Math.max(0, p.hp))} / ${mh}`;
    $('exp-fill').style.width = (100 * p.exp / next) + '%';
    $('exp-text').textContent = p.level >= MAX_LEVEL ? `최대 레벨 (Lv${MAX_LEVEL})` : `EXP ${(100 * p.exp / next).toFixed(1)}%`; // v2.1.93 「3,558 / 769,619」 큰 숫자 → 비율만 (막대가 이미 보여 줌)
    UI.html('hud-credits', `<span class="cr">${ICON('credits')} ${fmt(p.credits)}</span>` + (p.statPoints ? ` <span class="pt">${ICON('star')} ${p.statPoints}</span>` : '') + (p.sp ? ` <span class="pt" style="color:#5aa8ff">SP ${p.sp}</span>` : '')
      + (p.mats.scrap || p.mats.chip ? ` <span class="mt">${ICON('scrap')}${p.mats.scrap} ${ICON('chip')}${p.mats.chip}</span>` : ''));
    UI.html('hud-needs', Needs.hud(p)); // v2.1.23 허기 · 목마름
    const buffs = [];
    if (p.buffs.rapid > 0) buffs.push(`${ICON('rapid')}집중 사격 ${p.buffs.rapid.toFixed(1)}s`);
    if (p.buffs.adren > 0) buffs.push(`${ICON('adren')}아드레날린 ${p.buffs.adren.toFixed(1)}s`);
    if (p.buffs.regen > 0) buffs.push(`${ICON('heal')}재생 ${p.buffs.regen.toFixed(1)}s`);
    if (p.buffs.shield > 0) buffs.push(`${ICON('shield')}방어막 ${p.buffs.shield.toFixed(1)}s`);
    if (p.buffs.stim > 0) buffs.push(`${ICON('stim')}자극제 ${p.buffs.stim.toFixed(1)}s`);
    if (p.plate > 0) buffs.push(`${ICON('plate')}방탄판 ${Math.ceil(p.plate)}`);
    if (p.sp > 0) buffs.push(`<b class="c-info">${ICON('rapid')}스킬 포인트 ${p.sp}${IS_TOUCH ? '' : ' (K)'}</b>`); // v1.97 남은 스킬 포인트도 능력치처럼 알림 (폰은 위 메뉴 버튼에 점)
    if (p.statPoints > 0) buffs.push(`<b class="c-accent">${ICON('star')} 능력치 ${p.statPoints}${IS_TOUCH ? '' : ' (C)'}</b>`);
    { const m = document.querySelector('#menu-buttons [data-panel="skills"]'), s = document.querySelector('#menu-buttons [data-panel="stats"]'); if (m) m.classList.toggle('alert', p.sp > 0); if (s) s.classList.toggle('alert', p.statPoints > 0 || PERK_TIERS.some((t, i) => p.level >= t.lvl && !p.perks[i])); } // 메뉴 버튼에 반짝이는 점
    if (PERK_TIERS.some((t, i) => p.level >= t.lvl && !p.perks[i])) buffs.push(`<b class="c-accent">${ICON('tip')}특성 선택${IS_TOUCH ? '' : ' 가능 (C)'}</b>`); // v1.98.18 폰엔 C 키가 없어 줄이 넘침
    if (World.inSafe(p.x, p.y)) buffs.push(`${ICON('shield')} 안전 지대${IS_TOUCH ? '' : ' (체력 회복)'}`);
    UI.html('hud-buffs', buffs.map(b => `<span class="bf">${b}</span>`).join(' &nbsp;'));
    const z = ZONES[G.zone];
    { // v2.1.85 지역 띠: 들어설 때 3.5초 보이고 사라짐 (지역 이름은 미니맵 위 작은 글자로 남음) · 레벨 · 특산은 글줄 대신 배지
      const zname = G.zone === 0 ? z.name : `${z.name}${World.def && World.def.lab && DUNGEONS[World.map] ? ' ' + DUNGEONS[World.map].label(World.labFloor || 1) : ''}`, now = performance.now();
      if (zname !== UI.zoneKey || G.fade || G.paused) { UI.zoneKey = zname; UI.zoneUntil = now + 3500; } // 로딩 · 정지 중엔 시간을 세지 않음
      $('hud-zone').classList.toggle('zfade', G.zone === 0 || now > UI.zoneUntil); // v2.1.124 캠프에선 안 띄움 (NPC 이름과 겹침 · 이름은 미니맵 위에 있음)
    }
    UI.html('hud-zone', `<div class="zb">` + (G.zone === 0 ? `<b class="zn">${z.name}</b>` : `<b class="zn">${UI.zoneKey}</b><span class="zbadge">Lv${z.lvl[0]}~${z.lvl[1]}</span><div class="zone-sub">${z.desc}${World.def && World.def.lab ? '' : `<span class="zbadge">특산 ${z.gearText}</span>`}</div>`) + '</div>'
      + (p.inRad ? `<div class="zone-rad">${ICON('rad')} ${p.radKind === 'toxic' ? '오염수 중독 중' : '방사능 피폭 중'}! 웅덩이에서 나와라</div>` : ''));

    const w = curWeapon();
    if (IS_TOUCH) { const gb = document.querySelector('#touch-side .gl'), L = glOf(w); if (gb) { gb.classList.toggle('hidden', !L); if (L) { $('gl-n').textContent = w.glCd > 0 ? Math.ceil(w.glCd) : '●'; gb.classList.toggle('off', glLeft(w) < 1); } } } // v1.52 OX-20 유탄 버튼
    if (w) {
      const b = WEAPONS[w.key];
      $('weapon-name').innerHTML = `<span style="color:${RARITIES[w.rarity].color}">${itemName(w)}</span>`;
      $('weapon-ammo').innerHTML = b.melee ? '<small>근접</small>' : p.reloadT > 0 ? '<small>재장전…</small>' : `${w.loaded} <small>/ ${b.infinite ? '∞' : fmt(p.ammo[b.ammo] || 0)} ${b.ammo ? ICON('ammo_' + b.ammo) : ''}${b.gl && !IS_TOUCH ? ` · 유탄 ${w.glCd > 0 ? w.glCd.toFixed(1) + '초' : '준비'} [${keyLabel(keyOf('gl'))}]` : ''}</small>`;
      if (UI.iconFor !== w || UI.iconPlus !== w.plus) { UI.iconFor = w; UI.iconPlus = w.plus; drawWeaponIcon($('weapon-icon'), w); }
      $('weapon-role').textContent = `${b.role} · DPS ${Math.round(weaponDps(p, w))}`;
      { const rg = $('reload-gauge'), on = !b.melee && p.reloadT > 0; rg.classList.toggle('hidden', !on); if (on) { const k = clamp(1 - p.reloadT / (p.reloadMax || 1), 0, 1); const inW = k >= AR_WIN[0] && k <= AR_WIN[1] && !p.arTried; rg.firstChild.style.cssText = `left:${AR_WIN[0] * 100}%;width:${(AR_WIN[1] - AR_WIN[0]) * 100}%;display:${p.arTried ? 'none' : 'block'}`; rg.children[1].style.width = (k * 100) + '%'; rg.children[2].style.left = (k * 100) + '%'; rg.classList.toggle('now', inW); rg.classList.toggle('miss', !!p.arTried); rg.lastChild.textContent = inW ? '지금!' : p.arTried ? `삐끗 · ${p.reloadT.toFixed(1)}초` : `재장전 ${p.reloadT.toFixed(1)}초`; } }
    } else { $('weapon-name').textContent = '맨손'; $('weapon-ammo').textContent = '-'; $('weapon-role').textContent = ''; drawWeaponIcon($('weapon-icon'), null); UI.iconFor = null; }

    for (const el of document.querySelectorAll('#hotbar [data-medcd]')) el.style.height = (100 * Math.max(0, (p.medCd || 0) - G.time) / MED_CD) + '%'; // v1.57
    SKILLS.forEach((s, i) => {
      const el = $('cd' + i);
      if (el) el.style.height = (100 * p.skillCd[i] / ((p.skillCdMax && p.skillCdMax[i]) || s.cd)) + '%';
    });
    const prog = G.search ? [G.search.t / G.search.dur, G.search.target.grave ? '시체 가방 회수 중…' : '뒤지는 중…'] : G.extractT > 0 ? [Math.min(1, G.extractT / (G.extractNeed || EXTRACT_TIME)), '탈출 중…'] : null; // 진행 바
    $('extract-bar').classList.toggle('hidden', !prog);
    if (prog) { $('extract-fill').style.width = (100 * prog[0]) + '%'; $('extract-label').textContent = prog[1]; }
    if ($('cdroll')) $('cdroll').style.height = (100 * Math.max(0, p.rollCd || 0) / (p.rollCdMax || ROLL.cd)) + '%'; // v1.33 회피 재사용
    const live = G.combo >= 3 && G.time - G.comboT < 3; // 연속 처치 표시
    $('combo').classList.toggle('hidden', !live);
    if (live) { $('combo-n').textContent = `x${G.combo}`; $('combo-bar').style.width = (100 * (1 - (G.time - G.comboT) / 3)) + '%'; $('combo').style.color = G.combo >= 25 ? '#ffa53a' : G.combo >= 10 ? '#c77dff' : '#ffd76a'; }
    const med = p.inventory.find(i => i && i.key === 'medkit');
    for (const el of document.querySelectorAll('#hotbar [data-cnt]')) { const c = consCount(el.dataset.cnt); el.textContent = c; el.parentNode.classList.toggle('empty', !c); } // v1.50 벨트 소모품 개수
    for (const slot of ['throw', 'util']) { const el = $(slot + 'cnt'); if (el) { const n = Gadgets.count(Gadgets.sel(slot)); el.textContent = n; el.parentNode.classList.toggle('empty', !n); el.parentNode.classList.toggle('none', !GADGET_SLOTS[slot].some(k => Gadgets.count(k))); } } // v1.48.2 가진 게 없으면 칸을 비움 // v1.14

    // 보스 바
    const fb = G.fieldBoss && dist(G.fieldBoss, p) < 900 ? G.fieldBoss : G.echoBoss && G.echoBoss.hp > 0 && dist(G.echoBoss, p) < 900 ? G.echoBoss /* v1.98.16 메아리 */ : G.labBoss && G.labBoss.hp > 0 && dist(G.labBoss, p) < 900 ? G.labBoss : null;
    const boss = (G.boss && G.boss.hp > 0 && dist(G.boss, p) < 900) ? G.boss : (G.assault && G.assault.boss) || fb || G.elite; // 보스 · 어설트 보스 · 필드 보스 · 네임드
    const bx = boss ? Iso.sx(boss.x, boss.y) : 0, by = boss ? Iso.sy(boss.x, boss.y) : 0, onScr = boss && bx > -60 && bx < VW + 60 && by > -60 && by < VH + 60; // v2.0.11 화면 밖의 보스는 체력바도 숨김 (바는 뜨는데 보스는 안 보이던 것)
    if (boss && boss.hp > 0 && dist(boss, p) < 900 && (onScr || dist(boss, p) < 360 || G.assault)) {
      $('boss-bar').classList.remove('hidden');
      { const bt = `Lv${boss.level} ${boss.bossName || (boss.elite ? ELITES[boss.elite].name : boss.def.name)}${boss.def.boss ? ` · ${Bosses.titanPhase(boss)}페이즈${boss.invulnT > 0 ? ' (무적)' : ''}` : ''}  ${fmt(boss.hp)} / ${fmt(boss.maxHp)}`, star = boss === G.elite || (!boss.def.boss && !boss.bossName && boss.elite); // v2.1.19 보스 해골 · 네임드 별 배지
        const bh = `<img class="boss-badge" src="assets/${star ? 'elite_star' : 'boss_skull'}.webp" alt="">${bt.replace(/</g, '&lt;')}`; const bn = $('boss-name'); if (bn._h !== bh) { bn._h = bh; bn.innerHTML = bh; } }
      $('boss-fill').style.width = (100 * boss.hp / boss.maxHp) + '%';
      $('boss-bar').classList.toggle('low', boss.hp / boss.maxHp < 0.3);
    } else $('boss-bar').classList.add('hidden');

    const npc = !p.dead && nearestNpc();
    const gift = !npc && Settlement.near(p), crate = !npc && !gift && Interiors.nearCrate(), sc = !npc && !gift && !crate && Raid.inRaid() && !G.search && Scavenge.near(), gate = !npc && !gift && !crate && !sc && Interiors.gate(), asl = !npc && !gift && !crate && !sc && !gate && Assault.available();
    if (npc || gift || crate || sc || asl || gate) { $('interact-hint').classList.remove('hidden'); $('interact-hint').textContent = (npc ? `[${keyLabel(keyOf('interact'))}] ${josa(npc.name, '와과')} 대화` : gift ? Settlement.hint() : crate ? `[${keyLabel(keyOf('interact'))}] ${crate.locked && !(G.inside && G.inside.keyGot) ? '잠긴 큰 상자 (엘리트의 열쇠 필요)' : '보급 상자 열기'}` : gate ? `[${keyLabel(keyOf('interact'))}] ${Interiors.hint(gate)}` : sc ? Scavenge.hint(sc) : Assault.hint(asl)).replace('[E]', `[${keyLabel(keyOf('interact'))}]`); }
    else $('interact-hint').classList.add('hidden');
    if (UI.shopOpen) UI.html('shop-cr', `내 돈 ₵${fmt(p.credits)}`); // v1.96.1 상점에 내 돈 (테스터: 거래 눌렀을 때 가진 돈이 안 보임)
    if (!IS_TOUCH && !UI.qtInit) { UI.qtInit = true; const qt = $('quest-tracker'); qt.addEventListener('click', () => { qt.classList.toggle('min'); try { localStorage.setItem('seoul2049-qtmin', qt.classList.contains('min') ? '1' : ''); } catch (e) { /* 무시 */ } }); try { if (localStorage.getItem('seoul2049-qtmin') === '1') qt.classList.add('min'); } catch (e) { /* 무시 */ } } // v1.97 PC 목표 창도 눌러서 접기
    BagSwap.update(dt); // v1.88 꽉 찬 가방 「바꾸기」 카드

    // 임무 추적 (챕터)
    const tut = Tut.on() && Tut.html(); // v1.54 처음 할 일이 끝날 때까지는 그것만
    $('quest-tracker').classList.toggle('tut', !!tut);
    $('quest-tracker').classList.toggle('boss', !!(G.running && bossFight() && !G.assault)); // v1.98.16 보스전엔 흐리게 (보스 이름 · 몸을 가리던 것)
    UI.html('quest-tracker', G.assault ? Assault.trackerHtml() : tut ? tut + Raid.trackerLine() : UI.trackerHtml(p) + Raid.trackerLine() + RaidEvents.trackerLine() + Bounty.trackerLine());
  },

  trackerHtml(p) {
    const c = Story.chapter(p);
    if (!c && Story.demoEnd(p)) return '<b>체험판 완료</b><br><span class="muted">명동 · 종로는 계속 나갈 수 있다</span>';
    if (!c) return `<b>모든 장 완료</b><br><span class="muted">남은 일: 도전 던전 · 어설트 · 2부(인천). 출격 지도에서 고른다</span><br>${p.labKills ? `키메라 처치 ${p.labKills}회 · 여의도 지하 연구소는 출격마다 구조가 바뀐다` : `<span class="c-danger">${ICON('map')} 여의도 지하 연구소 해금. 격리실의 「키메라」를 처치하라</span>`}`;
    if (!p.quest.active) return p.level >= c.minLevel ? `<b>${c.title}</b><br>한 대장에게 말을 걸거나, 「${MAPS[CHAPTER_MAP[p.quest.ch]].name}」에 출격하면 시작` : `<b>다음: ${c.title}</b><br>Lv${c.minLevel} 이상 (앞 장 보스 처치 후)`;
    const st = c.steps[p.quest.step], tg = Story.target(p), mapId = CHAPTER_MAP[p.quest.ch];
    const cnt = st.type === 'kill' || st.type === 'collect';
    let h = `<b>${c.title} (${p.quest.step + 1}/${c.steps.length})</b><br>${cnt && IS_TOUCH ? `<b>${p.quest.progress}/${st.count}</b> ` : ''}${Story.objective(st)}`; // v2.1.120 폰: 접은 창에서 개수가 잘리지 않게 앞에
    if (mapId && World.map !== mapId) h += `<br><span class="c-info">${ICON('map')} ${World.map === 'camp' ? '윤 중위에게서' : '탈출 후 캠프에서'} 「${MAPS[mapId].name}」 출격</span>`;
    if (cnt && !IS_TOUCH) h += ` <b>${p.quest.progress} / ${st.count}</b>`;
    if (tg) h += `<br><span class="muted">${Math.round(dist(p, tg) / TILE * 2)}m</span>`;
    return h;
  },

  // v1.56 긴급재난문자: 출격 시작 · 경보 단계 · 큰 사건을 휴대폰 알림처럼 (서울다움) · 6초 · 한 번에 하나
  sms(text, delay = 0) { /* v1.74 긴급재난문자 끔 (화면 가림 · 요청) — 경보 단계는 기록 줄에 그대로 */ },
  smsUpdate(dt) {
    const el = $('sms'); if (!el) return;
    if (UI.smsT > 0) { if ((UI.smsT -= dt) <= 0) el.classList.add('hidden'); return; }
    const q = UI.smsQ; if (!q || !q.length) return;
    if ((q[0][1] -= dt) > 0 || G.fade) return;
    $('sms-t').textContent = q.shift()[0]; el.classList.remove('hidden'); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; UI.smsT = 6;
    SFX.play('beep', 0.8); setTimeout(() => SFX.play('beep', 0.6), 260);
  },
  // v1.49.4 출격 중엔 작은 띠로 위쪽 빈 곳에 · 싸우는 중엔 미뤘다가 싸움이 끝나면 차례로 (업적·장 완료가 전투를 가리던 것)
  toast(title, sub) {
    sub = cbText(sub);
    const raid = !!(G.player && G.player.raid);
    if (raid && G.combat) { UI.toastQ = (UI.toastQ || []).filter(q => q[0] !== title).concat([[title, sub]]).slice(-4); return; }
    $('toast-title').textContent = title; $('toast-sub').textContent = sub || '';
    const el = $('toast'); el.classList.toggle('mini', raid); el.classList.remove('hidden'); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(UI.toastT); UI.toastT = setTimeout(() => el.classList.add('hidden'), raid ? 2600 : 3500); UI.toastEnd = performance.now() + (raid ? 2700 : 3600);
  },
  // v2.1.12 보스 등장 연출 (게임은 그대로 진행). color = 띠·번쩍임 색. 이미 나오는 중이면 새것으로 교체
  // v2.1.30 장 표지 (프롬프트 92): 새 장이 시작될 때 화면 가득 · 클릭하면 닫힘 · 그림이 없으면 아무것도 안 함
  chapterCover(idx, title, sub) {
    const old = document.getElementById('ch-cover'); if (old) old.remove();
    const el = document.createElement('div'); el.id = 'ch-cover'; const [no, name] = String(title).split(' · ');
    el.innerHTML = `<img alt=""><div class="chc-txt"><div class="chc-no">${no}</div><div class="chc-name">${name || ''}</div><div class="chc-sub">${sub || ''}</div></div><div class="chc-skip">눌러서 닫기</div>`;
    const im = el.querySelector('img'), close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 800); };
    im.onload = () => { document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on')); setTimeout(close, 5000); };
    im.onerror = () => el.remove(); im.src = artURL('ch_' + (idx + 1) + '.webp'); el.onclick = close;
  },
  bossIntro(name, sub, color) {
    const el = $('boss-intro'); if (!el) return this.toast('보스 출현', name);
    el.style.setProperty('--bi', color || '#ff6a4a'); $('bi-name').innerHTML = `<img class="bi-skull" src="assets/boss_skull.webp" alt="">${String(name).replace(/</g, '&lt;')}`; $('bi-sub').textContent = sub ? cbText(sub) : '';
    el.classList.remove('hidden'); const kids = el.querySelectorAll('*'); for (const k of kids) { k.style.animation = 'none'; } void el.offsetWidth; for (const k of kids) k.style.animation = '';
    clearTimeout(UI.biT); UI.biT = setTimeout(() => el.classList.add('hidden'), 2900);
    G.shake = Math.max(G.shake, 9); SFX.play('roar', 0.9);
  },
  flushToast() { if (!G.combat && UI.toastQ && UI.toastQ.length && performance.now() > (UI.toastEnd || 0)) UI.toast(...UI.toastQ.shift()); },

  drawMinimap() { drawMinimapIso($('minimap')); },

  // ---------------- 인벤토리 ----------------
  itemCell(it) {
    const r = it.rarity || 0, p = G.player;
    let mark = '';
    if (it.kind !== 'cons') {
      if (p.level < itemReqLevel(it)) mark = '<span class="mark lvl">Lv' + itemReqLevel(it) + '</span>';
      else if (isUpgrade(p, it)) mark = '<span class="mark up">▲</span>';
      if (it.isNew) mark += '<span class="mark new">N</span>';
      if (it.raid) mark += '<span class="mark raid">미확정</span>'; // v1.45 탈출해야 내 것
    }
    const nc = it.unique ? ' style="color:#ff5aa0"' : it.set ? ` style="color:${SETS[it.set].color}"` : ''; // v1.12 고유 · 세트
    if (it.locked) mark += `<span class="mark lock">${ICON('lock')}</span>`; // v1.15
    const short = r > 0 && RARITIES[r] && !Settings.cb ? itemName(it).replace(RARITIES[r].name + ' ', '') : itemName(it); // v1.92 색약 모드는 등급 글자를 남김 // v1.84.7 칸 안에선 등급 글자 빼고 (색이 등급) — 이름이 두 줄 중간에서 잘리던 것
    const pip = r > 0 && it.kind !== 'cons' ? `<span class="rpip r${r}" title="${RARITIES[r].name}">${'▮'.repeat(r)}</span>` : ''; // v1.92 등급 눈금 (색 말고도 구분)
    return `${mark}${pip}<span class="icon">${itemIcon(it)}</span><span class="nm r${r}"${nc}>${short}</span>` + (it.count > 1 ? `<span class="cnt">${it.count}</span>` : '');
  },

  refreshInventory() {
    if (!G.player) return;
    const p = G.player;
    document.querySelectorAll('.equip-slot').forEach(el => {
      const it = p.equip[el.dataset.slot];
      el.classList.toggle('active', el.dataset.slot === p.active);
      el.className = el.className.replace(/ ?bc\d/g, '') + (it ? ' bc' + it.rarity : '');
      const fl = it && it.kind === 'weapon' && !IS_TOUCH && Icons.flatUrl(it.key); // v2.1.124 PC 무기 칸: 눕힌 총 그림을 크게
      el.querySelector('div').innerHTML = it ? `${fl ? `<img class="eq-flat" src="${fl}" alt="">` : itemIcon(it)} <span class="r${it.rarity}">${itemName(it)}</span>` + (it.affixes && it.affixes.length ? `<br><span class="affix"><i class="af-dot"></i>옵션 ${it.affixes.length}개${it.legend ? ' + 고유 효과' : ''}</span>` : '') : '<span class="muted">비어 있음</span>';
    });
    if (UI.isOpen('inventory')) { // 장비창 인물 · 요약
      drawPlayerInto($('doll'), 4.5, 276, 0.75);
      const w = p.equip[p.active];
      const st = (k, v, ic) => `<div class="ds"><span class="muted">${ic ? ICON(ic) : ''}${k}</span><b>${v}</b></div>`;
      $('doll-stats').innerHTML = `<div class="ds-name"><b>Lv.${p.level}</b> ${p.name}</div>` + st('체력', `${Math.ceil(p.hp)} / ${PlayerStats.maxHp(p)}`) + st('방어', `${PlayerStats.def(p)} (-${Math.round(PlayerStats.dmgReduce(p) * 100)}%)`)
        + st('DPS', w ? Math.round(weaponDps(p, w)) : 0) + st('크레딧', '₵' + fmt(p.credits)) + st('고철', fmt(p.mats.scrap), 'scrap') + st('전자 부품', fmt(p.mats.chip), 'chip');
      $('bag-count').innerHTML = `${Bag.used()} / ${Bag.cells()}칸`;
      $('btn-sort').onclick = () => UI.sortBag(); // v1.15
    }
    Bag.render($('inv-grid'), it => { UI.selected = it; it.isNew = false; UI.refreshInventory(); }, { drag: true, sel: UI.selected, grow: true }); // v1.87 칸 격자 (PC: 끌어 놓기)
    if (UI.selected && !p.inventory.includes(UI.selected) && !Object.values(p.equip).includes(UI.selected)) UI.selected = null;
    UI.renderDetail();
  },

  // v1.15 가방 정렬: 소모품 → 무기 → 방어구 → 헬멧, 각각 고유·세트 → 등급 → 강화 → 레벨 높은 순
  sortBag() {
    const p = G.player, ord = { cons: 0, weapon: 1, armor: 2, helmet: 3, belt: 4, bag: 4.5, att: 5 };
    p.inventory.sort((a, b) => (ord[a.kind] - ord[b.kind]) || ((b.unique ? 2 : b.set ? 1 : 0) - (a.unique ? 2 : a.set ? 1 : 0)) || ((b.rarity || 0) - (a.rarity || 0)) || ((b.plus || 0) - (a.plus || 0)) || ((b.ilvl || 0) - (a.ilvl || 0)) || String(a.key).localeCompare(String(b.key)));
    Bag.sortPack(p.inventory); // v1.87 정렬 순서대로 격자에 다시
    SFX.play('ui'); UI.refreshInventory();
  },

  selectEquip(slot) {
    const it = G.player.equip[slot];
    if (it) { UI.selected = it; UI.refreshInventory(); }
  },

  // 지금 장비와 비교 (DPS · 방어력) — 선택 창 · 아이템 설명 공용
  cmpHtml(it, equippedSlot) {
    const p = G.player;
    const diffSpan = (a, b, unit = '') => {
      const d = b - a, pct = a > 0 ? ` (${d >= 0 ? '+' : ''}${Math.round(d / a * 100)}%)` : '';
      return `<span style="color:${d >= 0 ? (Settings.cb ? '#6cf' : '#6f6') : (Settings.cb ? '#fa4' : '#f66')}">${d >= 0 ? '▲ +' : '▼ '}${Math.round(d)}${unit}${pct}</span>`;
    };
    let cmp = '';
    if (it.kind === 'weapon') {
      const dps = weaponDps(p, it);
      cmp = `<div class="cmp">초당 피해(DPS) <b>${Math.round(dps)}</b>`;
      if (!equippedSlot) {
        for (const sl of ['w1', 'w2']) {
          const cur = p.equip[sl];
          if (cur) cmp += `<br><span class="muted">vs ${sl === 'w1' ? '주무기' : '보조무기'} ${itemName(cur)} (${Math.round(weaponDps(p, cur))}):</span> ${diffSpan(weaponDps(p, cur), dps)}`;
        }
      }
      cmp += '</div>';
    } else if ((it.kind === 'armor' || it.kind === 'helmet') && !equippedSlot) {
      const cur = p.equip[it.kind];
      cmp = `<div class="cmp">방어력 ${cur ? diffSpan(armorDef(cur), armorDef(it)) : '+' + armorDef(it)} · 버티는 체력 ${diffSpan(armorEhp(p), armorEhp(p, it))}`;
      if (cur && cur.affixes.length) cmp += `<br><span class="muted">장착 중 옵션: ${cur.affixes.map(affixText).join(', ')}</span>`;
      cmp += '</div>';
    }
    return cmp;
  },

  renderDetail() {
    const box = $('item-detail'), p = G.player, it = UI.selected || (!UI.isOpen('shop') && p.equip[p.active]); // v2.1.124 고른 게 없으면 든 무기를 보여 줌 (빈 칸으로 두지 않게)
    if (!it) { box.innerHTML = '<span class="muted">▲ 지금 장비보다 좋음</span>'; return; }
    const equippedSlot = Object.keys(p.equip).find(k => p.equip[k] === it);
    const sellPrice = itemSellPrice(it);
    const cmp = UI.cmpHtml(it, equippedSlot); // v1.92 PC 마우스 설명에도 같이
    const req = itemReqLevel(it);
    box.innerHTML = `<b class="r${it.rarity || 0}">${itemIcon(it)} ${itemName(it)}</b> ${it.ilvl ? `<span class="muted">(아이템 Lv${it.ilvl})</span>` : ''}`
      + (req > p.level ? ` <span class="c-danger">요구 Lv${req}</span>` : '') + (isSealed(it) ? ` <span class="seal-tag">${ICON('lock')} 봉인 · 탈출하면 착용 가능</span>` : '') + `<br>${itemHtml(it, true)}${cmp}<div class="btns"></div>`; // v1.50 부품은 아래 부품 칸에서
    const btns = box.querySelector('.btns');
    if (it.kind === 'weapon' && !WEAPONS[it.key].melee) Attach.panel(box, it); // v1.50 부품 칸
    if (IS_TOUCH) box.prepend(btns); // v2.0.37 폰: 장착·판매 버튼을 맨 위 (옵션이 길어도 스크롤 없이)
    if (!IS_TOUCH && btns) { const bd = document.createElement('div'); bd.className = 'idb'; for (const n of [...box.childNodes]) if (n !== btns) bd.appendChild(n); box.insertBefore(bd, btns); } // v2.1.89 PC: 설명만 칸 안에서 스크롤 · 버튼은 늘 칸 맨 아래 같은 자리
    const add = (label, fn) => { const b = document.createElement('button'); b.innerHTML = label; b.onclick = fn; btns.appendChild(b); };
    if (it.kind !== 'cons') add(it.locked ? `${ICON('lock')} 잠금 해제` : `${ICON('lock')} 잠금`, () => { it.locked = !it.locked; SFX.play('ui'); UI.refreshInventory(); }); // v1.15 잠금: 판매·분해·버리기 막음
    if (equippedSlot === 'bag') { btns.insertAdjacentHTML('beforeend', '<span class="muted">가방은 벗을 수 없고, 더 큰 걸로 바꿔 멜 수만 있다. 출격 중에 주운 가방은 죽으면 사라지고, 원래 메던 가방으로 돌아간다.</span>'); return; } // v2.1.50
    if (equippedSlot === 'belt') { add('칸 등록 (B)', () => Hotbar.edit()); return; } // v1.24 벨트는 바꿔 차기만
    if (equippedSlot) {
      add('장착 해제', () => UI.unequip(equippedSlot));
      return;
    }
    if (it.kind === 'weapon') { add(isSealed(it) ? `${ICON('lock')} 탈출 후 착용` : '주무기로 장착', () => UI.equip(it, 'w1')); add(isSealed(it) ? `${ICON('lock')} 탈출 후 착용` : '보조무기로 장착', () => UI.equip(it, 'w2')); }
    if (Companion.canGive(it) && !it.locked) add(`${COMPANIONS[G.player.comp].name}에게 주기`, () => Companion.give(it)); // v1.44
    if (it.kind === 'armor') add(isSealed(it) ? `${ICON('lock')} 탈출 후 착용` : '장착', () => UI.equip(it, 'armor'));
    if (it.kind === 'helmet') add(isSealed(it) ? `${ICON('lock')} 탈출 후 착용` : '장착', () => UI.equip(it, 'helmet'));
    if (it.kind === 'bag') add('메기', () => UI.equipBag(it)); // v2.1.50
    if (it.kind === 'belt') add(isSealed(it) ? `${ICON('lock')} 탈출 후 착용` : '차기', () => { UI.equip(it, 'belt'); UI.buildHotbar(); }); // 칸이 늘면 못 넣었던 스킬을 채움
    if (it.kind === 'cons') add('사용', () => useItem(it));
    if (it.kind === 'att') Attach.partButtons(add, it); // v1.50
    if (it.locked) return; // 잠긴 장비는 판매·버리기 버튼 없음
    if (UI.shopOpen) add(`판매 (${fmt(sellPrice)}₵)`, () => UI.sell(it, sellPrice));
    if (Raid.inRaid() && !G.player.dead) add('내려놓기', () => { BagSwap.putDown(it); UI.selected = null; UI.refreshInventory(); }); // v1.88 출격 중엔 발밑에 (다시 주울 수 있어서 확인 없이)
    else add('버리기', () => Ask.show(`${josa(itemName(it), '을를')} 버릴까요?`, () => { removeItem(it); UI.selected = null; UI.refreshInventory(); }));
  },

  // v2.1.50 가방 바꿔 메기: 새 가방 줄 수 안에 지금 물건이 다 들어가야 함 (안 들어가면 막음) · 벗은 가방은 가방 안으로
  equipBag(it) {
    const p = G.player;
    if (p.level < itemReqLevel(it)) { log(`레벨이 모자란다. Lv${itemReqLevel(it)}부터 쓴다.`, '#f88'); return; }
    if (p.inventory.indexOf(it) < 0) return;
    const old = p.equip.bag, rest = p.inventory.filter(o => o !== it), trial = old ? rest.concat(old) : rest;
    p.equip.bag = it; const pos = Bag.plan(trial);
    if (!pos) { p.equip.bag = old; log('그 가방엔 지금 짐이 다 안 들어간다. 먼저 좀 비우자.', '#f88'); SFX.play('empty'); return; }
    p.inventory.length = 0; p.inventory.push(...trial); Bag.apply(pos);
    SFX.play('equip'); it.isNew = false; UI.selected = it;
    log(`가방: ${itemName(it)} (${Bag.cells()}칸)`, RARITIES[it.rarity].color);
    UI.refreshInventory(); UI.refreshStats(); saveGame();
  },

  equip(it, slot) {
    const p = G.player;
    if (p.level < itemReqLevel(it)) { log(`레벨이 모자란다. Lv${itemReqLevel(it)}부터 쓴다.`, '#f88'); return; }
    if (isSealed(it)) { log(`${ICON('lock')} 봉인된 장비다. 탈출해야 낄 수 있다.`, '#c77dff'); SFX.play('ui'); return; } // v2.0.35
    const idx = p.inventory.indexOf(it);
    if (idx < 0) return; // v1.96.3 이미 장착했거나 가방에 없는 것 (두 번 눌림)
    const old = p.equip[slot];
    if (old && idx >= 0) { // v1.87 칸 격자: 벗은 장비가 들어갈 자리 (새 장비 자리 먼저 · 없으면 아무 데나)
      const rest = p.inventory.filter(o => o !== it); old.gx = it.gx; old.gy = it.gy;
      if (!Bag.fitsAt(old, old.gx, old.gy, Bag.occ(rest)) && !Bag.place(old, rest)) { log('벗은 장비를 넣을 자리가 가방에 없다.', '#f88'); return; }
    }
    SFX.play('equip'); // v1.35
    p.equip[slot] = it;
    if (old) p.inventory[idx] = old; else p.inventory.splice(idx, 1);
    if (p.active === slot) p.reloadT = 0;
    it.isNew = false;
    if (it.kind === 'weapon' && !WEAPONS[it.key].melee) it.loaded = Math.min(it.loaded, magSize(it));
    p.hp = Math.min(p.hp, PlayerStats.maxHp(p));
    log(`장착: ${itemName(it)}`, RARITIES[it.rarity].color);
    UI.selected = it;
    UI.refreshInventory(); UI.refreshStats();
    saveGame();
  },

  unequip(slot) {
    const p = G.player; if (!p.equip[slot]) return; // v1.96.3 두 번 눌림
    if (!Bag.place(p.equip[slot])) { log('가방에 자리가 없다.', '#f88'); return; } // v1.87
    p.inventory.push(p.equip[slot]);
    p.equip[slot] = null;
    if (slot === p.active) { const o = slot === 'w1' ? 'w2' : 'w1'; if (p.equip[o]) p.active = o; }
    p.hp = Math.min(p.hp, PlayerStats.maxHp(p));
    UI.refreshInventory(); UI.refreshStats();
    saveGame();
  },

  sell(it, price) {
    if (it.locked) return; // v1.15
    removeItem(it);
    G.player.credits += price;
    log(`${itemName(it)} 판매: +${fmt(price)}₵`, '#ffd76a');
    UI.selected = null;
    UI.refreshInventory();
    saveGame();
  },

  // ---------------- 능력치 ----------------
  refreshStats() {
    if (!G.player) return;
    const p = G.player, real = p.stats;
    // v2.1.34 능력치는 + 로 미리 올려 보고(바뀌는 수치가 미리 보임) [적용]을 눌러야 확정 · [취소]나 창 닫기는 되돌림
    let dr = UI.statDraft; if (!dr || dr.str + dr.dex + dr.vit + dr.agi > p.statPoints) dr = UI.statDraft = { str: 0, dex: 0, vit: 0, agi: 0 };
    const dsum = dr.str + dr.dex + dr.vit + dr.agi, remain = p.statPoints - dsum;
    const snap = () => ({ hp: PlayerStats.maxHp(p), def: PlayerStats.def(p), red: PlayerStats.dmgReduce(p) * 100, crit: PlayerStats.crit(p) * 100, cm: PlayerStats.critMul(p, curWeapon()), spd: PlayerStats.speed(p), reg: PlayerStats.regen(p), d1: p.equip.w1 ? weaponDps(p, p.equip.w1) : 0, d2: p.equip.w2 ? weaponDps(p, p.equip.w2) : 0 });
    const cur = snap(); let nw = cur;
    if (dsum) { p.stats = { ...real, str: real.str + dr.str, dex: real.dex + dr.dex, vit: real.vit + dr.vit, agi: real.agi + dr.agi }; try { nw = snap(); } finally { p.stats = real; } }
    const pv = dsum ? { ...real, str: real.str + dr.str, dex: real.dex + dr.dex, vit: real.vit + dr.vit, agi: real.agi + dr.agi } : real;
    const st = pv, up = k => Math.max(0, st[k] - 5);
    const pc = v => Math.round(v * 100) + '%';
    const arrow = (a, b, f = v => v) => (dsum && Math.abs(a - b) > 1e-9) ? `${f(a)} <span class="c-accent">→ ${f(b)}</span>` : f(a);
    const rows = {
      str: ['근력', '근접형', `근접 피해 +${pc(up('str') * 0.06)} · 방어력 +${up('str')}`, '포인트당 근접 피해 +6%, 방어력 +1'],
      dex: ['사격', '총잡이', `총기 피해 +${pc(up('dex') * 0.04)} · 재장전 +${pc(up('dex') * 0.015)}`, '포인트당 총기 피해 +4%, 재장전 +1.5%'],
      vit: ['체력', '생존형', `최대 체력 +${up('vit') * 15} · 재생 +${(up('vit') * 0.25).toFixed(1)}/초`, '포인트당 최대 체력 +15, 재생 +0.25/초'],
      agi: ['민첩', '기동형', `공속 +${pc(Math.min(0.3, (st.agi - 5) * 0.008) * 0.75)} · 치명타 +${(up('agi') * 0.8).toFixed(1)}%`, '포인트당 공격속도 +0.6%, 치명타 +0.8% (공격속도는 최대 22.5%)'],
    };
    // v1.48 두 칸 배치 (스크롤 없이): 왼쪽 = 포인트 · 능력치 4 · 요약 수치 / 오른쪽 = 특성 한 줄씩 · 스킬 · 세트
    const w1k = p.equip.w1 && WEAPONS[p.equip.w1.key], hintStat = w1k && w1k.melee ? '근력(근접 피해 · 방어력)' : '사격(총 피해 · 재장전)'; // v2.1.44 처음 보는 사람을 위한 추천
    let L = `<div class="stat-row"><span>남은 포인트</span><b class="c-accent">${remain}</b></div>${remain > 0 ? `<div class="muted" style="font-size:11px;margin:-2px 0 4px">${ICON('tip')} 어디에 찍을지 모르겠다면 <b>${hintStat}</b> 먼저 · 자주 죽으면 체력</div>` : ''}`;
    for (const k of Object.keys(rows)) {
      const [n, role, eff, tip] = rows[k];
      const sk = SKILLS.find(s2 => s2.stat === k);
      L += `<div class="stat-row" title="${tip}"><span>${n} <span class="tag">${role}</span></span><span><b>${real[k]}</b>${dr[k] ? ` <b class="c-accent">+${dr[k]}</b>` : ''} <button data-statdec="${k}" ${dr[k] ? '' : 'disabled'}>−</button> <button data-stat="${k}" ${remain > 0 ? '' : 'disabled'}>+</button></span></div>
        <div class="stat-eff">${eff}${sk ? ` · <span class="sk-link">${ICON(sk.icon)} ${sk.name}</span>` : ''}</div>`;
    }
    L += dsum ? `<div class="stat-apply"><button id="btn-stat-apply" class="smod">적용 (${dsum})</button> <button id="btn-stat-cancel" class="smod">취소</button></div><div class="muted" style="font-size:11px">오른쪽 수치가 바뀐 모습이에요. 마음에 들면 「적용」</div>` : p.statPoints ? '<div class="muted" style="font-size:11px">+ 로 올려 보고, 바뀌는 수치를 확인한 뒤 「적용」을 눌러 확정해요</div>' : '';
    const wline = (sl, key) => { const w = p.equip[sl]; return w ? `<div class="stat-row"><span>${sl === 'w1' ? '주무기' : '보조무기'} DPS <span class="muted">${itemName(w)}</span></span><b>${arrow(Math.round(cur[key]), Math.round(nw[key]))}</b></div>` : ''; };
    let M = `<div class="st2-sum">${wline('w1', 'd1')}${wline('w2', 'd2')}
      <div class="stat-row"><span>최대 체력</span><span>${arrow(cur.hp, nw.hp)}</span></div>
      <div class="stat-row"><span>방어력</span><span>${arrow(cur.def, nw.def)} (피해 -${cur.red.toFixed(0)}%${dsum && Math.round(cur.red) !== Math.round(nw.red) ? ` → -${nw.red.toFixed(0)}%` : ''})</span></div>
      <div class="stat-row"><span>치명타</span><span>${arrow(cur.crit, nw.crit, v => v.toFixed(1) + '%')} · x${cur.cm.toFixed(2)}</span></div>
      <div class="stat-row"><span>이동 속도 · 재생</span><span>${arrow(cur.spd, nw.spd, v => v.toFixed(0))} · ${arrow(cur.reg, nw.reg, v => v.toFixed(1))}/초</span></div>
      ${gearBonus(p, 'exp') ? `<div class="stat-row"><span>경험치 획득</span><span>+${pc(gearBonus(p, 'exp'))}</span></div>` : ''}
      <div class="stat-row" title="몬스터 장비 드랍이 ${PITY_DROPS}번 연속 영웅 미만이면 다음은 영웅 이상 확정"><span>영웅 장비 확정까지</span><span class="r3">${Math.max(0, PITY_DROPS - (p.pity || 0))}개</span></div>
      <div class="stat-row"><span>처치</span><span>${fmt(p.totalKills)} (보스 ${p.bossKills})</span></div>
      ${LOOKS_OFF ? '' : `<div class="stat-row"><span>외형 <span class="muted">성능 변화 없음</span></span><button id="btn-look" class="smod">머리 장식 · 궤적 색</button></div>`}</div>`; // v2.1.79 외형 닫음
    // 특성: 단계마다 한 줄 (고르는 건 패시브 트리에서)
    let R = `<div class="st2-head">특성 <button id="btn-ptree" class="smod">패시브 트리${PERK_TIERS.some((t, i) => p.level >= t.lvl && !p.perks[i]) ? ' <b class="r2">고를 것 있음</b>' : ''}</button></div>`;
    PERK_TIERS.forEach((t, i) => {
      const got = p.perks[i], k = got && t.perks.find(q => q.id === got), open = p.level >= t.lvl;
      R += `<div class="pk-row${open ? '' : ' locked'}"><span class="tag">Lv${t.lvl}</span>${k ? `<b title="${k.desc}">${k.name}</b> <span class="muted">${k.desc}</span>` : open ? `<button data-perkpick="${i}">3개 중 하나 고르기</button>` : '<span class="muted">잠김</span>'}</div>`;
    });
    { // v1.23 단련 · 갈래 보너스 요약
      const own = Object.values(PASSIVES).flat().filter(n => pas(n.id)).map(n => n.name), bon = Object.keys(PASSIVE_BRANCHES).filter(branchOn).map(b2 => `<span style="color:${PASSIVE_BRANCHES[b2].color}">${ICON('star')} ${PASSIVE_BRANCHES[b2].name}</span>`);
      if (own.length || bon.length) R += `<div class="stat-eff">${own.length ? '단련: ' + own.join(' · ') : ''}${bon.length ? ' ' + bon.join(' ') : ''}</div>`;
    }
    const learned = SKILLS.filter(s2 => p.skills[s2.id]);
    R += `<div class="st2-head">스킬 <button id="btn-stree" class="smod">스킬 창${IS_TOUCH ? '' : ' (K)'}${p.sp ? ` <b class="r2">SP ${p.sp}</b>` : ''}</button></div>`
      + `<div class="stat-eff">${learned.length ? learned.map(s2 => `${ICON(s2.icon)} ${s2.name} ${srank(s2.id)}등급`).join(' · ') : '<span class="muted">아직 배운 스킬 없음</span>'}</div>`;
    const sets = Object.keys(SETS).filter(k => setCount(p, k) > 0); // v1.12 착용 중인 세트
    if (sets.length) R += sets.map(k => { const S = SETS[k], n = setCount(p, k); return `<div class="setname" style="color:${S.color}"><i class="af-dot"></i>${S.name} ${n}/3</div><div class="setb${n >= 2 ? ' on' : ''}">(2) ${S.b2}</div><div class="setb${n >= 3 ? ' on' : ''}">(3) ${S.b3}</div>`; }).join('');
    R += `<div class="muted" style="margin-top:6px">능력치 초기화: 의무관 서진 (${respecCost(p) ? fmt(respecCost(p)) + '₵' : '첫 1회 무료'})</div>`;
    const h = `<div class="st2"><div class="st2-a">${L}</div><div class="st2-m">${M}</div><div class="st2-r">${R}</div></div>`;
    $('stats-body').innerHTML = h;
    { const bl = $('btn-look'); if (bl) bl.onclick = () => Looks.open(); } // v2.0.30 외형
    $('stats-body').querySelectorAll('button[data-perkpick]').forEach(b => { b.onclick = () => UI.passiveTree(); }); // v1.48 특성은 패시브 트리에서 고름
    $('btn-stree').onclick = () => UI.skillTree(); // v1.22
    $('btn-ptree').onclick = () => UI.passiveTree(); // v1.23
    $('stats-body').querySelectorAll('button[data-smod]').forEach(b => {
      b.onclick = () => {
        const [id, k] = b.dataset.smod.split(':');
        if (!p.smodOwned[id + '_' + k]) return;
        p.skillMods[id] = p.skillMods[id] === k ? null : k; // 다시 누르면 기본형
        SFX.play('ui'); UI.refreshStats(); UI.buildHotbar(); saveGame();
      };
    });
    $('stats-body').querySelectorAll('button[data-stat]').forEach(b => { b.onclick = () => { if (remain <= 0) return; dr[b.dataset.stat]++; SFX.play('click'); UI.refreshStats(); }; });
    $('stats-body').querySelectorAll('button[data-statdec]').forEach(b => { b.onclick = () => { if (dr[b.dataset.statdec] > 0) dr[b.dataset.statdec]--; SFX.play('click'); UI.refreshStats(); }; });
    { const ca = $('btn-stat-cancel'); if (ca) ca.onclick = () => { UI.statDraft = null; SFX.play('close'); UI.refreshStats(); }; }
    { const ap = $('btn-stat-apply'); if (ap) ap.onclick = () => {
      if (!dsum) return;
      const before = PlayerStats.maxHp(p);
      for (const k of ['str', 'dex', 'vit', 'agi']) p.stats[k] += dr[k];
      p.statPoints -= dsum; UI.statDraft = null;
      p.hp += PlayerStats.maxHp(p) - before;
      SFX.play('quest'); log(`능력치를 적용했다 (${dsum}포인트)`, '#ffd76a');
      UI.refreshStats(); UI.refreshInventory(); UI.buildHotbar(); saveGame();
    }; }
  },

  // ---------------- 설정 ----------------
  refreshSettings() {
    const opt = (k, label, desc) => `<label class="set-row"><input type="checkbox" data-set="${k}" ${Settings[k] ? 'checked' : ''}> <b>${label}</b> <span class="muted">${desc}</span></label>`;
    const tab = UI.setTab || 'screen'; // v1.98.4 설정을 갈래별 탭으로 (한 장에 다 있어 너무 복잡하던 것)
    const page = (id, h) => `<div class="set-page${id === tab ? '' : ' hidden'}" data-page="${id}">${h}</div>`;
    $('settings-body').innerHTML = `<div class="set-tabs">${[["screen", "화면"], ["play", "전투"], ["sound", "소리"], ["keys", "조작"], ["data", "저장 · 기타"]].map(([id, n]) => `<button class="set-tab${id === tab ? ' on' : ''}" data-tab="${id}">${n}</button>`).join('')}</div>`
      + page('screen', ''
        + (Lang.show ? `<div class="set-row"><b>언어</b> ${Lang.code === 'en' ? '' : '<span class="muted">Language</span>'}<br>${[['ko', '한국어'], ['en', 'English']].map(([c, n]) => `<button style="padding:1px 10px;${Lang.code === c ? 'border-color:#e0b23a;color:#e0b23a' : ''}" onclick="Lang.set('${c}')">${n}</button>`).join(' ')}</div>` : '') // v2.1.16
        + `<div class="set-row"><b>글자 크기</b> <span class="muted">화면 · 창 글씨</span><br>${[[0, '자동'], [1, '작게'], [1.15, '보통'], [1.3, '크게'], [1.5, '아주 크게']].map(([v, n]) => `<button class="ts-btn${(Settings.textScale || 0) === v ? ' on' : ''}" data-ts="${v}">${n}</button>`).join(' ')}</div>` // v1.64
        + `<div class="set-row"><b>화면 확대</b> <span id="zoom-val">${ZOOM.toFixed(1)}배</span>${IS_TOUCH ? '' : ' <button id="zoom-reset" style="padding:1px 8px">기본 3.0배로</button> <span class="muted">(켤 때마다 3.0배로 시작)</span>'}<br><input type="range" id="zoom-range" min="${ZOOM_MIN}" max="${ZOOM_MAX}" step="0.1" value="${ZOOM}"></div>`
        + `<div class="set-row"><b>화면 해상도</b> <span class="muted">낮추면 가벼움 · 지금 ${['높음', '보통', '낮음'][resLevel()]}</span><br>${[['auto', '자동'], ['0', '높음'], ['1', '보통'], ['2', '낮음']].map(([v, n]) => `<button class="res-btn${Settings.resMode === v ? ' on' : ''}" data-res="${v}">${n}</button>`).join(' ')}</div>`
        + (window.desktop ? (() => { const di = window.desktop.info || {}, mx = di.maxW || 1920; return `<div class="set-row"><b>화면 모드</b> <span class="muted">Alt+Enter로 전환</span><br><button class="disp-btn${Settings.pcFull ? ' on' : ''}" data-full="1">전체 화면</button> ${[1280, 1600, 1920, 2560].filter(w => w <= mx).map(w => `<button class="disp-btn${!Settings.pcFull && Settings.winW === w ? ' on' : ''}" data-w="${w}">${w}×${Math.round(w * 9 / 16)}</button>`).join(' ')}</div>`; })() : '')
        + opt('light', '조명 효과', '끄면 가벼움')
        + opt('weather', '날씨 · 공기', '비 · 안개 · 먼지 (끄면 가벼움)')
        + opt('detail', '세부 묘사', '옥상 · 도로 · 차 디테일')
        + `<div class="set-row"><button id="btn-lowspec">저사양 모드 (한 번에 가볍게)</button> <span class="muted">조명 · 세부 묘사 · 울림 · 환경음 끔</span></div>`
        + opt('fps', '프레임 표시', '왼쪽 아래에 초당 프레임')
        + (IS_TOUCH ? opt('fullscreen', '전체 화면', '누르면 주소창 없는 전체 화면 (아이폰은 홈 화면에 추가)') : '')
        + opt('cb', '색약 모드', '탈출 지점 하늘색 · 위험 원 흰 테두리 · 등급 이름 표시')
      )
      + page('play', ''
        + `<div class="set-row"><b>화면 흔들림</b> <span id="shk-val">${Math.round(Settings.shakeAmt * 100)}%</span> <span class="muted">0% = 끔</span><br><input type="range" id="shk-range" min="0" max="1" step="0.1" value="${Settings.shakeAmt}"></div>`
        + ((IS_TOUCH && typeof navigator.vibrate === 'function') || Pad.on ? opt('vibrate', '진동', '맞을 때 · 큰 공격 · 전설 획득') : '')
        + opt('nearHud', '캐릭터 옆 상태', '머리 위 체력 · 회피 막대 · 탄 숫자 (필요할 때만)')
        + opt('dmgNum', '피해 숫자', '준 피해를 숫자로')
        + opt('xray', '가려진 적 윤곽', '벽 뒤 적을 붉은 윤곽으로')
        + `<div class="set-row"><b>적 표시</b> <span class="muted">어두운 곳에서 구분이 어려우면</span><br>${[['none', '기본'], ['ring', '발밑 작은 빨간 원'], ['outline', '빨간 테두리']].map(([v, n]) => `<button class="foe-btn${Settings.foeMark === v ? ' on' : ''}" data-foe="${v}">${n}</button>`).join(' ')}</div>`
        + opt('camLead', '조준 방향 시야', '마우스 쪽으로 시야 이동')
        + (IS_TOUCH ? '' : opt('rmbAim', '오른쪽 클릭 조준', '누르면 정밀 조준 (끄면 회피)'))
        + (IS_TOUCH ? opt('autoFire', '자동 공격', '가까운 적을 알아서 사격 (탄 소모)') : '')
        + opt('bagPause', '창 열면 멈춤', '창을 열면 게임이 멈춤')
        + opt('tips', '도움말 팁', '처음 겪는 상황을 안내')
      )
      + page('sound', ''
        + opt('sound', '효과음', '총소리 · 타격음')
        + opt('bgm', '배경 음악', '맵 음악 · 전투 음악')
        + `<div class="set-row"><b>음악 음량</b> <span id="mus-val">${Math.round((Settings.musicVol ?? 0.5) * 100)}%</span><br><input type="range" id="mus-range" min="0" max="1" step="0.05" value="${Settings.musicVol ?? 0.5}"></div>`
        + `<div class="set-row"><b>음량</b> <span id="vol-val">${Math.round(Settings.volume * 100)}%</span><br><input type="range" id="vol-range" min="0" max="1" step="0.05" value="${Settings.volume}"></div>`
        + opt('reverb', '울림', '메아리 (끄면 가벼움)')
        + opt('ambient', '환경음', '바람 · 사이렌 같은 분위기 소리')
      )
      + page('keys', ''
        + (IS_TOUCH ? '' : `<b>조작 키</b> <span class="muted">누르고 새 키 입력 · ESC 고정</span><div class="key-grid">${Object.keys(KEY_DEFAULTS).map(a => `<span class="key-row">${KEY_NAMES[a]} <button class="key-btn" data-key="${a}">${keyLabel(keyOf(a))}</button></span>`).join('')}</div><button id="btn-keyreset">기본 키로</button>`)
        + `<b>게임패드</b> <span class="muted">${Pad.get() ? '연결됨' : '아무 버튼이나 누르면 켜짐'}</span><div class="muted" style="line-height:1.6">왼쪽 스틱 이동 · 오른쪽 스틱 조준 · ${Pad.label('fire')} 사격 · ${Pad.label('aim')} 정밀 조준 · ${Pad.label('dodge')} 회피 · ${Pad.label('interact')} 상호작용 · ${Pad.label('reload')} 재장전 · ${Pad.label('swap')} 무기 교체 · ${Pad.label('useMed')} 구급상자 · ${Pad.label('throw')} 투척물 · 십자키 스킬 1~4 · L3 유탄 · R3 동료 명령 · ${Pad.label('settings')} 일시정지 · ${Pad.label('inventory')} 가방<br>창에서는 커서: 왼쪽 스틱으로 옮기고 ${Pad.label('dodge')} 누르기 · 오른쪽 스틱 스크롤 · ${Pad.label('interact')} 닫기</div>`
      )
      + page('data', ''
        + `<b>세이브 백업</b> <span class="muted">다른 기기로 옮길 때</span><br>`
        + `<button id="btn-export">세이브 코드 만들기</button> <button id="btn-import">세이브 코드 불러오기</button><br>`
        + `<b>테스트 피드백</b> <span class="muted">진행 정보를 복사 · 어디로도 안 보냄</span><br><button id="btn-feedback">피드백 복사</button>`
        + `<br><b>내 데이터 삭제</b> <span class="muted">세이브 · 설정 모두 삭제 · 되돌릴 수 없음</span><br><button id="btn-wipe">내 데이터 전부 삭제</button><br>`
        + `<textarea id="save-code" class="hidden" rows="3" spellcheck="false"></textarea>`
        + `<div class="muted">${IS_TOUCH ? '확대: 오른쪽 ＋/－' : '확대: 마우스 휠'} · 이 기기에 저장 · ${GAME_VERSION} · <a href="privacy.html" target="_blank" rel="noopener" style="color:#9fd0ff">개인정보처리방침</a></div>`
      );
    $('settings-body').querySelectorAll('.set-tab').forEach(b => { b.onclick = () => { UI.setTab = b.dataset.tab; $('settings-body').querySelectorAll('.set-tab').forEach(x => x.classList.toggle('on', x === b)); $('settings-body').querySelectorAll('.set-page').forEach(pg => pg.classList.toggle('hidden', pg.dataset.page !== UI.setTab)); SFX.play('ui'); }; });
    $('settings-body').querySelectorAll('input[data-set]').forEach(el => { el.onchange = () => { Settings[el.dataset.set] = el.checked; Settings.save(); if (el.dataset.set === 'autoFire') Touch.autoBtn(); if (el.dataset.set === 'cb') { document.body.classList.toggle('cb', Settings.cb); UI.refreshInventory(); } if (el.dataset.set === 'vibrate' && el.checked) Haptic.pulse(40, 0); SFX.setVolume(); if (el.dataset.set === 'detail') GroundCache.clear(); }; });
    $('settings-body').querySelectorAll('.res-btn').forEach(b => { b.onclick = () => { Settings.resMode = b.dataset.res; Settings.save(); applyRes(); UI.refreshSettings(); }; }); // v1.93
    $('settings-body').querySelectorAll('.foe-btn').forEach(b => { b.onclick = () => { Settings.foeMark = b.dataset.foe; Settings.save(); UI.refreshSettings(); }; }); // v2.0.48
    $('settings-body').querySelectorAll('.disp-btn').forEach(b => { b.onclick = () => { const full = !!b.dataset.full, w = +b.dataset.w || Settings.winW; Settings.pcFull = full; if (!full) Settings.winW = w; Settings.save(); window.desktop.setDisplay({ full, w }); UI.refreshSettings(); }; }); // v2.0.48 PC 앱 화면 모드 · 창 크기
    $('settings-body').querySelectorAll('.ts-btn').forEach(b => { b.onclick = () => { Settings.textScale = +b.dataset.ts; Settings.save(); applyTextScale(); UI.refreshSettings(); }; }); // v1.64
    $('shk-range').oninput = e => { Settings.shakeAmt = +e.target.value; Settings.shake = Settings.shakeAmt > 0; Settings.save(); $('shk-val').textContent = Math.round(Settings.shakeAmt * 100) + '%'; G.shake = Math.max(G.shake, 8); }; // v1.90 움직이면 바로 흔들어 보여 줌
    $('mus-range').oninput = e => { Settings.musicVol = +e.target.value; Settings.save(); $('mus-val').textContent = Math.round(Settings.musicVol * 100) + '%'; };
    $('vol-range').oninput = e => { Settings.volume = +e.target.value; Settings.save(); SFX.setVolume(); $('vol-val').textContent = Math.round(Settings.volume * 100) + '%'; SFX.play('coin'); };
    $('btn-feedback').onclick = () => Feedback.copy($('save-code')); // v1.89
    $('btn-wipe').onclick = () => Ask.show('이 기기에 저장된 캐릭터(슬롯 1~3), 이전 시즌 보관본, 설정을 전부 지운다.\n되돌릴 수 없다. 정말 지울까?', () => Ask.show('한 번 더 묻는다. 모든 데이터를 지우고 처음부터 시작할까?', () => GameData.wipe())); // v2.0.27 개인정보 삭제 요청 대응 (데이터가 이 기기에만 있으므로 직접 삭제)
    $('btn-export').onclick = () => {
      saveGame(); const ta = $('save-code'), raw = localStorage.getItem(saveKey()) || '';
      ta.value = btoa(unescape(encodeURIComponent(raw))); ta.classList.remove('hidden'); ta.select();
      const ok = () => log('세이브 코드를 복사했다. 다른 기기에서 설정의 「불러오기」에 붙여 넣으면 된다.', '#8f8'), manual = () => log('아래 코드를 길게 눌러 전체 선택한 뒤 복사하자.', '#8cf');
      try { navigator.clipboard.writeText(ta.value).then(ok, manual); } catch (e) { manual(); }
    };
    $('btn-import').onclick = () => {
      const ta = $('save-code');
      if (ta.classList.contains('hidden') || !ta.value.trim()) { ta.value = ''; ta.classList.remove('hidden'); ta.placeholder = '여기에 세이브 코드를 붙여넣고 다시 [불러오기]'; ta.focus(); return; }
      try {
        const raw = decodeURIComponent(escape(atob(ta.value.trim()))), s = JSON.parse(raw);
        if (s && s.p && s.season !== SEASON) { log('지난 시즌 세이브라 불러올 수 없다. 새 시즌은 모두 처음부터 시작한다.', '#f66'); return; } // v2.1.73
        if (!validSave(s)) throw new Error('bad'); // v1.84.1 외부 점검: 타이틀 불러오기와 같은 검사 + 고쳐 씀
        sanitizeSave(s);
        if (!Ask.ok(`${s.p.name} Lv${s.p.level} 세이브를 지금 슬롯(${SAVE_SLOT})에 불러올까? 이 슬롯의 진행은 덮어씌워진다.`, () => $('btn-import').onclick())) return;
        G.running = false; localStorage.setItem(saveKey(), JSON.stringify(s)); location.reload();
      } catch (e) { log('세이브 코드가 맞지 않다.', '#f66'); }
    };
    $('zoom-range').oninput = e => { setZoom(+e.target.value); $('zoom-val').textContent = ZOOM.toFixed(1) + '배'; };
    if ($('zoom-reset')) $('zoom-reset').onclick = () => { setZoom(3); $('zoom-range').value = ZOOM; $('zoom-val').textContent = ZOOM.toFixed(1) + '배'; }; // v2.0.114
    $('btn-lowspec').onclick = () => { Object.assign(Settings, { light: false, detail: false, reverb: false, ambient: false }); Settings.save(); GroundCache.clear(); UI.refreshSettings(); log('저사양 모드: 조명 · 세부 묘사 · 울림 · 환경음을 껐다.', '#8cf'); };
    // v1.37 키 바꾸기: 버튼 누름 → 다음 키 입력으로 바꿈 (겹치면 서로 맞바꿈)
    $('settings-body').querySelectorAll('.key-btn').forEach(b => { b.onclick = () => {
      b.textContent = '키 입력…'; b.classList.add('wait');
      UI.keyCapture = ev => {
        ev.preventDefault(); ev.stopPropagation(); const k = ev.key.toLowerCase(); UI.keyCapture = null; window.removeEventListener('keydown', UI.keyCaptureFn, true);
        if (k === 'escape' || (k >= '1' && k <= '8')) { UI.refreshSettings(); return; }
        const act = b.dataset.key, keys = { ...KEY_DEFAULTS, ...(Settings.keys || {}) }, other = Object.keys(keys).find(a => a !== act && keys[a] === k);
        if (other) keys[other] = keys[act];
        keys[act] = k; Settings.keys = keys; Settings.save(); UI.refreshSettings(); UI.buildHotbar();
        log(`${KEY_NAMES[act]}: ${keyLabel(k)}${other ? ` (${KEY_NAMES[other]}는 ${keyLabel(keys[other])}로)` : ''}`, '#8cf');
      };
      UI.keyCaptureFn = ev => UI.keyCapture && UI.keyCapture(ev);
      window.addEventListener('keydown', UI.keyCaptureFn, true);
    }; });
    if ($('btn-keyreset')) $('btn-keyreset').onclick = () => { Settings.keys = null; Settings.save(); UI.refreshSettings(); UI.buildHotbar(); log('조작 키를 처음대로 되돌렸다.', '#8cf'); };
  },

  // ---------------- 임무 ----------------
  refreshQuest() {
    if (!G.player) return;
    const p = G.player;
    $('quest-body').dataset.jt = Journal.tab || 'quest'; // v2.1.90 PC: 탭마다 배치 (임무 · 업적은 두 단)
    const jb = Journal.bodyHtml(); // v1.15 도감 · 업적 · 기록 탭
    if (jb !== null) { $('quest-body').innerHTML = Journal.tabsHtml() + jb; Journal.bind($('quest-body')); return; }
    let h = Journal.tabsHtml();
    CHAPTERS.forEach((c, i) => {
      if (i === 0 || partOfChapter(i) !== partOfChapter(i - 1)) h += `<div class="part-head">${partLabel(partOfChapter(i))}</div>`; // v2.0.49
      const state = i < p.quest.ch ? '<i class="mk ok"></i>' : i === p.quest.ch ? (p.quest.active ? '<i class="mk"></i>' : p.level >= c.minLevel ? '<i class="mk new"></i>' : ICON('lock')) : ICON('lock');
      h += `<div class="ch-row${i === p.quest.ch ? ' cur' : ''}">${state} <b>${c.title}</b> <span class="muted">${DEMO && i >= DEMO_CH ? '정식판' : `Lv${c.minLevel}+`}</span></div>`;
      if (i !== p.quest.ch || Story.demoEnd(p)) return;
      if (i < 9) h += `<img class="qch-cover" src="${artURL('ch_' + (i + 1) + '.webp')}" alt="" onerror="this.remove()">`; // v2.1.30 지금 장 표지
      if (!p.quest.active) { h += `<div class="muted" style="margin-left:18px">${p.level >= c.minLevel ? '캠프의 한 대장에게 말을 걸면 시작한다.' : `Lv${c.minLevel}부터 시작할 수 있다.`}</div>`; return; }
      c.steps.forEach((st, j) => {
        const mark = j < p.quest.step ? '<i class="mk ok"></i>' : j === p.quest.step ? '<i class="mk"></i>' : '<i class="mk off"></i>';
        h += `<div class="step-row${j === p.quest.step ? ' cur' : ''}">${mark} ${Story.objective(st)}${j === p.quest.step && (st.type === 'kill' || st.type === 'collect') ? ` <b>${p.quest.progress} / ${st.count}</b>` : ''}</div>`;
        if (j === p.quest.step) {
          const r = st.reward;
          h += `<div class="step-text">${st.text}<br><span class="muted">보상: EXP ${fmt(Story.expOf(r, c.minLevel))}, ${fmt(Math.round(r.credits * ECON.cr))}₵${r.equip ? ', ' + GEAR_DEFS(r.equip).name : r.gear ? ', 장비' : ''}</span></div>`;
        }
      });
    });
    if (Story.done(p)) h += '<hr style="border-color:#333">한 대장: "서울에 다시 사람이 살 수 있게 됐네. 자네 덕이야."<br><span class="muted">타이탄은 4분마다 다시 나타난다.</span>';
    h += Bounty.panelHtml() + Weekly.panelHtml() + Assault.panelHtml(p);
    $('quest-body').innerHTML = h; Journal.bind($('quest-body'));
  },

  // ---------------- NPC ----------------
  dialog(name, text, buttons) {
    $('panel-dialog').classList.remove('mapdlg', 'newsdlg', 'mc1', 'mc2'); // v1.53.1 출격 지도만 넓게 · v1.98.25 업데이트 소식은 가운데 크게
    $('dialog-name').textContent = name;
    const pi = ['박 사장', '한 대장', '서진', '고물상 최씨', '윤 중위', '정 반장'].findIndex(k => typeof name === 'string' && name.includes(k)); // v2.1.87 새 이름 // v2.1.19 84절 NPC 초상화
    $('dialog-text').innerHTML = (pi >= 0 ? `<i class="dlg-portrait" style="--c:${pi % 3};--r:${Math.floor(pi / 3)}"></i>` : '') + text;
    const box = $('dialog-buttons');
    box.innerHTML = '';
    for (const [label, fn] of buttons) {
      const b = document.createElement('button'); b.innerHTML = label; b.onclick = fn; box.appendChild(b); // 아이콘 포함 가능
    }
    UI.open('dialog');
  },

  openNpc(npc) {
    const p = G.player, bye = ['닫기', () => UI.close('dialog')];
    if (npc.id === 'trader') return RaidEvents.openTrader(npc); // v1.10 떠돌이 상인
    if (npc.id === 'merchant') {
      UI.dialog(npc.name, '"총알이든 약이든, 크레딧만 있으면 다 구해다 주지. 쓸만한 물건 있으면 사 주겠네. 기술을 다시 익히고 싶으면 교범을 봐."', [
        ['거래하기', () => { UI.close('dialog'); UI.openShop(); }], ['스킬 트리 · 초기화', () => UI.skillShop()], bye]);
    } else if (npc.id === 'medic') {
      const mh = PlayerStats.maxHp(p);
      const cost = respecCost(p);
      UI.dialog(npc.name, (p.hp < mh ? '"많이 다쳤군. 이리 와, 치료해 줄게."' : '"멀쩡해 보이네. 몸 조심하고."')
        + '<br><span class="muted">능력치를 전부 5로 되돌리고 포인트를 돌려받는다. ' + (cost ? `비용 ${fmt(cost)}₵` : '첫 1회 무료') + '</span>', [
        ['치료받기 (무료)', () => { p.hp = mh; log('서진: "끝. 다음엔 덜 다쳐 와."', '#6f6'); UI.close('dialog'); }],
        [`능력치 초기화 (${cost ? fmt(cost) + '₵' : '무료'})`, () => UI.respec()], bye]);
    } else if (npc.id === 'captain') UI.captainDialog(npc);
    else if (npc.id === 'deploy') Raid.openMap();
    else if (npc.id === 'stash') { UI.closeAll(); Stash.open(); }
    else if (npc.id === 'mechanic') {
      UI.dialog(npc.name, '"총이든 조끼든 가져와. 손보면 훨씬 쓸만해지지. 못 쓰는 건 뜯어서 부품으로 쓰고, 옵션이 마음에 안 들면 다시 손봐 주지."', [
        ['장비 강화', () => { UI.close('dialog'); Workshop.open('enhance'); }],
        ['분해', () => { UI.close('dialog'); Workshop.open('salvage'); }], ['제작', () => { UI.close('dialog'); Workshop.open('craft'); }], // v2.1.90 제작 탭 분리
        ['옵션 재조정', () => { UI.close('dialog'); Workshop.open('reroll'); }], bye]);
    }
  },

  // ---------------- 강화 ----------------
  enhSel: null,
  openEnhance() {
    const p = G.player; Workshop.mode = 'enhance';
    if (!UI.enhSel || !UI.enhanceList().includes(UI.enhSel)) UI.enhSel = p.equip[p.active] || p.equip.w1;
    UI.renderEnhance();
    UI.open('enhance');
  },
  enhanceList() {
    const p = G.player;
    return [p.equip.w1, p.equip.w2, p.equip.armor, p.equip.helmet, ...p.inventory.filter(i => i.kind === 'weapon' || i.kind === 'armor' || i.kind === 'helmet')].filter(Boolean); // v1.24 벨트는 강화 없음 · v2.1.83 무기 · 방어구 · 헬멧만 (총기 부품 · 가방을 고르면 비용이 NaN 이 되어 크레딧이 깨지던 것)
  },
  renderEnhance() {
    const p = G.player, list = $('enh-list'), box = $('enh-detail');
    Workshop.tabs();
    list.innerHTML = '';
    for (const it of UI.enhanceList()) {
      const slot = Object.keys(p.equip).find(k => p.equip[k] === it);
      const d = document.createElement('div');
      d.className = `shop-item bc${it.rarity || 0}` + (it === UI.enhSel ? ' sel' : ''); if (!IS_TOUCH) ItemTip.attach(d, it); // v2.1.90 PC: 아이콘 칸 + 마우스 설명
      d.innerHTML = `<span>${itemIcon(it)} <span class="r${it.rarity}">${itemName(it)}</span>${slot ? ' <span class="tag">장착</span>' : ''}</span>`
        + `<span class="plus">${it.plus >= ENHANCE.max ? 'MAX' : '+' + it.plus}</span>`;
      d.onclick = () => { UI.enhSel = it; UI.renderEnhance(); };
      list.appendChild(d);
    }
    const it = UI.enhSel;
    if (!it) { box.innerHTML = '<span class="muted">강화할 장비를 골라라.</span>'; return; }
    let h = `<b class="r${it.rarity}">${itemIcon(it)} ${itemName(it)}</b><br>`;
    if (it.plus >= ENHANCE.max) { box.innerHTML = h + '<span class="plus">최대 강화 단계다.</span>'; return; }
    const next = Object.assign({}, it, { plus: it.plus + 1 });
    if (it.kind === 'weapon') {
      h += `피해 ${dmgRange(it.dmg * dmgComp(it.key) * plusMul(it))} → <b class="up">${dmgRange(it.dmg * dmgComp(it.key) * plusMul(next))}</b>`;
      h += `<br>DPS ${Math.round(weaponDps(p, it))} → <b class="up">${Math.round(weaponDps(p, next))}</b>`;
    } else h += `방어력 ${armorDef(it)} → <b class="up">${armorDef(next)}</b>`;
    const rate = enhanceRate(it), cost = enhanceCost(it);
    h += `<br>성공 확률 <b style="color:${rate >= 0.7 ? '#6f6' : rate >= 0.4 ? '#fc6' : '#f66'}">${Math.round(rate * 100)}%</b>`;
    if (it.fails) h += ` <span class="muted">(실패 보정 +${Math.round(it.fails * ENHANCE.failBonus * 100)}%)</span>`;
    const pc = enhanceProtectCost(it), protect = pc > 0 && UI.enhProtect && p.mats.chip >= pc;
    h += `<br><span class="muted">실패 시: ${it.plus >= ENHANCE.dropFrom ? (protect ? '<span class="c-ok">단계 유지 (보호 부품)</span>' : '<span class="c-danger">강화 단계 -1</span>') : '단계 유지'} · 장비는 파괴되지 않음</span>`;
    if (pc > 0) h += `<br><label style="cursor:pointer"><input type="checkbox" id="enh-protect" ${UI.enhProtect ? 'checked' : ''} ${p.mats.chip < pc ? 'disabled' : ''}> 보호 부품 사용 <span class="muted">(${ICON('chip')}${pc}개 · 보유 ${p.mats.chip} · 실패해도 단계가 내려가지 않음)</span></label>`; // v2.1.4
    box.innerHTML = h + `<div class="btns"><button id="btn-enhance" ${p.credits < cost ? 'disabled' : ''}>강화 (${fmt(cost)}₵${protect ? ` + ${ICON('chip')}${pc}` : ''})</button></div>`
      + (p.credits < cost ? '<span style="color:#f88;font-size:12px">크레딧이 모자란다.</span>' : '');
    if ($('enh-protect')) $('enh-protect').onchange = e => { UI.enhProtect = e.target.checked; UI.renderEnhance(); };
    $('btn-enhance').onclick = () => UI.doEnhance(it);
  },
  // v2.1.15 강화 연출: 패널 위에 번쩍임 · 큰 숫자 · 불꽃 (+7 이상은 더 크게 · 최대 +10은 폭발) / 실패는 붉은 번쩍임 · 흔들림 / 단계 하락은 균열 글자
  enhFx(kind, plus) {
    const pn = $('panel-enhance'); if (!pn) return;
    pn.querySelectorAll('.enh-fx').forEach(e => e.remove());
    const hi = plus >= 7, max = plus >= ENHANCE.max, el = document.createElement('div'); el.className = 'enh-fx ' + kind + (hi ? ' hi' : '') + (max ? ' max' : '');
    let h = '<i class="g"></i><i class="r"></i>';
    if (kind === 'ok') { h += `<b class="n">+${plus}</b>`; const n = max ? 36 : hi ? 24 : 12; for (let i = 0; i < n; i++) h += `<s style="--a:${(i / n * 360 + Math.random() * 20).toFixed(0)}deg;--d:${(60 + Math.random() * (hi ? 150 : 90)).toFixed(0)}px;--t:${(0.5 + Math.random() * 0.5).toFixed(2)}s"></s>`; }
    else h += `<b class="n">${kind === 'down' ? '단계 하락' : '실패'}</b>`;
    el.innerHTML = h; pn.appendChild(el);
    if (kind !== 'ok') { pn.classList.remove('enh-shake'); void pn.offsetWidth; pn.classList.add('enh-shake'); setTimeout(() => pn.classList.remove('enh-shake'), 450); }
    setTimeout(() => el.remove(), 1500);
    SFX.play(kind === 'ok' ? (max ? 'legend' : hi ? 'levelup' : 'item') : kind === 'down' ? 'boom' : 'metal', kind === 'down' ? 0.5 : 1);
  },
  // v2.1.15 화면 전체 번쩍임 (탈출 · 큰 보상): color = 가운데 색
  flashFx(color, ms = 800) { const d = document.createElement('div'); d.className = 'fx-flash'; d.style.setProperty('--fc', color); d.style.animationDuration = ms + 'ms'; document.body.appendChild(d); setTimeout(() => d.remove(), ms + 60); },
  levelBanner(lv) { // v2.1.15 레벨 업 띠: 가운데 위쪽에 금빛 줄 + 큰 글자
    const d = document.createElement('div'); d.className = 'lv-banner'; d.innerHTML = `<i></i><b>LEVEL UP</b><span>Lv ${lv}</span>`; document.body.appendChild(d); setTimeout(() => d.remove(), 2100);
  },
  doEnhance(it) {
    const p = G.player, cost = enhanceCost(it);
    if (!Number.isFinite(cost) || !Number.isFinite(p.credits) || p.credits < cost || it.plus >= ENHANCE.max) return; // v2.1.83 비용이 숫자가 아니면 막음
    const pc = enhanceProtectCost(it), prot = pc > 0 && UI.enhProtect && p.mats.chip >= pc; // v2.1.4 보호 부품
    p.credits -= cost; if (prot) p.mats.chip -= pc;
    Bounty.on('enhance');
    if (Math.random() < enhanceRate(it)) {
      it.plus++; it.fails = 0;
      log(`강화 성공: ${itemName(it)}`, '#ffd76a');
      floatText(p.x, p.y - 40, `+${it.plus} 강화 성공!`, '#ffd76a', 20);
      G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.8, color: '#ffd76a', r: 70 + it.plus * 6 });
      UI.enhFx('ok', it.plus);
    } else {
      it.fails = (it.fails || 0) + 1;
      const down = it.plus >= ENHANCE.dropFrom && !prot;
      if (down) it.plus--;
      log(`강화 실패... ${down ? `단계 하락 → ${itemName(it)}` : prot ? '보호 부품으로 단계 유지' : '단계 유지'} (다음 확률 +${Math.round(ENHANCE.failBonus * 100)}%)`, '#f88');
      floatText(p.x, p.y - 40, down ? '실패! 단계 하락' : '실패', '#ff6060', 18);
      G.shake = Math.max(G.shake, 5);
      UI.enhFx(down ? 'down' : 'fail', it.plus);
    }
    UI.renderEnhance(); UI.refreshInventory(); UI.refreshStats();
    saveGame();
  },

  respec() {
    const p = G.player, cost = respecCost(p);
    const spent = Object.values(p.stats).reduce((a, v) => a + Math.max(0, v - 5), 0), np = p.perks.filter(Boolean).length;
    if (!spent && !np) { log('되돌릴 능력치도 특성도 없다.', '#aaa'); return; }
    if (p.credits < cost) { log('크레딧이 모자란다.', '#f88'); return; }
    if (!Ask.ok(`능력치 ${spent}포인트와 특성 ${np}개를 전부 돌려받는다.${cost ? ` 비용 ${fmt(cost)}₵.` : ''} 초기화할까?`, () => this.respec())) return;
    p.credits -= cost; p.respecs++; p.perks = []; // v1.11 특성도 초기화
    for (const k of Object.keys(p.stats)) p.stats[k] = Math.min(p.stats[k], 5);
    p.statPoints += spent;
    p.hp = Math.min(p.hp, PlayerStats.maxHp(p));
    log(`능력치 초기화: 포인트 ${spent}점을 돌려받았다. (C)에서 다시 나누자.`, '#8cf');
    UI.close('dialog'); UI.open('stats'); UI.buildHotbar(); UI.refreshInventory(); saveGame();
  },

  // v1.26 스킬 창 (K): 능력치 창에서 분리. 스킬마다 세로 한 갈래 — 1~5등급 → 숙련(2등급) → 숙달(4등급) → 갈래 a/b(5등급) → 궁극
  // 모두 스킬 포인트(SP). 갈래 바꾸기 · 초기화는 캠프에서
  skillShop() { UI.close('dialog'); UI.open('skills'); },
  skillTree() { UI.close('stats'); UI.open('skills'); },
  treeNode(s, k) { // 노드 정보: 이름 · 설명 · SP · 레벨 · 보유 · 선행 충족
    const p = G.player, T = SKILL_TREE[s.id], rk = srank(s.id);
    if (k === 'root') {
      const next = Math.min(SKILL_RANKS, rk + 1), max = rk >= SKILL_RANKS;
      return { name: s.name, rank: rk, max, desc: `${skillBaseDesc(s, p)} · 재사용 ${s.cd}초 · ${STAT_NAMES[s.stat]} 능력치로 강해짐<br>등급마다 위력 +${Math.round(RANK_BONUS * 100)}% (지금 ${rk}등급${rk ? ` · +${Math.round((rankMul(s.id) - 1) * 100)}%` : ''})`,
        sp: SKILL_SP.root, lvl: rankLvl(s, next), own: max, pre: true, icon: s.icon, label: rk ? `${rk}/${SKILL_RANKS}` : '' };
    }
    if (k === 'a' || k === 'b') return { name: SKILL_MODS[s.id][k].name, desc: SKILL_MODS[s.id][k].desc + ' · 둘 다 배우면 캠프에서 바꿈', sp: SKILL_SP[k], lvl: rankLvl(s, SKILL_RANKS), own: !!p.smodOwned[s.id + '_' + k], pre: rk >= SKILL_RANKS, preTxt: `${s.name} ${SKILL_RANKS}등급`, mod: true };
    const n = T[k], own = stree(s.id, k);
    const pre = k === 'r1' ? rk >= 2 : k === 'r2' ? stree(s.id, 'r1') && rk >= 4 : stree(s.id, 'r2') && (p.smodOwned[s.id + '_a'] || p.smodOwned[s.id + '_b']);
    return { name: n.name, desc: n.desc, sp: SKILL_SP[k], lvl: n.lvl, own, pre: !!pre, preTxt: k === 'r1' ? `${s.name} 2등급` : k === 'r2' ? `${T.r1.name} + ${s.name} 4등급` : `${T.r2.name} + 갈래 하나`, cap: k === 'cap' };
  },
  skSel: null,
  // v2.1.124 스킬 창: 40칸을 한꺼번에 늘어놓던 트리 → 왼쪽에서 스킬을 고르면 오른쪽에 그 스킬의 단계만
  renderSkills() {
    const p = G.player, inCamp = World.map === 'camp', sp = p.sp || 0;
    const s = SKILLS.find(q => q.id === this.skSel) || SKILLS.find(q => srank(q.id)) || SKILLS[0]; this.skSel = s.id;
    const pips = q => `<span class="sk-pips">${Array.from({ length: SKILL_RANKS }, (_, i) => `<i${i < srank(q.id) ? ' class="on"' : ''}></i>`).join('')}</span>`;
    const list = SKILLS.map(q => {
      const rk = srank(q.id), low = !rk && p.level < q.lvl;
      return `<button class="sk-it${q === s ? ' sel' : ''}${rk ? ' own' : ''}${low ? ' low' : ''}" data-sk="${q.id}">${ICON(q.icon)}<b>${q.name}</b>${low ? `<span class="sk-lv">Lv${q.lvl}</span>` : pips(q)}</button>`;
    }).join('');
    const row = k => {
      const n = this.treeNode(s, k), root = k === 'root', done = root ? n.max : n.own, using = n.mod && p.skillMods[s.id] === k;
      const why = done ? '' : !n.pre ? n.preTxt : p.level < n.lvl ? `Lv${n.lvl}` : '';
      const act = why ? `<span class="sk-why">${ICON('lock')}${why}</span>` : !done ? `<button data-buy="${k}"${sp < n.sp ? ' disabled' : ''}>${root && n.rank ? '올리기' : '배우기'} · ${n.sp}SP</button>`
        : n.mod && inCamp ? `<button data-mod="${k}">${using ? '빼기' : '쓰기'}</button>` : `<span class="sk-have">${root ? '최대' : using ? '사용 중' : '보유'}</span>`;
      const name = root ? `등급 ${n.rank} / ${SKILL_RANKS}` : n.name, desc = root ? `등급마다 위력 +${Math.round(RANK_BONUS * 100)}%${n.rank > 1 ? ` (지금 +${Math.round((rankMul(s.id) - 1) * 100)}%)` : ''}` : n.mod ? SKILL_MODS[s.id][k].desc : n.desc;
      return `<div class="sk-row${done || (root && n.rank) ? ' own' : why ? ' lock' : ' avail'}${n.cap ? ' cap' : ''}${using ? ' use' : ''}"><div class="sk-tx"><b>${name}</b>${n.mod ? '<em>갈래</em>' : n.cap ? '<em>궁극</em>' : ''}<span>${desc}</span></div><div class="sk-act">${act}</div></div>`;
    };
    const body = $('skills-body');
    body.innerHTML = `<div class="sk-side"><div class="sk-sp">스킬 포인트 <b>${sp}</b></div>${list}</div>`
      + `<div class="sk-main"><div class="sk-head">${ICON(s.icon)}<div><b>${s.name}</b><small>재사용 ${s.cd}초 · ${STAT_NAMES[s.stat]}</small><p>${skillBaseDesc(s, p)}</p></div></div>${['root', 'r1', 'r2', 'a', 'b', 'cap'].map(row).join('')}</div>`;
    const btns = [];
    if (inCamp && Object.keys(p.skills).length) btns.push([`스킬 초기화 (₵${fmt(skillResetCost(p))})`, () => this.resetSkills()]);
    btns.push(['닫기', () => UI.close('skills')]);
    const box = $('skills-buttons'); box.innerHTML = '';
    for (const [label, fn] of btns) { const b = document.createElement('button'); b.innerHTML = label; b.onclick = fn; box.appendChild(b); }
    body.querySelectorAll('[data-sk]').forEach(b => { b.onclick = () => { this.skSel = b.dataset.sk; SFX.play('ui'); this.renderSkills(); }; });
    body.querySelectorAll('[data-buy]').forEach(b => { b.onclick = () => this.buyNode(s, b.dataset.buy); });
    body.querySelectorAll('[data-mod]').forEach(b => { b.onclick = () => { const k = b.dataset.mod; p.skillMods[s.id] = p.skillMods[s.id] === k ? null : k; SFX.play('ui'); UI.buildHotbar(); saveGame(); this.renderSkills(); }; });
  },
  buyNode(s, k) {
    const p = G.player;
    if (k === 'root') return this.buySkill(s);
    if (k === 'a' || k === 'b') return this.buySkill(s, k);
    const n = SKILL_TREE[s.id][k];
    if ((p.sp || 0) < SKILL_SP[k]) { log('스킬 포인트가 모자란다.', '#f88'); SFX.play('empty'); return; }
    p.sp -= SKILL_SP[k]; p.stree[s.id + '_' + k] = true;
    log(`${s.name} 강화: ${n.name} (${n.desc})`, '#7fd'); UI.toast(k === 'cap' ? '궁극 기술' : '스킬 강화', `${s.name}: ${n.name}`);
    SFX.play('levelup'); UI.refreshStats(); saveGame(); this.renderSkills();
  },
  // v1.25 스킬 초기화 (캠프 · 크레딧): 배운 스킬·등급·갈래·트리를 지우고 SP를 전부 돌려줌
  resetSkills() {
    const p = G.player, cost = skillResetCost(p);
    if (p.credits < cost) { log('크레딧이 모자란다.', '#f88'); SFX.play('empty'); return; }
    if (!Ask.ok(`스킬을 모두 초기화하고 스킬 포인트를 돌려받을까? (₵${fmt(cost)})`, () => this.resetSkills())) return;
    const back = spSpent(p);
    p.credits -= cost; p.sp = (p.sp || 0) + back; p.skills = {}; p.srank = {}; p.smodOwned = {}; p.skillMods = {}; p.stree = {};
    p.skillbar = [null, null, null, null]; // v1.50 스킬 퀵바
    log(`스킬 초기화. 스킬 포인트 ${back} 돌려받음`, '#7fd'); SFX.play('ui');
    UI.buildHotbar(); UI.refreshStats(); saveGame(); this.renderSkills();
  },
  // v1.23 특성 고르기 (능력치 창 · 패시브 트리 공용)
  choosePerk(i, id) {
    const p = G.player, t = PERK_TIERS[i], k = t.perks.find(q => q.id === id);
    if (!k || p.perks[i] || p.level < t.lvl) return;
    const before = PlayerStats.maxHp(p); p.perks[i] = id; p.hp += Math.max(0, PlayerStats.maxHp(p) - before);
    log(`특성 획득: ${k.name} (${k.desc})`, '#ffd76a'); SFX.play('levelup');
    const b = PERK_BRANCH[id]; if (branchOn(b) && p.perks.filter(q => q && PERK_BRANCH[q] === b).length === 3) UI.toast('갈래 보너스', `${PASSIVE_BRANCHES[b].name}: ${PASSIVE_BRANCHES[b].bonus}`);
    UI.refreshStats(); UI.refreshInventory(); saveGame();
  },
  // v1.23 패시브 트리: 세 갈래(공격 · 전술 · 생존). 특성(Lv5마다 한 단계에서 1개, 무료) 사이에 단련 노드(크레딧, 캠프에서)
  ptNode(b, kind, i) {
    const p = G.player;
    if (kind === 'k') {
      const t = PERK_TIERS[i], k = t.perks.find(q => PERK_BRANCH[q.id] === b), got = p.perks[i];
      const st = got === k.id ? 'own' : got ? 'lock' : p.level < t.lvl ? 'lvl' : 'avail';
      return { name: k.name, desc: k.desc, lvl: t.lvl, st, label: st === 'own' ? '선택함' : st === 'lock' ? '다른 특성' : st === 'lvl' ? 'Lv' + t.lvl : '선택 (무료)', why: st === 'lock' ? `이 단계는 ${josa(t.perks.find(q => q.id === got).name, '을를')} 골랐음 · 서진에게서 초기화` : st === 'lvl' ? `Lv${t.lvl}부터` : st === 'own' ? '선택함' : '', perk: k.id };
    }
    const n = PASSIVES[b][i], own = pas(n.id), pre = i === 0 || pas(PASSIVES[b][i - 1].id);
    const st = own ? 'own' : !pre ? 'lock' : p.level < n.lvl ? 'lvl' : 'avail';
    return { name: n.name, desc: n.desc, lvl: n.lvl, price: n.price, st, label: st === 'own' ? '보유' : st === 'lock' ? ICON('lock') : st === 'lvl' ? 'Lv' + n.lvl : fmt(n.price) + '₵',
      why: st === 'own' ? '보유 중' : st === 'lock' ? `먼저 「${PASSIVES[b][i - 1].name}」` : st === 'lvl' ? `Lv${n.lvl}부터` : passiveUsed(p) >= passivePoints(p) ? `단련 포인트 없음 (레벨 5마다 +1 · ${passiveUsed(p)}/${passivePoints(p)})` : p.credits < n.price ? `크레딧 부족 (${fmt(n.price)}₵)` : World.map !== 'camp' ? '캠프에서 구입' : '' };
  },
  ptSel: null,
  passiveTree() {
    const p = G.player;
    let h = `<div class="st-head"><span class="muted">₵${fmt(p.credits)} 보유 · <b>단련 포인트 ${passivePoints(p) - passiveUsed(p)} / ${passivePoints(p)}</b> (레벨 5마다 +1) · <b>큰 칸 = 특성</b> (Lv5마다 한 단계에서 하나, 무료) · <b>작은 칸 = 단련</b> (크레딧, 캠프에서 위부터) · 같은 갈래 특성 3개 → 갈래 보너스</span></div><div class="stree pt">`;
    for (const b of Object.keys(PASSIVE_BRANCHES)) {
      const B = PASSIVE_BRANCHES[b], n = p.perks.filter(id => id && PERK_BRANCH[id] === b).length;
      h += `<div class="st-col"><div class="st-title" style="color:${B.color}"><b>${B.name}</b> · 특성 ${n}/6</div><div class="pt-bonus${n >= 3 ? ' on' : ''}" title="같은 갈래 특성 3개">${n >= 3 ? ICON('star') : ICON('star', 'dim')} ${B.bonus}</div>`;
      for (let i = 0; i < PERK_TIERS.length; i++) {
        for (const kind of i < PASSIVES[b].length ? ['k', 'm'] : ['k']) {
          const o = this.ptNode(b, kind, i), key = `${b}:${kind}:${i}`;
          if (i || kind === 'm') h += `<i class="tl${o.st === 'own' ? ' on' : ''}"></i>`;
          h += `<button class="tn ${o.st}${kind === 'k' ? ' key' : ' minor'}${this.ptSel === key ? ' sel' : ''}" data-pt="${key}"><b>${o.name}</b><span>${o.label}</span></button>`;
        }
      }
      h += '</div>';
    }
    h += '</div>';
    const btns = [];
    if (this.ptSel) {
      const [b, kind, si] = this.ptSel.split(':'), i = +si, o = this.ptNode(b, kind, i);
      h += `<div class="st-detail"><b style="color:${PASSIVE_BRANCHES[b].color}">${o.name}</b> <span class="muted">${PASSIVE_BRANCHES[b].name} · ${kind === 'k' ? '특성' : '단련'} · Lv${o.lvl}${o.price ? ' · ' + fmt(o.price) + '₵' : ''}</span><br>${o.desc}${o.why ? `<br><span class="muted">${o.why}</span>` : ''}</div>`;
      if (kind === 'k' && o.st === 'avail') btns.push([`특성 「${o.name}」 선택`, () => { UI.choosePerk(i, o.perk); this.passiveTree(); }]);
      if (kind === 'm' && !o.why) btns.push([`${o.name} 구입 (${fmt(o.price)}₵)`, () => this.buyPassive(b, i)]);
    }
    btns.push(['닫기', () => { this.ptSel = null; UI.close('dialog'); }]);
    const keep = $('dialog-text').scrollTop, same = $('dialog-name').textContent.startsWith('패시브 트리'); // 노드를 누를 때 스크롤 위치 유지
    if (UI.isOpen('stats')) UI.close('stats'); // v2.1.54 능력치 창이 특성 창을 덮던 것 (둘 다 넓어져 겹침)
    UI.dialog('특성 · 단련', h, btns); if (same) $('dialog-text').scrollTop = keep;
    $('dialog-text').querySelectorAll('[data-pt]').forEach(el => { el.onclick = () => { this.ptSel = el.dataset.pt; SFX.play('ui'); this.passiveTree(); }; });
  },
  buyPassive(b, i) {
    const p = G.player, n = PASSIVES[b][i];
    if (passiveUsed(p) >= passivePoints(p)) { log('단련 포인트가 없다. 레벨 5마다 1점씩 생긴다.', '#f88'); SFX.play('empty'); return; } // v2.1.43
    if (p.credits < n.price) { log('크레딧이 모자란다.', '#f88'); SFX.play('empty'); return; }
    const before = PlayerStats.maxHp(p);
    p.credits -= n.price; p.passive[n.id] = true; p.hp += Math.max(0, PlayerStats.maxHp(p) - before);
    log(`단련: ${n.name} (${n.desc})`, '#7fd'); UI.toast('패시브 단련', `${PASSIVE_BRANCHES[b].name}: ${n.name}`);
    SFX.play('levelup'); UI.refreshStats(); saveGame(); this.passiveTree();
  },
  buySkill(s, k) {
    const p = G.player, cost = k ? SKILL_SP[k] : SKILL_SP.root; // v1.25 스킬 포인트
    if ((p.sp || 0) < cost) { log('스킬 포인트가 모자란다.', '#f88'); SFX.play('empty'); return; }
    p.sp -= cost; p.srank = p.srank || {};
    if (k) { p.smodOwned[s.id + '_' + k] = true; if (!p.skillMods[s.id]) p.skillMods[s.id] = k; log(`${s.name} 갈래: ${SKILL_MODS[s.id][k].name}`, '#7fd'); }
    else if (p.skills[s.id]) { p.srank[s.id] = srank(s.id) + 1; log(`${s.name} ${p.srank[s.id]}등급, 위력 +${Math.round((rankMul(s.id) - 1) * 100)}%`, '#7fd'); } // v1.26 등급
    else { p.skills[s.id] = true; p.srank[s.id] = 1; const on = Hotbar.autoAdd('sk' + SKILLS.indexOf(s), 'skill'), k = p.skillbar.indexOf('sk' + SKILLS.indexOf(s)) + 1; log(`스킬을 배웠다: ${s.name}${on ? ` [스킬 ${k}번 칸]` : '. 스킬 퀵바가 가득 (퀵바 ＋로 바꿔 넣기)'}`, '#7fd'); UI.toast('스킬 습득', on ? `${s.name}, ${k}번 칸` : `${s.name}. 퀵바가 가득 (＋로 바꾸기)`); }
    SFX.play('levelup'); UI.buildHotbar(); UI.refreshStats(); saveGame(); if (UI.isOpen('skills')) this.renderSkills();
  },


  // v1.15 첫 플레이 안내: 이 게임의 한 판 흐름 + 조작 (한 번만)
  welcome() {
    if (UI.anyOpen()) return;
    const k = (pc, m) => IS_TOUCH ? m : pc;
    UI.dialog('생존 수칙', `<div class="welcome">`
      + `<b>1. 나가기</b> 캠프의 <b>윤 중위</b>한테 말을 걸면 나갈 맵을 고른다.<br>`
      + `<b>2. 뒤지고 싸우기</b> 노란 반짝임은 뒤질 수 있는 곳이다 ${k('[E]', '(E 버튼)')}. 바닥에 붉은 원이나 부채꼴이 차오르면 곧 맞는다. ${k('Space', '회피 버튼')}로 빠져라. 미니맵의 노란 표시는 사건이 터진 자리.<br>`
      + `<b>3. 탈출해야 내 것</b> 주운 건 맵 끝 초록 원에서 5초 버텨야 챙긴다. 죽으면 그 자리에 시체 가방이 남는다.<br>`
      + `<b>4. 캠프에서 키우기</b> 레벨이 오르면 능력치 ${k('(C)', '(능력치 버튼)')}. 고물상 최씨는 장비를 강화하고, 한 대장은 캠프 시설을 맡고, 정 반장 창고엔 귀한 걸 맡겨 둔다.<br><br>`
      + `<span class="muted">${k('WASD 이동 · 마우스 조준·클릭 공격 · R 재장전 · Q 무기 교체 · 1~8 벨트 칸 (스킬·구급상자·소모품, B로 등록) · K 스킬 · I 가방 · J 임무', '왼쪽 끌기 이동 · 오른쪽 끌기 조준·공격 · 아래 칸 스킬·소모품')}</span></div>`,
      [['출발하자', () => UI.close('dialog')]]);
  },

  captainDialog(npc) {
    const p = G.player, c = Story.chapter(p), bye = ['닫기', () => UI.close('dialog')], fac = ['캠프 시설', () => Camp.open()], comp = ['동료', () => Companion.open()], ppl = ['캠프 사람들', () => Settlement.open()]; // v1.13 · v1.41 동료 · v1.43
    if (!c && Story.demoEnd(p)) {
      UI.dialog(npc.name, '"용산 쪽은 아직 길을 못 열었네. 당분간은 명동과 종로를 맡아 주게."', [fac, comp, ppl, bye]);
    } else if (!c) {
      UI.dialog(npc.name, '"자네 덕분에 서울에 다시 사람이 살 수 있게 됐어. 고맙네, 영웅."', [fac, comp, ppl, bye]);
    } else if (p.quest.active) {
      const st = c.steps[p.quest.step];
      UI.dialog(npc.name, `<b class="c-accent">[${c.title}]</b><br>"${st.text}"<br><span class="muted">끝나면 무전으로 연락하지. 캠프로 돌아올 필요 없네.</span>`, [fac, comp, ppl, bye]);
    } else if (p.level < c.minLevel) {
      UI.dialog(npc.name, `"아직은 위험해. 좀 더 강해져서 오게."<br><span class="muted">${c.title}: Lv${c.minLevel}부터. 앞 장 보스를 잡고 오게</span>`, [fac, comp, ppl, bye]);
    } else {
      UI.dialog(npc.name, `<b class="c-accent">[${c.title}]</b><br>"${c.intro}"<br><br><span class="muted">${c.steps.map((st, i) => `${i + 1}. ${Story.objective(st)}`).join('<br>')}</span>`, [
        ['수락', () => { UI.close('dialog'); Story.start(p); }],
        fac, comp, ppl, ['나중에', () => UI.close('dialog')]]);
    }
  },

  // ---------------- 상점 ----------------
  openShop() {
    const p = G.player;
    if (G.shopLevel !== p.level || !G.shopStock) {
      G.shopLevel = p.level;
      const stock = [];
      const rr = p.level >= 10 ? 1 : 0; // v1.25 상점은 일반·고급까지만 (좋은 장비는 파밍으로)
      const smgOpen = !smgLocked(); // v2.0.7 기관단총은 1장 「성당 신호」 보상을 받은 뒤부터 상점에 나옴
      const mlK = MELEE_TIER.filter(k => WEAPONS[k].lvl <= p.level).pop(); // v2.1.141 근접은 지금 레벨에 맞는 하나만 
      for (const k of Object.keys(WEAPONS)) if (WEAPONS[k].lvl <= p.level + 2 && (!MELEE_TIER.includes(k) || k === mlK) && !WEAPONS[k].myth && !WEAPONS[k].elite /* v2.1.131 고렙 총은 주워야만 */ && (k !== 'smg' || smgOpen)) stock.push(makeWeapon(k, p.level, rr));
      for (const k of Object.keys(ARMORS)) if (ARMORS[k].lvl <= p.level + 2 && tierOK(k, p.level)) stock.push(makeArmor(k, p.level, rr)); // v2.0 단계에 맞는 것만
      for (const k of Object.keys(HELMETS)) if (HELMETS[k].lvl <= p.level + 2 && tierOK(k, p.level)) stock.push(makeHelmet(k, p.level, rr));
      for (let t = 1; t <= 2; t++) if (BELTS[t].lvl <= p.level + 2) stock.push(makeBelt(t)); // v1.24 벨트 (특수부대 장구류는 뒤지기에서만)
      G.shopStock = stock;
    }
    UI.shopOpen = true; document.body.classList.add('shop-open'); // v1.47 상점·가방 나란히
    $('btn-sell-junk').onclick = () => UI.sellJunk();
    UI.renderShop();
    UI.open('shop'); UI.open('inventory');
  },

  renderShop() {
    const list = $('shop-list'), p = G.player;
    list.innerHTML = '';
    if (!IS_TOUCH) return UI.renderShopGrid(list, p); // v2.1.90 PC: 긴 줄 목록(스크롤) → 아이콘 칸 격자 · 자세한 건 마우스를 올리면
    const row = (html, price, fn) => {
      const d = document.createElement('div');
      d.className = 'shop-item';
      d.innerHTML = `<span>${html}</span><span class="price">${fmt(price)}₵</span>`;
      d.onclick = fn;
      list.appendChild(d);
    };
    for (const k of Object.keys(CONSUMABLES)) {
      const c = CONSUMABLES[k]; if (c.noShop) continue; // v2.1.24 식사 효과 음식은 파밍으로만
      const pr = consPrice(k); row(`${ICON(c.icon)} ${c.name} <span class="muted">${c.desc}</span>`, pr, () => UI.buy(makeConsumable(k, 1), pr));
    }
    for (const it of G.shopStock) {
      const req = itemReqLevel(it);
      row(`${itemIcon(it)} <span class="r${it.rarity}">${itemName(it)}</span>` + (req > p.level ? ` <span class="c-danger">(Lv${req} 필요)</span>` : '') + `<br>${itemHtml(it)}`,
        it.value, () => {
          // 진열품과 같은 옵션 그대로 구매
          const copy = JSON.parse(JSON.stringify(it));
          copy.id = nextItemId++; copy.isNew = true;
          UI.buy(copy, it.value);
        });
    }
  },

  // v2.1.90 PC 상점 격자: 칸 = 아이콘 · 이름 · 값 (설명은 ItemTip) — 소모품 · 장비 두 묶음
  renderShopGrid(list, p) {
    list.classList.add('shop-grid');
    const head = t => { const h = document.createElement('div'); h.className = 'sg-head'; h.textContent = t; list.appendChild(h); };
    const tile = (it, name, price, buy) => {
      const req = itemReqLevel(it), d = document.createElement('div');
      d.className = `sg-tile bc${it.rarity || 0}` + (p.credits < price ? ' poor' : '');
      d.innerHTML = `<div class="sg-ico">${itemIcon(it)}</div><div class="sg-nm r${it.rarity || 0}">${name}</div><div class="sg-pr">${fmt(price)}₵</div>` + (req > p.level ? `<i class="sg-req">Lv${req}</i>` : '');
      d.onclick = () => { buy(); ItemTip.hide(); UI.renderShop(); };
      ItemTip.attach(d, it); list.appendChild(d);
    };
    head('소모품');
    for (const k of Object.keys(CONSUMABLES)) {
      const c = CONSUMABLES[k]; if (c.noShop) continue;
      const pr = consPrice(k); tile(makeConsumable(k, 1), c.name, pr, () => UI.buy(makeConsumable(k, 1), pr));
    }
    head('장비');
    for (const it of G.shopStock) tile(it, WEAPONS[it.key] ? WEAPONS[it.key].name : ARMORS[it.key] ? ARMORS[it.key].name : HELMETS[it.key] ? HELMETS[it.key].name : itemName(it), it.value, () => {
      const copy = JSON.parse(JSON.stringify(it)); copy.id = nextItemId++; copy.isNew = true; UI.buy(copy, it.value);
    });
  },

  // 일반·고급 장비 일괄 판매 (파밍 중 인벤토리 정리)
  sellJunk() {
    const p = G.player;
    const junk = p.inventory.filter(it => it.kind !== 'cons' && it.rarity <= 1 && !it.plus && !it.locked && !it.set && !isUpgrade(p, it));
    if (!junk.length) { log('팔 만한 장비가 없다. ▲ 붙은 것과 강화한 것은 안 판다.', '#aaa'); return; }
    let total = 0;
    for (const it of junk) { total += itemSellPrice(it); removeItem(it); }
    p.credits += total;
    log(`장비 ${junk.length}개 일괄 판매: +${fmt(total)}₵`, '#ffd76a');
    UI.selected = null; UI.refreshInventory(); saveGame();
  },

  buy(it, price) {
    const p = G.player;
    if (p.credits < price) { log('크레딧이 모자란다.', '#f88'); return; }
    if (!addItem(it)) { log('가방이 꽉 찼다.', '#f88'); return; }
    p.credits -= price;
    log(`구매: ${itemName(it)} (-${fmt(price)}₵)`, '#ffd76a'); SFX.play('buy'); // v1.35
    saveGame();
  },
};

// v1.47 아이템 툴팁: PC는 칸 위에 올리면, 모바일은 길게 누르면 (창고처럼 누르면 바로 옮겨지는 곳에서도 정보를 볼 수 있게)
const ItemTip = {
  el: null, held: false,
  show(it, anchor) {
    if (!this.el) { this.el = document.createElement('div'); this.el.id = 'item-tip'; document.body.appendChild(this.el); }
    const p = G.player, req = itemReqLevel(it);
    this.el.innerHTML = `<b class="r${it.rarity || 0}">${itemIcon(it)} ${itemName(it)}</b>${req > p.level ? ` <span class="c-danger">요구 Lv${req}</span>` : ''}<br>${itemHtml(it)}${UI.cmpHtml(it, Object.keys(p.equip).find(k => p.equip[k] === it))}<div class="tip-cell">${Bag.shape(it).join('×')}칸 · 판매 ₵${fmt(itemSellPrice(it))} · <b>칸당 ₵${fmt(BagSwap.perCell(it))}</b></div>`; // v1.88 칸당 값
    this.el.style.display = 'block';
    const r = anchor.getBoundingClientRect(), w = this.el.offsetWidth, h = this.el.offsetHeight;
    let x = r.right + 6, y = r.top; if (x + w > innerWidth - 4) x = r.left - w - 6; if (x < 4) x = 4; if (y + h > innerHeight - 4) y = innerHeight - h - 4;
    this.el.style.left = x + 'px'; this.el.style.top = Math.max(4, y) + 'px';
  },
  hide() { if (this.el) this.el.style.display = 'none'; },
  attach(c, it) {
    if (!IS_TOUCH) { c.addEventListener('mouseenter', () => this.show(it, c)); c.addEventListener('mouseleave', () => this.hide()); return; }
    let t = null;
    c.addEventListener('touchstart', () => { this.held = false; t = setTimeout(() => { this.held = true; this.show(it, c); }, 420); }, { passive: true });
    c.addEventListener('touchmove', () => clearTimeout(t), { passive: true });
    c.addEventListener('touchend', e => { clearTimeout(t); if (this.held) { e.preventDefault(); setTimeout(() => this.hide(), 1400); } }); // 길게 눌렀으면 옮기지 않음
  },
};
// v1.50 벨트 = 소모품 칸 (p.hotbar[i] = 'medkit' · 'molotov' … · 벨트 등급 2·3·4·6칸 · PC 5~0) / 스킬 퀵바 = p.skillbar (4칸 · PC 1~4 · 모바일은 오른쪽 둥근 버튼)
const BELT_ITEMS = ['medkit', 'ammo', 'molotov', 'flash', 'mine', 'stim', 'plate'];
const BELT_KEYS = ['5', '6', '7', '8', '9', '0'];
const SKILLBAR = 4;
const HOT_ACTS = () => SKILLS.map((s, i) => G.player.skills[s.id] ? ['sk' + i, s.name] : null).filter(Boolean);
const consCount = k => { const it = G.player.inventory.find(i => i && i.kind === 'cons' && i.key === k); return it ? it.count : 0; };
const Hotbar = {
  useItem(k) { // 소모품 하나 쓰기
    if (!k) return;
    if (k === 'medkit') return quickMedkit();
    if (CONSUMABLES[k] && CONSUMABLES[k].food) { const it = G.player.inventory.find(i => i && i.kind === 'cons' && i.key === k); if (it) useItem(it); else log(`${josa(CONSUMABLES[k].name, '이가')} 없다.`, '#aaa'); return; } // v2.1.23
    if (k === 'ammo') { const it = G.player.inventory.find(i => i && i.kind === 'cons' && i.key === 'ammo'); if (it) useItem(it); else log('탄약 상자가 없다.', '#aaa'); return; }
    const slot = CONSUMABLES[k].slot; G.player.gsel = G.player.gsel || {}; G.player.gsel[slot] = k; Gadgets.use(slot);
  },
  use(i) { // 벨트 칸
    const p = G.player;
    if (i >= beltSlots(p)) { log(`벨트 ${i + 1}번 칸이 없다. 더 좋은 벨트가 필요하다 (지금 ${beltSlots(p)}칸).`, '#aaa'); return; }
    const k = p.hotbar[i];
    if (!k) { log('빈 벨트 칸. 눌러서 소모품을 넣자.', '#aaa'); return Hotbar.edit(i); }
    this.useItem(k);
  },
  useSkill(i) {
    const a = G.player.skillbar[i];
    if (!a) { log('빈 스킬 칸. 눌러서 스킬을 넣자.', '#aaa'); return Hotbar.edit(i, 'skill'); }
    useSkill(+a.slice(2));
  },
  assign(i, act, mode = 'belt') {
    const p = G.player, bar = mode === 'skill' ? p.skillbar : p.hotbar;
    if (act) { const j = bar.indexOf(act); if (j >= 0) bar[j] = null; } // 한 가지는 한 칸에만
    bar[i] = act || null;
    UI.buildHotbar(); saveGame();
  },
  autoAdd(act, mode = 'belt') { // 새로 배운 스킬 · 새로 얻은 소모품: 빈 칸이 있으면 자동 등록
    const p = G.player, bar = mode === 'skill' ? p.skillbar : p.hotbar, n = mode === 'skill' ? SKILLBAR : beltSlots(p);
    if (bar.includes(act)) return true;
    for (let i = 0; i < n; i++) if (!bar[i]) { bar[i] = act; UI.buildHotbar(); return true; }
    return false;
  },
  edit(sel, mode = 'belt') { // 칸을 누르고 → 넣을 것을 누름
    const p = G.player, sk = mode === 'skill', n = sk ? SKILLBAR : beltSlots(p), bar = sk ? p.skillbar : p.hotbar;
    if (sel === undefined) { sel = bar.slice(0, n).indexOf(null); if (sel < 0) sel = 0; }
    this.sel = sel = Math.min(sel, n - 1); this.mode = mode;
    const look = act => {
      if (!act) return { ic: null, nm: '비어 있음', sub: '' };
      if (act.startsWith('sk')) { const s = SKILLS[+act.slice(2)]; return { ic: s.icon, nm: s.name, sub: '' }; }
      const c = CONSUMABLES[act]; return { ic: c.icon, nm: c.name, sub: `${consCount(act)}개` };
    };
    const max = sk ? SKILLBAR : HOT_MAX, keyOfSlot = i => sk ? String(i + 1) : BELT_KEYS[i];
    let h = `<div class="hbx-slots${sk ? ' sk' : ''}">`; // v2.1.130 조작 설명 문장 뺌 (칸마다 키 이름 · 잠긴 칸엔 필요한 벨트가 적혀 있음)
    for (let i = 0; i < max; i++) {
      if (i >= n) { h += `<div class="hbx-slot off"><span class="k">${IS_TOUCH ? i + 1 : keyOfSlot(i)}</span>${ICON('lock')}<small>${BELTS.find(b => b.slots > i).name}</small></div>`; continue; }
      const L = look(bar[i]);
      h += `<div class="hbx-slot${i === sel ? ' on' : ''}${bar[i] ? '' : ' empty'}" data-slot="${i}"><span class="k">${IS_TOUCH ? i + 1 : keyOfSlot(i)}</span>${L.ic ? ICON(L.ic) : '<b class="plus">＋</b>'}<small>${L.nm}</small></div>`;
    }
    const pal = sk ? HOT_ACTS().map(a => a[0]) : [...BELT_ITEMS, ...FOODS.filter(k => consCount(k) || bar.includes(k))].sort((a, b) => !consCount(a) - !consCount(b)); // v2.1.23 먹을거리도 원하면 벨트에 · v2.1.130 없는 음식은 안 늘어놓고, 가진 것부터
    h += `</div><div class="hbx-head">${sel + 1}번 칸에 넣을 ${sk ? '스킬' : '소모품'}</div><div class="hbx-pal">${pal.length ? '' : '<span class="muted">배운 스킬 없음</span>'}`;
    for (const act of pal) {
      const L = look(act), at = bar.indexOf(act);
      h += `<div class="hbx-item${bar[sel] === act ? ' cur' : ''}${!sk && !consCount(act) ? ' none' : ''}" data-act="${act}">${ICON(L.ic)}<b>${L.nm}</b><small>${[L.sub, at >= 0 && at !== sel ? `지금 ${at + 1}번` : ''].filter(Boolean).join(' · ') || '&nbsp;'}</small></div>`;
    }
    h += `<div class="hbx-item clear" data-act=""><span class="x"></span><b>칸 비우기</b><small>&nbsp;</small></div></div>`;
    UI.dialog(sk ? '스킬 퀵바' : `벨트 · ${p.equip.belt ? p.equip.belt.name : '맨몸'}`, h, [[sk ? '벨트' : '스킬 퀵바', () => this.edit(undefined, sk ? 'belt' : 'skill')], ['닫기', () => UI.close('dialog')]]);
    const box = $('dialog-text');
    box.querySelectorAll('.hbx-slot[data-slot]').forEach(el => { el.onclick = () => { SFX.play('click'); this.edit(+el.dataset.slot, mode); }; });
    box.querySelectorAll('.hbx-item').forEach(el => { el.onclick = () => {
      Hotbar.assign(sel, el.dataset.act, mode); SFX.play('equip');
      const next = bar.slice(0, n).indexOf(null); this.edit(el.dataset.act && next >= 0 ? next : sel, mode); // 채우면 다음 빈 칸으로
    }; });
  },
};

// v1.96.1 게임 안 확인 창 (브라우저 confirm 대신) — 폰 가로 전체 화면에서 브라우저 확인 창이 뜨면 전체 화면이 풀리고 세로로 돌아가던 것 (테스터: 무기 분해 누르면 세로 모드로 바뀜)
// Ask.show(글, 예) · Ask.ok(글, 다시부르기): 처음엔 창을 띄우고 false → 「예」면 다시부르기를 한 번 통과(true)시켜 원래 함수가 이어서 진행
const Ask = {
  pass: false,
  ok(msg, again) { if (this.pass) { this.pass = false; return true; } this.show(msg, () => { this.pass = true; try { again(); } finally { this.pass = false; } }); return false; },
  show(msg, yes, no) {
    let el = document.getElementById('ask');
    if (!el) { el = document.createElement('div'); el.id = 'ask'; el.innerHTML = '<div class="ask-box"><div class="ask-msg"></div><div class="ask-btns"><button class="ask-yes">확인</button><button class="ask-no">취소</button></div></div>'; document.body.appendChild(el); }
    el.querySelector('.ask-msg').textContent = msg; el.classList.remove('hidden'); el.style.display = 'flex';
    const close = () => { el.style.display = 'none'; window.removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); yes && yes(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); no && no(); } };
    el.querySelector('.ask-yes').onclick = () => { close(); SFX.play('ui'); yes && yes(); };
    el.querySelector('.ask-no').onclick = () => { close(); no && no(); };
    window.addEventListener('keydown', key, true);
  },
  open() { const el = document.getElementById('ask'); return !!el && el.style.display === 'flex'; },
};
