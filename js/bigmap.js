// v2.1.119 큰 지도 (M · 폰은 미니맵 누르기): 전체 지도 + 이름표 + 거리 + 범례
// - 게임은 멈추지 않음 (지도를 보며 걸을 수 있음) · 맞으면 저절로 닫힘 · ESC · M · 바깥을 눌러 닫기
// - 적은 미니맵처럼 내 주변만, 보스는 늘 표시 (멀리 있는 적까지 다 보이지 않게)
const MAP_COL = { me: '#f4efe0', goal: '#ffd76a', exit: '#6ef082', exitCb: '#50c8ff', lock: '#ffaa3c', foe: '#e0604a', boss: '#d070e8', place: '#e0c070', event: '#e8b04a', npc: '#ffd76a', grave: '#ff6a50' };
const MAP_FOE_R = 40 * 32; // 적 표시 거리 (40칸)
const MAP_EVENT = { airdrop: '보급 상자', survivor: '부상자', safe: '금고', nest: '둥지', trader: '떠돌이 상인' };
const BigMap = {
  on: false, t: 0, at: 0,
  el() {
    if (this._el) return this._el;
    const d = document.createElement('div'); d.id = 'bigmap'; d.className = 'hidden';
    d.innerHTML = '<div class="bm-box"><div class="bm-head"><span id="bm-name"></span><small id="bm-info"></small><span id="bm-close"><i class="x-ic"></i></span></div><canvas id="bm-cv"></canvas><div class="bm-foot"><div class="bm-legend"></div><span id="bm-keys"></span></div></div>';
    document.body.appendChild(d);
    const shut = e => { e.preventDefault(); e.stopPropagation(); this.close(); };
    d.addEventListener('pointerdown', e => { if (!e.target.closest('.bm-box') || e.target.closest('#bm-close') || IS_TOUCH) shut(e); });
    d.addEventListener('contextmenu', e => e.preventDefault());
    return (this._el = d);
  },
  toggle() { this.on ? this.close() : this.open(); },
  open() {
    const p = G.player; if (!G.running || !p || p.dead || G.paused || !World.minimapBase || (G.fade && G.fade.hold)) return;
    UI.closeAll(); const d = this.el(); d.classList.remove('hidden'); this.on = true; this.t = 0; this.at = G.time; input.down = false;
    const c = MAP_COL, li = (col, sh, tx) => `<span><i class="bm-${sh}" style="--c:${col}"></i>${tx}</span>`, camp = World.map === 'camp';
    d.querySelector('.bm-legend').innerHTML = li(c.me, 'me', '나') + li(c.goal, 'ring', '목표') + (camp ? li(c.npc, 'dot', '사람') : li(Settings.cb ? c.exitCb : c.exit, 'ring', '탈출') + li(c.lock, 'ring', '잠긴 탈출') + li(c.event, 'dia', '사건') + li(c.place, 'sq', '찾은 건물') + li(c.foe, 'dot', '적 (주변)'));
    $('bm-keys').textContent = IS_TOUCH ? '아무 데나 눌러 닫기' : `${keyLabel(keyOf('map'))} · ESC 닫기`;
    SFX.play('ui'); this.draw();
  },
  close() { if (!this.on) return; this.on = false; this.el().classList.add('hidden'); SFX.play('close'); },
  campBox() { // 캠프 바깥 벽을 뺀 안쪽 칸
    if (this._cb) return this._cb; const b = { x0: 1e9, y0: 1e9, x1: 0, y1: 0 };
    for (let y = 0; y < World.H; y++) for (let x = 0; x < World.W; x++) if (World.tiles[y * World.W + x] === T.CAMP) { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); }
    return b.x1 ? (this._cb = b) : null;
  },
  update(dt) {
    if (!this.on) return; const p = G.player;
    if (!p || p.dead || G.paused || (p.lastHurt || 0) > this.at || UI.anyOpen() || (G.fade && G.fade.hold)) { this.close(); return; }
    if ((this.t -= dt) <= 0) { this.t = 0.05; this.draw(); }
  },
  draw() {
    const d = this.el(), cv = $('bm-cv'), p = G.player, ib = G.inside && G.inside.inst ? G.inside : null, base = ib ? (ib.mm || (ib.mm = World.mmCanvas())) : World.minimapBase;
    const B = ib || (World.map === 'camp' ? this.campBox() : null), x0 = B ? B.x0 - 1 : 0, y0 = B ? B.y0 - 1 : 0, W = B ? B.x1 - B.x0 + 3 : base.width, H = B ? B.y1 - B.y0 + 3 : base.height; // 건물 안이면 그 건물만 · 캠프는 안쪽만
    const cw = cv.clientWidth, ch = cv.clientHeight, dp = Math.min(2, window.devicePixelRatio || 1), pw = Math.round(cw * dp), ph = Math.round(ch * dp); if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    const g = cv.getContext('2d'), pad = IS_TOUCH ? 14 : 26, k = Math.min((cw - pad * 2) / (W + H), (ch - pad * 2) / ((W + H) / 2));
    const ox = cw / 2 - (W - H) * k / 2, oy = (ch - (W + H) * k / 2) / 2, X = (wx, wy) => ox + ((wx / TILE - x0) - (wy / TILE - y0)) * k, Y = (wx, wy) => oy + ((wx / TILE - x0) + (wy / TILE - y0)) * k / 2;
    g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, cw, ch); g.lineJoin = 'round';
    g.save(); g.transform(k, k / 2, -k, k / 2, ox, oy); g.imageSmoothingEnabled = false; g.drawImage(base, x0, y0, W, H, 0, 0, W, H); if (World.map === 'camp' && !ib) { g.fillStyle = 'rgba(22,20,15,0.5)'; g.fillRect(0, 0, W, H); } g.restore();
    g.strokeStyle = 'rgba(200,188,150,0.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + W * k, oy + W * k / 2); g.lineTo(ox + (W - H) * k, oy + (W + H) * k / 2); g.lineTo(ox - H * k, oy + H * k / 2); g.closePath(); g.stroke();
    const fs = IS_TOUCH ? 10 : clamp(ch / 44, 12, 17), u = IS_TOUCH ? 1 : fs / 12.5, C = MAP_COL, pulse = 0.5 + Math.sin(G.time * 4) * 0.5, used = [], tags = [];
    const m = o => `${Math.round(dist(p, o) / TILE * 2)}m`;
    const dot = (o, c, r) => { r *= u; const x = X(o.x, o.y), y = Y(o.x, o.y); g.fillStyle = 'rgba(10,9,7,0.8)'; g.beginPath(); g.arc(x, y, r + 1.2, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const ring = (o, c, r, lw = 2) => { const x = X(o.x, o.y), y = Y(o.x, o.y); for (const [cc, w] of [['rgba(10,9,7,0.8)', lw + 2], [c, lw]]) { g.strokeStyle = cc; g.lineWidth = w; g.beginPath(); g.arc(x, y, r * u, 0, TAU); g.stroke(); } };
    const dia = (o, c, r) => { r *= u; const x = X(o.x, o.y), y = Y(o.x, o.y); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.strokeStyle = 'rgba(10,9,7,0.85)'; g.lineWidth = 3; g.stroke(); g.fillStyle = c; g.fill(); };
    const tag = (o, tx, c, pri, dy = 0) => tags.push({ x: X(o.x, o.y), y: Y(o.x, o.y) + dy, tx, c, pri });
    const box = (b, c) => { g.strokeStyle = c; g.lineWidth = 1.5; g.beginPath(); [[b.x0, b.y0], [b.x1 + 1, b.y0], [b.x1 + 1, b.y1 + 1], [b.x0, b.y1 + 1]].forEach(([a, z], i) => g[i ? 'lineTo' : 'moveTo'](X(a * TILE, z * TILE), Y(a * TILE, z * TILE))); g.closePath(); g.stroke(); };
    const mid = b => ({ x: (b.x0 + b.x1 + 1) / 2 * TILE, y: (b.y0 + b.y1 + 1) / 2 * TILE });
    if (!ib) {
      for (const b of World.buildings) if ((b.big || b.dg) && !b.inst && b.found) { box(b, b.dg ? 'rgba(255,140,60,0.9)' : 'rgba(224,192,112,0.8)'); if (b.name) tag(mid(b), b.name, b.dg ? '#ffa060' : C.place, 2); }
      for (const l of World.landmarks) { const f = p.found.includes(l.id); dot(l, f ? C.place : '#8a8478', 3.5); tag(l, f ? l.name : '이름 모를 곳', f ? C.place : '#a09a8c', 3); }
      for (const h of World.hazards) { g.fillStyle = h.kind === 'toxic' ? 'rgba(130,220,90,0.28)' : h.kind === 'mud' ? 'rgba(150,120,80,0.28)' : 'rgba(240,190,70,0.28)'; g.beginPath(); const r = Math.max(5, (h.r || 64) / TILE * k); g.ellipse(X(h.x, h.y), Y(h.x, h.y), r * 1.2, r * 0.6, 0, 0, TAU); g.fill(); }
      for (const e of RaidEvents.list || []) {
        if (e.done || e.state === 'dead' || (e.kind === 'airdrop' && e.state === 'wait') || typeof e.x !== 'number') continue; if (e.ext && !e.mini) continue;
        dia(e, C.event, 5); const n = MAP_EVENT[e.kind] || e.name || e.label; if (n) tag(e, n, C.event, 4);
      }
      if (G.grave) { dia(G.grave, C.grave, 5); tag(G.grave, `시체 가방 ${m(G.grave)}`, C.grave, 1); }
      for (const e of G.exits || []) { const c = e.locked ? C.lock : Settings.cb ? C.exitCb : C.exit; ring(e, c, 7 + pulse * 2.5); dot(e, c, 2.5); tag(e, `${e.label || (e.locked ? '잠긴 탈출 지점' : '탈출 지점')} ${m(e)}`, c, 0); }
    } else { const o = { x: ib.doorX, y: ib.doorY }; ring(o, C.exit, 8 + pulse * 3); tag(o, '출구', C.exit, 0); for (const c of ib.crates || []) if (G.time - c.openT > CRATE_RESTOCK) dia(c, C.event, c.big ? 6 : 4); }
    for (const n of G.npcs) { dot(n, C.npc, 3.5); if (World.map === 'camp') tag(n, n.name, C.npc, 2); }
    for (const e of G.enemies) { if (e.hp <= 0 || enemyCloaked(e)) continue; const bs = e.def.boss || e.fieldBoss || e.labBoss; if (!bs && dist(p, e) > MAP_FOE_R) continue; dot(e, bs ? C.boss : C.foe, bs ? 5 : 2); if (bs) tag(e, e.bossName || e.def.name, C.boss, 1); }
    const tg = Story.target(p); if (tg) { ring(tg, C.goal, 11 + pulse * 4, 2.4); tag(tg, `목표 ${m(tg)}`, C.goal, 0, 4); }
    { const x = X(p.x, p.y), y = Y(p.x, p.y), a = p.aim || 0, sx = Math.cos(a) - Math.sin(a), sy = (Math.cos(a) + Math.sin(a)) / 2; g.save(); g.translate(x, y); g.rotate(Math.atan2(sy, sx)); g.scale(u, u); g.beginPath(); g.moveTo(10, 0); g.lineTo(-6, -6); g.lineTo(-3, 0); g.lineTo(-6, 6); g.closePath(); g.strokeStyle = '#0c0b08'; g.lineWidth = 3.5; g.stroke(); g.fillStyle = C.me; g.fill(); g.restore(); used.push([x - 9, y - 9, x + 9, y + 9]); }
    // 이름표: 중요한 것부터, 겹치면 아래 → 위 → 옆으로 비켜 놓고 자리가 없으면 생략
    g.font = `bold ${fs}px GameSans, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const t of tags.sort((a, b) => a.pri - b.pri)) {
      const w = g.measureText(t.tx).width + 8, h = fs + 5; let put = null;
      for (const [dx, dy] of [[0, 19 * u], [0, -19 * u], [w / 2 + 14 * u, 0], [-w / 2 - 14 * u, 0], [0, 35 * u], [0, -35 * u]]) { const x = clamp(t.x + dx, w / 2 + 2, cw - w / 2 - 2), y = clamp(t.y + dy, h / 2 + 2, ch - h / 2 - 2), r = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; if (!used.some(u => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1])) { put = [x, y, r]; break; } }
      if (!put) continue; used.push(put[2]); g.fillStyle = 'rgba(12,11,8,0.78)'; g.fillRect(put[2][0], put[2][1], w, h); g.fillStyle = t.c; g.fillText(t.tx, put[0], put[1] + 0.5);
    }
    $('bm-name').textContent = ib ? (ib.name || '건물 안') : (World.def && World.def.name) || ''; $('bm-info').textContent = Raid.inRaid() && p.raid ? `출격 ${Math.floor(p.raid.t / 60)}분 ${String(Math.floor(p.raid.t % 60)).padStart(2, '0')}초` : '';
  },
};
