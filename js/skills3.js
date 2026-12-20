// v2.1.65 새 스킬 3종 (패치 A · 프롬프트 112): 연막탄 · 전기 덫 · 지원 포격
// G.smokes · G.traps · G.arty 에 담고 매 프레임 update, 그림은 drawGround(바닥) · drawAir(공중)
const Skill3 = {
  ids: ['smoke', 'trap', 'arty'],
  reset() { G.smokes = []; G.traps = []; G.arty = []; },
  aimPoint(p, maxD) { // 마우스(또는 조준) 방향으로 maxD 안쪽 지점
    const { x: tx, y: ty } = Iso.toWorld(input.mx, input.my), a = Math.atan2(ty - p.y, tx - p.x), d = Math.min(maxD, Math.hypot(tx - p.x, ty - p.y));
    let x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
    if (World.solidAt(x, y)) { x = p.x; y = p.y; }
    return { x, y };
  },
  use(id, p, m) {
    if (!G.smokes) this.reset();
    if (id === 'smoke') {
      const { x, y } = this.aimPoint(p, 380);
      G.smokes.push({ x, y, t: 0, dur: SkillCalc.smokeDur(p), r: SkillCalc.smokeR(p), mod: m, tick: 0, cap: stree('smoke', 'cap') });
      SFX.playAt('boom', x, y, 0.25, 900); burst(x, y, '#9a9a9a', 18, 120, 0.9, 6);
      floatText(p.x, p.y - 30, m === 'a' ? '독 연막!' : m === 'b' ? '엄폐 연막!' : '연막!', '#cfd6dd');
    } else if (id === 'trap') {
      const { x, y } = this.aimPoint(p, 160), max = m === 'a' ? 2 : 1;
      while (G.traps.length >= max) G.traps.shift();
      G.traps.push({ x, y, t: 0, life: 30, arm: 0.5, fired: false, zaps: 0, zapT: 0, mod: m, r: SkillCalc.trapR(p) * (m === 'b' ? 1.3 : 1), cap: stree('trap', 'cap') });
      SFX.play('click', 0.8); floatText(p.x, p.y - 30, '덫 설치', '#9fd8ff');
    } else if (id === 'arty') {
      const { x, y } = this.aimPoint(p, 600), n = m === 'a' ? 3 : 5 + (stree('arty', 'r1') ? 2 : 0);
      const shells = [];
      for (let i = 0; i < n; i++) { const a = rand(0, TAU), d = m === 'a' ? rand(0, 55) : Math.sqrt(Math.random()) * 150; shells.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, at: 1.2 + i * 0.28, done: false }); }
      if (stree('arty', 'cap')) shells.push({ x, y, at: 1.2 + n * 0.28 + 0.35, done: false, big: true });
      G.arty.push({ x, y, t: 0, shells, mod: m, R: m === 'a' ? 90 : 160 });
      SFX.play('click', 1); floatText(p.x, p.y - 30, '포격 요청!', '#ff9a6a');
    }
  },
  update(dt) {
    if (!G.smokes) this.reset();
    const p = G.player;
    p.inSmoke = false;
    // 연막: 안의 적은 느려지고 총을 못 쏨 · 내가 안에 있으면 밖의 적도 나를 못 쏨
    for (const s of G.smokes) {
      s.t += dt; s.tick -= dt;
      const tick = s.tick <= 0; if (tick) s.tick = 0.5;
      if (Math.hypot(p.x - s.x, p.y - s.y) < s.r) p.inSmoke = s;
      for (const e of G.enemies) {
        if (e.hp <= 0 || Math.hypot(e.x - s.x, e.y - s.y) > s.r + e.r) continue;
        e.slowT = Math.max(e.slowT || 0, G.time + 0.3); e.fireT = Math.max(e.fireT || 0, 0.3);
        if (s.cap) e.tagT = Math.max(e.tagT || 0, G.time + 0.3); // 궁극: 연막 속 적은 표적 (받는 피해 +15%)
        if (tick && s.mod === 'a') damageEnemy(e, SkillCalc.smokePoison(p) * 0.5, false, undefined, { noProc: true, blast: true });
      }
    }
    if (p.inSmoke) for (const e of G.enemies) if (e.hp > 0 && e.state === 'chase' && dist(e, p) > 70) e.fireT = Math.max(e.fireT || 0, 0.3);
    G.smokes = G.smokes.filter(s => s.t < s.dur);
    // 전기 덫: 설치 0.5초 뒤 작동 · 적이 밟으면 주변 기절 + 피해, 뒤이어 0.8초마다 3번 더 지짐
    for (const tr of G.traps) {
      tr.t += dt;
      if (!tr.fired) {
        if (tr.t < tr.arm) continue;
        if (G.enemies.some(e => e.hp > 0 && !e.def.flying && Math.hypot(e.x - tr.x, e.y - tr.y) < 34 + e.r)) { tr.fired = true; tr.zaps = 3; tr.zapT = 0.8; this.zap(tr, 1, true); }
      } else if (tr.zaps > 0 && (tr.zapT -= dt) <= 0) { tr.zapT = 0.8; tr.zaps--; this.zap(tr, 0.35, false); }
    }
    G.traps = G.traps.filter(tr => tr.t < tr.life && !(tr.fired && tr.zaps <= 0 && tr.zapT <= 0));
    // 지원 포격: 붉은 표식 1.2초 뒤 포탄이 차례로 떨어짐
    for (const a of G.arty) {
      a.t += dt;
      for (const s of a.shells) if (!s.done && a.t >= s.at) {
        s.done = true;
        const dmg = SkillCalc.artyDmg(p) * (a.mod === 'a' ? 1.8 : 1) * (s.big ? 3 : 1), r = SkillCalc.artyR(p) * (a.mod === 'a' ? 0.8 : 1) * (s.big ? 1.6 : 1);
        explode(s.x, s.y, dmg, r, { knock: 26, stagger: 0.5, small: !s.big && a.mod !== 'a' });
        if (a.mod === 'b') G.fires.push({ x: s.x, y: s.y, r: r * 0.75, t: 0, life: 4, tick: 0, dmg: dmg * 0.12 });
        hitstop(s.big ? 0.06 : 0.02);
      }
    }
    G.arty = G.arty.filter(a => a.shells.some(s => !s.done) || a.t < a.shells[a.shells.length - 1].at + 0.6);
  },
  zap(tr, k, stun) {
    const p = G.player, dmg = SkillCalc.trapDmg(p) * k, hit = [];
    for (const e of G.enemies) {
      if (e.hp <= 0 || Math.hypot(e.x - tr.x, e.y - tr.y) > tr.r + e.r) continue;
      damageEnemy(e, dmg, false, Math.atan2(e.y - tr.y, e.x - tr.x), { noProc: true, blast: true, stagger: stun ? 0.4 : 0.15 });
      if (stun) { const boss = e.def.boss || e.fieldBoss || e.labBoss || e.bossName; e.stunT = Math.max(e.stunT || 0, (boss ? 0.5 : 2) + (tr.mod === 'b' && !boss ? 1 : 0)); Monsters.interrupt(e); floatText(e.x, e.y - e.r - 14, '감전', '#9fd8ff', 12); }
      hit.push(e);
    }
    if (stun && tr.cap) { // 궁극: 덫 밖의 가까운 적에게 번개가 옮겨 붙음 (최대 4)
      const near = G.enemies.filter(e => e.hp > 0 && !hit.includes(e) && Math.hypot(e.x - tr.x, e.y - tr.y) < tr.r + 220).sort((a, b) => Math.hypot(a.x - tr.x, a.y - tr.y) - Math.hypot(b.x - tr.x, b.y - tr.y)).slice(0, 4);
      for (const e of near) { damageEnemy(e, dmg * 0.6, false, undefined, { noProc: true, blast: true }); G.effects.push({ type: 'bolt', x: tr.x, y: tr.y, x2: e.x, y2: e.y, t: 0, life: 0.25 }); }
    }
    G.effects.push({ type: 'ring', x: tr.x, y: tr.y, t: 0, life: 0.35, color: '#9fd8ff', r: tr.r });
    burst(tr.x, tr.y, '#bfe8ff', stun ? 24 : 10, stun ? 220 : 140, 0.35, 3);
    SFX.playAt(stun ? 'boom' : 'click', tr.x, tr.y, stun ? 0.35 : 0.5, 900);
    tr.flashT = G.time + 0.25;
  },
  drawGround() { // 바닥: 덫 · 포격 표식 (지면 변환 중 · 그림은 화면 좌표로 그림)
    if (!G.traps) return;
    for (const tr of G.traps) {
      const armed = tr.t >= tr.arm, live = G.time < (tr.flashT || 0) || (tr.fired && tr.zaps > 0);
      const key = live ? (Math.floor(G.time * 14) % 2 ? 'trapA' : 'trapB') : 'trap0';
      if (!drawVfx(key, tr.x, tr.y, 34, armed ? 1 : 0.6, 0.62)) { ctx.fillStyle = '#3a4048'; ctx.fillRect(tr.x - 10, tr.y - 10, 20, 20); }
      if (armed && !tr.fired) { ctx.strokeStyle = `rgba(150,210,255,${0.18 + Math.sin(G.time * 5) * 0.08})`; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(tr.x, tr.y, tr.r, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1; }
    }
    for (const a of G.arty) {
      if (a.t > a.shells[a.shells.length - 1].at) continue;
      const pul = 0.6 + Math.sin(G.time * 12) * 0.25;
      ctx.strokeStyle = `rgba(255,60,40,${pul})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(a.x, a.y, a.R, 0, TAU); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = 'rgba(255,60,40,0.08)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.R, 0, TAU); ctx.fill();
      drawVfx('arty_ring', a.x, a.y, a.R * 0.9 * ISO_K, pul, 0.5);
    }
  },
  drawAir() { // 공중: 연막 구름 · 떨어지는 포탄 (화면 좌표)
    if (!G.smokes) return;
    for (const s of G.smokes) {
      const k = s.t / s.dur, a = Math.min(1, s.t * 3) * Math.min(1, (s.dur - s.t) / 0.8), key = s.t < 0.3 ? 'sm1' : s.t < 0.7 ? 'sm2' : 'sm3';
      for (let i = 0; i < 5; i++) {
        const q = i * 1.26 + s.x * 0.01, rr = i ? s.r * 0.45 : 0, x = s.x + Math.cos(q + k * 0.6) * rr, y = s.y + Math.sin(q + k * 0.6) * rr * 0.8;
        if (!drawVfx(key, x, y, s.r * (i ? 0.8 : 1) * ISO_K, a * (s.mod === 'a' ? 0.5 : 0.55), 0.6, i % 2 === 1, s.mod === 'a' ? 'rgba(120,170,90,0.55)' : null)) { // 안이 비쳐 보이게 옅게
          ctx.fillStyle = `rgba(150,150,150,${0.3 * a})`; ctx.beginPath(); ctx.arc(Iso.sx(x, y), Iso.sy(x, y, 20), s.r * 0.5, 0, TAU); ctx.fill();
        }
      }
    }
    for (const a of G.arty) for (const s of a.shells) {
      const fall = 0.45, k = (a.t - (s.at - fall)) / fall; if (s.done || k < 0) continue;
      const z = (1 - k) * 320, sx = Iso.sx(s.x, s.y), sy = Iso.sy(s.x, s.y, z);
      drawShadow(Iso.sx(s.x, s.y), Iso.sy(s.x, s.y), 6 + k * 6);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.45); // 그림 속 포탄이 비스듬해서 똑바로 세움
      const sh = ART.vfx && ART.vfx.arty_shell;
      if (sh && sh.ready) { const [rx, ry, rw, rh] = sh.rect, w = (s.big ? 22 : 14), h = w * rh / rw; ctx.drawImage(sh.img, rx, ry, rw, rh, -w / 2, -h * 0.75, w, h); }
      else { ctx.fillStyle = '#556'; ctx.fillRect(-3, -12, 6, 14); }
      ctx.restore();
    }
  },
};
