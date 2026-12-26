// 모바일 터치 조작 (v0.14)
// 왼쪽 절반: 이동 조이스틱 · 오른쪽 절반: 조준·사격 조이스틱 (당기면 그 방향으로 연사, 가까운 적에 살짝 보정)
// 오른쪽 버튼: 재장전 · 무기 교체 · 상호작용 · 화면 확대/축소, 하단 스킬 칸은 눌러서 사용

const Touch = {
  move: null,   // { x, y, mag } 화면 기준 이동 방향
  aim: null,    // { x, y, mag } 화면 기준 조준 방향
  lastAim: { x: 1, y: 0 },
  sticks: {},   // touch identifier → { side, ox, oy, el }
  R: 56,        // 조이스틱 반지름 (px)

  init() {
    if (this._inited) return; this._inited = true; // v1.84.10 외부 점검: 두 번 불려도 타이머·이벤트가 겹치지 않게
    if (!IS_TOUCH) return;
    document.body.classList.add('touch');
    const c = document.getElementById('game');
    const opts = { passive: false };
    c.addEventListener('touchstart', e => this.start(e), opts);
    c.addEventListener('touchmove', e => this.moveEv(e), opts);
    c.addEventListener('touchend', e => this.end(e), opts);
    c.addEventListener('touchcancel', e => this.end(e), opts);
    // 버튼
    const bar = document.createElement('div');
    bar.id = 'touch-buttons';
    const btn = (label, fn, cls = '', parent = bar) => {
      const b = document.createElement('button'); b.innerHTML = label; b.className = cls;
      b.addEventListener('touchstart', e => { e.preventDefault(); this.tapT = performance.now(); if (G.running && !G.player.dead) fn(); }, opts);
      b.addEventListener('click', () => { if (performance.now() - (this.tapT || 0) > 600 && G.running && !G.player.dead) fn(); }); // 스타일러스·마우스 (터치 직후 합성 클릭은 무시)
      parent.appendChild(b);
    };
    const zoom = document.createElement('div'); zoom.id = 'mm-zoom'; document.getElementById('mm-wrap').appendChild(zoom); // v1.45.1 확대·축소는 미니맵 아래 모서리로
    { const mm = document.getElementById('minimap'); mm.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); BigMap.open(); }, { passive: false }); } // v2.1.119 미니맵을 누르면 큰 지도
    btn('－', () => setZoom(ZOOM - 0.1), 'small', zoom);
    btn('＋', () => setZoom(ZOOM + 0.1), 'small', zoom);
    // v1.50 오른손: 큰 회피 + 스킬 둥근 버튼(#touch-skills) · Q·R·E 는 작게 오른쪽 가장자리 (무기 창 아래)
    btn(ICON('roll'), () => dodge(), 'big roll'); // v0.16 회피
    btn('유탄<i id="gl-n"></i>', () => fireGL(), 'gl hidden'); // v1.52 OX-20 을 들었을 때만
    document.getElementById('hud').appendChild(bar);
    const side = document.createElement('div'); side.id = 'touch-side';
    btn('E', () => interact(), 'e', side); btn('Q', () => swapWeapon(), '', side); btn('R', () => startReload(), '', side);
    side.appendChild(bar.querySelector('.gl')); // v1.96.3 유탄 버튼은 E · Q · R 줄로 (회피 버튼 옆에 끼어 회피를 밀어내 스킬 버튼과 겹치던 것)
    btn('자동', () => { Settings.autoFire = !Settings.autoFire; Settings.save(); this.autoBtn(); log(Settings.autoFire ? '자동 공격 켬: 쫓아오거나 가까운 적을 알아서 쏜다. 오른쪽 조이스틱을 쓰면 그쪽이 먼저다.' : '자동 공격 끔', '#9fd0ff'); }, 'auto', side); // v1.96
    this.autoBtn();
    document.getElementById('hud').appendChild(side);
    const wp = document.getElementById('hud-weapon'); wp.addEventListener('touchstart', e => { e.preventDefault(); if (G.running && !G.player.dead) swapWeapon(); }, opts); // 무기 창을 눌러도 교체
    const ih = document.getElementById('interact-hint'); ih.addEventListener('touchstart', e => { e.preventDefault(); if (G.running && !G.player.dead) interact(); }, opts); // 「[E] …」 안내를 눌러도 상호작용
    // v1.45.1 목표 창: 누르면 접기/펴기 · 항상 캐릭터 창 바로 아래에
    const qt = document.getElementById('quest-tracker');
    let qtS = null; // v2.0.37 목표창: 살짝 톡 칠 때만 접기·펴기 · 끌면 안의 글을 스크롤
    qt.addEventListener('touchstart', e => { const t = e.touches[0]; qtS = { x: t.clientX, y: t.clientY, t: performance.now(), moved: false }; }, { passive: true });
    qt.addEventListener('touchmove', e => { if (!qtS) return; const t = e.touches[0]; if (Math.hypot(t.clientX - qtS.x, t.clientY - qtS.y) > 8) qtS.moved = true; }, { passive: true });
    qt.addEventListener('touchend', e => { const s = qtS; qtS = null; if (!s || s.moved || performance.now() - s.t > 500) return; e.preventDefault(); qt.classList.toggle('min'); try { localStorage.setItem('seoul2049-qtmin', qt.classList.contains('min') ? '1' : ''); } catch (er) {} }, opts);
    try { if (localStorage.getItem('seoul2049-qtmin') !== '') qt.classList.add('min'); } catch (er) { qt.classList.add('min'); }
    const place = () => { const r = document.getElementById('hud-top-left').getBoundingClientRect(); qt.style.top = Math.round(r.bottom + 4) + 'px'; };
    window.addEventListener('resize', place); setInterval(place, 1000); place();
    // 스킬 칸 터치
    document.getElementById('hotbar').addEventListener('touchstart', e => {
      const hot = e.target.closest('.hot');
      if (!hot) return;
      e.preventDefault();
      const act = hot.dataset.act || ''; // v1.50 벨트(소모품) 칸
      if (act === 'edit') Hotbar.edit(); else { const sl = +hot.dataset.slot, k = G.player.hotbar[sl]; if (k === 'molotov' || k === 'flash') ThrowAim.begin(e, () => Hotbar.use(sl)); else Hotbar.use(sl); }
    }, opts);
    // 시작 시 전체 화면 + 가로 고정 시도 (지원하는 브라우저만)
    for (const id of ['btn-new', 'btn-continue', 'btn-respawn']) document.getElementById(id).addEventListener('click', () => this.fullscreen());
    // v1.45.2 처음 누르는 순간(제목 화면 포함) 전체 화면 · 알림창 등으로 빠져나가도 다음 터치에 다시 (브라우저는 터치 없이 전체 화면을 못 켬)
    document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement) setTimeout(() => this.coverCutout(), 350); });
    window.addEventListener('orientationchange', () => { this._rot = true; if (document.fullscreenElement) setTimeout(() => this.coverCutout(), 350); }); // v2.0.37 화면을 돌린 뒤 첫 터치에 바로 전체 화면 (빠져나갔던 것)
    document.addEventListener('touchend', () => { if (Settings.fullscreen !== false && !document.fullscreenElement) this.fullscreen(); }, { passive: true });
  },

  // v2.1.114 카메라 구멍 자리: 전체 화면이 된 순간 브라우저가 viewport-fit=cover 를 놓치면 그쪽에 빈 띠가 남음 → 전체 화면 · 회전 직후 껐다 켜서 다시 알림
  coverCutout() {
    const m = document.querySelector('meta[name=viewport]'); if (!m) return;
    const on = m.dataset.fit || (m.dataset.fit = m.content), off = on.replace(/,?\s*viewport-fit=cover/, '');
    clearTimeout(this._fitT); m.content = off; this._fitT = setTimeout(() => { m.content = on; this._fitT = setTimeout(() => window.dispatchEvent(new Event('resize')), 250); }, 80);
  },
  fullscreen() {
    const d = document.documentElement;
    try {
      if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {});
    } catch (e) { /* 미지원 */ }
  },

  start(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      const side = t.clientX < window.innerWidth / 2 ? 'L' : 'R';
      if (Object.values(this.sticks).some(s => s.side === side)) continue;
      const el = document.createElement('div');
      el.className = 'stick ' + side;
      el.innerHTML = '<div class="knob"></div>';
      el.style.left = t.clientX + 'px'; el.style.top = t.clientY + 'px';
      document.body.appendChild(el);
      this.sticks[t.identifier] = { side, ox: t.clientX, oy: t.clientY, el };
      this.apply(this.sticks[t.identifier], t.clientX, t.clientY);
    }
  },
  moveEv(e) {
    e.preventDefault();
    for (const t of e.changedTouches) { const s = this.sticks[t.identifier]; if (s) this.apply(s, t.clientX, t.clientY); }
  },
  end(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      const s = this.sticks[t.identifier];
      if (!s) continue;
      s.el.remove(); delete this.sticks[t.identifier];
      if (s.side === 'L') this.move = null; else { this.aim = null; input.down = false; }
    }
  },
  apply(s, x, y) {
    let dx = x - s.ox, dy = y - s.oy;
    const d = Math.hypot(dx, dy), mag = d / this.R;
    if (d > this.R) { // 손가락이 멀리 가면 받침이 따라감
      s.ox = x - dx / d * this.R; s.oy = y - dy / d * this.R;
      dx = x - s.ox; dy = y - s.oy;
      s.el.style.left = s.ox + 'px'; s.el.style.top = s.oy + 'px';
    }
    s.el.firstChild.style.transform = `translate(${dx}px, ${dy}px)`;
    const v = d > 6 ? { x: dx / (d || 1), y: dy / (d || 1), mag: Math.min(1, mag) } : null;
    if (s.side === 'L') this.move = v && mag > 0.2 ? v : null;
    else { this.aim = v; if (v) this.lastAim = v; }
  },

  // 매 프레임: 조준점(input.mx/my, 가상 화면 좌표)을 플레이어 기준으로 갱신, 당기면 사격
  autoBtn() { const b = document.querySelector('#touch-side .auto'); if (b) b.classList.toggle('on', !!Settings.autoFire); },
  aimUpdate(p) {
    const sx = Iso.sx(p.x, p.y), sy = Iso.sy(p.x, p.y, 20), a = this.aim || this.lastAim;
    let tx = sx + a.x * 160, ty = sy + a.y * 160;
    if (this.aim) { // 조준 보정: 조이스틱 방향 ±40° 안의 가장 가까운 적
      const w = curWeapon(), range = w ? WEAPONS[w.key].range : 400;
      let best = null, bd = range;
      for (const e of G.enemies) {
        if (e.hp <= 0) continue;
        const ex = Iso.sx(e.x, e.y) - sx, ey = Iso.sy(e.x, e.y, 20) - sy, el = Math.hypot(ex, ey) || 1;
        const cos = (ex * a.x + ey * a.y) / el, d = dist(p, e);
        if (cos > 0.77 && d < bd && World.lineOfSight(p, e)) { bd = d; best = e; }
      }
      if (best) { tx = Iso.sx(best.x, best.y); ty = Iso.sy(best.x, best.y, 20); }
      this.lock = best; // v1.69 멈춰 서서 같은 적을 계속 겨누면 헤드샷 (game.js)
    } else this.lock = null;
    let auto = false;
    if (!this.aim && Settings.autoFire && !G.player.dead && !(p.rollT > 0)) { // v1.96 자동 공격 (폰 · 「자동」 버튼) — 탄을 아끼려고 나를 쫓는 적 · 가까이 온 적만, 사거리 85% 안 · 벽 너머는 안 쏨
      const w = curWeapon(), b = w && WEAPONS[w.key];
      if (b) {
        const reach = b.melee ? meleeReach(w).range + 14 : Math.min(b.range * 0.7, 250); // v2.1.26 340 → 250 (약 7칸 · 사람들: 너무 먼 적을 잡음) // v2.0.87 자동 공격은 화면에서 또렷이 보이는 거리(약 10칸)까지만 — 너무 먼 적까지 잡아 무엇을 쏘는지 몰랐음
        let best = null, bd = reach;
        for (const e of G.enemies) {
          if (e.hp <= 0 || e.asleep || e.state === 'idle' && dist(p, e) > 160 /* v2.1.26 220 → 160 */ || (typeof enemyCloaked === 'function' && enemyCloaked(e))) continue;
          const d = dist(p, e) - (b.melee ? e.r : 0);
          if (d < bd && World.lineOfSight(p, e)) { bd = d; best = e; }
        }
        if (best && b.gl && glOf(w) && glLeft(w) >= 1 && dist(p, best) > 110 && !(G.time - (this.glT || -9) < 1)) { this.glT = G.time; p.aim = Math.atan2(best.y - p.y, best.x - p.x); fireGL(); } // v1.96.3 자동 공격 때 OX-20 유탄도 (가까이 붙은 적엔 안 쏨 — 내 폭발에 휘말리지 않게)
        if (best) { tx = Iso.sx(best.x, best.y); ty = Iso.sy(best.x, best.y, 20); this.lock = best; auto = true; const ax = tx - sx, ay = ty - sy, al = Math.hypot(ax, ay) || 1; this.lastAim = { x: ax / al, y: ay / al }; }
      }
    }
    input.mx = tx; input.my = ty;
    if (ThrowAim.st && ThrowAim.st.drag) { input.mx = ThrowAim.st.tx; input.my = ThrowAim.st.ty; } // v2.0.37 던질 곳 지정 중
    input.down = auto || (!!this.aim && this.aim.mag > 0.35);
  },
};
// v2.0.37 수류탄 · 화염병 · 섬광탄: 버튼을 누른 채 끌어 던질 곳을 정하고 떼면 던짐 (그냥 탭하면 예전처럼)
const ThrowAim = {
  st: null, RANGE: 380,
  begin(e, cast) {
    const t = e.changedTouches[0]; this.st = { id: t.identifier, x: t.clientX, y: t.clientY, cast, drag: false, tx: 0, ty: 0 };
    if (!this.bound) { this.bound = true; const o = { passive: false };
      document.addEventListener('touchmove', ev => this.move(ev), o); document.addEventListener('touchend', ev => this.end(ev, true), o); document.addEventListener('touchcancel', ev => this.end(ev, false), o); }
  },
  find(e) { const s = this.st; if (!s) return null; for (const t of e.changedTouches) if (t.identifier === s.id) return t; return null; },
  move(e) {
    const t = this.find(e); if (!t) return; const s = this.st, dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (!s.drag && Math.hypot(dx, dy) < 14) return; s.drag = true; e.preventDefault();
    const p = G.player, K = 2.2 / ZOOM; let mx = Iso.sx(p.x, p.y) + dx * K, my = Iso.sy(p.x, p.y) + dy * K;
    const w = Iso.toWorld(mx, my), d = Math.hypot(w.x - p.x, w.y - p.y); // 사거리 밖이면 가장자리에 붙임
    let wx = w.x, wy = w.y; if (d > this.RANGE) { wx = p.x + (w.x - p.x) / d * this.RANGE; wy = p.y + (w.y - p.y) / d * this.RANGE; }
    s.tx = Iso.sx(wx, wy); s.ty = Iso.sy(wx, wy); s.wx = wx; s.wy = wy; this.mark(true);
  },
  end(e, fire) {
    const t = this.find(e); if (!t) return; const s = this.st; this.st = null; this.mark(false);
    if (!G.running || G.player.dead) return;
    if (!s.drag) { s.cast(); return; }
    if (!fire) return;
    input.mx = s.tx; input.my = s.ty; s.cast();
  },
  mark(on) {
    let m = document.getElementById('throw-mark');
    if (!on) { if (m) m.style.display = 'none'; return; }
    if (!m) { m = document.createElement('div'); m.id = 'throw-mark'; document.getElementById('hud').appendChild(m); }
    const s = this.st, r = 26; m.style.cssText = `display:block;position:fixed;pointer-events:none;z-index:60;width:${r * 2}px;height:${r}px;border:2px solid #ffb040;border-radius:50%;background:rgba(255,176,64,.18);left:${s.tx * ZOOM - r}px;top:${s.ty * ZOOM - r / 2}px`;
  },
};
Touch.init();
