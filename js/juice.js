// 손맛 (v1.28): 총구 섬광 · 탄피 · 조준선(반동에 따라 벌어짐) · 명중 표시(맞히면 흰 X, 처치하면 붉은 X)

// v2.0.92 70절 전투 이펙트 그림 (vfx_2 · vfx_3): 원점(ox · oy = 그림 안 비율)을 화면 점에 맞춰 회전해 그림 — 없으면 false (예전 코드 그림)
function drawFx(key, sx, sy, w, rot, alpha, ox = 0.5, oy = 0.5, flip = false) {
  const a = NO_GORE && /blood/.test(key) ? vfxTint(key, GORE_GRAY) : ART.vfx && ART.vfx[key]; // v2.1.95 마이작 모드: 피 튐 → 회색 먼지 if (!a || !a.ready || alpha <= 0) return false;
  const [rx, ry, rw, rh] = a.rect, h = rh * w / rw;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(rot); if (flip) ctx.scale(1, -1); ctx.globalAlpha = Math.min(1, alpha);
  ctx.drawImage(a.img, rx, ry, rw, rh, -w * ox, -h * oy, w, h); ctx.restore(); ctx.globalAlpha = 1; return true;
}
const Juice = {
  flashes: [], casings: [], hm: null, spread: 0,
  impacts: [], smokes: [],
  reset() { this.flashes = []; this.casings = []; this.hm = null; this.impacts = []; this.smokes = []; },
  // v1.40 총알이 적에 맞음: 맞은 방향으로 튀는 피·불꽃 + 흰 섬광 + 몸이 휘청 + 묵직한 소리 (+ 큰 총은 아주 짧은 멈춤)
  impact(e, b, a, crit) {
    const mech = FACTION[e.type] === 'machine', wk = b.w && wbase(b.w.key), big = wk === 'shotgun' || wk === 'sniper' || wk === 'rifle' || wk === 'lmg';
    const n = mech ? 7 : crit ? 10 : 6, c = Math.cos(a), s = Math.sin(a);
    for (let i = 0; i < n; i++) { const aa = a + rand(-0.55, 0.55), sp = rand(140, crit ? 380 : 300); G.particles.push({ x: e.x - c * e.r * 0.4, y: e.y - s * e.r * 0.4, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, t: 0, life: rand(0.18, 0.38), color: mech ? (Math.random() < 0.5 ? '#fff2b0' : '#ffb040') : (Math.random() < 0.6 ? '#d42424' : '#7a0c0c'), size: rand(1.6, 3.2), z: 18 + rand(-4, 6), vz: rand(-30, 60) }); }
    this.impacts.push({ art: mech ? 'hit_metal' : crit ? 'blood_l' : 'blood_s', a, x: e.x - c * e.r * 0.5, y: e.y - s * e.r * 0.5, t: 0, life: crit ? 0.16 : 0.12, r: crit ? 13 : big ? 10 : 7, col: mech ? '#fff6c0' : crit ? '#fff2a0' : '#ffffff' });
    e.joltA = a; e.joltT = 0.09; e.joltK = big ? 5 : 3; // 맞은 쪽으로 몸이 툭 밀림 (그림만 · 무게와 상관없이)
    e.flashT = 0.05;
    SFX.playAt(mech ? 'metal' : crit ? 'impactCrit' : 'impact', e.x, e.y, big ? 1 : 0.8, 900);
    if (Settings.shake && big) G.shake = Math.max(G.shake, crit ? 2.2 : 1.4);
    if (wk === 'shotgun' && b.sid !== this.lastSid) { this.lastSid = b.sid; hitstop(0.022); } // 산탄: 한 발에 한 번만
    else if (crit && big) hitstop(0.014);
  },
  // 벽·건물에 맞음: 불꽃 + 먼지 + 총알 자국 + 가끔 튕기는 소리
  wall(x, y, a) {
    const c = Math.cos(a), s = Math.sin(a);
    { const tt = World.tileAt(Math.floor((x + c * 6) / TILE), Math.floor((y + s * 6) / TILE)); if (tt === T.CAR) return this.metal(x, y, a); } // v2.1.92 차에 맞으면 금속 불꽃 (콘크리트 파편 · 먼지 대신)
    for (let i = 0; i < 4; i++) { const aa = a + Math.PI + rand(-0.9, 0.9), sp = rand(80, 220); G.particles.push({ x: x - c * 3, y: y - s * 3, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, t: 0, life: rand(0.1, 0.22), color: Math.random() < 0.5 ? '#ffe08a' : '#fff', size: 1.5, z: 20, vz: rand(20, 90) }); }
    for (let i = 0; i < 3; i++) G.particles.push({ x: x - c * 4, y: y - s * 4, vx: -c * rand(10, 40) + rand(-15, 15), vy: -s * rand(10, 40) + rand(-15, 15), t: 0, life: rand(0.35, 0.6), color: 'rgba(150,140,120,0.55)', size: rand(3, 5), z: 20, vz: 20 });
    this.impacts.push({ art: Math.random() < 0.18 ? 'ricochet' : 'hit_concrete', a, x: x - c * 2, y: y - s * 2, t: 0, life: 0.11, r: 6, col: '#ffe8b0' });
    if (Math.random() < 0.3) this.impacts.push({ art: 'dust_puff', a, x: x - c * 3, y: y - s * 3, t: 0, life: 0.38, r: 6, col: '#aaa' });
    { const tx = Math.floor((x + c * 6) / TILE), ty = Math.floor((y + s * 6) / TILE), k = World.partKind && World.partKind.get(ty * World.W + tx), deb = k === 2 || k === 5 ? 'deb_glass' : k === 3 ? 'deb_wood' : Math.random() < 0.28 ? 'deb_concrete' : null; // v2.0.92 맞은 벽 재질별 파편 (유리 칸막이 · 목재 칸막이 · 콘크리트)
      if (deb && (k === 2 || k === 5 || k === 3 || Math.random() < 0.5)) this.impacts.push({ art: deb, a, x: x - c * 4, y: y - s * 4, t: 0, life: 0.3, r: 8, col: '#ccc' }); }
    if (Math.random() < 0.25) SFX.playAt('ricochet', x, y, 0.6, 700);
  },
  // v2.1.92 금속(차 · 버스) 피탄: 하얗게 튀는 짧은 불꽃 줄 + 작은 섬광 · 먼지 없음 · 쨍 소리 자주
  metal(x, y, a) {
    const c = Math.cos(a), s = Math.sin(a);
    for (let i = 0; i < 3; i++) { const aa = a + Math.PI + rand(-1, 1), sp = rand(140, 300); G.particles.push({ x: x - c * 3, y: y - s * 3, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, t: 0, life: rand(0.08, 0.16), color: Math.random() < 0.5 ? '#fff6d8' : '#ffd27a', size: 1.6, z: 20, vz: rand(40, 120) }); }
    this.impacts.push({ art: 'hit_metal', a, x: x - c * 2, y: y - s * 2, t: 0, life: 0.1, r: 6, col: '#fff2c0' });
    if (Math.random() < 0.5) SFX.playAt('ricochet', x, y, 0.7, 700);
  },
  smoke(x, y, a, big) { for (let i = 0; i < (big ? 3 : 1); i++) this.smokes.push({ x: x + Math.cos(a) * rand(4, 14), y: y + Math.sin(a) * rand(4, 14), vx: Math.cos(a) * rand(8, 24) + rand(-8, 8), vy: Math.sin(a) * rand(8, 24) + rand(-8, 8), t: 0, life: rand(0.5, 0.9), r: rand(3, 5) * (big ? 1.4 : 1) }); if (this.smokes.length > 60) this.smokes.splice(0, this.smokes.length - 60); },
  shot(p, w, mx, my, a) {
    const b = WEAPONS[w.key], big = b.pellets || wbase(w.key) === 'sniper';
    this.flashes.push({ art: { shotgun: 'mz_shotgun', rifle: 'mz_rifle', lmg: 'mz_rifle', sniper: 'mz_rifle', smg: 'mz_smg' }[wbase(w.key)] || 'mz_pistol', x: mx, y: my, a, t: 0, life: big ? 0.085 : 0.06, s: big ? 21 : wbase(w.key) === 'lmg' || wbase(w.key) === 'rifle' ? 15 : 12 }); // v1.40 더 크게
    this.smoke(mx, my, a, big);
    this.spread = Math.min(1, this.spread + (big ? 0.7 : wbase(w.key) === 'pistol' ? 0.35 : 0.18));
    if (Math.random() < (wbase(w.key) === 'smg' || wbase(w.key) === 'lmg' ? 0.6 : 1)) { // 탄피: 총 오른쪽으로 튀어 바닥에 굴러 떨어짐
      const side = a + Math.PI / 2 + rand(-0.4, 0.4), v = rand(60, 120);
      this.casings.push({ x: p.x, y: p.y, z: 16, vx: Math.cos(side) * v, vy: Math.sin(side) * v, vz: rand(90, 160), t: 0, rest: false, rot: rand(0, TAU), shell: !!b.pellets });
      if (this.casings.length > 80) this.casings.shift();
    }
  },
  // v1.29 적이 처음 알아챔: 머리 위 「!」 (0.9초) + 종류별 소리 (멀수록 작게)
  spot(e, d) {
    e.alertT = 0.9;
    const v = clamp(1.2 - d / 600, 0.25, 1), fac = FACTION[e.type];
    SFX.playAt(e.type === 'brute' || e.elite || e.fieldBoss ? 'roar' : fac === 'machine' ? 'beep' : fac === 'human' ? 'shout' : 'growl', e.x, e.y, Math.max(v, 0.6), 1100); // v1.35 좌우 위치
  },
  step(e, d) { const v = clamp(1 - d / 520, 0.15, 1) * (e.type === 'brute' ? 2.2 : 1); SFX.step(Ambience.surface(e.x, e.y), v * 0.35, clamp((Iso.sx(e.x, e.y) - VW / 2) / (VW / 2), -1, 1) * 0.8); }, // v1.35 바닥별 · 좌우
  // v1.29 주운 물건: 오른쪽 알림 카드 + 아이콘이 가방 버튼으로 날아감 (장비만)
  flies: [],
  // v2.1.86 머리 위 긴 글자 대신: 오른쪽 알림 카드 한 줄 (글자만 · 왼쪽 색 띠)
  note(text, col = '#e6dfcc') {
    const box = $('loot-feed'); if (!box) return;
    const c = document.createElement('div'); c.className = 'loot-card note'; c.style.setProperty('--rc', col); c.textContent = text;
    box.appendChild(c); while (box.children.length > 5) box.firstChild.remove();
    setTimeout(() => c.remove(), 3200);
  },
  loot(it, x, y) {
    const r = it.rarity || 0, col = it.unique ? '#ff5aa0' : it.set ? SETS[it.set].color : RARITIES[r].color, up = it.kind !== 'cons' && isUpgrade(G.player, it);
    const box = $('loot-feed'); if (!box) return;
    const c = document.createElement('div'); c.className = 'loot-card r' + r; c.style.setProperty('--rc', col);
    c.innerHTML = `${itemIcon(it)} <span>${itemName(it)}${it.count > 1 ? ' x' + it.count : ''}</span>${up ? ` <span class="up">▲${(() => { const u = upgradePct(G.player, it); return u > 0 ? ' +' + u + '%' : ''; })()}</span>` : ''}${it.kind !== 'cons' && r >= 1 ? ` <small>${RARITIES[r].name}</small>` : ''}${isSealed(it) ? ` <small class="seal-tag">${ICON('lock')}봉인</small>` : ''}`;
    box.appendChild(c); while (box.children.length > 5) box.firstChild.remove();
    setTimeout(() => c.remove(), 3800);
    if (it.kind === 'cons') return;
    const bag = document.querySelector('#menu-buttons button[data-panel="inventory"]'); if (!bag) return;
    const rc = bag.getBoundingClientRect();
    this.flies.push({ key: it.key, x0: Iso.sx(x, y), y0: Iso.sy(x, y, 10), x1: (rc.left + rc.width / 2) / ZOOM, y1: (rc.top + rc.height / 2) / ZOOM, t: 0, col, bag });
  },
  drawFlies(dt) {
    for (const f of this.flies) {
      f.t += dt; const k = Math.min(1, f.t / 0.5), e = k * k * (3 - 2 * k), x = lerp(f.x0, f.x1, e), y = lerp(f.y0, f.y1, e) - Math.sin(k * Math.PI) * 60, s = 26 - k * 10;
      ctx.save(); ctx.globalAlpha = 1 - Math.max(0, k - 0.85) / 0.15; ctx.shadowColor = f.col; ctx.shadowBlur = 10; ctx.drawImage(Icons.cv(f.key), x - s / 2, y - s / 2, s, s); ctx.restore();
      if (k >= 1 && !f.done) { f.done = true; f.bag.style.setProperty('--rc', f.col); f.bag.classList.remove('pulse'); void f.bag.offsetWidth; f.bag.classList.add('pulse'); }
    }
    this.flies = this.flies.filter(f => !f.done);
  },
  hit(kill) { this.hm = { t: 0, kill: kill || (this.hm && this.hm.kill && this.hm.t < 0.05) }; },
  update(dt) {
    this.spread = Math.max(0, this.spread - dt * 2.2);
    if (this.hm && (this.hm.t += dt) > (this.hm.kill ? 0.28 : 0.14)) this.hm = null;
    for (const f of this.flashes) f.t += dt;
    for (const m of this.impacts) m.t += dt; this.impacts = this.impacts.filter(m => m.t < m.life);
    for (const m of this.smokes) { m.t += dt; m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 0.94; m.vy *= 0.94; } this.smokes = this.smokes.filter(m => m.t < m.life);
    this.flashes = this.flashes.filter(f => f.t < f.life);
    for (const c of this.casings) {
      c.t += dt;
      if (c.rest) continue;
      c.vz -= 620 * dt; c.z += c.vz * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += dt * 18;
      if (c.z <= 0) { c.z = 0; if (c.vz < -60) { c.vz *= -0.35; c.vx *= 0.5; c.vy *= 0.5; if (Math.random() < 0.35) SFX.play('casing', 0.25); } else c.rest = true; }
      if (World.solidAt(c.x, c.y)) { c.vx = -c.vx * 0.3; c.vy = -c.vy * 0.3; }
    }
    this.casings = this.casings.filter(c => c.t < 6);
  },
  drawWorld() { // 바닥 위 (캐릭터보다 먼저 그려지는 층이 아니라 총알과 같은 층)
    for (const c of this.casings) {
      const sx = Iso.sx(c.x, c.y), sy = Iso.sy(c.x, c.y, c.z), fade = c.t > 4.5 ? 1 - (c.t - 4.5) / 1.5 : 1;
      if (!c.shell && drawFx('casing', sx, sy, 7, c.rot, fade * (c.rest ? 0.85 : 1), 0.5, 0.5)) continue; // v2.0.99 탄피 그림 (산탄 껍데기는 코드)
      ctx.save(); ctx.globalAlpha = fade; ctx.translate(sx, sy); ctx.rotate(c.rot);
      ctx.fillStyle = c.shell ? '#b8342a' : '#d8a842'; ctx.fillRect(-1.6, -0.8, 3.2, 1.6);
      if (c.shell) { ctx.fillStyle = '#d8a842'; ctx.fillRect(0.8, -0.8, 0.8, 1.6); }
      ctx.restore();
    }
    for (const m of this.smokes) { const k = m.t / m.life; ctx.fillStyle = `rgba(170,160,145,${0.18 * (1 - k)})`; ctx.beginPath(); ctx.arc(Iso.sx(m.x, m.y), Iso.sy(m.x, m.y, 22 + k * 14), m.r * (0.8 + k * 1.3), 0, TAU); ctx.fill(); } // v1.40 총구 연기
    for (const m of this.impacts) { const k = 1 - m.t / m.life, sx = Iso.sx(m.x, m.y), sy = Iso.sy(m.x, m.y, m.z ?? 20); // v1.40 맞은 자리 섬광 (별 모양)
      if (m.art && drawFx(m.art, sx, sy, m.art === 'acid_splash' ? Math.max(30, m.r * 2.4 * ISO_K) * (0.8 + (1 - k) * 0.3) : m.art === 'dust_puff' ? 26 + (1 - k) * 18 : m.art.startsWith('deb_') ? 22 + (1 - k) * 12 : m.art === 'blood_l' ? 34 : m.art === 'blood_s' ? 26 : 24 + m.r, 0, m.art === 'dust_puff' ? 0.5 * k : m.art === 'acid_splash' ? Math.min(1, k * 1.8) : Math.min(1, k * 2.4), 0.5, 0.5, false)) continue;
      ctx.fillStyle = m.col; ctx.globalAlpha = k; ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = (i % 2 ? 0.35 : 1) * m.r * (0.6 + 0.4 * k), aa = i / 8 * TAU + m.x; ctx.lineTo(sx + Math.cos(aa) * r, sy + Math.sin(aa) * r * 0.8); } ctx.fill(); ctx.globalAlpha = 1; }
    for (const f of this.flashes) {
      const sx = Iso.sx(f.x, f.y), sy = Iso.sy(f.x, f.y, 22), d = f.d || Iso.dir(f.a), k = 1 - f.t / f.life, s = f.s * (0.7 + k * 0.5);
      if (f.art && drawFx(f.art, sx + d.x * 2, sy + d.y * 2, ({ mz_pistol: 24, mz_smg: 24, mz_rifle: 38, mz_shotgun: 42 }[f.art] || 28) * (0.85 + k * 0.3), Math.atan2(d.y, d.x), Math.min(1, k * 3), 0.12, 0.5)) continue; // v2.0.97 그림 총구 화염: 밝은 심지(그림 왼쪽)가 총구에 · 불꽃과 연기가 앞으로 — 크기도 줄임 (예전: 심지가 총구에서 멀리 앞에 · 너무 큼)
      ctx.save(); ctx.translate(sx + d.x * s * 0.4, sy + d.y * s * 0.4); ctx.rotate(Math.atan2(d.y, d.x));
      ctx.globalAlpha = k; ctx.fillStyle = '#ffcf5a';
      ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(0, -s * 0.32); ctx.lineTo(s * 1.15, 0); ctx.lineTo(0, s * 0.32); ctx.closePath(); ctx.fill(); // 앞으로 뻗는 불꽃
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.35, -s * 0.55); ctx.lineTo(s * 0.45, 0); ctx.lineTo(s * 0.35, s * 0.55); ctx.closePath(); ctx.fill(); // 옆 불꽃
      ctx.fillStyle = '#fffbe0'; ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, TAU); ctx.fill();
      ctx.restore();
    }
  },
  // v1.29 화면 밖에서 다가오는 적: 화면 가장자리에 주황 화살표 (가까울수록 진하게)
  drawApproach(psx, psy) {
    const p = G.player; if (p.dead) return; let n = 0;
    for (const e of G.enemies) {
      if (e.hp <= 0 || e.state !== 'chase' || e.minion && n > 6) continue;
      const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y);
      if (sx > -10 && sx < VW + 10 && sy > -10 && sy < VH + 10) continue;
      const d = dist(p, e); if (d > 700) continue;
      const a = Math.atan2(sy - psy, sx - psx), k = clamp(1 - d / 700, 0.2, 1), r = Math.min(VW, VH) * 0.46;
      ctx.save(); ctx.translate(psx, psy - 20); ctx.rotate(a); ctx.fillStyle = `rgba(255,150,40,${0.6 * k})`;
      ctx.beginPath(); ctx.moveTo(r + 12, 0); ctx.lineTo(r, -7); ctx.lineTo(r + 3, 0); ctx.lineTo(r, 7); ctx.closePath(); ctx.fill(); ctx.restore();
      if (++n > 10) break;
    }
  },
  // v1.69 모바일 헤드샷 표시: 겨눈 적 머리에 고리가 차오름 (주황) → 다 차면 빨강 = 헤드샷
  drawTouchLock(p) {
    const e = p.mLock, w = curWeapon(); if (!e || e.hp <= 0 || !w || WEAPONS[w.key].melee || p.reloadT > 0) return;
    const H = enemyScreenH(e); if (H < 30) return;
    const x = Iso.sx(e.x, e.y), y = Iso.sy(e.x, e.y) - H * 0.89, k = clamp((p.mLockT || 0) / MOBILE_HS_T, 0, 1), r = Math.max(9, H * 0.13);
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    if (p.aimHead) { ctx.strokeStyle = '#ff4a3a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * (r - 4), y + dy * (r - 4)); ctx.lineTo(x + dx * (r + 4), y + dy * (r + 4)); ctx.stroke(); } }
    else if (k > 0) { ctx.strokeStyle = '#ffb27a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.stroke(); }
    ctx.restore();
  },
  // v2.1.112 조준경 부품마다 다른 조준선 (벌어짐 = 퍼짐은 똑같이 보여 줌 · 모양만)
  reticle(kind, x, y, gap, col, reload) {
    const line = pts => { for (const [x0, y0, x1, y1] of pts) { ctx.moveTo(x + x0, y + y0); ctx.lineTo(x + x1, y + y1); } };
    const both = (w, f) => { for (const [c, lw] of [['rgba(0,0,0,0.55)', w + 1.6], [col, w]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); f(); ctx.stroke(); } };
    if (kind === 'reddot') { // 고리 + 붉은 점
      const r = gap + 4, p2 = G.player.aimHead && !reload;
      const h = Math.min(Math.PI / 4 - 0.16, 8 / r); // 벌어지면 고리가 네 조각의 짧은 호로
      both(p2 ? 2 : 1.3, () => { for (let i = 0; i < 4; i++) { const a = (i + 0.5) * Math.PI / 2 - h; ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.arc(x, y, r, a, a + h * 2); } line([[r + 1.5, 0, r + 4, 0], [-r - 1.5, 0, -r - 4, 0], [0, r + 1.5, 0, r + 4], [0, -r - 1.5, 0, -r - 4]]); });
      if (!reload) { const g = ctx.createRadialGradient(x, y, 0, x, y, 6); g.addColorStop(0, 'rgba(255,75,56,0.55)'); g.addColorStop(1, 'rgba(255,75,56,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); }
      ctx.fillStyle = reload ? '#8a8a8a' : '#ff4b38'; ctx.beginPath(); ctx.arc(x, y, 1.7, 0, TAU); ctx.fill();
    } else if (kind === 'scope2') { // 꺾쇠 + 양옆 선 + 아래 눈금
      both(1.5, () => line([[-gap, 0, -gap - 9, 0], [gap, 0, gap + 9, 0], [0, gap + 4, 0, gap + 12], [-2.5, gap + 8, 2.5, gap + 8]]));
      both(1.5, () => { ctx.moveTo(x - 3.4, y + 3.6); ctx.lineTo(x, y); ctx.lineTo(x + 3.4, y + 3.6); });
    } else { // 4배: 가는 긴 십자 + 눈금 + 굵은 바깥 끝
      both(0.9, () => { const T = []; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { T.push([dx * gap, dy * gap, dx * (gap + 15), dy * (gap + 15)]); for (const d of [4, 9]) { const q = gap + d, k = d === 4 ? 1.6 : 2.4; T.push([dx * q - dy * k, dy * q - dx * k, dx * q + dy * k, dy * q + dx * k]); } } line(T); });
      both(2.4, () => line([[gap + 15, 0, gap + 20, 0], [-gap - 15, 0, -gap - 20, 0], [0, gap + 15, 0, gap + 20]]));
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 1, 0, TAU); ctx.fill();
    }
  },
  drawHUD() { // 조준선 · 명중 표시 (화면 좌표 = 마우스)
    this.drawFlies(1 / 60);
    if (IS_TOUCH && G.player && !G.player.dead && !G.paused) this.drawTouchLock(G.player); // v1.69
    if (IS_TOUCH || !G.player || G.player.dead || G.paused) return;
    const p = G.player, w = curWeapon(), b = w && WEAPONS[w.key], x = input.mx, y = input.my;
    ctx.save(); ctx.lineCap = 'round';
    if (ADS.k > 0 && b && !b.melee) { // v1.49.9 조준 중: 화면 가장자리를 살짝 어둡게
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const W = ctx.canvas.width, H = ctx.canvas.height, gr = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.7);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${0.38 * ADS.k})`); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    if (!b || b.melee) { // 근접: 작은 점 + 사거리 원 느낌의 짧은 호
      ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.stroke();
    } else {
      const reload = p.reloadT > 0, gap = (5 + (b.spread || 0) * 70 * (1 - gearBonus(p, 'accuracy', w)) + this.spread * 10) * adsSpreadMul(w) * attMul(w, 'spread'), len = 6 - ADS.k * 2; // v1.49.9 조준하면 좁아짐
      const sight = sightOf(w), col = reload ? '#8a8a8a' : p.aimHead ? '#ff4a3a' : p.aimTarget ? '#ffb27a' : '#f2ecd8'; // v1.66 적 위 = 주황 · 머리 위 = 빨강
      if (sight) this.reticle(sight, x, y, gap, col, reload); else {
        for (const pass of [0, 1]) {
          ctx.strokeStyle = pass ? col : 'rgba(0,0,0,0.55)'; ctx.lineWidth = pass ? 1.6 : 3.4;
          ctx.beginPath();
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(x + dx * gap, y + dy * gap); ctx.lineTo(x + dx * (gap + len), y + dy * (gap + len)); }
          ctx.stroke();
        }
        ctx.fillStyle = '#f2ecd8'; ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }
      if (p.aimHead && !reload && sight !== 'reddot') { ctx.strokeStyle = 'rgba(255,74,58,0.85)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, gap + len + 3, 0, TAU); ctx.stroke(); } // v1.66 헤드샷 조준 고리
      if (reload) { const k = 1 - p.reloadT / (p.reloadMax || 1); ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, gap + len + 4, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(k, 0, 1)); ctx.stroke(); }
    }
    if (this.hm) { // 명중 X
      const k = this.hm.kill, t = this.hm.t, r1 = 5 + t * 30, r2 = r1 + (k ? 8 : 5);
      ctx.strokeStyle = k ? '#ff3a2a' : '#ffffff'; ctx.lineWidth = k ? 2.6 : 1.8; ctx.globalAlpha = 1 - t / (k ? 0.28 : 0.14);
      ctx.beginPath();
      for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { ctx.moveTo(x + dx * r1 * 0.7, y + dy * r1 * 0.7); ctx.lineTo(x + dx * r2 * 0.7, y + dy * r2 * 0.7); }
      ctx.stroke();
    }
    ctx.restore();
  },
};

// v1.90 폰 진동 (안드로이드 크롬 · 삼성 인터넷 · 앱 — 아이폰 사파리는 진동을 막아 둠) · 설정에서 끔
// 맞을 때 (세게 맞을수록 길게) · 큰 순간 (보스 내려찍기 · 전설 획득 · 큰 폭발 = 긴 타격 정지) · 쓰러질 때
const Haptic = {
  last: 0,
  ok() { return Settings.vibrate && (Pad.on || (IS_TOUCH && typeof navigator.vibrate === 'function')); }, // v1.91 패드면 패드 진동
  pulse(ms, gap = 0.12) {
    if (!this.ok()) return; const now = performance.now() / 1000;
    if (now - this.last < gap) return; this.last = now;
    if (Pad.on) { Pad.rumble(ms, clamp(ms / 90, 0.2, 1)); return; }
    try { navigator.vibrate(ms); } catch (e) { /* 막힘 */ }
  },
  hit(frac) { this.pulse(frac >= 0.15 ? 55 : frac >= 0.06 ? 30 : 15, 0.18); }, // 연타에 계속 떨리지 않게 0.18초 간격
  big(t) { if (t >= 0.12) this.pulse(t >= 0.2 ? 90 : 60, 0.3); },
  die() { if (!this.ok()) return; if (Pad.on) { Pad.rumble(300, 1); return; } try { navigator.vibrate([80, 60, 160]); } catch (e) { /* 막힘 */ } },
};
