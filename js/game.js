// 메인 게임 루프
const canvas = document.getElementById('game');
let ctx = canvas.getContext('2d');
let VW = 0, VH = 0;

// v1.37 세이브 슬롯 3개: 1번 = 예전 저장 자리 그대로 (기존 세이브 유지)
const SAVE_BASE = 'seoul2049-save-v1';
// v2.0.27 이 기기에 저장된 모든 것 삭제 (세이브 슬롯 · 백업 · 이전 시즌 보관 · 설정 · 확대 · 소식) 뒤 새로고침
const GameData = { wiped: false, wipe() { this.wiped = true; G.running = false; try { const del = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('seoul2049') === 0) del.push(k); } del.forEach(k => localStorage.removeItem(k)); } catch (e) { /* 저장 불가 */ } try { if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k))); } catch (e) { /* */ } setTimeout(() => { location.replace(location.pathname); }, 200); } };
let SAVE_SLOT = 1; try { SAVE_SLOT = +localStorage.getItem('seoul2049-slot') || 1; } catch (e) { /* 저장 불가 */ }
const slotKey = n => n === 1 ? SAVE_BASE : `${SAVE_BASE}-s${n}`;
const hasSave = () => { try { return [1, 2, 3].some(n => localStorage.getItem(slotKey(n))); } catch (e) { return false; } };
function saveKey() { return slotKey(SAVE_SLOT); }
const MAP_SEED = 2049;

const G = {
  player: null, enemies: [], bullets: [], particles: [], drops: [], texts: [], effects: [], decals: [], grenades: [], fires: [], mines: [], turrets: [],
  npcs: [], corpses: [], elite: null, strikes: [], pools: [], assault: null, fieldBoss: null, fbT: 150, inside: null, cam: { x: 0, y: 0 }, time: 0, shake: 0, running: false,
  spawnT: 0, bossT: 0, boss: null, saveT: 0, darkness: 0.3, zone: 0, noAmmoT: 0, hitstop: 0,
  shopStock: null, shopLevel: -1,
};
const input = { keys: {}, mx: 0, my: 0, down: false };

function resize() {
  canvas.width = Math.round(window.innerWidth * RES); canvas.height = Math.round(window.innerHeight * RES);
  canvas.style.width = window.innerWidth + 'px'; canvas.style.height = window.innerHeight + 'px';
  VW = window.innerWidth / ZOOM; VH = window.innerHeight / ZOOM; // 확대 전 기준 화면 크기
}
window.addEventListener('resize', resize);
resize();
// 마우스 휠: 카메라 확대 1.0 ~ 1.8
function setZoom(z) {
  ZOOM = clamp(Math.round(z * 10) / 10, ZOOM_MIN, ZOOM_MAX); // v1.21 최대 확대 1.8 → 2.2 (캐릭터가 작아진 만큼)
  try { localStorage.setItem('seoul2049-zoom', ZOOM); } catch (e) { /* 저장 불가 */ }
  GroundCache.clear(); resize();
}
canvas.addEventListener('wheel', e => { e.preventDefault(); setZoom(ZOOM + (e.deltaY < 0 ? 0.1 : -0.1)); }, { passive: false });

// ---------------- 입력 ----------------
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  input.keys[k] = true; (input.codeKey = input.codeKey || {})[e.code] = k; // v1.98.33 뗄 때 한/영이 바뀌어도 같은 키로 풀리게
  if (TEST_BUILD && k === 'f9' && G.running && G.player.god !== undefined) { G.player.god = !G.player.god; UI.toast(G.player.god ? '무적 켜짐' : '무적 꺼짐', 'F9 로 바꿈 (시험판)'); return; } // v2.0.9
  if (k === 'escape' && G.paused) { Pause.toggle(); return; }
  if (!G.running || G.player.dead || G.paused) return;
  if (UI.keyCapture) return; // v1.37 설정에서 키 바꾸는 중
  if (k === ' ') e.preventDefault();
  if (k === 'escape' && BigMap.on) { BigMap.close(); return; } // v2.1.119
  if (k === 'escape') { if (UI.anyOpen()) UI.closeAll(); else Pause.toggle(); return; }
  if (k >= '1' && k <= '4') { Hotbar.useSkill(+k - 1); return; } // v1.50 스킬 퀵바 1~4
  if (BELT_KEYS.includes(k)) { Hotbar.use(BELT_KEYS.indexOf(k)); return; } // 벨트(소모품) 5~0
  const act = Object.keys(KEY_DEFAULTS).find(a => keyOf(a) === k); // v1.37 바꾼 키
  if (act === 'reload') startReload();
  else if (act === 'swap') swapWeapon();
  else if (act === 'interact') interact();
  else if (act === 'dodge') dodge();
  else if (act === 'inventory') UI.toggle('inventory');
  else if (act === 'stats') UI.toggle('stats');
  else if (act === 'skills') UI.toggle('skills'); // v1.26
  else if (act === 'quest') UI.toggle('quest');
  else if (act === 'settings') UI.toggle('settings');
  else if (act === 'belt') Hotbar.edit();
  else if (act === 'compCmd') Companion.command(); // v1.44 동료 명령
  else if (act === 'eat') Needs.quick(); // v2.1.23
  else if (act === 'useMed') quickMedkit(); // v1.48 소모품은 벨트와 따로
  else if (act === 'gl') fireGL(); // v1.52 OX-20 유탄
  else if (act === 'map') BigMap.toggle(); // v2.1.119
});
window.addEventListener('keyup', e => { input.keys[e.key.toLowerCase()] = false; const k0 = input.codeKey && input.codeKey[e.code]; if (k0) input.keys[k0] = false; });
function clearInput() { input.keys = {}; input.down = false; input.aim = false; } // v1.98.33 죽거나 캠프로 돌아올 때 눌린 키 정리 (사망 뒤 한쪽으로 계속 걸어가던 것)
document.addEventListener('visibilitychange', () => { if (document.hidden) clearInput(); });
canvas.addEventListener('mousemove', e => { input.mx = e.clientX / ZOOM; input.my = e.clientY / ZOOM; });
canvas.addEventListener('mousedown', e => { if (e.button === 0) input.down = true; else if (e.button === 2) { if (Settings.rmbAim) input.aim = true; else if (G.running && !G.paused && !G.player.dead) dodge(); } }); // v1.49.9 오른쪽 클릭 = 조준 (설정에서 끄면 v1.48 회피)
window.addEventListener('mouseup', e => { if (e.button === 0) input.down = false; else if (e.button === 2) input.aim = false; });
window.addEventListener('blur', () => { input.keys = {}; input.down = false; input.aim = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden && G.running && !G.paused && !G.player.dead) Pause.toggle(); }); // 탭을 떠나면 자동 일시정지
canvas.addEventListener('contextmenu', e => e.preventDefault());
// v2.1.104 웹: 결과 창 · 메뉴 위에서 우클릭해도 브라우저 메뉴가 뜨지 않게 (글 입력 칸만 허용)
document.addEventListener('contextmenu', e => { if (!(e.target.closest && e.target.closest('input, textarea, [contenteditable]'))) e.preventDefault(); });

// ---------------- 공용 ----------------
function log(msg, color = '#ddd') { UI.log(msg, logTone(color)); if (color === '#f88' && typeof SFX !== 'undefined') SFX.play('error'); } // v1.35 안 되는 일: 낮은 삐-삐
// v2.1.100 기록창 글자색 40여 가지 → 경고 · 보상 · 무전 · 정보 · 흐림 다섯 갈래 (등급 색은 그대로)
const LOG_TONE = { warn: '#e07a5f', reward: '#e0b860', radio: '#a3c98a', info: '#8fb8d4', dim: '#9a9284', text: '#e6dfcc' }, _logToneMemo = {};
function logTone(c) {
  if (typeof c !== 'string' || c[0] !== '#') return c;
  const k = c.toLowerCase(); if (_logToneMemo[k]) return _logToneMemo[k];
  if (RARITIES.some(r => r.color.toLowerCase() === k)) return (_logToneMemo[k] = c);
  let h = k.slice(1); if (h.length === 3) h = h.replace(/./g, x => x + x); if (h.length !== 6) return c;
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), L = (mx + mn) / 2, d = mx - mn, S = d === 0 ? 0 : d / (1 - Math.abs(2 * L - 1));
  let H = 0; if (d) H = mx === r ? 60 * (((g - b) / d) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4); if (H < 0) H += 360;
  const t = S < 0.2 ? (L > 0.8 ? 'text' : 'dim') : (H >= 330 || H < 30) ? 'warn' : H < 65 ? 'reward' : H < 175 ? 'radio' : H < 260 ? 'info' : 'warn';
  return (_logToneMemo[k] = LOG_TONE[t]);
}
const DMG_COL = { normal: '#ffffff', crit: '#ffd84a', head: '#ff4b38' }; // v2.1.111 준 피해 숫자 색
function floatText(x, y, text, color = '#fff', size = 14, icon = null) { // v2.0.53 icon: 글자 왼쪽에 아이콘 (탄약 획득)
  // v1.47.1 글씨가 겹쳐 난잡하던 것: 0.35초 안에 근처(28px)에 뜬 같은 색 피해 숫자는 하나로 합침 · 한 화면 최대 18개
  const n = typeof text === 'number' ? text : /^-?\d+$/.test(text) ? +text : null;
  // v2.0.37 피해 숫자는 합치지 않고 하나씩 (한 화면 최대 24개)
  if (n === null && typeof text === 'string') { // v2.1.86 머리 위엔 숫자 · 짧은 낱말만. 긴 문장은 오른쪽 알림 카드로 (화면 가운데 글자 줄이기) · ◆★ 같은 기호는 뺌
    text = Lang.tr(text.replace(/[◆◈▣★▲✓✚]/g, '').trim()); if (!text) return;
    const numLike = /^[+\-]?\d/.test(text), len = text.replace(/[\s!?.,·~]/g, '').length;
    if (!numLike && len > (Lang.code === 'en' ? 14 : 6) && G.player && x === G.player.x) { if (typeof Juice !== 'undefined' && Juice.note) Juice.note(text, color); return; }
    if (!numLike) size = Math.min(size, 15);
  }
  if (G.texts.length >= 24) G.texts.shift();
  { // v2.1.120 방금 뜬 글자와 겹치면 옆 칸으로 비켜 놓음 (전투 중 숫자가 한곳에 쌓이던 것)
    const w = s => String(s.text).length * s.size * 0.55 + 6, me = { text, size }, sx = Iso.sx(x, y), sy = Iso.sy(x, y, 34);
    const hit = d => G.texts.some(q => !q.bark && q.t < 0.5 && Math.abs(Iso.sx(q.x, q.y) - sx - d) < (w(q) + w(me)) / 2 && Math.abs(Iso.sy(q.x, q.y, q.z) - sy) < (q.size + size) * 0.5);
    let d = rand(-4, 4); if (hit(d)) for (const c of [22, -22, 40, -40, 58, -58]) if (!hit(c)) { d = c; break; }
    x += d / 1.8; y -= d / 1.8; // 화면 가로로 d 만큼
  }
  const t = { x, y, z: 34, text, color, size, t: 0, life: 0.9, num: n === null ? undefined : n, icon }; G.texts.push(t); return t;
}
// v2.1.120 주운 돈: 0.8초 안에 이어 주우면 한 줄로 더함 (치명타와 같은 노랑이 겹쳐 쌓이던 것 → 흐린 금색)
function creditText(p, n) {
  const o = G.texts.find(t => t.cr !== undefined && t.t < 0.8);
  if (o) { o.cr += n; o.text = `+${o.cr}₵`; o.t = Math.min(o.t, 0.25); o.x = p.x; o.y = p.y - 26; return; }
  const t = floatText(p.x, p.y - 26, `+${n}₵`, '#c2ad78', 11); if (t) t.cr = n;
}
// v2.1.86 적의 외침: 머리 위 작은 말풍선 (1.4초) · 화면 전체에서 1.2초에 하나만 (무리가 한꺼번에 외치면 글자가 쌓이던 것)
function barkText(x, y, text, color = '#e6dfcc') {
  if (G.time - (G.barkT ?? -9) < 1.2) return; G.barkT = G.time;
  if (G.texts.length >= 24) G.texts.shift();
  G.texts.push({ x, y, z: 30, text: Lang.tr(String(text)), color, size: 11, t: 0, life: 1.4, bark: true });
}
function burst(x, y, color, n, speed = 120, life = 0.5, size = 3) { color = goreCol(color); // v2.1.95 마이작 모드: 붉은 색 → 회색
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), s = rand(speed * 0.3, speed);
    G.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0, life: rand(life * 0.5, life), color, size });
  }
}
// v2.1.11 피격 · 사망 이펙트: 네모 점 대신 핏방울(포물선으로 튀어 바닥에 얼룩) · 불꽃 줄(기계) · 연기/핏안개(퍼지며 사라짐)
// 입자 k: 'blob' 둥근 방울 · 'streak' 속도 방향으로 늘어난 불꽃 줄(밝게 겹침) · 'puff' 점점 커지며 옅어지는 연기/안개. gz = 중력 · blood = 바닥에 닿으면 얼룩
function fxRoom(n) { return G.particles.length + n < partCap() + 60; }
function dropSpray(x, y, a, n, spread, spd, colors, o = {}) { if (NO_GORE) colors = colors.map(goreCol); // v2.1.95
  if (!fxRoom(n)) n = Math.max(2, n >> 1);
  for (let i = 0; i < n; i++) {
    const aa = a + rand(-spread, spread), s = rand(spd * 0.4, spd);
    G.particles.push({ x, y, vx: Math.cos(aa) * s, vy: Math.sin(aa) * s, z: rand(10, 24), vz: rand(30, 120), gz: 430, drag: 0.965, t: 0, life: rand(0.5, 0.9), color: pick(colors), size: rand(o.min || 2.4, o.max || 4), k: 'blob', blood: o.blood !== false });
  }
}
function sparkSpray(x, y, a, n, spread, spd) {
  if (!fxRoom(n)) n = Math.max(2, n >> 1);
  for (let i = 0; i < n; i++) {
    const aa = a + rand(-spread, spread), s = rand(spd * 0.35, spd);
    G.particles.push({ x, y, vx: Math.cos(aa) * s, vy: Math.sin(aa) * s, z: rand(12, 24), vz: rand(20, 90), gz: 320, drag: 0.94, t: 0, life: rand(0.18, 0.38), color: pick(['#fff3b0', '#ffd25a', '#ff9a3a']), size: rand(1.4, 2.4), k: 'streak' });
  }
}
function puffAt(x, y, color, size, grow, life, alpha, rise = 14) { color = goreCol(color); // v2.1.95 마이작 모드: 붉은 색 → 회색
  if (!fxRoom(1)) return;
  G.particles.push({ x: x + rand(-4, 4), y: y + rand(-4, 4), vx: rand(-12, 12), vy: rand(-12, 12), z: rand(12, 22), vz: rand(rise * 0.5, rise), drag: 0.96, t: 0, life: life * rand(0.8, 1.1), color, size, grow, alpha, k: 'puff' });
}
// v2.1.19 그림 이펙트 (vfx_3): 그림이 아직 안 읽혔으면 false (코드 입자만)
function vfxAt(key, x, y, w, life, o = {}) { const s = ART.vfx && ART.vfx[key]; if (!s || !s.ready) return false; if (G.effects.length > 160) return false; G.effects.push({ type: 'vfx', key, x, y, w, t: 0, life, ...o }); return true; }
function scrRot(a) { const d = Iso.dir(a); return Math.atan2(d.y, d.x); }
function hitFx(e, angle, crit, big) { // 맞았을 때 (angle = 총알 · 칼이 가는 방향)
  const mech = FACTION[e.type] === 'machine', a = angle === undefined ? rand(0, TAU) : angle;
  if (mech) { sparkSpray(e.x, e.y, a + Math.PI, crit ? 9 : big ? 7 : 4, 0.9, 300); if (crit) sparkSpray(e.x, e.y, a, 5, 0.5, 340); vfxAt(crit && Math.random() < 0.5 ? 'velec' : 'vsparks', e.x, e.y, crit ? 30 : big ? 24 : 17, crit ? 0.18 : 0.12, { z: 18, rot: rand(0, TAU), grow: 0.25 }); return; }
  dropSpray(e.x, e.y, a, crit ? 10 : big ? 7 : 4, 0.55, 230, ['#8a1010', '#a31414', '#6a0c0c']); // 뚫고 나가는 쪽으로 튐
  if (big || crit) { dropSpray(e.x, e.y, a + Math.PI, crit ? 4 : 2, 0.7, 120, ['#8a1010', '#6a0c0c']); puffAt(e.x, e.y, '#7a0d0d', 6, 34, 0.45, 0.4, 8); vfxAt('vblood_spray', e.x + Math.cos(a) * e.r * 0.7, e.y + Math.sin(a) * e.r * 0.7, crit ? 36 : 27, 0.22, { z: 18, rot: scrRot(a), grow: 0.35 }); }
  if (crit) vfxAt('vblood_mist', e.x, e.y, 30, 0.3, { z: 18, grow: 0.5, a: 0.75 });
  if (crit) sparkSpray(e.x, e.y, a, 4, 0.9, 240);
}
function deathFx(e, h) { // 쓰러질 때: 핏안개 + 방향 있는 큰 튐 / 기계는 불꽃 + 연기
  const mech = FACTION[e.type] === 'machine', a = h && h.a !== undefined ? h.a : rand(0, TAU), bossK = e.def.boss ? 2 : 1;
  if (mech) {
    vfxAt('velec', e.x, e.y, 64 * bossK, 0.35, { z: 16, grow: 0.3, rot: rand(0, TAU) }); vfxAt('vsparks', e.x, e.y, 46 * bossK, 0.24, { z: 18, grow: 0.4 });
    sparkSpray(e.x, e.y, a, 12 * bossK, TAU / 2, 330);
    for (let i = 0; i < 2 * bossK; i++) puffAt(e.x, e.y, '#3c4048', 10, 46, 1.1, 0.55, 26);
    puffAt(e.x, e.y, '#ffd25a', 8, 70, 0.25, 0.7, 4);
    return;
  }
  if (e.type === 'spitter') vfxAt('vacid', e.x, e.y, 58 * bossK, 1.1, { ground: true, grow: 0.15 }); // 산성 실험체: 터지면 산성 웅덩이
  vfxAt('vblood_mist', e.x, e.y, 50 * bossK, 0.5, { z: 16, grow: 0.5, rise: 6, a: 0.85 });
  if ((h && (h.blast || h.crit || h.heavy)) || e.type === 'brute' || e.def.boss) vfxAt('vgibs', e.x, e.y, 40 * bossK, 0.5, { z: 14, grow: 0.4, rise: 10, flip: Math.random() < 0.5 });
  if (e.type === 'brute' || e.def.boss || e.fieldBoss) vfxAt('vdust', e.x, e.y, 70 * bossK, 0.6, { ground: true, grow: 0.5, a: 0.8 }); // 거구가 쓰러지면 먼지 고리
  for (let i = 0; i < 2 * bossK; i++) puffAt(e.x, e.y, '#6a0c0c', 12, 44, 0.65, 0.5, 14);
  dropSpray(e.x, e.y, a, 12 * bossK, 0.95, 270, ['#8a1010', '#a31414', '#5a0a0a']);
  dropSpray(e.x, e.y, a, 4 * bossK, 1.3, 150, ['#4a0808', '#5a0a0a'], { min: 3.4, max: 5 }); // 덩어리
}
function curWeapon() { const p = G.player; return p.equip[p.active]; }
// v1.49.9 조준 (PC 오른쪽 클릭 누르는 동안): 퍼짐 ↓ · 이동 60% · 시야를 커서 쪽으로 더. 0~1 (부드럽게 들어감)
function adsOn() { const p = G.player, w = p && curWeapon(); return (!IS_TOUCH || Pad.on) && !!input.aim && !!w && !WEAPONS[w.key].melee && !p.dead && !UI.anyOpen(); }
function adsSpreadMul(w) { const hip = (IS_TOUCH && !Pad.on) ? ADS.hip : ((Settings.rmbAim || Pad.on) ? ADS.hipPc : ADS.hipPcOld)[wbase(w.key)] ?? ADS.hip; return lerp(hip * attMul(w, 'hipSpread'), (ADS.spread[wbase(w.key)] ?? 0.6) * attMul(w, 'adsSpread'), ADS.k); } // v1.50 조준경 · 레이저
const ADS = { k: 0, spread: { sniper: 0.3, rifle: 0.5, lmg: 0.6, smg: 0.6, shotgun: 0.75, pistol: 0.55 }, hip: 1.12,
  // v2.0.26 덕코프처럼: PC에서 조준(우클릭 · LT) 없이 쏘면 크게 퍼짐 → 조준 사격이 기본 (권총 ±8.6° · 소총 ±11° · 기관단총 ±20° · 기관총 ±21° · 산탄총 ±27°). 조준하면 ±1~13°. 오른쪽 클릭 조준을 꺼 둔 사람은 예전 값
  hipPc: { sniper: 4.0, rifle: 5.0, lmg: 4.0, smg: 2.4, pistol: 5.0, shotgun: 1.6 },
  hipPcOld: { sniper: 2.6, rifle: 2.1, lmg: 1.9, smg: 1.9, pistol: 1.8, shotgun: 1.12 } }; // v1.98.30 PC · 패드: 조준(우클릭 · LT) 없이 쏘면 많이 퍼짐 (산탄총은 그대로) · 폰은 조준 버튼이 없어 그대로
// 타격감: 아주 짧게 게임을 멈춤 (렌더는 계속)
// v1.96 보스와 싸우는 중 (타이탄 · 장 보스 · 필드 보스가 가까이) — 이때는 새 적 · 증원이 안 옴 (테스터: 10렙 보스 잡는데 잡몹이 30마리씩)
function bossFight() { const p = G.player; return [G.boss, G.elite, G.fieldBoss, G.echoBoss].find(b => b && b.hp > 0 && dist(b, p) < 1100) || null; }
function hitstop(t) { G.hitstop = Math.max(G.hitstop, t); Haptic.big(t); } // v1.90 큰 순간엔 폰 진동
const MIN_FIRE = 0.06; // v1.50.7 총 연사 하한 (초)
const KB_RATE = 18; // v1.49.7 밀려나는 속도가 줄어드는 빠르기 (총 거리 = 처음 속도 / KB_RATE)

// ---------------- 저장 ----------------
function saveGame(silent = true) { if (GameData.wiped) return; /* v2.0.27 삭제 뒤엔 저장 안 함 (닫을 때 저장이 다시 만들던 것 방지) */
  if (!G.player) return;
  try {
    const p = { ...G.player, reloadT: 0, atkT: 0 }, key = saveKey();
    const str = JSON.stringify({ ver: 2, season: SEASON2 ? SEASON : undefined, p, nextItemId, bossT: G.bossT, savedAt: Date.now() });
    // v1.49 백업: 2분마다 직전 저장을 「-bak」에 남김 (저장이 깨져도 그 전으로 돌아갈 수 있게)
    const old = localStorage.getItem(key);
    if (old && Date.now() - (G.bakT || 0) > 120000 && validSave(old)) { try { localStorage.setItem(key + '-bak', old); G.bakT = Date.now(); } catch (e) { /* v1.84.1 백업이 실패해도 본 저장은 시도 */ } }
    localStorage.setItem(key, str);
    if (!silent) log('저장했다.', '#8f8');
  } catch (e) { if (!G.saveWarned) { G.saveWarned = true; log('저장하지 못했다. 브라우저 저장 공간이 꽉 찼거나 막혀 있다. 설정의 「세이브 코드 만들기」로 따로 보관해 두자.', '#f88'); } }
}
// v1.84.1 외부 점검: 불러온 세이브를 고쳐 씀 — 없는 무기·장비 키는 버리고 · 깨진 가방·동료 칸 정리 · 모든 글자에서 < > 제거 (세이브 코드로 HTML 이 끼어들지 않게)
const ITEM_DEFS = { weapon: () => WEAPONS, armor: () => ARMORS, helmet: () => HELMETS, cons: () => CONSUMABLES, att: () => (typeof ATTACHMENTS !== 'undefined' ? ATTACHMENTS : null) };
function okItem(it) { if (!it || typeof it !== 'object' || typeof it.kind !== 'string') return false; const D = ITEM_DEFS[it.kind] && ITEM_DEFS[it.kind](); return !D || !!D[it.key]; }
function stripTags(o, d = 0) { if (d > 12 || !o || typeof o !== 'object') return; for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (/[<>]/.test(v)) o[k] = v.replace(/[<>]/g, ''); } else if (v && typeof v === 'object') stripTags(v, d + 1); } }
function sanitizeSave(v) {
  const P = v && v.p; if (!P) return v;
  stripTags(P);
  P.inventory = P.inventory.filter(okItem);
  for (const k of Object.keys(P.equip)) if (P.equip[k] && !okItem(P.equip[k])) P.equip[k] = null;
  P.stash = Array.isArray(P.stash) ? P.stash.filter(okItem) : [];
  if (P.graves && typeof P.graves === 'object') { for (const k of Object.keys(P.graves)) { const g = P.graves[k]; if (!g || typeof g !== 'object' || !Array.isArray(g.items)) delete P.graves[k]; else g.items = g.items.filter(okItem); } } else P.graves = {};
  if (P.compData && typeof P.compData === 'object') { for (const k of Object.keys(P.compData)) { const c = P.compData[k]; if (!c || typeof c !== 'object') delete P.compData[k]; else if (c.gun && !okItem(c.gun)) c.gun = null; } }
  if (typeof P.name !== 'string' || !P.name.trim()) P.name = '생존자';
  if (P.mats) for (const k of ['scrap', 'chip']) if (!Number.isFinite(P.mats[k])) P.mats[k] = 0; // v1.84.3 신화 분해로 NaN 이 된 재료 복구
  if (!Number.isFinite(P.credits)) P.credits = 0; // v2.1.83 총기 부품 강화로 NaN 이 된 크레딧 (저장하면 null)
  return v;
}
function validSave(str) { try { const s = typeof str === 'string' ? JSON.parse(str) : str; return !!(s && (!SEASON2 || s.season === SEASON) /* v1.98.22 새 시즌엔 옛 세이브(코드 · 옛 주소에서 옮긴 것 포함) 안 받음 */ && s.p && typeof s.p === 'object' && s.p.name !== undefined && Array.isArray(s.p.inventory) && s.p.equip && typeof s.p.equip === 'object' && !Array.isArray(s.p.equip) && s.p.stats && typeof s.p.stats === 'object'); } catch (e) { return false; } }
// v1.51 실제 총 이름 → 가상 이름 (예전 세이브의 장비 이름도 바꿈)
const LEGACY_NAMES = [['M1911 권총', 'P-45 권총'], ['MP5 기관단총', 'SP-9 기관단총'], ['M870 산탄총', 'R-12 산탄총'], ['K2 돌격소총', 'KR-49 돌격소총'], ['K14 저격소총', 'SR-49 저격소총'], ['K3 기관총', 'LM-49 기관총']];
function renameLegacy(str) { for (const [a, b] of LEGACY_NAMES) str = str.split(a).join(b); return str; }
// v1.55 쇠파이프 → 소방 도끼 · 저격소총 → 돌격소총 (그림이 있는 무기만) · 피해는 기본치 비율로 · 저격탄은 크레딧으로 — 불러올 때 바로 (다른 코드가 없는 무기를 보기 전에)
function migrateRoster(P) {
  if (!P || !P.inventory) return P;
  const MAP = { pipe: ['axe', 25], sniper: ['rifle', 140] }, graves = Object.values(P.graves || {}).flatMap(g => g.items || []), comp = Object.values(P.compData || {}).map(c => c.gun);
  for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves, ...comp]) {
    const m = it && it.kind === 'weapon' && MAP[it.key]; if (!m) continue;
    it.dmg = Math.round(it.dmg * WEAPONS[m[0]].dmg / m[1] * 10) / 10; it.key = m[0];
    it.name = it.unique && UNIQUES[it.unique] ? UNIQUES[it.unique].name : (it.rarity > 0 ? RARITIES[it.rarity].name + ' ' : '') + WEAPONS[m[0]].name;
    if (!WEAPONS[m[0]].melee) it.loaded = Math.min(it.loaded || 0, WEAPONS[m[0]].mag); else delete it.loaded;
  }
  if (!P.axeNerf) { P.axeNerf = true; for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves, ...comp]) if (it && it.kind === 'weapon' && it.key === 'axe') it.dmg = Math.round(it.dmg * 42 / 55 * 10) / 10; } // v1.72 이미 가진 도끼도 같은 비율로
  if (P.ammo && P.ammo.sniper) { P.credits += Math.round(P.ammo.sniper / 15 * 50); delete P.ammo.sniper; }
  if (P.codex && P.codex.items) { delete P.codex.items.pipe; delete P.codex.items.sniper; }
  return P;
}
function loadSave(n = SAVE_SLOT) {
  try {
    const s = localStorage.getItem(slotKey(n));
    if (s && validSave(s)) { const v = sanitizeSave(JSON.parse(renameLegacy(s))); migrateRoster(v.p); return v; }
    const b = localStorage.getItem(slotKey(n) + '-bak'); // v1.49 깨진 저장 → 백업으로 · v1.84.1 본 저장이 아예 없어도 백업 확인
    if (b && validSave(b)) { const v = sanitizeSave(JSON.parse(renameLegacy(b))); migrateRoster(v.p); v.fromBak = true; return v; }
    return null;
  } catch (e) { return null; }
}

// ---------------- 시작 ----------------
// 캠프 NPC (v1.3: 작전 장교 = 출격 지도, 창고 관리인 = 창고)
function setupCampNpcs() {
  const c = World.campCenter();
  G.npcs = [
    { id: 'merchant', name: '박 사장', x: c.x - 120, y: c.y - 70, color: '#c9a227' },
    { id: 'captain', name: '한 대장', x: c.x + 120, y: c.y - 70, color: '#4f7fbf' },
    { id: 'medic', name: '의무관 서진', x: c.x, y: c.y + 110, color: '#e8e8e8' },
    { id: 'mechanic', name: '고물상 최씨', x: c.x - 170, y: c.y + 150, color: '#888' },
    { id: 'deploy', name: '윤 중위', x: c.x + 150, y: c.y + 70, color: '#6a8a5a' },
    { id: 'stash', name: '정 반장', x: c.x, y: c.y - 140, color: '#8a6a4a' },
  ];
}
function startGame(save, name) {
  World.generate('camp'); // v1.3: 항상 캠프(거점)에서 시작
  setupCampNpcs();
  if (save) {
    G.player = Object.assign(newPlayer(save.p.name), save.p);
    nextItemId = save.nextItemId || 1000;
    // v0.1 → v0.2: 아이템에 옵션 필드 추가 (기존 장비는 옵션 없음으로 유지)
    for (const k of Object.keys(G.player.equip)) normalizeItem(G.player.equip[k]);
    G.player.inventory.forEach(normalizeItem);
    G.player.pity = G.player.pity || 0;
    G.player.respecs = G.player.respecs || 0;
    G.player.found = G.player.found || [];
    G.player.mats = G.player.mats || { scrap: 0, chip: 0 }; // v0.12 재료
    G.player.quest = Story.migrate(G.player.quest); // v0.7: 단일 임무 → 챕터
    Bag.normalize(); // v1.87 가방 칸 격자: 자리 잡기 (옛 세이브는 못 들어가는 것을 창고로)
    { // v1.98 탄약 · 소모품 최대치: 넘치는 건 반값에 크레딧으로 (옛 세이브 — 구급상자 188개 · 기관총탄 9천 발 같은)
      const P0 = G.player; let cr = 0; const out = [];
      for (const t of Object.keys(AMMO)) { const cap = ammoCap(P0, t), n = (P0.ammo[t] || 0) - cap; if (n > 0) { P0.ammo[t] = cap; cr += Math.round(n * AMMO[t].price / AMMO[t].pack * 0.5); out.push(`${AMMO[t].name} ${fmt(n)}발`); } }
      for (const it of P0.inventory) if (it.kind === 'cons' && it.count > consCap(it.key)) { const n = it.count - consCap(it.key); it.count -= n; cr += Math.round(n * (CONSUMABLES[it.key].price || 20) * 0.3); out.push(`${CONSUMABLES[it.key].name} ${n}개`); }
      if (out.length) { P0.credits += cr; setTimeout(() => UI.toast('최대 소지량이 생겼다', `넘친 ${out.join(' · ')} → ₵${fmt(cr)}`), 2500); log(`v1.98 탄약 · 소모품 최대 소지량: 넘친 ${josa(out.join(', '), '을를')} ₵${fmt(cr)}에 정리했다.`, '#ffd76a'); }
    }
    if (!('helmet' in G.player.equip)) G.player.equip.helmet = null; // v0.6.2 헬멧 칸
    for (const k of ['w1', 'w2']) { const w = G.player.equip[k]; if (w && !WEAPONS[w.key].melee) w.loaded = Math.min(w.loaded || 0, magSize(w)); }
    G.bossT = save.bossT || 0;
    G.player.dead = false;
    if (G.player.hp <= 0) G.player.hp = PlayerStats.maxHp(G.player);
    Object.assign(G.player, World.campCenter()); G.player.mapV = 4; // v1.3: 불러오면 항상 캠프
    G.player.stash = G.player.stash || [];
    if (G.player.raid) { // 출격 중에 껐다면: 주운 것은 확정하고 캠프로 (브라우저가 꺼져도 잃지 않게)
      for (const it of Raid.allItems()) delete it.raid;
      G.player.raid = null; log('지난 출격에서 무사히 돌아왔다. 가져온 물건은 확정되었다.', '#8cf');
    }
    log(`${G.player.name} 복귀. 오늘도 살아서 돌아오자.`, '#e0b23a');
    if (save.fromBak) { log('마지막 저장이 깨져서 직전 백업(최대 2분 전)으로 불러왔다.', '#ffd76a'); saveGame(); } // v1.49
  } else {
    G.player = newPlayer(name || '생존자');
    G.player.hp = PlayerStats.maxHp(G.player);
    G.player.tips = ['deploy', 'extract']; G.player.hints = []; // v1.45 같은 말은 키 그림 · 첫 출격 카드가 대신함
    log('2049년. 시청역 캠프, 06시 기상.', '#e0b23a');
    G.autoStory = true; // v0.16: 1장을 바로 시작 (캠프 대화 없이)
    G.welcome = true; // v1.15 첫 플레이 안내
  }
  G.enemies = []; G.bullets = []; G.drops = []; G.particles = []; G.texts = []; G.effects = []; G.decals = []; G.grenades = []; G.fires = []; G.mines = []; G.turrets = []; G.corpses = []; Skill3.reset(); Juice.reset();
  G.boss = null; G.elite = null; G.strikes = []; G.pools = []; G.assault = null; G.fieldBoss = null; G.echoBoss = null; G.fbT = 150; G.inside = null;
  G.player.assaults = G.player.assaults || {}; // v0.9 어설트 기록
  G.exits = []; G.extractT = 0;
  const P = G.player; P.stam = 100; // v1.8.1 근접 무기 공속↓·피해↑: 이미 가진 근접 무기도 같은 비율로 피해 보정 (초당 피해 유지)
    { const R = { pipe: 25 / 18, axe: 55 / 44, katana: 79 / 60 };
      for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || [])]) if (it && it.kind === 'weapon' && R[it.key] && !it.v181) { it.dmg = Math.round(it.dmg * R[it.key] * 10) / 10; it.v181 = true; } }
    { const R = { smg: 12 / 9, rifle: 22 / 17 }; // v1.40.2 기관단총·소총 연사 ↓ · 한 발 피해 ↑: 가진 무기도 같은 비율로 (시체 가방 포함)
      const graves = Object.values(P.graves || {}).flatMap(g => g.items || []);
      for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves]) if (it && it.kind === 'weapon' && R[it.key] && !it.v1402) { it.dmg = Math.round(it.dmg * R[it.key] * 10) / 10; it.v1402 = true; } }
    { const R = { pistol: 18 / 14, sniper: 140 / 120, katana: 62 / 79 }; // v1.27 총기 밸런스: 가진 무기도 같은 비율로 (시체 가방 포함)
      const graves = Object.values(P.graves || {}).flatMap(g => g.items || []);
      for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves]) if (it && it.kind === 'weapon' && !it.v127) { if (R[it.key]) it.dmg = Math.round(it.dmg * R[it.key] * 10) / 10; it.v127 = true; } }
    { const R = { pistol: 24 / 18, smg: 14 / 12, shotgun: 16 / 10 }; // v1.98.10 무기 역할 나누기: 가진 무기도 같은 비율로 (시체 가방 포함)
      const graves = Object.values(P.graves || {}).flatMap(g => g.items || []);
      for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves]) if (it && it.kind === 'weapon' && !it.v19810) { if (R[it.key]) it.dmg = Math.round(it.dmg * R[it.key] * 10) / 10; it.v19810 = true; } }
    { const graves = Object.values(P.graves || {}).flatMap(g => g.items || []); // v1.98.21 v2.0 이 열리면 외골격이 Lv60 단계가 됨 → 그 전에 얻은 외골격 · 외골격 헬멧은 원래 요구 레벨(Lv16) 그대로 (방어력은 아이템에 저장돼 그대로)
      for (const it of [...P.inventory, ...Object.values(P.equip), ...(P.stash || []), ...graves]) if (V2_OPEN && it && (it.kind === 'armor' || it.kind === 'helmet') && !it.v2t) { if (it.key === 'exo' || it.key === 'exoHelm') it.reqLv = 16; it.v2t = true; } }
    P.graves = P.graves || {}; G.search = null; G.grave = null; P.tips = P.tips || []; P.playTime = P.playTime || 0; P.deaths = P.deaths || 0; P.bestCombo = P.bestCombo || 0; // v1.0 기록
    P.contract = null; P.cboard = null; // v1.47.1 출격 계약 게시판 삭제 (받아 둔 계약도 정리)
    mythTestGrant(P); // v1.61.2 시험 모드: Lv26 + 신화 3종
    Tut.init(P); // v1.54
    for (const k of ['lastAtk', 'lastShot', 'lastRoll', 'lastHurt', 'mLast', 'rollAtk', 'aimPtT', 'medCd']) P[k] = -9;
    for (const k of ['gadgetCd', 'aegisCd', 'survCd', 'thornCd', 'bsT', 'vigilT']) P[k] = 0; // v1.96.3 이것도 옛 시계 기준으로 저장돼 있어서, 다시 켜면 벨트 투척물 · 자극제 · 방탄판이 한참 안 써지던 것 (테스터: 갑자기 방탄판 · 자극제 사용 안 됨) // v1.57 시각 기록은 새 시계(G.time=0) 기준으로 — 예전 시각이 남아 이어하기 직후 몸이 안 보이던 것
    if (!P.hints) P.hints = P.level > 2 || (P.rec && P.rec.extracts) || P.deaths ? HINTS.map(h => h.id).concat('rules') : []; // v1.45 키 그림 안내 (이미 해 본 사람은 건너뜀)
  Bounty.refresh(); // v0.14 일일 의뢰
  Weekly.refresh(); // v1.15 주간 도전
  Journal.ensure(P); setTimeout(() => Journal.badge(), 0); // v1.70 도감 새 칸 점
  if (save && !save.p.skills) { // v1.16 이전 세이브: 지금 레벨로 쓰던 스킬·고른 갈래는 그대로 배운 것으로
    P.skills = {}; P.smodOwned = {};
    for (const s of SKILLS) if (P.level >= s.lvl) P.skills[s.id] = true;
    for (const [k, v] of Object.entries(P.skillMods || {})) if (v) P.smodOwned[k + '_' + v] = true;
  }
  P.smodOwned = P.smodOwned || {}; P.stree = P.stree || {}; P.passive = P.passive || {}; // v1.22 스킬 트리 · v1.23 패시브
  if (save && !save.p.skillsV120) { // v1.20 기존 세이브도 스킬은 돈 주고 배우기: 배운 스킬·갈래를 초기화하고 그 값을 크레딧으로 돌려줌 (손해 없음)
    let refund = 0;
    for (const s of SKILLS) { if (P.skills[s.id]) refund += s.price || 0; for (const k of ['a', 'b']) if (P.smodOwned[s.id + '_' + k]) refund += s.modPrice || 0; }
    P.skills = {}; P.smodOwned = {}; P.skillMods = {}; P.skillsV120 = true;
    if (refund) { P.credits += refund; G.skillRefund = refund; }
  }
  if (save && !save.p.passiveV2) { // v2.1.43 패시브 단련은 포인트제(레벨 5마다 1점): 포인트보다 많이 산 세이브는 산 값을 전부 돌려받고 다시 고르게 함 (손해 없음)
    P.passiveV2 = true;
    const own = Object.keys(P.passive).filter(k => P.passive[k]);
    if (own.length > passivePoints(P)) {
      let refund = 0; for (const b of Object.keys(PASSIVES)) for (const n of PASSIVES[b]) if (P.passive[n.id]) refund += n.price;
      P.passive = {}; P.credits += refund; G.passiveRefund = refund;
    }
  } else if (!save) P.passiveV2 = true;
  if (save && !save.p.hotbar) { // v1.24 기존 세이브: 쓰던 칸(배운 스킬 + 구급상자 + 투척 + 보조)이 다 들어가는 벨트를 채워 줌
    const acts = SKILLS.map((s, i) => P.skills[s.id] ? 'sk' + i : null).filter(Boolean).concat(['med', 'throw', 'util']);
    P.hotbar = acts.concat(Array(HOT_MAX).fill(null)).slice(0, HOT_MAX);
    if (!P.equip.belt) P.equip.belt = makeBelt(Math.min(3, Math.ceil(acts.length / 2) - 1));
  }
  if (!('belt' in P.equip)) P.equip.belt = null;
  if (!P.equip.bag) P.equip.bag = makeBag(0);
  if (P.tester || (P.name === '테스터' && SAVE_SLOT === 3)) { P.tester = true; P.mats = P.mats || {}; for (const k of Object.keys(MATS)) P.mats[k] = Math.max(P.mats[k] || 0, 999); P.medals = Math.max(P.medals || 0, 999); P.credits = Math.max(P.credits || 0, 999999); } // v2.1.69 테스트 계정: 불러올 때마다 재료 · 훈장 · 크레딧을 채움 // v2.1.50 가방은 장비 (기존 세이브는 천가방 = 예전과 같은 40칸)
  if (save && !save.p.hb150) { // v1.50 옛 벨트(스킬) → 스킬 퀵바 · 벨트는 가진 소모품으로 채움
    P.skillbar = (P.hotbar || []).filter(a => a && a.startsWith('sk')).concat([null, null, null, null]).slice(0, 4);
    const own = BELT_ITEMS.filter(k => k !== 'ammo' && P.inventory.some(i => i && i.kind === 'cons' && i.key === k));
    P.hotbar = (own.includes('medkit') ? own : ['medkit'].concat(own)).concat(Array(HOT_MAX).fill(null)).slice(0, HOT_MAX); P.hb150 = true;
  }
  P.skillbar = P.skillbar || [null, null, null, null];
  P.srank = P.srank || {};
  if (save && !save.p.ammo) { // v1.33 탄약 4종: 예전 예비 탄약은 기관총탄으로, 나머지는 시작 양
    const r = save.p.reserve ?? 150; P.ammo = Object.fromEntries(Object.entries(AMMO).map(([k, a]) => [k, k === 'auto' ? Math.max(a.start, r) : a.start])); delete P.reserve;
  }
  if (save && !save.p.spV126) { // v1.25·1.26 기존 세이브: 배운 것은 그대로(등급 1), 지금까지 받았을 SP(시작 1 + 레벨 업 + 장 완료)에서 쓴 만큼 빼고 남은 SP를 줌
    P.sp = Math.max(0, 1 + (P.level - 1) + (P.quest.ch || 0) - spSpent(P)); P.spV125 = P.spV126 = true;
  }

  G.running = true;
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');
  UI.buildHotbar();
  UI.refreshAll();
  G.welcome = false; // v1.45 첫 안내 창 대신 그 순간의 키 그림 (FirstRun)
  { const NEWS = V2_READY ? NEWS_V2 : NEWS_V1; let seen = null; try { seen = localStorage.getItem('seoul2049-news'); } catch (e) { /* 막힘 */ } // v1.98.16 업데이트 소식 (돌아온 사람만 · 버전마다 한 번)
    if (save && seen !== NEWS.ver) setTimeout(() => { if (!G.running) return; UI.dialog(NEWS.title, `<ul class="news">${NEWS.items.map(t => `<li>${t}</li>`).join('')}</ul><div class="muted" style="font-size:11px">${GAME_VERSION} · 자세한 내용은 커뮤니티 공지</div>`, [['확인', () => UI.close('dialog')]]); $('panel-dialog').classList.add('newsdlg'); }, 1200);
    try { localStorage.setItem('seoul2049-news', NEWS.ver); } catch (e) { /* 막힘 */ } }
  if (DEMO_NOTICE && !DEMO && save && !window.desktop) { let seen = null; try { seen = localStorage.getItem('seoul2049-demo'); localStorage.setItem('seoul2049-demo', DEMO_NOTICE); } catch (e) { /* 막힘 */ } // v2.1.151 체험판으로 바뀌기 전 알림 (한 번)
    if (seen !== DEMO_NOTICE) setTimeout(() => { if (G.running && !UI.anyOpen()) UI.dialog('웹판 안내', `<b class="c-accent">${DEMO_NOTICE}</b>부터 웹판은 체험판이 된다. 명동과 종로는 계속 무료다.<br><span class="muted">지금 저장은 지워지지 않는다. 설정의 세이브 코드로 정식판에 옮길 수 있다.</span>`, [['확인', () => UI.close('dialog')]]); }, 2500); }
  if (G.passiveRefund) { const r = G.passiveRefund; G.passiveRefund = 0; setTimeout(() => UI.toast('패시브 단련은 이제 포인트제', `산 값 ₵${fmt(r)}을 돌려받았다. 레벨 5마다 1점씩, 다시 골라 보자. (K · 패시브 트리)`), 4500); }
  if (G.skillRefund) { const r = G.skillRefund; G.skillRefund = 0; setTimeout(() => { UI.toast('스킬은 이제 배워서 쓴다', `배웠던 스킬 값 ₵${fmt(r)}을 돌려받았다. (박 사장 「스킬 교범」)`); log(`${ICON('tip')} 스킬은 이제 상인에게 배워야 쓴다. 예전에 낸 스킬 · 갈래 값 ₵${fmt(r)}은 돌려받았다.`, '#7fd'); }, 1200); }
  if (G.autoStory) { G.autoStory = false; StoryCard.prologue(() => Story.start(G.player, true)); } // v2.1.66 프롤로그 뒤 1장
  saveGame();
}

// ---------------- 플레이어 행동 ----------------
// 회피 (v1.33, 예전 회피): 0.42초 무적, 빠르게 미끄러지다 감속. 이동 중이면 그 방향, 아니면 조준 방향
// 재사용 5초 — 위급할 때만 (예전: 스태미나 50 · 연속 2번). 기력 절약 효과들은 재사용 감소로 바뀜
const ROLL = { dur: 0.3, speed: 470, /* v1.50.5 처음 버전 회피처럼 짧고 빠르게 (0.42·400 → 0.3·470) */ cd: 5, minCd: 2, regen: 40 };
function rollCdMax(p) { return Math.max(ROLL.minCd, ROLL.cd * (parched(p) ? 1.3 : 1) /* v2.1.23 목마름 0 */ * (meal(p, 'choco') ? 0.8 : 1) /* v2.1.24 초코바 */ * (perk('ghost') ? 0.6 : 1) * (branchOn('tac') ? 0.8 : 1) * (perk('runner') ? 0.85 : 1) * (pas('t2') ? 0.9 : 1) * (1 - gearBonus(p, 'rollStam'))); }
// v1.8.1 총구 위치: 총을 든 몸 그림이면 그림 속 총구(옆으로 · 어깨 높이)에서 쏘고, 조준점(커서)을 향해 날아감
// 총알은 높이 22에서 그려지므로, 화면상 총구 위치에 맞는 바닥 좌표를 역산
function gunMuzzle(p, w) {
  const def = { x: p.x + Math.cos(p.aim) * 22, y: p.y + Math.sin(p.aim) * 22, a: p.aim };
  const grp = ART.weaponGroup[w.key]; let m = ART.muzzle && ART.muzzle[grp];
  if (!m || typeof Sprites === 'undefined') return def;
  { const hk = typeof heldBody === 'function' ? heldBody(p, w, true) : null; if (hk && ART.muzzleOf && ART.muzzleOf[hk]) m = ART.muzzleOf[hk]; } // v2.1.110 그림마다 측정한 총구
  const base = p.equip.armor && Sprites.get('player_' + p.equip.armor.key) ? 'player_' + p.equip.armor.key : 'player';
  if (!Sprites.get(base + '_' + grp) || p.backBody || (grp !== 'blade' && grp !== 'heavy' && Sprites.get(base + '_back') && (p.backBody = upAim(p)))) return def; // v2.1.27 쏘는 순간 위를 겨누면 그 프레임부터 등 모습 // 총을 든 몸 그림이 없거나 등 모습으로 위를 겨누면 예전 방식
  const H = (ART.height.player || 44) * (ART.charScale || 1), f = p.faceX || (Iso.dir(p.aim).x < 0 ? -1 : 1); // v1.50.6 몸과 같은 좌우 // v1.21 실제 스케일
  const dsx = f * H * m[0], dsy = -H * m[1] + 22 * ISO_K, ix = dsx / ISO_K, iy = dsy / ISO_K;
  const x = p.x + (ix + 2 * iy) / 2, y = p.y + (2 * iy - ix) / 2;
  if (World.solidAt(x, y)) return def; // 벽에 붙어 있으면 몸 앞에서
  const R = p.aimPt && G.time - (p.aimPtT || -9) < 0.5 ? clamp(dist(p, p.aimPt), 160, 700) : 320; // 조준점 (터치는 앞쪽 320)
  const tx = p.x + Math.cos(p.aim) * R, ty = p.y + Math.sin(p.aim) * R;
  return { x, y, a: Math.atan2(ty - y, tx - x) };
}

function dodge() {
  const p = G.player;
  if (p.dead || p.rollT > 0) return;
  if ((p.rollCd || 0) > 0) { if (G.time - (p.stamWarn || 0) > 0.6) { p.stamWarn = G.time; floatText(p.x, p.y - 30, `회피 ${p.rollCd.toFixed(1)}초`, '#7ab8ff', 12); } return; }
  let a = p.aim;
  const m = moveInput();
  if (m) a = Math.atan2(m.wy, m.wx);
  p.rollT = ROLL.dur; p.rollCd = p.rollCdMax = rollCdMax(p); p.rollA = a; p.lastRoll = G.time;
  SFX.play('dodge'); burst(p.x, p.y, '#8a8070', 8, 90, 0.35, 3);
}
// v2.0.24 쿼터뷰라 화면 위아래 이동은 같은 속도여도 가로의 절반으로 보임 (2:1) → 위아래 성분만큼 속도 ×최대 1.5 (화면 위아래 속도가 가로의 0.75배가 되게)
const VERT_BOOST = 0.5;
function vertMul(wx, wy) { const l = Math.hypot(wx, wy) || 1, dx = wx / l, dy = wy / l, sx = Math.abs(dx - dy) * 0.9, sy = Math.abs(dx + dy) * 0.45; return 1 + VERT_BOOST * sy / (Math.hypot(sx, sy) || 1); }
// 현재 이동 입력 (월드 방향, 정규화 안 됨). 없으면 null
function moveInput() {
  let mx = 0, my = 0, amt = 1;
  if (input.keys[keyOf('up')] || input.keys['arrowup']) my -= 1; // v1.37 바꾼 키
  if (input.keys[keyOf('down')] || input.keys['arrowdown']) my += 1;
  if (input.keys[keyOf('left')] || input.keys['arrowleft']) mx -= 1;
  if (input.keys[keyOf('right')] || input.keys['arrowright']) mx += 1;
  if (Touch.move) { mx = Touch.move.x; my = Touch.move.y; amt = Math.min(1, Touch.move.mag); } // 모바일 왼쪽 조이스틱
  if (Pad.move) { mx = Pad.move.x; my = Pad.move.y; amt = Pad.move.mag; } // v1.91 게임패드 왼쪽 스틱
  if (!mx && !my) return null;
  // 화면 기준 방향 → 월드 방향 (쿼터뷰)
  return { wx: (mx + 2 * my) / 2, wy: (2 * my - mx) / 2, amt };
}

function swapWeapon() {
  const p = G.player, other = p.active === 'w1' ? 'w2' : 'w1';
  if (!p.equip[other]) { log('바꿔 들 무기가 없다.', '#aaa'); return; }
  p.active = other; p.reloadT = 0; p.atkT = Math.max(p.atkT, WEAPONS[p.equip[other].key].quickDraw ? 0.03 : 0.2); // v1.9 권총은 즉시 뽑음
  p.mStep = 0; p.mLast = -9; // 근접 콤보 초기화
  log(`무기 교체: ${itemName(p.equip[other])}`, '#aaa');
  UI.refreshInventory();
}

// v1.33 주운 탄약 종류: 장착한 총의 탄 위주 (가끔 다른 탄 — 나중에 쓸 총용)
function ammoPick(p) { const own = gunAmmoTypes(p), all = Object.keys(AMMO); return own.length && Math.random() < 0.75 ? own[Math.floor(Math.random() * own.length)] : all[Math.floor(Math.random() * all.length)]; }
function startReload() {
  const p = G.player, w = curWeapon();
  if (!w) return;
  const b = WEAPONS[w.key];
  if (!b.melee && p.reloadT > 0) { // v1.65 액티브 재장전: 장전 중 한 번 더 누르면 — 금색 칸이면 즉시 끝 + 이 탄창 피해 +20% · 빗나가면 0.6초 더 걸림 (한 번만)
    if (p.arTried) return; p.arTried = true;
    const k = 1 - p.reloadT / p.reloadMax;
    if (k >= AR_WIN[0] && k <= AR_WIN[1]) { p.reloadT = 0; finishReload(); w.arBoost = true; floatText(p.x, p.y - 40, '완벽 장전! 피해 +20%', '#ffd76a', 15); SFX.play('item', 1.4); G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.4, color: '#ffd76a', r: 46 }); }
    else { p.reloadT += 0.6; p.reloadMax += 0.6; floatText(p.x, p.y - 40, '삐끗!', '#ff8a6a', 13); SFX.play('empty'); }
    return;
  }
  if (b.melee || p.reloadT > 0 || w.loaded >= magSize(w)) return;
  w.arBoost = false; p.arTried = false;
  if (!p.arTold && G.player.raid) { p.arTold = true; log(`[${IS_TOUCH ? '장전' : keyLabel(keyOf('reload'))}] 금색 칸에서 한 번 더: 완벽 장전 (이 탄창 피해 +20%)`, '#ffd76a'); /* v2.1.93 긴 설명 → 키캡 한 줄 */ } // v1.65
  if ((p.ammo[b.ammo] || 0) <= 0 && !b.infinite) {
    if (G.noAmmoT <= 0) { log(`${ICON('ammo_' + b.ammo)} ${AMMO[b.ammo].name}이 떨어졌다! Q로 다른 무기를 들거나, 탄은 윤 중위한테서 사자.`, '#f88'); G.noAmmoT = 2; SFX.play('empty'); }
    return;
  }
  p.reloadT = p.reloadMax = b.reload * PlayerStats.reloadMul(p) * attMul(w, 'reload'); // v1.50 탄창 부품
  SFX.reload(wbase(w.key), p.reloadMax); // v1.35 무기별 장전 소리
}

const BLOOM = { smg: 2.0, rifle: 1.5, lmg: 0.9, pistol: 0.4 }; // v2.0.55 연사 퍼짐: 최대치에서 기본 퍼짐의 몇 배가 더해지나
const AR_WIN = [0.42, 0.62]; // v1.65 액티브 재장전 금색 칸 (장전 진행 비율)
function finishReload() {
  const p = G.player, w = curWeapon();
  if (!w || WEAPONS[w.key].melee) return;
  const need = magSize(w) - w.loaded;
  if (WEAPONS[w.key].infinite) { w.loaded += need; return; } // 권총: 예비 탄약 소모 없음
  const t = WEAPONS[w.key].ammo, take = Math.min(need, p.ammo[t] || 0);
  w.loaded += take; p.ammo[t] -= take;
}

// v1.9 기관총 예열: 연사할수록 최대 25% 빨라짐 (0.4초 쉬면 식기 시작)
function gunRateMul(p, w) { return wbase(w.key) === 'lmg' ? 1 - 0.25 * (p.heat || 0) : 1; }

// v1.50 근접 무기 한 번에 때리는 적 수: 무기 기본 + 등급 (희귀·영웅 +1 · 전설 +2) · 3타 마무리 +1
const MELEE_TARGETS = { pipe: 2, axe: 2, machete: 2, crowbar: 2, katana: 3 }; // v1.72 도끼 3 → 2 (마무리 회전 베기는 +1)
function meleeTargets(w, fin) { return (MELEE_TARGETS[w.key] || 2) + [0, 0, 1, 1, 2, 2][w.rarity || 0] + (fin ? 1 : 0); }
function playerDamageMul(melee) {
  const p = G.player;
  let m = (melee ? PlayerStats.meleeMul(p) : PlayerStats.gunMul(p)) * (p.buffs.adren > 0 ? 1 + SkillCalc.adrenDmg(p) : 1) * (!melee && p.buffs.rapid > 0 ? 1.2 : 1); // v1.50.7 집중 사격: 연사 대신 피해 일부
  // v1.11 특성
  if (perk('rollStrike') && G.time - ((p.lastRoll || -9) + ROLL.dur) < 1.5) m *= 1.3;
  if (!melee && perk('steadyAim') && G.time - (p.lastHurt || -9) > 2) m *= 1.15;
  if (perk('lastStand') && p.hp < PlayerStats.maxHp(p) * 0.35) m *= 1.25;
  if (perk('reaper') && G.time < (p.reapT || 0)) m *= 1 + 0.05 * (p.reapN || 0); // v2.x 사신의 연쇄
  if (pas('a5')) m *= 1.05; if (branchOn('atk')) m *= 1.08; // v1.23 패시브 트리
  if (!melee) { const cw = curWeapon(); if (cw && cw.arBoost) m *= 1.2; } // v1.65 완벽 장전한 탄창
  if (p.buffs.perfect > 0) m *= 1.3; // v1.65 완벽 회피 뒤 3초
  if (starving(p)) m *= 0.9; // v2.1.23 허기 0
  if (melee && meal(p, 'hotbar')) m *= 1.15; // v2.1.24 핫바
  return m * Camp.dmgMul() * (1 + (p.jb ? p.jb.dmg : 0)); // v1.13 사격장 · v1.98.22 업적 영구 보너스
}

function playerAttack() {
  const p = G.player, w = curWeapon();
  if (!w || p.atkT > 0 || p.reloadT > 0) return;
  const b = WEAPONS[w.key];
  if (!b.melee) p.atkT = Math.max(MIN_FIRE, b.rate * PlayerStats.rateMul(p) * gunRateMul(p, w)); // v1.50.7 아무리 빨라도 초당 16발
  p.lastAtk = G.time; // 공격 애니메이션용
  SFX.play(b.melee ? 'swing_' + wbase(w.key) : { smg: 'smg', rifle: 'rifle', lmg: 'lmg', shotgun: 'shotgun', sniper: 'sniper' }[wbase(w.key)] || 'pistol', b.snd ? b.snd.k : 1, 0, b.snd ? b.snd.rate : 1);
  const critMul = PlayerStats.critMul(p, w); let cc = PlayerStats.crit(p, w);
  if (b.melee) {
    // v1.9 근접 3타 콤보: 1·2타는 빠르게, 3타는 무기별 마무리 (쇠파이프 강타 · 도끼 회전 베기 · 칼 찌르기)
    // 회피 직후 0.35초 안의 공격은 바로 마무리 일격 (회피 베기)
    const rolled = G.time - ((p.lastRoll || -9) + ROLL.dur) < 0.35 && (p.lastRoll || -9) > (p.rollAtk || -9);
    p.mStep = rolled ? 2 : G.time - (p.mLast || -9) < b.rate * 1.6 + 0.35 ? ((p.mStep || 0) + 1) % 3 : 0;
    p.mLast = G.time;
    if (rolled) p.rollAtk = p.lastRoll;
    const fin = p.mStep === 2, M = fin ? MELEE_FINISH[w.key] : MELEE_COMBO;
    p.atkT = b.rate * M.rate * PlayerStats.rateMul(p);
    const reach = meleeReach(w), range = reach.range * M.range * (fin && w.unique === 'goliath' ? 1.4 : 1), arc = M.arc ? M.arc : reach.arc * (M.arcMul || 1);
    p.swingT = p.swingMax = fin ? 0.26 : 0.18; p.swingArc = arc; p.swingRange = range; p.swingFin = fin ? w.key : null;
    p.swingDir = p.mStep === 1 ? -1 : 1; // 2타는 반대 방향으로
    World.move(p, Math.cos(p.aim) * M.lunge * (rolled ? 1.5 : 1), Math.sin(p.aim) * M.lunge * (rolled ? 1.5 : 1)); // 휘두르며 전진
    if (fin) { SFX.play('heavy'); if (rolled) floatText(p.x, p.y - 34, '회피 베기!', '#ffd27a', 13); }
    const dmg = weaponDmg(w) * playerDamageMul(true) * M.dmg * (fin && perk('executioner') ? 1.4 : 1) * (fin && w.unique === 'goliath' ? 1.5 : 1) * (p.fangBuff ? 2 : 1);
    if (p.fangBuff) { p.fangBuff = false; floatText(p.x, p.y - 36, '굶주린 송곳니!', '#ff6a5a', 13); } // v1.12 붉은 이빨
    let hits = 0, anyCrit = false;
    const inArc = [];
    for (const e of G.enemies) {
      if (e.hp <= 0) continue;
      const d = dist(p, e);
      if (d > range + e.r) continue;
      const da = Math.abs(((angleTo(p, e) - p.aim + Math.PI * 3) % TAU) - Math.PI);
      if (da > arc / 2 && d > e.r + p.r + 4) continue;
      if (!World.lineOfSight(p, e)) continue; // 벽 너머 타격 방지
      inArc.push([d, e]);
    }
    inArc.sort((a, c) => a[0] - c[0]); // v1.50 가까운 순으로 무기 등급만큼만 (전에는 휘두른 범위의 적 전부)
    for (const [, e] of inArc.slice(0, meleeTargets(w, fin))) {
      const crit = Math.random() < cc + (M.crit || 0);
      anyCrit = anyCrit || crit;
      damageEnemy(e, dmg * (crit ? critMul : 1), crit, angleTo(p, e), { knock: b.knock * M.knock, stagger: b.stagger + M.stagger, w, melee: true, fin });
      vfxAt(wbase(w.key) === 'katana' ? 'mv_blade_hit' : 'mv_axe_hit', e.x, e.y, (fin ? 34 : 24) * (crit ? 1.25 : 1), 0.22, { z: 18, grow: 0.5, rot: rand(0, TAU) }); // v2.1.82 맞은 자리 그림
      hits++;
    }
    if (fin) G.effects.push({ type: 'slash', x: p.x, y: p.y, a: p.aim, arc, r: range, kind: w.key, t: 0, life: 0.3 });
    if (hits) {
      G.shake = Math.max(G.shake, (3 + b.knock * 0.12) * (fin ? 1.8 : 1));
      hitstop((anyCrit ? 0.075 : 0.04 + Math.min(0.03, b.stagger * 0.04)) + (fin ? 0.045 : 0));
      if (fin) SFX.play(w.key === 'katana' ? 'crit' : 'metal', 1);
    }
    return;
  }
  if (w.loaded <= 0) { p.atkT = 0; startReload(); return; }
  // 총소리 (v0.16): 근처의 배회하던 적이 소리를 듣고 몰려옴 (근접 무기는 조용함)
  if (G.time - (G.noiseT || -9) > 0.5) {
    G.noiseT = G.time;
    const ln = (wbase(w.key) === 'sniper' ? 750 : 550) * attMul(w, 'noise'); // v1.50 소음기
    for (const e of G.enemies) {
      if (e.asleep) { if (dist(e, p) < ln * 0.7) wakeGuards(e); continue; } // v2.1.144
      if (e.state === 'chase' || e.hp <= 0 || e.minion || dist(e, p) > ln) continue;
      const nd = Nav.dist && Nav.dist[Math.floor(e.y / TILE) * World.W + Math.floor(e.x / TILE)];
      if (e.def.flying || nd >= 0) { e.state = 'chase'; e.heard = true; }
    }
  }
  if (perk('lastRounds') && w.loaded <= magSize(w) * 0.25) cc += 0.25; // v1.11 마지막 탄
  if (!(w.legend === 'thrift' && Math.random() < 0.35) && !(p.buffs.rapid > 0 && stree('rapid', 'cap'))) w.loaded--; // v1.11 탄약 보급: 소모 없음 (v1.98.10 궁극)
  const pellets = pelletCount(w), dmg = weaponDmg(w) * playerDamageMul(false) * attMul(w, 'dmg'), rapid = G.time - (p.lastShot || -9) < 0.3; // v1.50 rapid = 연사 중 (보정기·수직 손잡이)
  // v1.9 무기 손맛: 기관총 예열(연사할수록 정확·빨라짐) · 소총 첫 발 정조준(잠깐 쉬었다 쏘면 정확 + 치명타)
  const first = wbase(w.key) === 'rifle' && G.time - (p.lastShot || -9) > 0.35;
  if (wbase(w.key) === 'lmg') p.heat = w.unique === 'titan' ? 1 : Math.min(1, (p.heat || 0) + 0.04); // v1.12 타이탄 심장포: 항상 예열
  const frag = w.unique === 'raven' && (p.ravenN = (p.ravenN || 0) + 1) % 3 === 0; // v1.12 레이븐: 3발째 파편
  p.lastShot = G.time;
  const spread = b.spread * adsSpreadMul(w) * attMul(w, 'spread') * (rapid ? attMul(w, 'autoSpread') : 1) * (1 - gearBonus(p, 'accuracy', w)) * (wbase(w.key) === 'lmg' ? 1 - 0.55 * (p.heat || 0) : 1) * (1 + (p.bloom || 0) * (BLOOM[wbase(w.key)] || 0)) * (first ? (IS_TOUCH && !Pad.on ? 0.15 : 0.15 + 0.85 * (1 - ADS.k)) : 1), pierce = (b.pierce || 0) + gearBonus(p, 'pierce', w) + (w.unique === 'hawk' ? 2 : 0);
  p.bloom = Math.min(1, (p.bloom || 0) + 0.11 * attMul(w, 'autoSpread')); // v2.0.55 연사할수록 벌어짐 (보정기 · 수직 손잡이가 줄여 줌)
  const mz = gunMuzzle(p, w), mx = mz.x, my = mz.y, aim0 = mz.a;
  const life = b.range / b.speed;
  const sid = (G.shotId = (G.shotId || 0) + 1); // v1.40 같은 한 발(산탄 여러 알) 표시
  const trKind = Looks.bulletColor(p, '#ffd27a') !== '#ffd27a' ? null : (w.rarity >= 5 || (WEAPONS[w.key] && WEAPONS[w.key].myth)) ? 'myth' : (w.plus || 0) >= 8 ? ((w.plus || 0) >= 10 ? 'plus10' : 'plus') : null; // v2.1.18 외형으로 궤적 색을 골랐으면 그것 우선
  for (let i = 0; i < pellets; i++) {
    const a = aim0 + rand(-spread, spread);
    const s = b.speed * rand(0.95, 1.05);
    const crit = Math.random() < cc + (first ? 0.1 : 0);
    G.bullets.push({
      x: mx, y: my, vx: Math.cos(a) * s, vy: Math.sin(a) * s, from: 'p', life, maxLife: life, falloff: b.falloff,
      dmg: dmg * (crit ? critMul : 1), crit, pierce, hit: [], w, frag: frag && i === 0, sid, headOf: p.aimHead ? p.aimTarget : null, // v1.66 머리를 겨눈 탄
      x0: mx, y0: my, z1: p.aimTarget ? p.aimZ : BULLET_Z, d1: p.aimTarget ? Math.max(20, Math.hypot(p.aimTarget.x - mx, p.aimTarget.y - my) - p.aimTarget.r) : 1, // v2.1.125 조준점 높이로
      color: crit ? '#ffef7a' : w.legend === 'boom' ? '#ff8a3a' : Looks.bulletColor(p, '#ffd27a'), tr: trKind, /* v2.0.30 외형: 총알 궤적 색 · v2.1.18 +8 이상 · 신화는 전용 예광탄(trKind) */
    });
  }
  p.recoilT = 0.07;
  if (Settings.shake) { const d = Iso.dir(aim0), k = b.pellets || wbase(w.key) === 'sniper' ? 9 : wbase(w.key) === 'lmg' || wbase(w.key) === 'smg' ? 2.2 : wbase(w.key) === 'rifle' ? 3.5 : 4.5; const kk = k * attMul(w, 'kick') * (b.pellets ? clamp(b.rate / 0.7, 0.35, 1) : 1); G.kick = G.kick || { x: 0, y: 0 }; G.kick.x -= d.x * kk; G.kick.y -= d.y * kk; } // v1.28 사격 반동이 화면에도 // v1.40 반동 조금 더 세게
  Juice.shot(p, w, mx, my, aim0); // v1.28 총구 섬광 · 탄피
  { const B = G.bullets[G.bullets.length - 1], F = Juice.flashes[Juice.flashes.length - 1]; if (F && p.aimTarget) { const X = Math.cos(aim0) * B.d1, Y = Math.sin(aim0) * B.d1, dx = X - Y, dy = (X + Y) / 2 - (B.z1 - BULLET_Z), l = Math.hypot(dx, dy) || 1; F.d = { x: dx / l, y: dy / l }; } } // v2.1.125 불꽃도 총알이 가는 쪽으로
  if (wbase(w.key) === 'sniper') { // v1.9 저격: 탄도가 잠깐 남음
    let ex = mx, ey = my; const c = Math.cos(aim0), sn = Math.sin(aim0), B = G.bullets[G.bullets.length - 1];
    for (let d = 0; d < b.range; d += 16) { const nx = mx + c * d, ny = my + sn * d; if (World.solidAt(nx, ny)) break; ex = nx; ey = ny; }
    G.effects.push({ type: 'tracer', x: mx, y: my, x2: ex, y2: ey, mid: p.aimTarget && Math.hypot(ex - mx, ey - my) > B.d1 ? [mx + c * B.d1, my + sn * B.d1] : null, z2: B.z1, t: 0, life: 0.35, color: 'rgba(255,240,200,0.8)', w: 2.5 });
  }
  if (b.pellets || wbase(w.key) === 'sniper') Haptic.pulse(b.pellets && b.rate < 0.4 ? 10 : 22, 0.25); // v1.90 묵직한 총(산탄 · 저격)만 손에 한 번 — 연사 총은 안 떨림
  G.shake = Math.max(G.shake, b.pellets ? 6 * clamp(b.rate / 0.7, 0.35, 1) : wbase(w.key) === 'sniper' ? 7 : wbase(w.key) === 'lmg' ? 2.2 : 1.5); // v1.82.1 연사 산탄(래피드 블래스터)은 흔들림 · 반동을 발사 간격만큼 줄임 (6 → 2.1)
  if (w.loaded === 0) startReload();
}

// v1.52 OX-20 공중폭발 유탄: G (모바일: 유탄 버튼) · v1.62 탄 수 없이 쿨타임 5초 (남은 시간은 총에 붙어 있음: w.glCd)
const glOf = w => w && WEAPONS[w.key] && WEAPONS[w.key].gl;
function glLeft(w) { return glOf(w) && !(w.glCd > 0) ? 1 : 0; } // 1 = 쏠 수 있음
function fireGL() {
  const p = G.player, w = curWeapon(), L = glOf(w);
  if (!L || p.dead || World.map === 'camp') return;
  if (glLeft(w) < 1) { floatText(p.x, p.y - 34, `유탄 ${w.glCd.toFixed(1)}초`, '#aaa', 12); SFX.play('empty'); return; }
  let tx, ty;
  if (IS_TOUCH) { // 조준 방향 ±35° 안의 가장 가까운 적, 없으면 그 방향 300px
    const t = G.enemies.filter(e => e.hp > 0 && dist(e, p) < L.range && Math.abs(angDiff(angleTo(p, e), p.aim)) < 0.6).sort((a, b) => dist(a, p) - dist(b, p))[0];
    if (t) { tx = t.x; ty = t.y; } else { tx = p.x + Math.cos(p.aim) * 300; ty = p.y + Math.sin(p.aim) * 300; }
  } else ({ x: tx, y: ty } = Iso.toWorld(input.mx, input.my));
  const a = Math.atan2(ty - p.y, tx - p.x), d = clamp(Math.hypot(tx - p.x, ty - p.y), 60, L.range);
  w.glCd = L.cd;
  G.grenades.push({ sx: p.x, sy: p.y, x: p.x, y: p.y, tx: p.x + Math.cos(a) * d, ty: p.y + Math.sin(a) * d, t: 0, dur: 0.16 + d / 1500, tdmg: weaponDmg(w) * playerDamageMul(false) * L.mul, tr: L.r });
  p.aim = a; p.lastAtk = G.time; p.recoilT = 0.09; SFX.play('shotgun', 0.7); G.shake = Math.max(G.shake, 5);
  Juice.shot(p, w, gunMuzzle(p, w).x, gunMuzzle(p, w).y, a);
  if (!p.glTold2) { p.glTold2 = true; log(`유탄 발사. ${L.cd}초마다 한 발.`, '#ffd76a'); }
}
function glRecharge(p, dt) { // 들고 있지 않은 총도 쿨타임이 돎
  for (const s of ['w1', 'w2']) { const w = p.equip[s]; if (glOf(w) && w.glCd > 0) w.glCd = Math.max(0, w.glCd - dt); }
}

// 범위 폭발 (수류탄 / 폭발탄 공용)
function explode(x, y, dmg, r, opts = {}) {
  for (const e of G.enemies) {
    const d = Math.hypot(e.x - x, e.y - y);
    if (e.hp > 0 && d < r + e.r && World.lineOfSight({ x, y }, e) && opts.tag) e.tagT = G.time + 3;
    if (e.hp > 0 && d < r + e.r && World.lineOfSight({ x, y }, e)) damageEnemy(e, dmg * (d < r * 0.45 ? 1 : 0.7), false, Math.atan2(e.y - y, e.x - x), { knock: opts.knock || 0, stagger: opts.stagger || 0, noProc: true, blast: true });
  }
  G.effects.push({ type: 'boom', x, y, t: 0, life: 0.45, r });
  if (!opts.small) { G.effects.push({ type: 'smoke', x, y, t: 0, life: 1.2, r }); G.decals.push({ x, y, r: r * 0.42, a: rand(0, TAU), scorch: true }); if (G.decals.length > 150) G.decals.shift(); } // v1.83 연기 · 그을음
  SFX.playAt('boom', x, y, opts.small ? 0.4 : 1, 1400); // v1.35 위치 소리
  for (let i = 0, n = fxRoom(20) ? (opts.small ? 8 : 18) : 6; i < n; i++) { const a = rand(0, TAU), s = rand(60, opts.small ? 160 : 260); G.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, z: rand(6, 18), vz: rand(30, 130), gz: 320, drag: 0.95, t: 0, life: rand(0.25, 0.55), color: pick(['#ffb040', '#ff9a3a', '#ffd25a']), size: rand(0.8, 1.5), k: 'streak' }); } // v2.1.130 네모 불티 → 불꽃 줄
  if (!opts.small) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + rand(-0.4, 0.4); puffAt(x + Math.cos(a) * r * 0.22, y + Math.sin(a) * r * 0.22, '#4a4640', rand(22, 34), 34, 1.1, 0.34, 22); } // v2.1.130 회색 네모 20개 → 퍼지는 연기
  G.shake = Math.max(G.shake, opts.small ? 4 : 12);
}

function useSkill(i) {
  const p = G.player, s = SKILLS[i];
  if (p.level < s.lvl) { log(`${s.name}: Lv${s.lvl}부터 배울 수 있다. (박 사장)`, '#aaa'); return; }
  if (!p.skills[s.id]) { log(`${s.name}: 아직 안 배웠다. 스킬 창(K)에서 배울 수 있다`, '#aaa'); SFX.play('empty'); return; } // v1.16
  if ((p.skillCd[i] || 0) > 0) return;
  SFX.play(s.id === 'heal' ? 'heal' : 'skill');
  const m = smod(s.id); // v1.11 스킬 갈래
  if (s.id === 'rapid') {
    p.buffs.rapid = SkillCalc.rapidDur(p); p.rapidExt = 0; floatText(p.x, p.y - 30, stree('rapid', 'cap') ? '탄약 보급!' : m === 'a' ? '정밀 사격!' : m === 'b' ? '사냥 본능!' : '집중 사격!', '#7fd');
    const w = curWeapon(); if (stree('rapid', 'cap') && w && !WEAPONS[w.key].melee) { w.loaded = magSize(w); p.reloadT = 0; }
  } else if (s.id === 'grenade') {
    const { x: tx, y: ty } = Iso.toWorld(input.mx, input.my);
    const a = Math.atan2(ty - p.y, tx - p.x), d = Math.min(380, Math.hypot(tx - p.x, ty - p.y));
    G.grenades.push({ sx: p.x, sy: p.y, x: p.x, y: p.y, tx: p.x + Math.cos(a) * d, ty: p.y + Math.sin(a) * d, t: 0, dur: 0.55, mod: m, echo: stree('grenade', 'cap') });
  } else if (s.id === 'heal') {
    const mh = PlayerStats.maxHp(p), amt = Math.round(mh * SkillCalc.healPct(p));
    const now = m === 'a' ? Math.round(amt / 2) : amt;
    p.hp = Math.min(mh, p.hp + now);
    if (m === 'a') { p.buffs.regen = 6; p.regenRate = amt / 6; }
    if (m === 'b') { p.buffs.shield = 4; G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.4, color: '#7ab8ff', r: 60 }); }
    floatText(p.x, p.y - 30, '+' + now, '#6f6', 16); burst(p.x, p.y, '#6f6', 16, 80);
    if (stree('heal', 'cap')) { p.invT = Math.max(p.invT || 0, 1.5); floatText(p.x, p.y - 46, '불굴', '#ffe08a', 13); } // v1.22
  } else if (s.id === 'turret') Turrets.place(p); // v1.26 엔지니어
  else if (Skill3.ids.includes(s.id)) Skill3.use(s.id, p, m); // v2.1.65 연막탄 · 전기 덫 · 지원 포격
  else if (s.id === 'adren') {
    if (stree('adren', 'cap')) { // v1.22 전장의 함성
      for (const e of G.enemies) {
        if (e.hp <= 0 || e.nest || Math.hypot(e.x - p.x, e.y - p.y) > 180 + e.r) continue;
        e.stunT = Math.max(e.stunT || 0, e.def.boss || e.fieldBoss || e.labBoss ? 0.4 : 1.5); e.state = 'chase'; Monsters.interrupt(e);
        floatText(e.x, e.y - e.r - 14, '기절', '#fff3a0', 12);
      }
      G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.4, color: '#ff8844', r: 180 }); G.shake = Math.max(G.shake, 6);
    }
    p.buffs.adren = SkillCalc.adrenDur(p); p.adrenExt = 0; floatText(p.x, p.y - 30, m === 'a' ? '광폭!' : m === 'b' ? '진통제!' : '아드레날린!', '#f84'); }
  if (perk('overclock')) p.ocT = G.time + 4; // v2.x 과부하
  p.skillCd[i] = s.cd * SkillCalc.cdMul(s.id) * (perk('warlord') ? 0.75 : 1) * (s.id === 'heal' && perk('fieldMedic') ? 0.7 : 1) * (armorLegend('focus') ? 0.82 : 1);
  (p.skillCdMax = p.skillCdMax || [])[i] = p.skillCd[i]; // v1.22 줄어든 재사용 대기 기준으로 칸 표시
}

function quickMedkit() {
  const it = G.player.inventory.find(i => i && i.key === 'medkit');
  if (!it) { log('구급상자가 없다.', '#aaa'); return; }
  useItem(it);
}

function useItem(it) {
  const p = G.player;
  if (it.key === 'medkit') {
    const mh = PlayerStats.maxHp(p);
    if (p.hp >= mh) { log('체력은 이미 가득이다.', '#aaa'); return; }
    if ((p.medCd || 0) > G.time) { floatText(p.x, p.y - 34, `구급상자 ${Math.ceil(p.medCd - G.time)}초`, '#aaa', 12); SFX.play('empty'); return; } // v1.57 쿨타임
    p.medCd = G.time + MED_CD;
    const amt = Math.round(mh * 0.4 * (perk('fieldMedic') ? 1.5 : 1) * (pas('s4') ? 1.2 : 1) * (1 + gearBonus(p, 'medHeal')) * (Camp.lv('med') >= 2 ? 1.1 : 1)); // v1.98.26 의무실 2단계
    p.hp = Math.min(mh, p.hp + amt);
    floatText(p.x, p.y - 30, '+' + amt, '#6f6', 16);
  } else if (it.key === 'ammo') {
    const [t, n] = giveAmmoUnits(p, 120); if (!n) { log(`${ICON('ammo_' + t)} ${josa(AMMO[t].name, '이가')} 가득 차 있다 (최대 ${ammoCap(p, t)}). 탄약 상자는 그대로 둔다`, '#cc8'); return; } // v2.0.11 가득이면 상자를 쓰지 않음
    log(n ? `${ICON('ammo_' + t)} ${AMMO[t].name} +${n}` : `${ICON('ammo_' + t)} ${josa(AMMO[t].name, '이가')} 가득 차 있다 (최대 ${ammoCap(p, t)})`, '#cc8');
  } else if (CONSUMABLES[it.key].food) { // v2.1.23 먹을거리
    if (!Needs.eat(it.key)) return;
  } else if (CONSUMABLES[it.key].slot) { // v1.14 투척물·보조: 가방에서 누르면 그 칸에 선택
    const slot = CONSUMABLES[it.key].slot; p.gsel = p.gsel || {}; p.gsel[slot] = it.key;
    const on = Hotbar.autoAdd(it.key); log(`${on ? josa(itemName(it), '을를') : itemName(it)}${on ? ` 벨트 ${G.player.hotbar.indexOf(it.key) + 1}번 칸에 올렸다.` : '. 벨트 칸이 가득 (B로 바꾸기)'}`, '#cfe'); // v1.50 벨트 = 소모품
  } else return;
  if (!CONSUMABLES[it.key].food && Math.random() < gearBonus(p, 'gadSave')) { floatText(p.x, p.y - 44, '절약', '#9fe0ff', 12); UI.refreshInventory(); return; } // v1.25 벨트 옵션
  it.count--;
  if (it.count <= 0) removeItem(it);
  UI.refreshInventory();
}

function addItem(it) {
  const inv = G.player.inventory;
  if (it.kind === 'cons') {
    const ex = inv.find(i => i && i.kind === 'cons' && i.key === it.key);
    if (ex) { const room = consCap(it.key) - ex.count; if (room <= 0) { G.stackFull = it.key; return false; } if (it.count > room) { ex.count += room; it.count -= room; UI.refreshInventory(); G.stackFull = it.key; return false; } // v1.98 묶음 최대 — 넘치는 건 바닥에 남음
      ex.count += it.count; UI.refreshInventory(); if (it.key !== 'ammo' && !CONSUMABLES[it.key].food && G.player.hotbar) Hotbar.autoAdd(it.key); return true; }
  }
  if (!Bag.place(it, inv)) return false; // v1.87 칸 격자
  inv.push(it); Journal.onItem(it); // v1.15 도감
  if (it.kind === 'cons' && it.key !== 'ammo' && !CONSUMABLES[it.key].food && G.player.hotbar) Hotbar.autoAdd(it.key); // v2.1.23 먹을거리는 자동으로 벨트에 안 올림 (V · 막대) // v1.50 새 소모품은 빈 벨트 칸에
  UI.refreshInventory();
  return true;
}
// v1.84.3 외부 점검: 가방이 꽉 차 있으면 넘치는 것은 창고(캠프) → 그래도 없으면 발밑에 떨굼 (부품 반환 · 동료 총 교환이 가방 칸을 넘기던 것)
function stowItem(it) {
  const p = G.player;
  if (Bag.place(it)) { p.inventory.push(it); return 'bag'; }
  if (World.map === 'camp' && p.stash.length < Camp.stashSize()) { p.stash.push(it); return 'stash'; }
  G.drops.push({ x: p.x + rand(-20, 20), y: p.y + rand(-20, 20), kind: 'item', t: 0, item: it }); return 'floor';
}
function removeItem(it) {
  const inv = G.player.inventory, i = inv.indexOf(it);
  if (i >= 0) inv.splice(i, 1);
  if (i >= 0 && it.att) { const back = Object.values(it.att).filter(Boolean); it.att = null; if (back.length) { const w = back.map(stowItem); const nS = w.filter(x => x === 'stash').length, nF = w.filter(x => x === 'floor').length; log(`끼워 둔 부품 ${back.length}개는 가방으로 돌아왔다.${nS ? ` (가방이 차서 ${nS}개는 창고로)` : ''}${nF ? ` (${nF}개는 발밑에)` : ''}`, '#9fd0ff'); } }
}

function interact() {
  const npc = nearestNpc();
  if (npc) { UI.openNpc(npc); return; }
  if (Settlement.near(G.player)) { Settlement.take(); return; } // v1.43 캠프 사람들이 모아 둔 것
  const crate = Interiors.nearCrate();
  if (crate) { Interiors.openCrate(crate); return; }
  const gate = Interiors.gate(); // v2.0.79 위험 건물 입장/퇴장
  if (gate) { Interiors.useGate(gate); return; }
  const sc = Raid.inRaid() && Scavenge.near(); // v1.4 뒤지기 · 시체 가방
  if (sc) { Scavenge.start(sc); return; }
  if (BagSwap.key1()) return; // v1.88 꽉 찬 가방: 첫 후보와 바꾸기
  const l = Assault.available();
  if (l) Assault.choose(l);
}
function nearestNpc() {
  const p = G.player;
  let best = null, bd = 75;
  for (const n of G.npcs) { const d = dist(p, n); if (d < bd) { bd = d; best = n; } }
  return best;
}

// v2.1.15 레벨 업: 금빛 빛줄기가 몸에서 솟구침 + 바닥 고리 두 겹
function levelUpFx(p) {
  for (let i = 0; i < 26; i++) { const a = rand(0, TAU), r = rand(4, 16); G.particles.push({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, vx: 0, vy: 0, z: rand(0, 20), vz: rand(160, 340), drag: 0.97, t: 0, life: rand(0.5, 0.95), color: pick(['#ffd76a', '#fff3b0', '#ffb347']), size: rand(1.6, 3), k: 'streak' }); }
  G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 1.1, color: '#fff3b0', r: 130 });
  G.shake = Math.max(G.shake, 4);
}
function gainExp(n) {
  const p = G.player;
  if (p.level >= MAX_LEVEL) { p.exp = 0; return; }
  p.exp += n;
  while (p.level < MAX_LEVEL && p.exp >= PlayerStats.expNext(p.level)) {
    p.exp -= PlayerStats.expNext(p.level);
    p.level++;
    p.statPoints += 3;
    p.hp = PlayerStats.maxHp(p);
    p.sp = (p.sp || 0) + 1; // v1.25 스킬 포인트
    log(`Lv${p.level} 달성. 능력치 포인트 +3, 스킬 포인트 +1 (C)`, '#ffd76a');
    SFX.play('levelup');
    const sk = SKILLS.find(s => s.lvl === p.level);
    if (sk) log(`새 스킬을 배울 수 있다: ${sk.name} (스킬 창 K, ${SKILL_SP.root} SP)`, '#7fd');
    const pt = PERK_TIERS.find(t => t.lvl === p.level); // v1.11 특성 선택
    if (pt) { UI.toast(`Lv${pt.lvl} 특성 선택`, `능력치 창(C)에서 ${pt.perks.map(k => k.name).join(' · ')} 중 하나`); log(`특성을 고를 수 있다: ${pt.perks.map(k => k.name).join(' · ')} (능력치 창 C)`, '#ffd76a'); }
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.8, color: '#ffd76a', r: 80 });
    levelUpFx(p); UI.levelBanner(p.level); // v2.1.15 빛기둥 · 띠
    UI.buildHotbar(); UI.refreshStats();
    saveGame();
  }
  if (p.level >= MAX_LEVEL) p.exp = 0;
}

const PERFECT_DODGE = 0.2; // v1.65 구르기 시작 뒤 이 시간 안에 막은 공격 = 완벽 회피
// v1.70 사망 원인: 마지막 몇 초 동안 받은 피해를 누가 줬는지 (세이브에 안 남게 G 에)
function hurtLog(d, by) {
  const n = !by ? '알 수 없음' : typeof by === 'string' ? by : Journal.enemyName(by), L = G.hurtLog = (G.hurtLog || []).filter(h => G.time - h.t < 8);
  L.push({ t: G.time, d, by: n });
}
function deathCause() { const m = {}; for (const h of (G.hurtLog || []).filter(h => G.time - h.t < 6)) m[h.by] = (m[h.by] || 0) + h.d; return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 3); }
function damagePlayer(dmg, srcX, srcY, by) { // v1.70 by = 때린 적(또는 이름) → 사망 원인
  const p = G.player;
  if (p.dead || World.inSafe(p.x, p.y)) return;
  if (p.invT > 0) return; // v1.11 두 번째 숨 무적
  if (p.god) return; // v2.0.9 테스트 계정 무적 (F9)
  if (p.inSmoke && p.inSmoke.mod === 'b') dmg *= 0.65; // v2.1.65 엄폐 연막
  if (p.rollT > 0) { // 회피 무적
    if (G.time - (p.lastRoll || -9) < PERFECT_DODGE && p.perfRoll !== p.lastRoll) { // v1.65 완벽 회피: 구르기 시작 직후에 맞을 뻔함 → 잠깐 느려지고 3초 동안 피해 +30%
      p.perfRoll = p.lastRoll; p.buffs.perfect = 3; G.slowT = 0.45; p.dodgeTxt = G.time;
      floatText(p.x, p.y - 44, '완벽 회피!', '#7fe8ff', 18); SFX.play('item', 1.8); G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.5, color: '#7fe8ff', r: 70 });
      return;
    }
    if (G.time - (p.dodgeTxt || 0) > 0.4) { p.dodgeTxt = G.time; floatText(p.x, p.y - 30, '회피!', '#9fe0ff', 14); }
    return;
  }
  SFX.play('ehit');
  // v1.11 받는 피해 감소: 투쟁 본능 · 그림자 걸음 · 방어막 · 진통제
  let tk = 1;
  if (perk('lastStand') && p.hp < PlayerStats.maxHp(p) * 0.35) tk *= 0.85;
  if (perk('ghost') && G.time - ((p.lastRoll || -9) + ROLL.dur) < 1) tk *= 0.5;
  if (perk('ironWill')) tk *= 0.88; // v2.x 강철 의지
  tk *= 1 - Math.min(0.3, gearBonus(p, 'guard')); // v1.98.32 방어구 옵션 「받는 피해 감소」
  if (p.jb) tk *= 1 - p.jb.dr; // v1.98.22 도감 영구 보너스
  { const cw = curWeapon(); if (cw && WEAPONS[cw.key] && WEAPONS[cw.key].melee) tk *= 0.75; } // v1.98.10 근접 무기를 들면 받는 피해 -25% (붙어 싸우는 대가 · 하누라님 피드백)
  if (p.buffs.adren > 0) tk *= 0.8; // v1.98.10 아드레날린 기본 받는 피해 -20%
  if (p.buffs.shield > 0) tk *= 0.6;
  if (p.buffs.adren > 0 && smod('adren') === 'b') tk *= 0.7; // 진통제 (기본 -20% 와 겹쳐 -44%)
  if (pas('s5')) tk *= 0.95; // v1.23 철벽
  if (p.buffs.stim > 0) tk *= 0.9; // v1.14 전투 자극제
  if (meal(p, 'milk')) tk *= 0.95; // v2.1.24 바나나 우유
  if (setOn('steel', 3) && p.hp >= PlayerStats.maxHp(p) * 0.5) tk *= 0.8; // v1.12 강철 부대 3세트
  if (wornUnique('shade') && G.time - ((p.lastRoll || -9) + ROLL.dur) < 1.5) tk *= 0.7; // 그림자 외피
  let d = Math.max(1, Math.round(dmg * tk * (1 - PlayerStats.dmgReduce(p))));
  if (p.plate > 0) { // v1.14 방탄판이 먼저 막음
    const ab = Math.min(p.plate, d); p.plate -= ab; d -= ab;
    if (p.plate <= 0) { floatText(p.x, p.y - 34, '방탄판 파손', '#7ab8ff', 12); SFX.play('metal', 0.8); }
    if (d <= 0) { p.lastHurt = G.time; floatText(p.x, p.y - 20, '막음', '#7ab8ff', 12); return; }
  }
  p.hp -= d; p.hurtT = 0.15; p.lastHurt = G.time;
  { const ha = srcX !== undefined ? Math.atan2(p.y - srcY, p.x - srcX) : rand(0, TAU); dropSpray(p.x, p.y, ha, d >= PlayerStats.maxHp(p) * 0.15 ? 6 : 3, 0.6, 170, ['#8a1010', '#a31414']); } // v2.1.11 맞은 반대쪽으로 핏방울
  hurtLog(d, by);
  { // v1.17 맞은 방향 기록 (출처가 없으면 가장 가까운 쫓아오는 적)
    let sx = srcX, sy = srcY;
    if (sx === undefined) { let bd = 1e9; for (const e of G.enemies) { if (e.hp <= 0 || e.state !== 'chase') continue; const dd = dist(e, p); if (dd < bd) { bd = dd; sx = e.x; sy = e.y; } } }
    if (sx !== undefined) { G.hitDirs = G.hitDirs || []; G.hitDirs.push({ x: sx, y: sy, t: G.time }); if (G.hitDirs.length > 6) G.hitDirs.shift(); }
  }
  // v1.12 방어구 전설
  if (armorLegend('aegis') && G.time > (p.aegisCd || 0) && Math.random() < 0.2) { p.aegisCd = G.time + 10; p.buffs.shield = Math.max(p.buffs.shield || 0, 3); floatText(p.x, p.y - 44, '반응 장갑!', '#7ab8ff', 13); }
  if (armorLegend('thorns') && G.time > (p.thornCd || 0)) { p.thornCd = G.time + 0.3; for (const e of G.enemies) if (e.hp > 0 && dist(e, p) < 70 + e.r) damageEnemy(e, d * 0.8, false, angleTo(p, e), { knock: 6, noProc: true }); }
  if (armorLegend('survivor') && p.hp > 0 && p.hp < PlayerStats.maxHp(p) * 0.3 && G.time > (p.survCd || 0)) { p.survCd = G.time + 45; p.buffs.adren = Math.max(p.buffs.adren, 8); floatText(p.x, p.y - 44, '생존 본능!', '#f84', 14); SFX.play('skill'); }
  if (p.hp <= 0 && perk('secondWind') && p.raid && !p.raid.sw) { // 출격마다 한 번
    p.raid.sw = true; p.hp = Math.round(PlayerStats.maxHp(p) * 0.3); p.invT = 2;
    floatText(p.x, p.y - 40, '두 번째 숨!', '#9fe0ff', 18); SFX.play('levelup'); G.flash = 0.3; hitstop(0.15);
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.5, color: '#9fe0ff', r: 120 });
    return;
  }
  if (p.hp <= 0 && perk('undying') && p.raid && !p.raid.und) { // v2.x 불굴: 두 번째 숨과 따로 출격마다 한 번
    p.raid.und = true; p.hp = Math.round(PlayerStats.maxHp(p) * 0.4); p.invT = 2;
    floatText(p.x, p.y - 40, '불굴!', '#ffd76a', 18); SFX.play('levelup'); G.flash = 0.3; hitstop(0.15);
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.5, color: '#ffd76a', r: 120 });
    return;
  }
  floatText(p.x, p.y - 20, '-' + d, '#ff9a4a', 14); // v2.1.111 받은 피해 빨강 → 주황 (빨강은 헤드샷)
  G.shake = Math.max(G.shake, 4);
  Haptic.hit(d / PlayerStats.maxHp(p)); // v1.90
  if (p.hp <= 0) playerDie();
}

function playerDie() {
  const p = G.player;
  p.hp = 0; p.dead = true; clearInput(); p.rollT = 0; p.kbx = p.kby = 0; p.deaths++; Haptic.die(); // v1.90
  burst(p.x, p.y, '#a00', 12, 160, 0.8, 4); dropSpray(p.x, p.y, rand(0, TAU), 14, TAU / 2, 200, ['#8a1010', '#a31414', '#5a0a0a']); puffAt(p.x, p.y, '#6a0c0c', 12, 44, 0.7, 0.5, 14); // v2.1.11
  const rr = p.raid, msg = Raid.onDeath() || '캠프로 돌아왔다.'; // v1.3: 이번 출격에서 주운 것만 잃음 · v1.4 시체 가방
  if (rr) { Raid.summary(false, rr, Raid.lastDeath.items); Journal.onMythSecured(Raid.lastDeath.kept || []); } // v1.69 장착해서 지킨 신화도 도감 등록
  log(`쓰러졌다. ${msg}`, '#f55');
  document.querySelector('#death-screen p').textContent = msg;
  UI.closeAll();
  document.getElementById('death-screen').classList.remove('hidden');
  saveGame();
}

function respawn() {
  clearInput(); G.flash = null; G.slowT = 0; const pp = G.player; pp.rollT = 0; pp.kbx = pp.kby = 0; // v1.98.33
  if (World.map !== 'camp') { Raid.toCamp(true); document.getElementById('death-screen').classList.add('hidden'); saveGame(); return; } // 출격 맵에서 죽으면 캠프로
  const p = G.player, c = World.campCenter();
  p.x = c.x; p.y = c.y; p.dead = false; p.hp = PlayerStats.maxHp(p); p.reloadT = 0; p.hurtT = 0;
  p.buffs.rapid = 0; p.buffs.adren = 0; p.buffs.regen = 0; p.buffs.shield = 0; p.buffs.stim = 0; p.buffs.perfect = 0; p.plate = 0;
  G.enemies = G.enemies.filter(e => e.def.boss || dist(e, p) > 900);
  G.bullets = []; G.strikes = []; G.pools = [];
  document.getElementById('death-screen').classList.add('hidden');
}

// ---------------- 적 ----------------
// hit: { knock 넉백, stagger 경직(초), w 사용 무기, noProc 전설효과 미발동 }
function damageEnemy(e, dmg, crit, angle, hit = {}) {
  if (e.hp <= 0) return;
  if (e.invulnT > 0) { if (Math.random() < 0.15) floatText(e.x, e.y - e.r - 6, '무적', '#aaa', 12); return; } // 타이탄 페이즈 전환
  const p = G.player, w = hit.w;
  if (w && w.legend === 'execute' && e.hp < e.maxHp * 0.3) dmg *= 1.6;
  const bigE = e.elite || e.affix || e.fieldBoss || e.labBoss || e.nest || e.def.boss;
  if (perk('apex') && bigE) dmg *= 1.2; // v1.11
  if (setOn('rad', 3) && bigE) dmg *= 1.15; // v1.12 방사능 사냥꾼 3세트
  if ((e.markT || 0) > G.time) dmg *= 1.25; // v1.12 매의 표식
  if ((e.tagT || 0) > G.time) dmg *= 1.15; // v1.98.32 포탑 표적 지정: 맞은 적은 3초 동안 모든 피해 +15% · 둔화 (하누라님: 딜보다 버프·디버프로)
  if (e.affix === 'armored' && hit.blast) dmg *= 2; // v1.98.32 중장갑은 폭발(수류탄 · 유탄 · 박격)에 약함
  if (e.armorMut) dmg *= 0.8; // v1.15 변형 규칙: 장갑
  if (!hit.noProc && ((e.windT || 0) > 0 || (e.aimT || 0) > 0)) { dmg *= 1.5; if (G.time - (e.gapTxt || -9) > 0.6) { e.gapTxt = G.time; floatText(e.x, e.y - e.r - 14, '빈틈!', '#d8d0bc', 11); } } // v1.65 공격 준비 중(조준선·휘두르기 예고)인 적은 피해 +50%
  if (w && w.unique === 'hawk') e.markT = G.time + 5;
  if (w && w.unique === 'viper') e.slowT = G.time + 2;
  dmg *= 1 + rand(-DMG_VAR, DMG_VAR); // v2.1.121 한 발마다 ±12% (평균은 그대로)
  dmg = Math.max(1, Math.round(dmg));
  // v1.6 방패병: 정면(방패가 향한 쪽)에서 맞으면 피해 감소 (v1.7 80% → 65%). 폭발·경직 중·뒤/옆은 그대로
  if ((e.def.shield || e.def.front) && !e.shieldBroken && !hit.blast && angle !== undefined && e.stunT <= 0 && Math.abs(angDiff(angle, (e.face || 0) + Math.PI)) < 1.05) { // v1.83 경비 로봇 정면 장갑도 같은 규칙
    const raw = dmg; dmg = Math.max(1, Math.round(dmg * (e.def.front || 0.35)));
    if (e.def.shield) { // v2.1.75 방패 내구도 (테스터: 방패가 거의 다 막아 총알 낭비가 심함) — 막은 피해만큼 닳고, 최대 체력의 60%를 막으면 부서짐 → 1초 휘청 · 그 뒤로는 그냥 맞음
      if (e.shieldHp === undefined) e.shieldHp = e.shieldMax = e.maxHp * 0.6;
      const h0 = e.shieldHp; e.shieldHp -= raw - dmg;
      if (e.shieldHp <= 0) { e.shieldBroken = true; e.stunT = Math.max(e.stunT, 1); floatText(e.x, e.y - e.r - 10, '방패 파괴!', '#ffd76a', 16); SFX.play('metal', 1.2); burst(e.x, e.y - 10, '#c8ccd2', 14, 200, 0.5, 4); G.effects.push({ type: 'ring', x: e.x, y: e.y, t: 0, life: 0.3, color: '#dfe6ee', r: 34 }); }
      else if (h0 > e.shieldMax * 0.5 && e.shieldHp <= e.shieldMax * 0.5) floatText(e.x, e.y - e.r - 6, '방패 금 감', '#c8d2dc', 13);
      else if (Math.random() < 0.3) floatText(e.x, e.y - e.r - 6, '막힘', '#9fb2c8', 12);
    } else if (Math.random() < 0.3) floatText(e.x, e.y - e.r - 6, '막힘', '#9fb2c8', 12);
    SFX.play('metal', 0.6); burst(e.x + Math.cos(angle + Math.PI) * 12, e.y + Math.sin(angle + Math.PI) * 12, '#ffe0a0', 3, 120, 0.15, 2);
    e.hp -= dmg; e.hitT = 0.05; e.state = 'chase'; e.hurtAt = G.time;
    if (!hit.noProc) { Juice.hit(e.hp <= 0); if (e.hp <= 0) SFX.play('hitmark'); } // v1.28 명중 표시
    if (e.hp <= 0) killEnemy(e);
    return;
  }
  if (e.def.cloak) e.revealT = 2.5; // 맞으면 잠시 드러남
  e.hp -= dmg; e.hitT = e.def.boss ? 0.05 : 0.1; e.state = 'chase'; e.hurtAt = G.time;
  if (!hit.noProc) { Juice.hit(e.hp <= 0); if (e.hp <= 0) SFX.play('hitmark'); } // v1.28 명중 표시 (불길 같은 지속 피해는 제외)
  if (!hit.noProc && FACTION[e.type] !== 'machine' && angle !== undefined && Math.random() < 0.5) { // v1.28 맞은 반대쪽 바닥에 핏방울
    const d = e.r * rand(0.8, 2.2); G.decals.push({ x: e.x + Math.cos(angle) * d, y: e.y + Math.sin(angle) * d, r: rand(2, 4.5), a: rand(0, TAU), drop: true });
    if (G.decals.length > 150) G.decals.shift();
  }
  // 넉백·경직은 적의 무게에 반비례 (보스는 무시)
  const wt = e.weight ?? e.def.weight; // 네임드는 잘 밀리지 않음
  if (wt > 0 && angle !== undefined) {
    const k = (hit.knock || 3) / wt;
    e.kbx = (e.kbx || 0) + Math.cos(angle) * k * KB_RATE; e.kby = (e.kby || 0) + Math.sin(angle) * k * KB_RATE; // v1.49.7 밀려남: 한 번에 순간이동 → 0.15초 동안 미끄러짐 (거리는 같음)
    if (hit.stagger) e.stunT = Math.max(e.stunT, hit.stagger / wt);
  }
  if (e.hp > 0) Monsters.react(e, dmg, angle, hit); // v1.32 휘청 · 넘어짐
  const big = dmg >= e.maxHp * 0.25 || crit;
  SFX.play(crit ? 'crit' : FACTION[e.type] === 'machine' ? 'metal' : 'hit', 0.8);
  if (Settings.dmgNum) { // v2.1.111 일반 = 흰색 · 치명타 = 노랑 · 헤드샷 = 빨강 (크게 튀어나옴 + 「헤드샷」)
    const t = floatText(e.x, e.y - e.r - 6, crit ? dmg + '!' : '' + dmg, hit.head ? DMG_COL.head : crit ? DMG_COL.crit : DMG_COL.normal, hit.head ? 20 : crit ? 17 : big ? 14 : 13);
    if (hit.head) { t.pop = 0.8; t.head = true; t.life = 1.1; t.z = Math.max(34, enemyScreenH(e)); if (hit.headTag) t.tag = '헤드샷'; } else if (crit) t.pop = 0.4;
  } // v2.1.93 치명타 19 → 16 (화면 배율 2.6 에서 50px 넘던 것) · v1.49.7 「치명타 123」 → 「123!」
  if (hit.z) liftFx(hit.z, () => hitFx(e, angle, crit, big || hit.head)); else hitFx(e, angle, crit, big); // v2.1.11 · v2.1.125 맞은 높이에서
  if (crit) burst(e.x, e.y, '#fff3a0', 4, 180, 0.15, 2);
  if (e.def.boss && (crit || (hit.stagger || 0) >= 0.5)) { G.shake = Math.max(G.shake, 5); hitstop(0.035); }
  if (w && !hit.noProc) {
    if (w.legend === 'leech') p.hp = Math.min(PlayerStats.maxHp(p), p.hp + dmg * 0.04);
    const gun = !WEAPONS[w.key].melee; // v1.12 방사능 탄 (타이탄) · 방사능 사냥꾼 3세트
    if (gun && ((w.unique === 'titan' && Math.random() < 0.25) || (setOn('rad', 3) && Math.random() < 0.12))) { explode(e.x, e.y, dmg * 0.5, 48, { small: true, knock: 6, stagger: 0.1 }); burst(e.x, e.y, '#7fff6a', 8, 120, 0.3); }
    if (w.legend === 'boom' && Math.random() < 0.2) explode(e.x, e.y, dmg * 0.6 * (perk('demolition') ? 1.3 : 1), 55, { small: true, knock: 10, stagger: 0.15 });
    if (w.legend === 'chain' && crit) {
      let t = null, bd = 170;
      for (const o of G.enemies) { const dd = dist(o, e); if (o !== e && o.hp > 0 && dd < bd && World.lineOfSight(e, o)) { bd = dd; t = o; } }
      if (t) {
        G.effects.push({ type: 'zap', x: e.x, y: e.y, x2: t.x, y2: t.y, t: 0, life: 0.18 });
        damageEnemy(t, dmg * 0.5, false, angleTo(e, t), { knock: 4, noProc: true, w });
      }
    }
  }
  if (e.hp <= 0) {
    e.lastHit = { crit, melee: hit.melee, fin: hit.fin, blast: hit.blast || hit.blastKill, fire: hit.fire, heavy: (hit.knock || 0) >= 9 || (hit.stagger || 0) >= 0.3, a: angle, ally: hit.ally };
    killEnemy(e);
    if (w && w.legend === 'quickload' && w === curWeapon() && !hit.noProc && Math.random() < 0.1) { // v2.0.37 매 처치 → 10%
      w.loaded = magSize(w); p.reloadT = 0;
      floatText(p.x, p.y - 34, '장전!', '#ffd27a', 13);
    }
  }
}

// v1.9 처치 연출: 무엇으로 쓰러뜨렸는지에 따라 다르게 (치명타 · 폭발 · 근접 마무리)
function killFx(e) {
  const h = e.lastHit; if (!h || e.def.boss) return;
  const mech = FACTION[e.type] === 'machine', a = h.a || 0;
  if (h.fin) { // 근접 마무리: 맞은 방향으로 피 튀김 + 잠깐 멈춤
    for (let i = 0; i < 14; i++) { const aa = a + rand(-0.5, 0.5), sp = rand(120, 300); G.particles.push({ x: e.x, y: e.y, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, t: 0, life: rand(0.3, 0.6), color: mech ? '#ffd' : '#9a1010', size: rand(2, 4), z: 16 }); }
    hitstop(0.06); G.shake = Math.max(G.shake, 6);
  } else if (h.blast) { // 폭발·산탄 코앞: 그을음 + 불씨, 시체가 밀려남
    burst(e.x, e.y, '#ff9a3a', 12, 220, 0.5, 3); burst(e.x, e.y, '#333', 8, 90, 0.8, 5);
  } else if (h.crit) { // 치명타 처치: 금빛 고리 + 높은 소리
    G.effects.push({ type: 'ring', x: e.x, y: e.y, t: 0, life: 0.35, color: '#ffe14a', r: e.r * 3.5 });
    burst(e.x, e.y, '#fff3a0', 10, 200, 0.3, 2); SFX.play('crit', 1.2); hitstop(0.04);
  }
}

function killEnemy(e) {
  const p = G.player;
  if (!e.def.boss && !(e.lastHit && e.lastHit.ally) && G.time - (G.killStopT || -9) > 0.22) { G.killStopT = G.time; hitstop(0.02); G.shake = Math.max(G.shake, 2); } // v1.49.7 보통 처치도 아주 짧게 멈춤 (몰려올 때 끊기지 않게 0.22초에 한 번)
  // 보스 소환수는 경험치 20%, 드랍 없음 (보스 옆 무한 파밍 방지)
  // 연속 처치 콤보 (v0.16): 3초 안에 이어 잡으면 경험치 +5%씩 (최대 +50%)
  if (p.raid && !e.minion) p.raid.kills++;
  if (perk('reaper') && !e.minion) { p.reapN = G.time < (p.reapT || 0) ? Math.min(5, (p.reapN || 0) + 1) : 1; p.reapT = G.time + 4; } // v2.x 사신의 연쇄
  Companion.onKill(e); // v1.44 동료 레벨
  if (!e.minion) {
    G.combo = G.time - (G.comboT || -9) < 3 ? (G.combo || 0) + 1 : 1; G.comboT = G.time;
    if (G.combo >= 3) SFX.play('combo', G.combo);
    if (G.combo > p.bestCombo) p.bestCombo = G.combo;
    if (G.combo === 10 || G.combo === 25 || G.combo === 50) { UI.toast(`${G.combo} 연속 처치`, `보너스 +${Math.round(G.combo * p.level * ECON.cr)}₵`); p.credits += Math.round(G.combo * p.level * ECON.cr); } // v1.25
  }
  { // v1.12 세트 · 고유 처치 효과
    const h = e.lastHit || {}, cw = curWeapon();
    if (setOn('vigil', 3)) p.vigilT = G.time + 3;
    if (h.crit && setOn('blacksun', 3)) { p.bsT = G.time + 2; if (cw && !WEAPONS[cw.key].melee) cw.loaded = Math.min(magSize(cw), (cw.loaded || 0) + 3); }
    if (h.melee && heldUnique('fang')) p.fangBuff = true;
    if (heldUnique('babel')) { const mh = PlayerStats.maxHp(p); p.hp = Math.min(mh, p.hp + mh * 0.03); }
  }
  if (e.lastHit && e.lastHit.melee && perk('brawler')) { const mh = PlayerStats.maxHp(p); p.hp = Math.min(mh, p.hp + mh * 0.04); } // v1.11 싸움꾼
  if (p.buffs.rapid > 0 && smod('rapid') === 'b' && (p.rapidExt || 0) < 4) { p.buffs.rapid += 0.6; p.rapidExt = (p.rapidExt || 0) + 0.6; } // v1.22 사냥 본능
  if (p.buffs.adren > 0 && smod('adren') === 'a' && (p.adrenExt || 0) < 8) { p.buffs.adren += 1.5; p.adrenExt = (p.adrenExt || 0) + 1.5; } // 광폭
  const comboMul = 1 + Math.min(0.5, Math.max(0, (G.combo || 1) - 1) * 0.05);
  SFX.play(e.def.boss || e.fieldBoss || e.elite ? 'roar' : 'kill', e.def.boss ? 1 : 0.8);
  const exp = Math.round((e.def.boss ? e.def.exp : e.def.exp * e.level) * PlayerStats.expMul(p) * (e.minion ? 0.2 : 1) * (e.expMul || 1) * comboMul * (p.raid ? 1.4 : 1) * (World.def && World.def.lab ? 1.5 : 1) * (p.raid && World.def && !World.def.lab ? (ZONE_EXP[World.zoneIndex()] || 1) : 1) * KILL_EXP); // v2.1.97 ZONE_EXP (종로 ×1.25) // v2.0.22 처치 경험치 ×0.4 (렙업을 늦춤) // v1.31 연구소: 적이 적어(분당 처치 3.2) 경험치 ×1.5 // 엘리트 4배 · v1.16 출격 맵 처치 경험치 ×1.4 (적이 무한히 나오지 않는 만큼)
  gainExp(Math.round(exp * ((curDiff() || {}).exp || 1))); // v1.66 난이도 경험치
  p.totalKills++;
  const ck = foeKey(e); // 보스 전용 그림이면 그 그림으로 · v2.0.33 지역 감염자 외형
  if (Sprites.get(ck) && ART.sprites[ck].anims.death) {
    const h = e.lastHit || {}, a = h.a ?? 0, c = { key: ck, x: e.x, y: e.y, face: e.face || 0, t0: G.time, z: 0, vx: 0, vy: 0, vz: 0, kind: '' };
    // v1.32 죽는 모습: 폭발 = 날아가며 돎 · 강한 한 방 = 뒤로 미끄러짐 · 불 = 검게 그을림 · 근접 마무리 = 빨리 쓰러짐 · 드론 = 떨어지며 연기
    if (e.def.flying) { c.kind = 'fall'; c.z = 34; }
    else if (h.fire) c.kind = 'burn';
    else if (h.blast && !e.def.boss) { c.kind = 'blast'; const sp = 170 / Math.max(0.7, e.weight ?? e.def.weight); c.vx = Math.cos(a) * sp; c.vy = Math.sin(a) * sp; c.vz = 150; c.spin = (Math.random() < 0.5 ? -1 : 1) * rand(5, 9); }
    else if (h.heavy || h.crit) { c.kind = 'slide'; c.vx = Math.cos(a) * 150; c.vy = Math.sin(a) * 150; }
    else if (h.fin) c.kind = 'fin';
    G.corpses.push(c);
    if (G.corpses.length > 30) G.corpses.shift();
  }
  if (FACTION[e.type] !== 'machine') G.decals.push({ x: e.x, y: e.y, r: e.r * rand(1, 1.6), a: rand(0, TAU), v: e.type === 'spitter' ? 'vacid' : pick(['blood', 'vblood_pool', 'vblood_streak']) }); // v2.1.19 피 자국 3종
  else G.decals.push({ x: e.x, y: e.y, r: e.r * rand(0.9, 1.2), a: rand(0, TAU), scorch: true }); // v1.84.7 기계는 피 대신 그을음
  if (G.decals.length > 150) G.decals.shift();
  if (e.def.splitDeath && !e.minion) { // v2.1.51 분열체: 몸속 새끼 변이견 2마리
    for (let i = 0; i < 2; i++) { const c = makeEnemy('dog', e.x + rand(-16, 16), e.y + rand(-16, 16), Math.max(1, e.level - 2)); if (World.circleBlocked(c.x, c.y, c.r)) continue; c.minion = true; c.state = 'chase'; G.enemies.push(c); }
    barkText(e.x, e.y - 30, '새끼!', '#e8c8a0');
  }
  if (e.def.gasDeath) { G.pools.push({ x: e.x, y: e.y, r: 58, t: 0, life: 4.5, dps: e.dmg * 0.25, gas: true, by: '변이 연구원의 독가스' }); G.effects.push({ type: 'smoke', x: e.x, y: e.y, t: 0, life: 1, r: 40 }); SFX.playAt('boom', e.x, e.y, 0.3, 900); } // v1.83 가스통 폭발
  burst(e.x, e.y, FACTION[e.type] === 'machine' ? '#aab' : '#7a0d0d', e.def.boss ? 40 : 6, e.def.boss ? 260 : 150, 0.5, 4);
  deathFx(e, e.lastHit); // v2.1.11 핏안개 · 방향 있는 튐 / 기계는 불꽃 · 연기
  G.effects.push({ type: 'ring', x: e.x, y: e.y, t: 0, life: 0.3, color: FACTION[e.type] === 'machine' ? '#cde' : '#fff', r: e.r * 2.5 });
  if (e.type === 'brute') hitstop(0.06);
  if (e.def.boss) hitstop(0.3);
  if (e.volatile) Monsters.strike(e.x, e.y, 70, 0.8, e.dmg * 1.5, 'rgba(255,120,40,'); // v1.15 변형 규칙: 폭발
  killFx(e);
  // 퀘스트
  Story.onKill(e);
  Journal.onKill(e); // v1.15 도감
  Bounty.onKill(e); // v0.14 일일 의뢰
  // 드랍
  const dropAt = (kind, extra) => G.drops.push({ x: e.x + rand(-14, 14), y: e.y + rand(-14, 14), kind, t: 0, ...extra });
  if (e.def.boss) {
    p.bossKills++;
    G.boss = null; G.bossT = p.raid ? 1e9 : 240; // v1.16 출격당 한 번
    log('방사능 군주 타이탄 사살 확인. 도심 방사능 수치 하락 중.', '#ffa53a');
    G.shake = 20;
    dropAt('credits', { amount: 3000 + randInt(0, 2000) });
    for (let i = 0; i < 3; i++) if (i === 0 || Math.random() < 0.4) dropAt('item', { item: randomGear(20, 2.5) }); // v2.1.14 첫 1개만 확정 (타이탄 = 출격당 한 번 나오는 거대 보스) · 나머지 40%
    rollUnique('titan', 20, dropAt); // v1.12
    { const bg = rollBagDrop([0.3, 0.2, 0.06], p.level); if (bg) dropAt('item', { item: bg }); } // v2.1.50
    rollMyth('titan', e.level, dropAt); // v1.53 신화
    dropAt('item', { item: makeConsumable('medkit', 1) }); // v1.98.26 5 → 2 · v2.1.104 → 1
    Workshop.gain(30, 8, '타이탄 잔해 회수');
    // 보스 소환수 정리
    for (const o of G.enemies) if (o.minion) o.hp = 0;
    return;
  }
  if (e.minion) return;
  if (e.instBld) Interiors.onKeyKill(e); // v2.0.82 위험 건물 열쇠
  if (e.fieldBoss) Bosses.onFieldKill(e, dropAt);
  if (e.labBoss) Bosses.onLabKill(e, dropAt);
  RaidEvents.onKill(e, dropAt); // v1.10 둥지
  Pop.onKill(e, dropAt); // v1.17 소탕
  if (e.elite) { // 네임드: 장비 확정 + 크레딧
    G.elite = null;
    log(`${ELITES[e.elite].name} 처치.`, '#ffa53a');
    if (Math.random() < 0.12) dropAt('item', { item: randomGear(e.level, 1.8, 2, ZONES[World.zoneIndex(e.x, e.y)].gear) }); // v2.0.117 15% → 12% · 등급 보정 1.5 → 1.8 // v1.25 확정 → 50% · v2.0.21 30% · v2.0.22 15%
    dropAt('credits', { amount: e.level * 40 });
    rollUnique(e.elite, e.level, dropAt); // v1.12 레이븐 · 바벨
    // v2.1.55 가방은 일반 몹 · 네임드에게서 안 나옴 (타이탄 · 필드 보스 · 건물 큰 상자에서만)
    if (e.elite === 'babel') rollMyth('babel', e.level, dropAt); // v1.53 신화
    if (Math.random() < 0.15) dropAt('item', { item: randomAttach(e.level) }); // v1.50 부품 · v1.51 30% → 15%
    hitstop(0.12); G.shake = Math.max(G.shake, 10);
  }
  { const D = curDiff(); if (D && D.elite && (e.affix || e.fieldBoss) && !e.minion) rollMyth('hard', e.level, dropAt); } // v1.66 하드·헬: 엘리트·필드 보스도 신화 (낮은 확률)
  if (e.affix) { // 엘리트: 사망 효과 + 추가 보상
    Monsters.onDeath(e);
    dropAt('credits', { amount: e.level * 12 });
    if (Math.random() < 0.12 * ECON.gear) dropAt('item', { item: randomGear(e.level, 1.2, 0, ZONES[World.zoneIndex(e.x, e.y)].gear) });
  }
  if (Math.random() < 0.75) dropAt('credits', { amount: Math.round(e.level * rand(2, 5) * (e.type === 'brute' ? 3 : 1)) });
  if (Math.random() < 0.34) dropAt('ammo', { amount: randInt(15, 35) }); // v1.33 0.28 → 0.34 (탄약이 4종으로 나뉘어 권총도 탄이 필요)
  if (Math.random() < 0.003) dropAt('item', { item: makeConsumable('medkit', 1) }); /* v2.1.104 0.8% → 0.3% */ // v1.96.1 5% → 2.5% (구급상자가 너무 많이 쌓임) · v1.98.26 → 0.8%
  if (Math.random() < (e.affix ? 0.025 : e.type === 'brute' ? 0.008 : 0.002)) dropAt('item', { item: randomAttach(e.level) }); // v1.50 부품 · v1.51 낮춤 (엘리트 6→2.5% · 거구 2→0.8% · 보통 0.6→0.2%)
  // 장비 드랍: 일반은 흔하게, 희귀 이상은 가끔. 깊은 지역일수록 좋은 등급 확률 증가
  const gearChance = e.assault || e.fieldBoss || e.labBoss ? 0 : e.type === 'brute' ? 0.04 : 0.015; // v0.10 드랍률 하향 (어설트 적은 보상 상자로 대체) · v1.5.1 (0.05/0.11 → 0.03/0.07) · v1.7.1 (→ 0.015/0.04, 대신 등급 상향)
  const zoneBonus = Math.max(0, World.zoneIndex(e.x, e.y) - 1) * 0.15;
  if (Math.random() < gearChance * ECON.gear * (perk('treasure') ? 1.25 : 1)) { // v1.25 ×0.3
    const it = randomGear(e.level, 0.9 + zoneBonus + (e.type === 'brute' ? 0.6 : 0) + ((curDiff() || {}).gear || 0), p.pity >= PITY_DROPS ? 3 : 1, ZONES[World.zoneIndex(e.x, e.y)].gear); // v2.0.117 일반 등급은 안 떨어짐 (고급 이상) · 등급 보정 0.4 → 0.9 // v1.66 난이도 장비 등급
    p.pity = it.rarity >= 3 ? 0 : p.pity + 1;
    dropAt('item', { item: it });
  }
}

function spawnEnemyBullet(e, a, speed, dmg, color = '#ff6a4a', r = 3) {
  G.bullets.push({ x: e.x + Math.cos(a) * e.r, y: e.y + Math.sin(a) * e.r, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
    from: 'e', life: 1.6, dmg, color, r, by: e });
}

function tryMoveSmart(e, a, step) {
  const tries = [0, e.sideDir * Math.PI / 4, e.sideDir * Math.PI / 2, -e.sideDir * Math.PI / 4, -e.sideDir * Math.PI / 2];
  if (e.def.flying) { // 드론: 낮은 장애물은 넘지만 건물 위에는 머물지 않음 (건물 위에서 맞지 않고 쏘는 문제)
    for (const off of tries) {
      const nx = e.x + Math.cos(a + off) * step, ny = e.y + Math.sin(a + off) * step;
      if (!World.inSafe(nx, ny) && World.groundOk(nx, ny)) { e.x = nx; e.y = ny; return; } // v2.0 강물로 비켜서지 않게
    }
    e.sideDir *= -1;
    return;
  }
  step *= World.slow(e.x, e.y); // v1.6 물속은 느림
  for (const off of tries) {
    const aa = a + off, dx = Math.cos(aa) * step, dy = Math.sin(aa) * step;
    if (World.inSafe(e.x + dx, e.y + dy)) continue;
    const ox = e.x, oy = e.y;
    World.move(e, dx, dy);
    if (Math.hypot(e.x - ox, e.y - oy) > step * 0.5) return;
  }
  e.sideDir *= -1;
}

function updateBoss(e, dt, d) {
  const p = G.player, ph = Bosses.titanPhase(e), rage = ph === 3 ? 1.6 : ph === 2 ? 1.25 : 1;
  Bosses.updateTitan(e, dt); // v0.10 페이즈 패턴
  if (e.invulnT > 0) return;
  e.bossT1 -= dt * rage; e.bossT2 -= dt; e.bossT3 -= dt * rage;
  if (e.state !== 'chase') return;
  if (e.bossT1 <= 0) {
    e.bossT1 = 3.2;
    const n = rage > 1 ? 24 : 16, off = rand(0, TAU);
    for (let i = 0; i < n; i++) spawnEnemyBullet(e, off + i / n * TAU, 260, e.dmg * 0.6, '#ff9a3a', 5); // v1.64 초록 → 주황 (적 탄은 늘 빨강·주황)
  }
  if (e.bossT2 <= 0) {
    e.bossT2 = 9;
    const minions = G.enemies.filter(o => o.minion).length;
    for (let i = 0; i < 3 && minions + i < 9; i++) {
      const m = makeEnemy(pick(['zombie', 'dog']), e.x + rand(-60, 60), e.y + rand(-60, 60), 17);
      if (World.circleBlocked(m.x, m.y, m.r)) continue;
      m.minion = true; m.state = 'chase';
      G.enemies.push(m);
    }
    barkText(e.x, e.y - 50, '크아아아!', '#7fff6a');
  }
  if (e.bossT3 <= 0 && e.charge <= 0 && d < 500) {
    e.bossT3 = 6; e.charge = 1.3; e.chargeA = angleTo(e, p);
  }
}

function updateEnemies(dt) {
  const p = G.player, pSafe = World.inSafe(p.x, p.y), dunVis = !!(World.def && World.def.lab); // v1.98.27 도전 던전: 벽 너머는 서로 못 봄
  Monsters.auras();
  for (const e of G.enemies) {
    if (e.hp <= 0) continue;
    if (!dunVis) e.seen = true; else if ((e.visT = (e.visT || 0) - dt) <= 0) { e.visT = 0.06; e.seen = e.def.boss || e.fieldBoss || e.labBoss || e.echo || e.bossName || e === G.boss || G.time - (e.hurtAt || -9) < 1.5 || G.time - (e.lastAtk || -9) < 0.7 || (e.windT || 0) > 0 || (e.aimT || 0) > 0 || e.def.flying && dist(e, p) < 200 || dist(e, p) < DUN_NEAR || World.sightLine(p, e); } // v1.98.34 보스 · 이름 있는 적 · 방금 맞았거나 공격 준비 중인 적은 늘 보임 // 시야: 보이는 적만 그리고 · 보여야 알아챔 (바로 옆은 소리로)
    if (e.nest) { RaidEvents.nestTick(e, dt, dist(e, p)); continue; } // v1.10 변이 둥지 (움직이지 않음)
    if (e.regenMut) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.02 * dt); // v1.15 변형 규칙: 재생
    if (e.state !== 'chase' && !e.def.boss && !e.fieldBoss && !e.labBoss && Math.abs(e.x - p.x) + Math.abs(e.y - p.y) > 2200) continue; // v1.16 멀리 있는 적은 쉼 (사라지지 않음)
    Monsters.actor = e; // v1.70 장판·폭발이 누구 것인지 (사망 원인)
    e.atkT -= dt; e.fireT -= dt; e.hitT -= dt; e.buffT = (e.buffT || 0) - dt; e.revealT = (e.revealT || 0) - dt;
    const d = dist(e, p);
    if (e.asleep) { if (e.hp < e.maxHp || d < 34) wakeGuards(e); else { e.state = 'idle'; e.wandering = false; continue; } } // v2.1.144 잠든 경비 로봇
    e.flinchT = (e.flinchT || 0) - dt; e.downT = (e.downT || 0) - dt; // v1.32 휘청 · 넘어짐
    if (e.kbx || e.kby) { const mx = e.kbx * dt, my = e.kby * dt; if (e.def.flying) { if (!World.solidAt(e.x + mx, e.y + my)) { e.x += mx; e.y += my; } } else World.move(e, mx, my); const f = Math.exp(-KB_RATE * dt); e.kbx *= f; e.kby *= f; if (Math.abs(e.kbx) + Math.abs(e.kby) < 3) e.kbx = e.kby = 0; }
    if (e.stunT > 0) { e.stunT -= dt; e.state = 'chase'; e.fireT = Math.max(e.fireT, 0.2); Monsters.interrupt(e); continue; }
    if ((e.ctl && e.ctl(e, dt, d)) || lureMove(e, dt, d)) continue; // v2.1.144 달아나는 짐꾼 · 유인기에 끌린 적 // 경직: 이동·공격 불가, 준비 중인 공격 끊김
    const same = Interiors.sameSpace(e); // 건물 안팎이 다르면 쫓지 않음 (벽 너머 길찾기 없음)
    const aggroR = e.def.aggro * (e.def.boss || e.fieldBoss || e.labBoss || e.echo || e.bossName || e.assault ? 1 : AGGRO_MUL); // v2.1.34 일반 몬스터 인식 범위 ×0.6 (보스 · 어설트는 그대로)
    let sees = true; if (d < aggroR && d > AGGRO_NEAR && !e.heard && e.state !== 'chase') { if ((e.losT = (e.losT || 0) - dt) <= 0) { e.losT = 0.15; e.losV = World.lineOfSight(e, p); } sees = e.losV; } // 가까운 곳(약 4칸) 밖에서는 벽 너머로는 못 알아챔 (탐험하며 발견하는 재미)
    if (!p.dead && !pSafe && same && d < aggroR && sees && e.seen !== false) e.state = 'chase'; // v1.98.27 던전은 보여야 쫓음 (총소리 · 무리 알림 · 맞으면 그대로)
    else if (e.state === 'chase' && (p.dead || pSafe || d > aggroR * (e.heard ? 2.6 : 1.7) || (!same && Nav.dist && Nav.dist[Math.floor(e.y / TILE) * World.W + Math.floor(e.x / TILE)] < 0))) e.state = 'idle'; // 길이 없을 때만 포기
    if (e.assault && !p.dead) e.state = 'chase'; // 어설트 적은 항상 추격
    if (e.state === 'chase' && e.prevSt !== 'chase' && !e.minion && G.time - (e.spotT || -99) > 8) { e.spotT = G.time; Juice.spot(e, d); Monsters.packAlert(e); } // v1.29 처음 알아챔: 「!」 + 울음
    e.prevSt = e.state; e.alertT = (e.alertT || 0) - dt;
    if (e.state === 'chase' && !e.def.flying && d < 520 && (e.stepT = (e.stepT || 0) - dt) <= 0) { e.stepT = e.type === 'brute' ? 0.55 : e.type === 'dog' ? 0.22 : 0.4; Juice.step(e, d); } // v1.29 다가오는 발소리
    if (e.def.boss) updateBoss(e, dt, d);
    if ((e.elite || e.patterns) && e.state === 'chase') Monsters.updateNamed(e, dt);
    if (e.affix && e.state === 'chase' && !e.announced) { e.announced = true; log(`${ICON('warn')} 엘리트: ${ELITE_AFFIXES[e.affix].name} ${e.def.name} (${ELITE_AFFIXES[e.affix].desc})`, ELITE_AFFIXES[e.affix].color); }

    if (e.charge > 0) {
      // 보스 돌진 (0.5초 예고 후 질주)
      e.charge -= dt;
      if (e.charge < 0.8) {
        tryMoveSmart(e, e.chargeA, 340 * dt); // v1.33 430 → 340 (이동 감속에 맞춰)
        if (d < e.r + p.r + 4 && e.atkT <= 0) { damagePlayer(e.dmg * 1.4, e.x, e.y, e); e.atkT = 0.8; }
      }
      continue;
    }

    if (e.state === 'chase' && Monsters.brawl(e, d, dt)) continue; // v2.1.75 쫓는 중이라도 바로 옆의 다른 세력과 먼저 싸움
    if (e.state === 'chase') {
      const a = angleTo(e, p);
      if (e.def.shield && !e.shieldBroken && !e.bossName) { const df = angDiff(a, e.face || 0), tr = 2.2 * dt; e.face = (e.face || 0) + clamp(df, -tr, tr); } // v1.6 방패병은 천천히 돌아섬 → 회피로 뒤를 잡을 수 있음
      else e.face = a;
      let moveA = a, spd = e.speed * Monsters.buff(e) * ((e.slowT || 0) > G.time ? 0.65 : 1) * ((e.tagT || 0) > G.time ? 0.8 : 1); // v1.12 독사 둔화
      const hold = !e.def.boss && Monsters.attack(e, dt, d, a); // v0.16 예고 공격 (예고·도약 중엔 정지)
      // 시야가 막혔으면 길찾기 지도를 따라 건물을 돌아서 접근 (드론은 날아서 직선)
      const seen = e.def.flying || d < 70 || World.lineOfSight(e, p) || World.glassSight(e, p); // v2.0.76 유리 칸막이 너머도 알아챔
      if (!seen) { const na = Nav.dir(e); if (na !== null) moveA = na; }
      if (e.def.ranged) {
        const los = World.lineOfSight(e, p);
        if (los && d < e.def.range * 0.55) moveA = a + Math.PI;
        else if (los && d < e.def.range * 0.9) { moveA = a + e.sideDir * Math.PI / 2; spd *= 0.6; }
        else if (!los && !e.def.flying) { const na = Nav.dir(e); if (na !== null) moveA = na; }
        if (Math.random() < dt * 0.4) e.sideDir *= -1;
      }
      const ta = hold ? moveA : Monsters.tactics(e, dt, d, a, moveA, seen); // v1.32 엄폐 · 우회 · 무리
      if (!hold && ta !== null && d > e.r + p.r + 2) tryMoveSmart(e, ta, spd * (e.tac === 'cover' ? 1.15 : 1) * dt);
      if (e.def.boss && d < e.r + p.r + 8 && e.atkT <= 0) {
        e.atkT = e.def.atkCd * (e.atkMul || 1); e.lastAtk = G.time;
        damagePlayer(e.dmg * Monsters.buff(e), e.x, e.y, e);
      }
    } else if (!Monsters.infight(e, dt)) { // 플레이어가 없으면 다른 세력과 싸움, 아니면 배회
      e.wanderT -= dt;
      if (e.wanderT <= 0) { e.wanderT = rand(1.5, 4); e.wanderA = rand(0, TAU); e.wandering = Math.random() < 0.6; if (Math.random() < 0.7) Monsters.packWander(e); } // v1.32 감염체는 무리 쪽으로
      if (e.wandering) { tryMoveSmart(e, e.wanderA, e.speed * 0.35 * dt); e.face = e.wanderA; }
    }
  }
  // 서로 밀어내기
  const es = G.enemies;
  for (let i = 0; i < es.length; i++) for (let j = i + 1; j < es.length; j++) {
    const a = es[i], b = es[j];
    const dx = b.x - a.x, dy = b.y - a.y, rr = a.r + b.r, dd = dx * dx + dy * dy;
    if (dd > 0 && dd < rr * rr) {
      const dl = Math.sqrt(dd), push = (rr - dl) / 2, nx = dx / dl, ny = dy / dl;
      if (!a.def.boss && !a.def.turret) World.move(a, -nx * push, -ny * push); // 포탑은 고정
      if (!b.def.boss && !b.def.turret) World.move(b, nx * push, ny * push);
    }
  }
  G.enemies = G.enemies.filter(e => e.hp > 0);
}

function spawnEnemies(dt) {
  const p = G.player;
  G.spawnT -= dt;
  if (G.spawnT > 0 || G.assault || World.map === 'camp') return; // 어설트 중·캠프에는 일반 스폰 없음
  if (Pop.cells.length || p.raid) { Pop.update(dt + 0.35); G.spawnT = 0.35; return; } // v1.16 출격 맵: 정해진 인구만 (무한 스폰 없음)
  if (G.boss && G.boss.hp > 0 && dist(G.boss, p) < 1100) return; // v1.7 타이탄과 싸우는 중엔 일반 스폰 없음 (소환수만) — 봇 측정 사망 원인 1위가 끼어든 변이 거한
  const al = RaidEvents.alert || 0; // v1.10 경보 단계: 출현 빨라지고 밀도 ↑
  G.spawnT = 0.35 / (1 + al * 0.35);
  // 먼 적 정리
  G.enemies = G.enemies.filter(e => e.def.boss || e.minion || e.elite || e.fieldBoss || e.labBoss || e.evGuard || e.keyCarrier || dist(e, p) < 1800 || e.state === 'chase');
  if (G.elite && G.elite.hp <= 0) G.elite = null;
  const z = World.zoneIndex(p.x, p.y);
  const near = G.enemies.filter(e => !e.def.boss && !e.nest && dist(e, p) < 1300).length;
  const target = Math.round((z === 0 ? 8 : 18 + Math.min(z, 4) * 4) * (1 + al * 0.15) * (World.def && World.def.lab ? 1.4 : 1)); /* v1.81 도전 던전 근처 적 수 ×1.4 */ // v0.16 밀도 상향 (14+z·3 → 18+z·4) · v1.7 연구소·강남·잠실(z 5~7)은 여의도 밀도로 상한 (최대 46 → 34)
  if (near >= target) return;
  for (let tries = 0; tries < 6; tries++) {
    const a = rand(0, TAU), r = rand(560, 950);
    const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r;
    if (World.circleBlocked(x, y, 22) || World.inSafe(x, y) || World.buildingAt(x, y)) continue; // 실내 적은 입장 시 따로
    if (G.exits && G.exits.some(q => Math.hypot(q.x - x, q.y - y) < 260)) continue; // 탈출 지점 바로 앞은 비움
    const zi = z, zone = ZONES[zi];
    // 맵 가운데(랜드마크)에 가까울수록 레벨 상승
    const t = clamp(1 - Math.hypot(x / TILE - World.cx, y / TILE - World.cy) / (World.W * 0.55), 0, 1);
    const lvl = clamp(Math.round(lerp(zone.lvl[0], zone.lvl[1], t) + rand(-1, 1)), zone.lvl[0], zone.lvl[1]);
    const type = weighted(zone.spawns), e = makeEnemy(type, x, y, lvl);
    if (Math.random() < Monsters.eliteChance(zi) + (al >= 2 ? 0.04 : 0)) Monsters.makeElite(e, Monsters.rollAffix(type)); // v0.8 엘리트 · v1.10 경보 2단계부터 +4%
    G.enemies.push(e);
    // 지역 특성: 무리 지어 출몰
    const pk = zone.packs && zone.packs[type];
    if (pk) for (let i = 1, n = randInt(pk[0], pk[1]); i < n; i++) {
      const ox = x + rand(-70, 70), oy = y + rand(-70, 70);
      if (!World.circleBlocked(ox, oy, e.r) && !World.inSafe(ox, oy)) G.enemies.push(makeEnemy(type, ox, oy, lvl));
    }
    return;
  }
}

function updateBossSpawn(dt) {
  const p = G.player;
  if (G.bossT > 0) G.bossT -= dt;
  if (!World.bossTile) return; // 타이탄은 여의도에만
  const bx = World.bossTile.x * TILE + TILE / 2, by = World.bossTile.y * TILE + TILE / 2;
  if (!G.boss && G.bossT <= 0 && Math.hypot(p.x - bx, p.y - by) < 1000) {
    G.boss = makeEnemy('boss', bx, by, 20);
    G.enemies.push(G.boss);
    log('진동 감지. 방사능 군주 타이탄 출현.', '#c7f');
    UI.bossIntro('방사능 군주 타이탄', '진동 감지', '#b86bff'); // v2.1.12
    UI.sms('[서울특별시] 영등포구 초대형 변이체 출현. 지진동 감지. 즉시 실내 대피 바랍니다.'); // v1.56
  }
  if (G.boss && G.boss.hp <= 0) G.boss = null;
}

// ---------------- 지역: 랜드마크 발견 / 방사능 ----------------
function updateLandmarks() {
  const p = G.player;
  for (const l of World.landmarks) {
    if (p.found.includes(l.id) || dist(p, l) > l.size * TILE / 2 + 170) continue;
    p.found.push(l.id);
    p.credits += l.credits;
    log(`랜드마크 발견: ${l.name} (EXP +${fmt(l.exp)}, +${fmt(l.credits)}₵)`, '#ffd76a');
    floatText(p.x, p.y - 44, `${l.name} 발견`, '#ffd76a', 18);
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 1, color: '#ffd76a', r: 120 });
    gainExp(l.exp);
    if (ASSAULTS[l.id]) log(`  여기서 [E]를 누르면 어설트 「${ASSAULTS[l.id].name}」을 시작한다.`, '#ff9a5a');
    saveGame();
  }
}

// 방사능 웅덩이 안에 있으면 0.5초마다 최대 체력의 1.5% 피해 (방어력 무시)
function updateRadiation(dt) {
  const p = G.player;
  const hz = World.hazards.find(h => h.kind !== 'mud' && Math.hypot(p.x - h.x, p.y - h.y) < h.r), inside = !!hz; // v3.0 갯벌(mud)은 느려질 뿐 피해 없음
  p.inRad = inside; p.radKind = hz && hz.kind;
  if (!inside) { p.radT = 0; return; }
  p.radT -= dt;
  if (p.radT > 0) return;
  p.radT = 0.5;
  if (armorLegend('filter') || setOn('rad', 2)) return; // v1.12 정화 필터 · 방사능 사냥꾼 2세트
  const hel = p.equip.helmet, res = hel ? HELMETS[hel.key].radRes || 0 : 0; // 방독면
  const d = Math.max(1, Math.round(PlayerStats.maxHp(p) * 0.015 * (1 - res)));
  p.hp -= d;
  const tox = p.radKind === 'toxic'; hurtLog(d, tox ? '오염수' : '방사능'); floatText(p.x, p.y - 20, `${tox ? '오염수' : '방사능'} -${d}`, tox ? '#8fe060' : '#ffb040', 13); // v1.66 받는 피해 = 주황
  if (p.hp <= 0) playerDie();
}

// ---------------- 투사체 / 수류탄 / 드랍 ----------------
// v1.66 화면에 그려진 적 그림 사각형 (발 기준 위로 키만큼) 안에 마우스가 있으면 그 적 · 위쪽 22% = 머리
const MOBILE_HS_T = 0.45; // v1.69 모바일 헤드샷 조준 시간(초)
function enemyScreenH(e) { const k = e.art && ART.height[e.art] ? e.art : foeKey(e); return (ART.height[k] || 44) * (ART.charScale || 1) * (k === e.type || k === ZONE_ZOMBIE[World.map] ? (e.scale || 1) : 1); }
function hoverEnemy(mx, my) {
  let best = null, bd = 1e9;
  for (const e of G.enemies) {
    if (e.hp <= 0 || (typeof enemyCloaked === 'function' && enemyCloaked(e))) continue;
    const hz = e.def.flying ? 40 * ISO_K : 0; // v1.98.32 드론은 공중에 그려짐 — 그림 위를 겨눠도 맞게 (하누라님: 드론 아래 빈 자리를 쏴야 맞음)
    const sx = Iso.sx(e.x, e.y), sy = Iso.sy(e.x, e.y), H = enemyScreenH(e) + hz, W = Math.max(e.r * 2.4, H * 0.45);
    if (mx < sx - W / 2 || mx > sx + W / 2 || my < sy - H - 4 || my > sy + 6) continue;
    const d = Math.abs(mx - sx) + Math.abs(my - (sy - H / 2));
    if (d < bd) { bd = d; best = { e, head: !e.def.flying && my < sy - H * 0.78 && H >= 30 }; }
  }
  return best;
}
// v2.1.125 총알 높이: 총구(22)에서 조준점 높이(b.z1)까지 비스듬히 올라감 · 닿은 뒤엔 그 높이로 (예전: 머리를 겨눠도 늘 허리 높이로 날아가고 피도 허리에서 튐). 그림만 · 판정은 그대로
const BULLET_Z = 22;
function bulletZ(b, back = 0) { return b.z1 === undefined ? BULLET_Z : BULLET_Z + (b.z1 - BULLET_Z) * clamp((Math.hypot(b.x - b.x0, b.y - b.y0) - back) / b.d1, 0, 1); }
function liftFx(z, fn) { // fn 이 만든 피 · 불꽃을 맞은 높이로 옮김
  const P = G.particles, E = G.effects, I = Juice.impacts, n = P.length, m = E.length, k = I.length, dz = z - 20; fn();
  for (let i = n; i < P.length; i++) P[i].z = Math.max(2, (P[i].z || 0) + dz);
  for (let i = m; i < E.length; i++) if (E[i].type === 'vfx') E[i].z = (E[i].z ?? 18) + dz;
  for (let i = k; i < I.length; i++) I[i].z = z;
}
function updateBullets(dt) {
  const p = G.player;
  for (const b of G.bullets) {
    b.life -= dt;
    const sp = Math.hypot(b.vx, b.vy) * dt, steps = Math.max(1, Math.ceil(sp / 10));
    for (let s = 0; s < steps && b.life > 0; s++) {
      b.x += b.vx * dt / steps; b.y += b.vy * dt / steps;
      if (World.solidAt(b.x, b.y)) {
        b.life = 0; if (b.from === 'p') liftFx(bulletZ(b), () => Juice.wall(b.x, b.y, Math.atan2(b.vy, b.vx))); else burst(b.x, b.y, '#ccb', 3, 70, 0.2, 2); break; // v1.40 벽 맞음
      }
      if (b.from === 'p') {
        for (const e of G.enemies) {
          if (e.hp <= 0 || b.hit.includes(e)) continue;
          if ((e.x - b.x) ** 2 + (e.y - b.y) ** 2 < (e.r + 3) ** 2) {
            b.hit.push(e); if (b.tag) e.tagT = G.time + 3; // v1.98.32 포탑 표적 지정
            // 산탄총·기관단총: 사거리 후반부 피해 감소 (최대 -50%)
            const fall = b.falloff ? clamp(1 - Math.max(0, (1 - b.life / b.maxLife) - 0.5), 0.5, 1) : 1;
            const wb = b.w && WEAPONS[b.w.key];
            // v1.9 산탄총 코앞 사격: 크게 밀치고 경직
            const pb = wb && wb.pellets && b.maxLife - b.life < 0.1;
            const hz = bulletZ(b); liftFx(hz, () => Juice.impact(e, b, Math.atan2(b.vy, b.vx), b.crit)); // v1.40 타격감
            let hs = 1, hsTag = false; if (b.headOf === e) { if (b.from !== 'e' && G.player) { G.player.rec = G.player.rec || {}; G.player.rec.headshots = (G.player.rec.headshots || 0) + 1; } hs = (e.def.boss || e.elite || e.fieldBoss || e.labBoss) ? 1.25 : 1.5; if (perk('deadeye')) hs *= 1.3; /* v2.x 명사수 */ if (b.w && WEAPONS[b.w.key] && WEAPONS[b.w.key].hsMul) hs *= WEAPONS[b.w.key].hsMul; /* v1.98.30 권총 */ const first = G.time - (e.hsTxt || -9) > 0.35; if (first) { e.hsTxt = G.time; if (!Settings.dmgNum) floatText(e.x, e.y - (ART.height[e.art || e.type] || 44) - 8, '헤드샷!', DMG_COL.head, 15); } hsTag = first; SFX.head(first ? 1 : 0.7); /* v2.1.111 낱말 따로 → 빨간 피해 숫자에 붙임 */ if (b.w && WEAPONS[b.w.key] && WEAPONS[b.w.key].hsMul) hs *= WEAPONS[b.w.key].hsMul; } // v1.66 헤드샷 (보스 ×1.25) · v1.68 F-20 ×2
            damageEnemy(e, b.dmg * fall * hs, b.crit, Math.atan2(b.vy, b.vx), { knock: wb ? wb.knock * (pb ? 2.2 : 1) : 3, stagger: wb ? wb.stagger + (pb ? 0.2 : 0) : 0, w: b.w, blastKill: pb, ally: b.ally, head: b.headOf === e, headTag: hsTag, z: hz });
            if (b.mark) e.markT = G.time + 5; // v1.44 윤 저격수 전용: 표적 지정
            if (wb && wbase(wb.key) === 'sniper') hitstop(0.045);
            if (b.frag) explode(e.x, e.y, b.dmg * 0.6, 50, { small: true, knock: 8, stagger: 0.1 }); // v1.12 레이븐 파편
            if (b.pierce-- <= 0) { b.life = 0; break; }
          }
        }
      } else {
        if (World.inSafe(b.x, b.y)) { b.life = 0; break; }
        if (!p.dead && (p.x - b.x) ** 2 + (p.y - b.y) ** 2 < (p.r + (b.r || 3)) ** 2) {
          damagePlayer(b.dmg, b.x - b.vx * 0.6, b.y - b.vy * 0.6, b.by); b.life = 0; break; // v1.17 날아온 방향
        }
      }
    }
  }
  G.bullets = G.bullets.filter(b => b.life > 0);
}

function updateGrenades(dt) {
  const p = G.player, later = [];
  for (const g of G.grenades) {
    g.t += dt;
    const k = Math.min(1, g.t / g.dur);
    g.x = lerp(g.sx, g.tx, k); g.y = lerp(g.sy, g.ty, k); g.h = Math.sin(k * Math.PI) * 40;
    if (k >= 1) {
      g.done = true;
      if (g.kind) { Gadgets.land(g); continue; } // v1.14 화염병 · 섬광탄
      if (g.tdmg) { explode(g.x, g.y, g.tdmg, g.tr, { small: true, knock: 14, stagger: 0.3, tag: g.tag }); continue; } // v1.26 박격 포탑
      const base = SkillCalc.grenadeDmg(p) * (p.buffs.adren > 0 ? 1 + SkillCalc.adrenDmg(p) : 1) * (perk('demolition') ? 1.3 : 1);
      const dmg = base * (g.child ? 0.35 : g.mod === 'b' ? 0.8 : 1) * (g.second ? 0.5 : 1), r = SkillCalc.grenadeR(p) * (g.child ? 0.55 : g.second ? 0.8 : 1);
      if (g.echo && !g.child) later.push({ sx: g.x, sy: g.y, x: g.x, y: g.y, tx: g.x, ty: g.y, t: 0, dur: 1, second: true }); // v1.22 연쇄 폭발
      explode(g.x, g.y, dmg, r, { knock: g.child ? 12 : 30, stagger: g.child ? 0.2 : 0.6, small: g.child });
      hitstop(g.child ? 0.02 : 0.05);
      if (g.mod === 'a' && !g.child && !g.second) for (let i = 0; i < 4; i++) { // v1.11 집속탄
        const a = i / 4 * TAU + rand(-0.4, 0.4), d = rand(55, 90);
        later.push({ sx: g.x, sy: g.y, x: g.x, y: g.y, tx: g.x + Math.cos(a) * d, ty: g.y + Math.sin(a) * d, t: 0, dur: 0.35, child: true });
      }
      if (g.mod === 'b' && !g.child && !g.second) G.fires.push({ x: g.x, y: g.y, r: r * 0.85, t: 0, life: 4, tick: 0, dmg: base * 0.22 * 0.5 }); // 소이탄 (0.5초마다)
    }
  }
  G.grenades = G.grenades.filter(g => !g.done).concat(later);
  // v1.11 소이탄 불길: 0.5초마다 안의 적에게 피해
  for (const f of G.fires) {
    f.t += dt; f.tick -= dt;
    if (f.tick <= 0) { f.tick = 0.5; for (const e of G.enemies) if (e.hp > 0 && Math.hypot(e.x - f.x, e.y - f.y) < f.r + e.r) damageEnemy(e, f.dmg, false, undefined, { noProc: true, blast: true, fire: true }); }
  }
  G.fires = G.fires.filter(f => f.t < f.life);
  Skill3.update(dt); // v2.1.65
}

// v1.7.1 장비가 땅에 닿는 순간의 연출 — 드랍이 귀해진 만큼 등급별로 확실하게
// v1.12 보스 고유 장비 굴림: 기본 확률 + 못 얻을 때마다 +3% (얻으면 초기화)
// v1.53 신화 무기: 정해진 곳에서만 낮은 확률 (못 얻을 때마다 확률 +pity) · 레벨 제한이 높아 미리 주워 둘 수도 있음
// v1.61.2 시험용 (MYTH_TEST): 새 게임·불러오기 모두 바로 Lv26 + 신화 3종 (가방, 꽉 차면 창고) · 한 번만
function mythTestGrant(P) {
  if (!MYTH_TEST || !P) return false;
  if (P.level < 26) { const n = 26 - P.level; P.level = 26; P.exp = 0; P.statPoints = (P.statPoints || 0) + n * 3; P.sp = (P.sp || 0) + n; P.hp = PlayerStats.maxHp(P); }
  if (P.mythTestGot) return false;
  P.mythTestGot = true; P.stash = P.stash || [];
  for (const k of Object.keys(WEAPONS).filter(k => WEAPONS[k].myth)) { const w = makeMyth(k, P.level); w.isNew = true; if (Bag.place(w, P.inventory)) P.inventory.push(w); else P.stash.push(w); }
  setTimeout(() => { if (G.player !== P) return; UI.toast('시험 모드: Lv26 · 신화 무기 3종', '가방(꽉 차면 창고)에 래피드 블래스터 · F-20 · OX-20 · 능력치(C)·스킬(K) 포인트도 같이'); log('시험 모드: Lv26 · 신화 무기 3종을 받았다.', '#ff8a3d'); UI.refreshInventory(); }, 2000);
  return true;
}
// v2.0.9 만렙 테스트 계정 (시험판 주소 hangang-test 에서만 보임 · 슬롯 3 · 실서버 저장과 따로) — 전 지역 탐방용: Lv40 · 장비 풀세트 · 무적 (F9 로 켜고 끔)
function makeTester() {
  const P = newPlayer('테스터'), L = 40;
  P.level = L; P.exp = 0; P.credits = 999999; P.statPoints = 0; P.sp = L; P.mapV = 4;
  P.stats = { str: 5 + 29, dex: 5 + 29, vit: 5 + 29, agi: 5 + 30 }; // 레벨마다 3점 = 117점을 고르게
  P.quest = { ch: V3_OPEN ? 7 : CHAPTERS.length, step: 0, active: false, progress: 0 }; // 이야기 끝 (모든 지역 열림) · v2.0.42 인천 편이 열려 있으면 8장 직전(서울 편 끝)에서 시작
  P.labKills = 1; P.towerKills = 1; P.hellOpen = 1; P.god = true; P.tips = Object.keys(TIPS); P.hints = [];
  const w = (k, r) => { const it = makeWeapon(k, L, r); return it; };
  P.equip = { w1: w('rifle', 4), w2: w('shotgun', 4), armor: makeArmor('bsuit', L, 4), helmet: makeHelmet('bvisor', L, 4), belt: makeBelt(2), bag: makeBag(3) };
  // v2.1.55 입어 보기용: 무기 · 방어구 · 헬멧 · 벨트 · 가방 전부 (창고 증축 3단계 = 96칸) · 요구 레벨은 무시 (P.tester)
  P.tester = true; P.camp = Object.assign(P.camp || {}, { store: 3 });
  P.mats = { scrap: 999, chip: 999 }; P.medals = 999; // v2.1.69 건축 · 제작 · 강화 재료와 작전 훈장도 넉넉히
  P.stash = [...Object.keys(WEAPONS).map(k => WEAPONS[k].myth ? makeMyth(k, L) : makeWeapon(k, L, 4)), ...Object.keys(ARMORS).map(k => makeArmor(k, L, 4)), ...Object.keys(HELMETS).map(k => makeHelmet(k, L, 4)), ...[1, 2, 3].map(t => makeBelt(t, L)), ...[1, 2, 3].map(t => makeBag(t))];
  P.inventory = [makeConsumable('medkit', 20), makeConsumable('ammo', 20)];
  for (const k of Object.keys(AMMO)) P.ammo[k] = AMMO_CAP[k] || 300;
  P.hp = PlayerStats.maxHp(P);
  return P;
}
function makeMyth(key, level) { const w = makeWeapon(key, Math.max(level, WEAPONS[key].lvl), 5); w.name = WEAPONS[key].name; w.v2134 = true; return w; }
function rollMyth(src, level, dropAt) {
  const p = G.player, DF = curDiff(), D = src === 'hard' ? DF && DF.elite : MYTH_DROP[src]; // v1.66 하드·헬 엘리트 신화
  if (!MYTH_LIVE || !D || p.level < MYTH_MIN || level < MYTH_MIN) return false; // v2.1.134 완전 후반부에서만
  const dm = src === 'hard' ? 1 : DF ? DF.myth : 1; // v1.66 난이도 배율 (v1.98.13 던전 하드 ×2)
  p.mythPity = p.mythPity || {};
  if (Math.random() < (D.chance + (p.mythPity[src] || 0) * D.pity) * dm * MYTH_RARE) { p.mythPity[src] = 0;
    const all = Object.keys(WEAPONS).filter(k => WEAPONS[k].myth), had = (p.codex && p.codex.myth) || {}, fresh = all.filter(k => !had[k]); // v1.63 아직 확보 못 한 신화부터
    dropAt('item', { item: makeMyth(pick(fresh.length ? fresh : all), level) }); return true; }
  p.mythPity[src] = (p.mythPity[src] || 0) + 1; return false;
}
function rollUnique(from, level, dropAt, mul = 1) { // mul: v1.98.13 던전 하드 메아리 ×1.5
  const uid = Object.keys(UNIQUES).find(k => UNIQUES[k].from === from), p = G.player;
  if (!uid) return;
  p.uniqPity = p.uniqPity || {};
  const ch = (UNIQUES[uid].chance + (p.uniqPity[uid] || 0) * 0.03) * mul;
  if (Math.random() < ch) { p.uniqPity[uid] = 0; dropAt('item', { item: makeUnique(uid, level) }); }
  else p.uniqPity[uid] = (p.uniqPity[uid] || 0) + 1;
}

// 바닥 아이템 줍기 (v1.88 「바꾸기」 카드도 이것) — 가방에 들어가면 true
function pickupItem(d) {
  const p = G.player, it = d.item;
  if (!addItem(it)) return false;
  if (p.raid && it.kind !== 'cons' && !it.raid && !d.own) it.raid = true; // 이번 출격에서 주운 것 (가져온 장비를 잠깐 내려놨다 주운 것은 아님)
  if (it.kind === 'att') { p.rec = p.rec || {}; p.rec.parts = p.rec.parts || {}; p.rec.parts[it.key] = 1; } // v2.1.0 부품 수집 (업적)
  const r = it.rarity || 0, up = isUpgrade(p, it);
  SFX.play('item', Math.min(4, r)); Juice.loot(it, d.x, d.y); // v1.29 알림 카드 · 가방으로 날아가는 아이콘
  log(`획득: ${itemName(it)}${it.count > 1 ? ' x' + it.count : ''}${up ? ' (장착 장비보다 좋음)' : ''}`, RARITIES[r].color);
  if (r >= 2) {
    floatText(p.x, p.y - 30, `${RARITIES[r].name} 장비!`, RARITIES[r].color, 16 + r * 2);
    G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.7, color: RARITIES[r].color, r: 60 + r * 15 });
  }
  if (r >= 3) { // v2.0.117 영웅 이상을 주울 때: 몸 주위로 번쩍 · 이름이 떠오름 · 전설은 한 번 더 멈춤 (먹는 순간의 손맛)
    burst(p.x, p.y, RARITIES[r].color, 14 + r * 8, 140 + r * 40, 0.7, 3); floatText(p.x, p.y - 52, itemName(it), RARITIES[r].color, 13 + r);
    if (up) floatText(p.x, p.y - 70, '▲ 더 좋은 장비', '#8fe08a', 13);
    if (r >= 4) { hitstop(0.1); G.flash = { color: RARITIES[r].color, t: 0, life: 0.5, a: 0.3 }; }
  }
  d.gone = true;
  return true;
}
function dropReveal(d, r) {
  const c = RARITIES[r].color, p = G.player;
  if (d.kind === 'item' && d.item.rarity === 5) { // v1.53 신화: 붉은 금빛 기둥 · 가장 긴 멈춤
    const mc = RARITIES[5].color;
    SFX.play('legend', 4); burst(d.x, d.y, mc, 70, 320, 1.1, 4); burst(d.x, d.y, '#ffe08a', 40, 220, 0.8, 3);
    G.effects.push({ type: 'ring', x: d.x, y: d.y, t: 0, life: 1.4, color: mc, r: 260 }); G.effects.push({ type: 'ring', x: d.x, y: d.y, t: 0, life: 0.9, color: '#ffe08a', r: 150 });
    floatText(d.x, d.y - 56, RARITIES[5].name, mc, 26);
    hitstop(0.3); G.shake = Math.max(G.shake, 16); G.flash = { color: mc, t: 0, life: 1.2, a: 0.55 };
    UI.toast(`${RARITIES[5].name} 무기`, `${itemName(d.item)} — ${WEAPONS[d.item.key].role}`);
    log(`${RARITIES[5].name} 무기가 떨어졌다: ${itemName(d.item)}`, mc);
    return;
  }
  if (d.kind === 'item' && d.item.unique) { // v1.12 고유 장비: 분홍 빛기둥 + 긴 멈춤
    const uc = '#ff5aa0';
    SFX.play('legend', 4); burst(d.x, d.y, uc, 50, 260, 0.9, 4); burst(d.x, d.y, '#ffd76a', 20, 180, 0.6, 3);
    G.effects.push({ type: 'ring', x: d.x, y: d.y, t: 0, life: 1.1, color: uc, r: 200 });
    floatText(d.x, d.y - 52, '고유 장비', uc, 22);
    hitstop(0.2); G.shake = Math.max(G.shake, 12); G.flash = { color: uc, t: 0, life: 0.9, a: 0.5 };
    UI.toast('고유 장비', `${itemName(d.item)}: ${UNIQUES[d.item.unique].desc}`);
    log(`고유 장비가 떨어졌다: ${itemName(d.item)}`, uc);
    return;
  }
  if (r < 2) { if (d.kind === 'item' && d.item.kind !== 'cons') { SFX.play('item', r); burst(d.x, d.y, c, 6, 70, 0.3, 2); } return; }
  SFX.play(r >= 4 ? 'legend' : 'item', r);
  burst(d.x, d.y, c, 10 + r * 8, 120 + r * 40, 0.6, 3);
  G.effects.push({ type: 'ring', x: d.x, y: d.y, t: 0, life: 0.6 + r * 0.1, color: c, r: 50 + r * 25 });
  if (d.kind === 'item' && d.item.set) { const S = SETS[d.item.set]; floatText(d.x, d.y - 46, `${S.name} 세트`, S.color, 17 + r * 2); log(`세트 장비가 떨어졌다: ${itemName(d.item)}`, S.color); } // v1.12
  else floatText(d.x, d.y - 46, RARITIES[r].name, c, 15 + r * 3);
  if (r >= 3) { // 영웅 이상: 화면이 잠깐 멈추고 번쩍
    hitstop(r >= 4 ? 0.22 : 0.1); G.shake = Math.max(G.shake, r >= 4 ? 13 : 6); // v2.0.117 멈춤 · 번쩍을 더 길고 세게 (드랍이 귀해진 만큼 떨어지는 순간이 이벤트)
    G.flash = { color: c, t: 0, life: r >= 4 ? 1.0 : 0.5, a: r >= 4 ? 0.55 : 0.3 };
    if (r >= 4) { burst(d.x, d.y, '#fff2c0', 40, 260, 0.9, 3); G.effects.push({ type: 'ring', x: d.x, y: d.y, t: 0, life: 1.0, color: '#fff2c0', r: 170 }); }
    else burst(d.x, d.y, c, 18, 190, 0.7, 3);
    UI.toast(r >= 4 ? '전설 장비' : `${RARITIES[r].name} 장비`, itemName(d.item) + (isUpgrade(p, d.item) ? ' (지금 장비보다 좋음)' : ''));
    log(`${RARITIES[r].name} 장비가 떨어졌다: ${itemName(d.item)}`, c);
  }
}

function updateDrops(dt) {
  const p = G.player;
  for (const d of G.drops) {
    if (d.kind === 'credits' && !d.econ) { d.econ = true; d.amount = Math.max(1, Math.round(d.amount * ECON.cr)); } // v1.25 땅에 떨어지는 크레딧 절반
    const r = d.kind === 'item' && d.item.kind !== 'cons' ? d.item.rarity || 0 : 0;
    if (d.z === undefined) { // v1.7.1 튀어나오기: 적 자리에서 포물선으로 솟았다가 한 번 튕기고 착지
      const a = rand(0, TAU), s = rand(30, 70);
      d.z = 6; d.vz = d.kind === 'item' ? 170 + r * 30 : rand(90, 130); d.vx = Math.cos(a) * s; d.vy = Math.sin(a) * s; d.bounce = 0;
    }
    if (!d.landed) {
      d.vz -= 560 * dt; d.z += d.vz * dt;
      const nx = d.x + d.vx * dt, ny = d.y + d.vy * dt;
      if (World.groundOk(nx, ny) && !(d.kind === 'item' && World.circleBlocked(nx, ny, 6))) { d.x = nx; d.y = ny; } // v2.0 강물에도 안 떨어짐 // v1.96.2 아이템은 차 · 상자 몸체 안으로도 튀어 들어가지 않게
      if (d.z <= 0 && d.vz < 0) {
        d.z = 0;
        if (d.bounce++ === 0 && d.vz < -90) { d.vz = -d.vz * 0.32; d.vx *= 0.4; d.vy *= 0.4; }
        else { d.landed = true; d.vz = 0; if (!d.seen) { d.seen = true; dropReveal(d, r); } }
      }
      if (r >= 2 && G.particles.length < partCap() + 100 && Math.random() < 0.7) G.particles.push({ x: d.x + rand(-3, 3), y: d.y + rand(-3, 3), vx: rand(-14, 14), vy: rand(-14, 14), t: 0, life: 0.5, color: RARITIES[r].color, size: 2 + (r >= 4 ? 1 : 0), z: d.z + 8, vz: rand(10, 40) }); // v2.0.117 등급 높은 장비는 날아오르는 동안 색 꼬리
      d.t += dt; continue; // 공중에선 줍지 않음
    }
    d.t += dt;
    if (p.dead) continue;
    const dd = dist(p, d);
    if (dd < 90 && d.kind !== 'item') { // 자석 효과
      const a = angleTo(d, p); d.x += Math.cos(a) * 260 * dt; d.y += Math.sin(a) * 260 * dt;
    }
    if (d.kind === 'item' && !d.noPick && dd < 90 && dd > 20 && World.circleBlocked(d.x, d.y, 6)) { const a = angleTo(d, p); d.x += Math.cos(a) * 200 * dt; d.y += Math.sin(a) * 200 * dt; } // v1.96.2 막힌 곳(차 · 벽 안)에 떨어진 아이템은 가까이 가면 끌려옴
    if (d.noPick && dd > 40) d.noPick = false; // v1.88 내려놓은 것: 한 번 떨어졌다 와야 다시 주움
    if (dd < 24 && !d.noPick) {
      if (d.kind === 'credits' && p.raid) p.raid.credits += d.amount; // 탈출해야 확정
      if (d.kind === 'credits') { p.credits += d.amount; creditText(p, d.amount); d.gone = true; SFX.play('coin'); }
      else if (d.kind === 'ammo') { const t = d.ammo || ammoPick(p), n = addAmmo(p, t, d.amount * AMMO[t].k); floatText(p.x, p.y - 26, n ? `+${n}` : '가득', n ? AMMO[t].color : '#999', 12, 'ammo_' + t); /* v2.1.93 「가득 (1030)」 → 「가득」 */ d.gone = true; SFX.play('ammo'); }
      else if (d.kind === 'item' && (G.stackFull = null, !pickupItem(d))) { if (G.stackFull) { if (!d.warned) { d.warned = true; floatText(p.x, p.y - 30, `${CONSUMABLES[G.stackFull].name} 최대 ${consCap(G.stackFull)}개`, '#aaa', 12); } } else BagSwap.offer(d); } // v1.88 꽉 찼으면 「바꾸기」 카드 (예전: 「인벤토리가 가득 찼습니다」 한 줄)
    }
    if (d.t > 120) d.gone = true;
  }
  G.drops = G.drops.filter(d => !d.gone);
}

// ---------------- 업데이트 ----------------
const AGGRO_MUL = 0.6, AGGRO_NEAR = 130; // v2.1.34
function update(dt) {
  G.time += dt;
  if (G.player && !Number.isFinite(G.player.credits)) G.player.credits = 0; // v2.1.83 어떤 이유로든 크레딧이 숫자가 아니게 되면 바로 0 (NaN 이면 상점 · 강화 비교가 모두 통과돼 무한 구매가 됨)
  const p = G.player;
  p.playTime += dt;
  if ((G.combatT = (G.combatT || 0) - dt) <= 0) { // v1.47.1 싸우는 중: 팁 미룸 · 로그 2줄만
    G.combatT = 0.25; const p = G.player;
    G.combat = !!p.raid && G.enemies.some(e => e.hp > 0 && e.state === 'chase' && Math.abs(e.x - p.x) + Math.abs(e.y - p.y) < 700);
    document.body.classList.toggle('combat', G.combat); UI.flushToast();
  }
  Tips.update(dt);
  FirstRun.update(dt); // v1.45
  Tut.update(); // v1.54 처음 할 일
  UI.smsUpdate(dt); // v1.56 긴급재난문자
  Camp.broadcast && Camp.broadcast(dt); // v1.56 캠프 안내방송
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x < 0 || p.y < 0 || p.x > World.W * TILE || p.y > World.H * TILE) { // v1.98.33 위치가 깨지거나 맵 밖이면 안전한 곳으로 (사망 뒤 화면이 텅 비던 것 방어)
    const c = World.map === 'camp' ? World.campCenter() : (World.edgePts && World.edgePts[0]) || World.campCenter(); p.x = c.x; p.y = c.y; p.rollT = 0; p.kbx = p.kby = 0; clearInput();
  }
  if (!p.dead) {
    const mv = moveInput();
    if (p.rollT > 0) { // 회피 중: 빠르게 미끄러지다 감속
      const sp = ROLL.speed * (0.3 + 0.7 * p.rollT / ROLL.dur);
      p.rollT -= dt;
      World.move(p, Math.cos(p.rollA) * sp * dt, Math.sin(p.rollA) * sp * dt);
      if (p.rollT <= 0 && armorLegend('afterimage')) { explode(p.x, p.y, p.level * 14 * playerDamageMul(true), 80, { small: true, knock: 18, stagger: 0.5 }); G.effects.push({ type: 'ring', x: p.x, y: p.y, t: 0, life: 0.35, color: '#c9a0ff', r: 90 }); } // v1.12 잔상
      for (let i = 0; i < 2; i++) G.particles.push({ x: p.x + rand(-5, 5), y: p.y + rand(-5, 5), vx: -Math.cos(p.rollA) * rand(20, 60) + rand(-20, 20), vy: -Math.sin(p.rollA) * rand(20, 60) + rand(-20, 20), t: 0, life: rand(0.3, 0.55), color: 'rgba(150,140,120,0.55)', size: rand(4, 7), z: 2, vz: 14 }); // 바닥 먼지
    } else if (mv) {
      const { wx, wy, amt } = mv;
      const l = Math.hypot(wx, wy), sp = PlayerStats.speed(p) * dt * amt * vertMul(wx, wy) * World.slow(p.x, p.y) * (1 - ADS.k * (1 - clamp(0.6 * attMul(curWeapon(), 'adsMove'), 0.3, 1))) * attMul(curWeapon(), 'move'); // v1.50 앵글 손잡이 · 4배 · 드럼 // v1.6 물속은 느림
      World.move(p, wx / l * sp, wy / l * sp);
      p.walkT = (p.walkT || 0) + dt;
    }
    Ambience.playerStep(p, dt, !!mv && !(p.rollT > 0)); // v1.35 바닥별 발소리
    if (IS_TOUCH) Touch.aimUpdate(p); // 모바일 오른쪽 조이스틱 → 조준점·사격
    Pad.aimUpdate(p); // v1.91 게임패드 오른쪽 스틱 → 조준점 · RT 사격
    let aimAt = Iso.toWorld(input.mx, input.my, 20); // 가슴 높이 조준
    const hv = IS_TOUCH ? null : hoverEnemy(input.mx, input.my); // v1.66 마우스가 적 그림 위면 그 적을 조준 (머리·몸 위를 눌러도 발밑 판정에 맞게) · 위쪽 = 머리
    p.aimTarget = hv && hv.e; p.aimHead = !!(hv && hv.head);
    if (hv) aimAt = { x: hv.e.x, y: hv.e.y };
    if (IS_TOUCH) { // v1.69 모바일 헤드샷: 멈춰 선 채 같은 적을 MOBILE_HS_T초 겨누면 머리 조준 (움직이거나 구르면 처음부터)
      const TL = Pad.on ? Pad.lock : Touch.lock, L = TL && TL.hp > 0 ? TL : null;
      if (L && L === p.mLock && !mv && !(p.rollT > 0)) p.mLockT = (p.mLockT || 0) + dt; else { p.mLock = L; p.mLockT = 0; }
      p.aimTarget = L; p.aimHead = !!L && p.mLockT >= MOBILE_HS_T && enemyScreenH(L) >= 30;
    }
    if (p.aimTarget) { const T = p.aimTarget, H = enemyScreenH(T), hz = T.def.flying ? 40 : 0; p.aimZ = IS_TOUCH ? (p.aimHead ? H * 0.88 / ISO_K : hz ? hz + H * 0.4 / ISO_K : BULLET_Z) : clamp((Iso.sy(T.x, T.y) - input.my) / ISO_K, 6, hz + H * 0.95 / ISO_K); } // v2.1.125 겨눈 높이 (PC · 패드 = 조준점 · 폰 = 머리/몸)
    p.aim = Math.atan2(aimAt.y - p.y, aimAt.x - p.x); p.aimPt = aimAt; p.aimPtT = G.time;
    if (input.down && !(p.rollT > 0)) playerAttack();
    p.bloom = Math.max(0, (p.bloom || 0) - dt * 1.5);
    if (p.reloadT > 0) { p.reloadT -= dt; if (p.reloadT <= 0) { p.reloadT = 0; finishReload(); } }
    glRecharge(p, dt); // v1.52 OX-20 유탄
    Needs.tick(p, dt); // v2.1.23 허기 · 목마름
    // 캠프 안에서는 천천히 회복
    const mh = PlayerStats.maxHp(p);
    if (World.inSafe(p.x, p.y) && p.hp < mh) p.hp = Math.min(mh, p.hp + mh * 0.012 * dt); // v1.57 캠프 회복 8%/초 → 1.2%/초 (바로 채우려면 의무병)
    else if (p.hp < mh) p.hp = Math.min(mh, p.hp + PlayerStats.regen(p) * dt); // 체력 스탯·옵션 재생
  }
  p.rollCd = (p.rollCd || 0) - dt;
  if ((p.stamT = (p.stamT || 0) - dt) <= 0) p.stam = Math.min(100, p.stam + ROLL.regen * dt); // 스태미나 회복
  p.atkT -= dt; p.hurtT -= dt; p.swingT -= dt; if (G.time - (p.lastShot || -9) > 0.4) p.heat = Math.max(0, (p.heat || 0) - dt * 0.8); p.recoilT = (p.recoilT || 0) - dt; G.noAmmoT -= dt;
  for (let i = 0; i < SKILLS.length; i++) p.skillCd[i] = Math.max(0, (p.skillCd[i] || 0) - dt); // v1.26 스킬 5개
  p.buffs.rapid = Math.max(0, p.buffs.rapid - dt);
  p.buffs.adren = Math.max(0, p.buffs.adren - dt);
  p.buffs.perfect = Math.max(0, (p.buffs.perfect || 0) - dt); // v1.65 완벽 회피
  p.invT = Math.max(0, (p.invT || 0) - dt);
  p.buffs.shield = Math.max(0, (p.buffs.shield || 0) - dt);
  p.buffs.stim = Math.max(0, (p.buffs.stim || 0) - dt);
  if (p.buffs.regen > 0 && !p.dead) { p.buffs.regen -= dt; p.hp = Math.min(PlayerStats.maxHp(p), p.hp + (p.regenRate || 0) * dt); }

  spawnEnemies(dt);
  updateBossSpawn(dt);
  Interiors.update();
  Raid.update(dt);
  Scavenge.update(dt);
  RaidEvents.update(dt); // v1.10
  Hangang.update(dt); // v2.0 한강 물가 변이체
  Gadgets.update(dt); // v1.14 지뢰
  Turrets.update(dt); // v1.26 포탑
  Juice.update(dt); // v1.28
  Journal.update(dt); // v1.15 업적
  updateTension(dt); // v1.29 출격 긴장도 (음악 · 화면 톤)
  Music.update(dt); // v1.17 배경 음악
  Ambience.update(dt); // v1.35 환경음 · 울림
  if (!p.dead && p.hp < PlayerStats.maxHp(p) * 0.3 && World.map !== 'camp' && (G.beatT = (G.beatT || 0) - dt) <= 0) { G.beatT = 0.4 + p.hp / PlayerStats.maxHp(p) * 2.2; SFX.play('heart'); } // v1.17 저체력 심장 박동
  Nav.update(dt);
  updateEnemies(dt);
  Companion.update(dt); // v1.41 동료
  Settlement.update(dt); // v1.43 캠프 사람들
  Assault.update(dt);
  Bosses.updateField(dt);
  Bosses.updateLab(dt); // v1.5 연구소 키메라
  updateBullets(dt);
  updateGrenades(dt);
  Monsters.updateHazards(dt);
  updateDrops(dt);

  for (const pt of G.particles) {
    pt.t += dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; const dg = pt.drag ?? 0.9; pt.vx *= dg; pt.vy *= dg;
    if (pt.gz) pt.vz = (pt.vz || 0) - pt.gz * dt;
    if (pt.vz) pt.z = (pt.z ?? 16) + pt.vz * dt;
    if (pt.grow) pt.size += pt.grow * dt;
    if (pt.gz && pt.z <= 0) { pt.t = pt.life; if (pt.blood && Math.random() < 0.45 && G.decals.length < 150) G.decals.push({ x: pt.x, y: pt.y, r: rand(1.4, 3), a: rand(0, TAU), drop: true }); } // v2.1.11 핏방울이 바닥에 닿으면 작은 얼룩
  }
  for (const c of G.corpses) { // v1.32 시체 움직임 (밀려나기 · 날아가기 · 떨어지기)
    if (c.vx || c.vy) { const ox = c.x, oy = c.y; c.x += c.vx * dt; c.y += c.vy * dt; if (World.solidAt(c.x, c.y)) { c.x = ox; c.y = oy; c.vx = c.vy = 0; } const fr = c.z > 0 ? 0.99 : 0.82; c.vx *= fr; c.vy *= fr; if (Math.abs(c.vx) + Math.abs(c.vy) < 4) c.vx = c.vy = 0; }
    if (c.z > 0 || c.vz) { c.vz -= 600 * dt; c.z = Math.max(0, c.z + c.vz * dt); if (c.z === 0) { if (!c.dusted && (c.kind === 'blast' || c.kind === 'fall')) { c.dusted = true; vfxAt('vdust', c.x, c.y, 44, 0.5, { ground: true, grow: 0.5, a: 0.75 }); } if (c.kind === 'fall' && !c.landed) { c.landed = true; burst(c.x, c.y, '#ffc', 10, 160, 0.3, 2); G.effects.push({ type: 'boom', x: c.x, y: c.y, t: 0, life: 0.25, r: 22 }); } c.vz = 0; } }
    if (c.kind === 'fall' && Math.random() < dt * 14 && G.time - c.t0 < 2.5) G.particles.push({ x: c.x + rand(-4, 4), y: c.y + rand(-4, 4), vx: rand(-10, 10), vy: rand(-10, 10), t: 0, life: 0.9, color: '#444', size: rand(3, 5), z: c.z + 10, vz: 30 });
  }
  G.corpses = G.corpses.filter(c => G.time - c.t0 < 8);
  G.particles = G.particles.filter(pt => pt.t < pt.life);
  for (const t of G.texts) { t.t += dt; t.z += (t.bark ? 8 : 36) * dt; } // v2.1.86 말풍선은 거의 안 뜸
  G.texts = G.texts.filter(t => t.t < t.life);
  for (const ef of G.effects) ef.t += dt;
  G.effects = G.effects.filter(ef => ef.t < ef.life);

  if (!p.dead) { updateLandmarks(); updateRadiation(dt); }
  Story.update();

  // 지역 변경
  const z = World.zoneIndex(p.x, p.y);
  if (z !== G.zone) {
    G.zone = z;
    const zn = ZONES[z];
    log(z === 0 ? `${zn.name} (안전 지대)` : `${zn.name} 진입 (권장 Lv${zn.lvl[0]}~${zn.lvl[1]})`, z === 0 ? '#8f8' : '#fc8');
    if (zn.desc) log(`  ${zn.desc} · 특산: ${zn.gearText}`, '#c9b27a');
  }
  G.darkness = lerp(G.darkness, (ZONES[z].dark + (G.inside ? 0.15 : 0) + (G.assault && (G.assault.muts || []).includes('dark') ? 0.3 : 0)) * (armorLegend('nightVision') ? 0.4 : 1), dt * 1.5); // v1.12 야간 투시 // 실내는 조금 어둡게

  // 카메라
  G.shake *= Math.pow(0.002, dt);
  if (!Settings.shake) G.shake = 0; // 설정: 화면 흔들림 끔
  // v1.28 카메라 손맛: 부드럽게 따라가기 + 조준 방향으로 시야 내밀기 + 사격 반동 (순간이동·출격 땐 바로 맞춤)
  const ctx0 = (p.x - p.y) * ISO_K - VW / 2, cty0 = (p.x + p.y) * ISO_K / 2 - VH / 2 - 20;
  const F = G.camF || (G.camF = { x: ctx0, y: cty0 }), L = G.camLead || (G.camLead = { x: 0, y: 0 }), KK = G.kick || (G.kick = { x: 0, y: 0 });
  if (Math.hypot(ctx0 - F.x, cty0 - F.y) > 300) { F.x = ctx0; F.y = cty0; } else { const k = 1 - Math.pow(0.00005, dt); F.x += (ctx0 - F.x) * k; F.y += (cty0 - F.y) * k; }
  const lead = Settings.camLead !== false && !p.dead && !UI.anyOpen() && !IS_TOUCH;
  const cw0 = curWeapon(); ADS.k = clamp(ADS.k + (adsOn() ? dt / (0.15 * attMul(cw0, 'adsTime')) : -dt / 0.12), 0, 1); // 0.15초에 들어가고 0.12초에 풀림
  const far = (cw0 && wbase(cw0.key) === 'sniper' ? 1.6 : 1) * attMul(cw0, 'adsLead'), lm = 0.07 + 0.35 * ADS.k * far, lcx = 40 + 190 * ADS.k * far, lcy = 26 + 124 * ADS.k * far; // 조준하면 커서 쪽으로 더 멀리 (저격총은 더)
  const lx = lead || ADS.k > 0 ? clamp((input.mx - VW / 2) * lm, -lcx, lcx) : 0, ly = lead || ADS.k > 0 ? clamp((input.my - VH / 2) * lm, -lcy, lcy) : 0, kl = 1 - Math.pow(0.06, dt); // v2.0.105 평소엔 마우스를 따라 화면이 거의 안 밀리게 (조준할 때만 크게)
  L.x += (lx - L.x) * kl; L.y += (ly - L.y) * kl;
  const kd = Math.pow(0.0005, dt); KK.x *= kd; KK.y *= kd;
  const SA = Settings.shakeAmt; // v1.90 흔들림 세기 0~100% (반동 · 흔들림 둘 다)
  G.cam.x = F.x + L.x + (KK.x + rand(-G.shake, G.shake)) * SA;
  G.cam.y = F.y + L.y + (KK.y + rand(-G.shake, G.shake)) * SA;

  G.saveT += dt;
  if (G.saveT > 20) { G.saveT = 0; Bounty.refresh(); Weekly.refresh(); saveGame(); } // 자정이 지나면 의뢰 갱신
}

// v1.29 출격 긴장도 0~1: 경보 단계 · 출격 시간 · 아직 확정 안 된 전리품 · 체력 · 다가오는 적. 캠프에서는 0
// 음악(심장 박동·째깍임 층)과 화면 톤(가장자리 어둡게·붉게)이 따라감 — 전투 음악(쫓는 적 수)과는 따로
function updateTension(dt) {
  const p = G.player; let t = 0;
  if (p && p.raid && !p.dead && World.map !== 'camp') {
    let near = 0; for (const e of G.enemies) if (e.hp > 0 && e.state === 'chase' && Math.abs(e.x - p.x) + Math.abs(e.y - p.y) < 900) near++;
    const mh = PlayerStats.maxHp(p), loot = p.inventory.filter(i => i && i.raid).length * 0.04 + (p.raid.credits || 0) / 4000;
    t = (RaidEvents.alert || 0) * 0.15 + Math.min(0.2, p.raid.t / 1800) + Math.min(0.15, loot) + Math.max(0, 0.5 - p.hp / mh) * 0.8 + Math.min(0.35, near * 0.07);
    if (G.extractT > 0) t += 0.25; // 탈출 중
  }
  t = clamp(t, 0, 1);
  G.tension = (G.tension || 0) + (t - (G.tension || 0)) * Math.min(1, dt * (t > (G.tension || 0) ? 0.8 : 0.3));
}

// ---------------- 루프 ----------------
let lastT = performance.now();
function frame(now) {
  requestAnimationFrame(frame); // v1.49 먼저 다음 프레임을 예약 — 오류가 나도 게임이 멈추지 않게
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  try { Pad.poll(dt); } catch (e) { ErrNote.show(e); } // v1.91 게임패드 (타이틀 · 일시정지에서도)
  if (G.running) {
    try {
      if (G.paused) { /* 일시정지: 그리기만 */ }
      else if (Settings.bagPause && UI.anyOpen() && G.player && !G.player.dead) { input.down = false; } // v1.96 창을 연 동안 멈춤 (테스터: 가방 열면 일시정지) · 그리기만
      else if (G.fade && G.fade.hold && G.fade.t < G.fade.hold) { input.down = false; } // v2.1.34 그림 전환 중에는 월드 정지
      else if (G.story) { input.down = false; } // v2.1.66 이야기 카드가 떠 있는 동안 월드 정지
      else if (G.hitstop > 0) G.hitstop -= dt; // 타격 정지 중에는 월드 정지
      else { if (G.slowT > 0) G.slowT -= dt; update(G.slowT > 0 ? dt * 0.35 : dt); } // v1.65 완벽 회피 슬로모
      render();
      UI.updateHUD(dt);
      FpsWatch.tick(dt);
      Feedback.tick(dt); // v1.89 피드백 코드용 프레임
      if (Settings.fps) { const M = frame.m || (frame.m = { n: 0, t: 0, el: null }); M.n++; M.t += now - (M.last || now); M.last = now; if (M.t >= 500) { if (!M.el) { M.el = document.createElement('div'); M.el.id = 'fps-meter'; document.body.appendChild(M.el); } M.el.textContent = Math.round(M.n * 1000 / M.t) + ' FPS'; M.el.style.display = ''; M.n = 0; M.t = 0; } } else if (frame.m && frame.m.el) frame.m.el.style.display = 'none'; // v1.85 프레임 표시
    } catch (e) { ErrNote.show(e); }
  }
}

// v1.49 버벅임 감지 → v1.93 단계로: 출격 중 6초 평균이 초당 26프레임 아래면
//   ① 해상도 한 단계 내림 (높음 → 보통 → 낮음 · 설정이 「자동」일 때 · 기기에 기억)  ② 그래도면 저사양 모드 (조명 · 세부 · 울림 · 환경음 끔 · 한 번)
//   넉넉하면 (30초 동안 55프레임 이상) 해상도를 한 단계 올려 봄 — 올렸다가 다시 버벅이면 그 단계에서 멈춤 (오르락내리락 안 하게)
const FpsWatch = {
  acc: 0, n: 0, good: 0, capped: -1,
  tick(dt) {
    if (!G.player || !G.player.raid || G.paused || dt <= 0) { this.acc = this.n = 0; return; }
    this.acc += dt; this.n++;
    if (this.acc < 6) return;
    const fps = this.n / this.acc; this.acc = 0; this.n = 0;
    const auto = Settings.resMode === 'auto', lv = resLevel();
    if (fps < 26) {
      this.good = 0;
      if (auto && lv < 2) {
        try { localStorage.setItem('seoul2049-reslv', lv + 1); } catch (e) { /* 무시 */ }
        if (this.capped < 0 || lv + 1 > this.capped) this.capped = lv + 1; // 여기서 버벅였으니 이 위로는 다시 안 올림
        applyRes(); Feedback.note(`해상도 ${['높음', '보통', '낮음'][lv + 1]} (${Math.round(fps)}fps)`);
        if (!this.toldRes) { this.toldRes = true; const sw = !window.desktop && !IS_TOUCH && Feedback.gpu().soft; UI.toast(sw ? '그래픽 가속이 꺼져 있다' : '화면을 조금 낮췄다', sw ? `초당 ${Math.round(fps)}프레임. 브라우저 설정 → 시스템 → 「가능한 경우 그래픽 가속 사용」을 켜고 브라우저를 다시 켜면 훨씬 부드러워진다` : `화면이 초당 ${Math.round(fps)}프레임이라 해상도를 한 단계 내렸다 (설정의 화면 해상도)`); } // v2.1.77 그래픽 가속이 꺼져 있으면 그 안내
        return;
      }
      if (Settings.light) {
        try { if (localStorage.getItem('seoul2049-autolow')) return; localStorage.setItem('seoul2049-autolow', '1'); } catch (e) { /* 무시 */ }
        Object.assign(Settings, { light: false, detail: false, reverb: false, ambient: false }); Settings.save(); GroundCache.clear(); Feedback.note(`저사양 모드 (${Math.round(fps)}fps)`);
        UI.toast('화면이 버벅여서 저사양 모드를 켰다', `초당 ${Math.round(fps)}프레임이라 그래픽을 낮췄다. 설정에서 조명·세부 묘사를 다시 켤 수 있다`);
      }
      return;
    }
    if (fps >= 55 && auto && lv > 0 && (this.good += 6) >= 30) {
      this.good = 0;
      if (this.capped >= 0 && lv - 1 < this.capped) return; // 이번에 버벅였던 단계보다 위로는 안 감
      try { localStorage.setItem('seoul2049-reslv', lv - 1); } catch (e) { /* 무시 */ }
      applyRes(); Feedback.note(`해상도 ${['높음', '보통', '낮음'][lv - 1]} (넉넉)`);
    } else if (fps < 55) this.good = 0;
  },
};

// v1.49 오류 안내: 화면 위에 짧게 (게임은 계속 · 바로 저장) — 같은 오류는 한 번만
const ErrNote = {
  seen: new Set(), n: 0,
  show(e) {
    const msg = String(e && (e.message || e.reason || e)).slice(0, 160), where = e && e.stack ? String(e.stack).split('\n')[1] || '' : '';
    if (!this.seen.has(msg)) Feedback.err(msg, where.trim()); // v1.89 피드백 코드에 같이
    if (this.seen.has(msg) || this.n >= 3) return; this.seen.add(msg); this.n++;
    try { saveGame(); } catch (er) { /* 무시 */ }
    let el = document.getElementById('err-note');
    if (!el) { el = document.createElement('div'); el.id = 'err-note'; document.body.appendChild(el); }
    el.innerHTML = `<b>문제가 생겼다.</b> 진행은 저장했고 게임은 계속된다. 계속 이상하면 새로고침하고, 설정의 「피드백 복사」로 알려 주면 바로 고친다.  <br><span class="muted">${msg.replace(/</g, '&lt;')} ${where.trim().replace(/</g, '&lt;').slice(0, 90)}</span> <button id="err-copy">내용 복사</button> <button id="err-close">닫기</button>`;
    el.classList.remove('hidden');
    document.getElementById('err-close').onclick = () => el.classList.add('hidden');
    document.getElementById('err-copy').onclick = () => { try { navigator.clipboard.writeText(`${GAME_VERSION} ${msg} ${where}`); } catch (er) { /* 무시 */ } };
    clearTimeout(this.t); this.t = setTimeout(() => el.classList.add('hidden'), 15000);
  },
};
window.addEventListener('error', e => { if (e.error || e.message) ErrNote.show(e.error || e.message); });
window.addEventListener('unhandledrejection', e => ErrNote.show(e.reason));

// ---------------- 타이틀 ----------------
(function initTitle() {
  UI.init();
  if (SEASON2) { let done = String(SEASON); try { done = localStorage.getItem('seoul2049-season'); } catch (e) { /* 막힘 */ } // v1.98.22 v2.0 새 시즌 · v2.1.73 시즌 3: 옛 세이브는 숨은 백업(seoul2049-s<옛 시즌>-…)으로 옮기고 처음부터
    if (done !== String(SEASON)) { let had = false; const old = done || '1';
      try { for (const n of [1, 2, 3]) for (const sfx of ['', '-bak']) { const k = slotKey(n) + sfx, raw = localStorage.getItem(k); if (!raw) continue; had = true; const bk = 'seoul2049-s' + old + '-' + n + sfx; if (!localStorage.getItem(bk)) localStorage.setItem(bk, raw); localStorage.removeItem(k); }
        localStorage.setItem('seoul2049-season', String(SEASON)); localStorage.setItem('seoul2049-news', NEWS_V2.ver); } catch (e) { /* 막힘 */ }
      if (had) { const b = document.getElementById('season-body'), sc = document.getElementById('season-screen'), h = document.getElementById('season-head'); // v1.98.39 타이틀 위에 안내 (대화창은 타이틀에선 안 보였음)
        if (h) h.textContent = '새 시즌 · 처음부터';
        b.innerHTML = `<p style="line-height:1.7">게임이 많이 바뀌어서 <b class="c-accent">모든 진행을 처음부터</b> 다시 시작한다.<br><span class="muted">레벨 · 장비 · 창고 · 크레딧 · 이야기 · 업적 · 도감이 처음으로 돌아간다. 설정은 그대로다. 그동안 테스트해 줘서 고맙다.</span></p><div class="cr-head">이번 시즌에 달라진 것</div><ul class="news">${SEASON3_NEWS.map(t => `<li>${t}</li>`).join('')}</ul>`;
        sc.classList.remove('hidden'); document.getElementById('btn-season-close').onclick = () => sc.classList.add('hidden'); } }
  }
  if (!window.desktop && !IS_TOUCH && Feedback.gpu().soft) { const gw = document.getElementById('gpu-warn'); if (gw) { gw.innerHTML = ICON('warn') + ' 브라우저 <b>그래픽 가속</b>이 꺼져 있어 화면이 뚝뚝 끊길 수 있다.<br>크롬 · 엣지: 설정 → 시스템 → 「<b>가능한 경우 그래픽 가속 사용</b>」을 켜고 브라우저를 다시 켜자.'; gw.classList.remove('hidden'); } } // v2.1.77
  if (document.fonts) for (const f of ['12px GameHead', '12px GameSans', 'bold 12px GameSans', '12px Pen']) document.fonts.load(f); // v1.39 캔버스 글씨용 글꼴 미리 읽기
  Sprites.loadAll();
  { const tp = document.getElementById('title-part'); if (tp) tp.textContent = (V3_OPEN ? PARTS.map(x => partLabel(x.n)).join('   ') : partLabel(1)) + (DEMO ? ' · 체험판' : ''); } // v2.0.49 타이틀 파트 표기
  document.getElementById('version-label').textContent = GAME_VERSION + (/\.vercel\.app$/.test(location.hostname) ? ' · ' + location.hostname : ''); if (IS_TOUCH) document.getElementById('title-screen').appendChild(document.getElementById('version-label')); /* v2.1.117 폰은 제목이 축소(transform)돼 구석 고정이 안 먹고 로고와 겹치던 것 */ // v1.83.1 접속 주소도 (기기마다 같은 주소인지 확인용)
  // v1.83.1 저장은 「주소마다」 따로 — 배포마다 바뀌는 임시 주소(…-a1b2c3d4e-….vercel.app)로 들어오면 매 패치 저장이 비어 보임 → 알림
  if (/\.vercel\.app$/.test(location.hostname) && !/-git-/.test(location.hostname) && /-(?=[a-z]*\d)(?=\d*[a-z])[a-z0-9]{9}-/.test(location.hostname)) {
    const w = document.getElementById('addr-warn'); w.classList.remove('hidden');
    w.innerHTML = ICON('warn') + ' 지금 주소는 패치마다 바뀌는 임시 주소다. 저장은 주소마다 따로 남아서 다음 패치 땐 비어 보인다. 늘 같은 주소(즐겨찾기 · 홈 화면)로 들어오고, 옮길 땐 설정의 세이브 코드를 쓰자.';
  }
  { // v1.49 첫 로딩: 그림을 다 받을 때까지 진행 막대 (느린 회선에서 빈 화면처럼 보이던 것)
    const bar = document.createElement('div'); bar.id = 'load-bar'; bar.innerHTML = '<div class="lb-fill"></div><span>그림 불러오는 중…</span>';
    document.querySelector('.title-main').appendChild(bar);
    // v1.50.9 다 받기 전엔 시작 버튼을 막음 (그림 없이 시작해 코드로 그린 임시 모양이 보이다가 천천히 바뀌던 것) · 30초가 지나면 그냥 열어 줌
    const bN = document.getElementById('btn-new'), bC = document.getElementById('btn-continue'); for (const b of [bN, bC]) b.classList.add('wait'); // 누르기만 막음 (이어서 버튼의 켜짐/꺼짐은 세이브가 정함)
    const had = hasSave(); // v2.1.138 「새로 시작」은 첫 출격에 쓸 그림만 받으면 열림 · 「이어서」는 어떤 장비 · 지역일지 몰라 전부
    const pre = L => { if (!had) for (const q of L) { const im = new Image(); (StoryCard.pre = StoryCard.pre || []).push(im); im.src = artURL(q.img + '.png'); } }; setTimeout(() => pre(PROLOGUE.slice(0, 1)), 1000); // 프롤로그 첫 장만 미리 · 나머지는 시작 버튼이 열린 뒤
    const t0 = performance.now(), tick = () => {
      const late = performance.now() - t0 > 30000, e = Sprites.eTotal ? Sprites.eDone / Sprites.eTotal : 0, all = Sprites.total ? Sprites.done / Sprites.total : 0, k = had ? all : e;
      if ((e >= 1 || late) && bN.classList.contains('wait')) { bN.classList.remove('wait'); pre(PROLOGUE.slice(1)); } if (all >= 1 || late) bC.classList.remove('wait');
      bar.firstChild.style.width = Math.round(k * 100) + '%'; bar.lastChild.textContent = `그림 불러오는 중… ${Math.round(k * 100)}%`;
      if (k >= 1 || late) { bar.classList.add('done'); setTimeout(() => bar.remove(), 600); if (all < 1 && !late) setTimeout(tick2, 300); } else setTimeout(tick, 120); };
    const tick2 = () => { if (Sprites.done >= Sprites.total || performance.now() - t0 > 30000) bC.classList.remove('wait'); else setTimeout(tick2, 300); };
    tick();
  }
  const btnC = document.getElementById('btn-continue');
  let save = null;
  // v1.37 슬롯 고르기: 슬롯마다 이름 · 레벨 · 장 · 플레이 시간
  const slots = () => {
    save = loadSave();
    document.getElementById('slot-row').innerHTML = [1, 2, 3].map(n => { const s = loadSave(n), p = s && s.p;
      return `<button class="slot${n === SAVE_SLOT ? ' on' : ''}" data-slot="${n}"><b>No.${n}</b>${p ? `<span class="who">${p.name}</span><span class="meta">Lv${p.level} · ${(p.quest && p.quest.ch) || 0}장 · ${Math.floor((p.playTime || 0) / 3600)}h ${String(Math.floor((p.playTime || 0) % 3600 / 60)).padStart(2, '0')}m</span>` : '<span class="empty">빈칸</span>'}</button>`; }).join(''); // v1.38 명단 한 줄
    document.querySelectorAll('#slot-row .slot').forEach(b => { b.onclick = () => { SAVE_SLOT = +b.dataset.slot; try { localStorage.setItem('seoul2049-slot', SAVE_SLOT); } catch (e) { /* */ } SFX.play('click'); slots(); }; });
    btnC.disabled = !save; btnC.textContent = '이어서';
  };
  slots();
  // v1.98.3 주소 이사 (이름이 「폐허의 도시」로 바뀜): 브라우저 저장은 주소마다 따로라서, 옛 주소에선 「세이브 들고 새 주소로」 한 번에
  //   옛 주소: 세이브 3칸 · 설정 · 확대를 한 덩어리로 묶어 새 주소 뒤(#move=…)에 붙여 엶 (서버로 보내는 것 없음 — 주소창 안에서만)
  //   새 주소: #move= 를 읽어 빈 칸엔 바로 넣고, 이미 저장이 있는 칸은 물어봄 → 주소창에서 지움
  const MOVE = { from: ['seoul2049.vercel.app'], to: 'https://cityofruins-guard4.vercel.app/' }; // v2.0 버셀이 cityofruins.vercel.app 를 배정하지 않아 (이미 쓰이는 이름) 실제 배정된 주소(Assigned Domains)로 — 예전 값은 남의 사이트일 수 있어 세이브를 실어 보내면 안 됨
  if (false && MOVE.from.includes(location.hostname)) { // v2.0.2 새 주소(cityofruins-guard4)가 버셀 로그인 벽 뒤에 있어 테스터가 접근 요청 메일을 보냄 — 공개 확인 전까지 안내줄을 숨김 (옛 주소 seoul2049 는 그대로 잘 열림)
    const w = document.getElementById('addr-warn'); w.classList.remove('hidden'); w.classList.add('move');
    w.innerHTML = SEASON2 ? '게임 이름이 <b>「폐허의 도시」</b>로 바뀌면서 새 주소를 쓴다. <button id="btn-move">새 주소로 가기</button>' : '게임 이름이 <b>「폐허의 도시」</b>로 바뀌면서 주소를 옮겼다. <button id="btn-move">세이브 들고 새 주소로 가기</button>';
    document.getElementById('btn-move').onclick = () => {
      if (SEASON2) { location.href = MOVE.to; return; } // v2.0 새 시즌: 옮길 세이브 없음 (옛 세이브는 초기화 · 백업) — 세이브를 주소에 싣지 않음
      const pack = { v: 1, slots: {}, settings: null, zoom: null };
      try { for (const n of [1, 2, 3]) { const r = localStorage.getItem(slotKey(n)); if (r) pack.slots[n] = r; } pack.settings = localStorage.getItem('seoul2049-settings'); pack.zoom = localStorage.getItem('seoul2049-zoom'); } catch (e) { /* 저장 불가 */ }
      location.href = MOVE.to + '#move=' + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(pack)))));
    };
  }
  if (location.hash.startsWith('#move=')) {
    let pack = null; try { pack = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(location.hash.slice(6)))))); } catch (e) { pack = null; }
    history.replaceState(null, '', location.pathname + location.search);
    if (pack && pack.slots) {
      const put = [], ask = [];
      for (const [n, raw] of Object.entries(pack.slots)) { let sv = null; try { sv = JSON.parse(raw); } catch (e) { /* 깨진 칸 */ } if (!validSave(sv)) continue; sanitizeSave(sv); (loadSave(+n) ? ask : put).push([+n, sv]); }
      const write = ([n, sv]) => { try { localStorage.setItem(slotKey(n), JSON.stringify(sv)); } catch (e) { /* 저장 불가 */ } };
      put.forEach(write);
      try { if (pack.settings && !localStorage.getItem('seoul2049-settings')) localStorage.setItem('seoul2049-settings', pack.settings); if (pack.zoom && !localStorage.getItem('seoul2049-zoom')) localStorage.setItem('seoul2049-zoom', pack.zoom); } catch (e) { /* 저장 불가 */ }
      const done = () => { slots(); const w = document.getElementById('addr-warn'); w.classList.remove('hidden'); w.textContent = `옛 주소의 세이브를 가져왔다 (${put.length}칸). [이어서]를 누르면 된다. 이제 이 주소를 즐겨찾기나 홈 화면에 추가해 두자.`; };
      const next = () => { const c = ask.shift(); if (!c) return done(); Ask.show(`슬롯 ${c[0]}에 이미 저장이 있어요 (이 주소). 옛 주소의 「${c[1].p.name} Lv${c[1].p.level}」로 바꿀까요?`, () => { write(c); put.push(c); next(); }, next); };
      next();
    }
  }
  // v2.0 타이틀이 화면 높이보다 크면 통째로 줄여서 맞춤 (폰 가로 전체 화면에서 위 · 아래가 잘리던 것 — 옛 주소 안내줄 · 감사 줄이 늘어난 뒤)
  { const m = document.querySelector('.title-main'); if (m) { const fit = () => { m.style.transform = ''; const s = Math.max(0.5, Math.min(1, (innerHeight - 8) / (m.offsetHeight || 1))); m.style.transformOrigin = 'center center'; if (s < 0.995) m.style.transform = `scale(${s.toFixed(3)})`; };
      fit(); window.addEventListener('resize', fit); window.addEventListener('orientationchange', () => setTimeout(fit, 200)); if (window.ResizeObserver) new ResizeObserver(fit).observe(m); setTimeout(fit, 600); setTimeout(fit, 2500); } }
  // v1.98.1 크레딧은 타이틀 「크레딧」에서 (설정 화면 맨 아래에 있던 것)
  { const th = document.getElementById('title-thanks'); if (th && TESTERS.length) { th.innerHTML = `<span class="tt-h">테스트에 도움 주신 분들</span><span class="tt-n">${TESTERS.join(' · ')}</span><span class="tt-s">고맙습니다</span>`; th.classList.remove('hidden'); } } // v1.98.38 타이틀에도 (크레딧 링크가 작아 잘 안 보였음)
  document.getElementById('btn-credits').onclick = () => {
    const row = (k, v) => `<div class="cr-row"><span>${k}</span><b>${v}</b></div>`;
    document.getElementById('credits-body').innerHTML = row('제작 · 기획 · 아트 디렉션', 'GuardK111') + row('프로그래밍', 'Claude Code') + row('그림 · 배경 음악', 'Gemini (AI 생성 · 가공)') + row('효과음', 'Kenney · OpenGameArt 기여자 (artisticdude · StarNinjas · qubodup · Zane Little Music · bart · Tabasco · yd · BMacZero · AntumDeluge · Kresiek) — CC0') + row('코드 점검', 'ChatGPT')
      + (TESTERS.length ? `<div class="cr-head">테스트에 도움 주신 분</div><div class="cr-names">${TESTERS.join(' · ')}</div><div class="muted">고맙습니다</div>` : '')
      + `<div class="muted cr-ver">${GAME_VERSION} · <a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a></div>`;
    document.getElementById('credits-screen').classList.remove('hidden');
  };
  document.getElementById('btn-credits-close').onclick = () => document.getElementById('credits-screen').classList.add('hidden');
  document.getElementById('btn-new').onclick = () => {
    if (save && !Ask.ok(`슬롯 ${SAVE_SLOT}의 「${save.p.name} Lv${save.p.level}」 저장이 지워집니다. 새로 시작할까요?`, () => document.getElementById('btn-new').onclick())) return;
    const name = document.getElementById('name-input').value.replace(/[<>]/g, '').trim() || '생존자'; // v1.84.1 이름에 HTML 글자 금지
    startGame(null, name);
  };
  btnC.onclick = () => save && startGame(save);
  { // v2.1.95 스팀 상점 링크: 주소가 있을 때만 · 타이틀은 마이작(무료 체험판)에서만 · PC 앱(스팀판)에서는 안 보임
    const go = () => { try { window.open(STEAM_URL, '_blank', 'noopener'); } catch (e) { location.href = STEAM_URL; } };
    const bs = document.getElementById('btn-steam'), be = document.getElementById('btn-ending-steam');
    if (STEAM_URL && !window.desktop) { if (DEMO) for (const b of [bs, be]) if (b) b.textContent = '스팀에서 찜하기'; if (bs && (window.MYZAK || DEMO)) { bs.classList.remove('hidden'); bs.onclick = go; } if (be) { be.classList.remove('hidden'); be.onclick = go; } }
  }
  const btnT = document.getElementById('btn-tester'); // v2.0.9 시험판 전용
  if (TEST_BUILD && btnT) {
    btnT.classList.remove('hidden');
    btnT.onclick = () => {
      const old = loadSave(3);
      if (old && !Ask.ok(`슬롯 3의 「${old.p.name} Lv${old.p.level}」 저장이 지워지고 만렙 테스트 계정이 생긴다. 계속할까?`, () => btnT.onclick())) return;
      SAVE_SLOT = 3; try { localStorage.setItem('seoul2049-slot', 3); } catch (e) { /* */ }
      startGame(null, '테스터'); G.player = Object.assign(G.player, makeTester()); G.player.hp = PlayerStats.maxHp(G.player); saveGame();
    };
  }
  document.getElementById('btn-title-import').onclick = () => { // v1.83.1 다른 기기·주소의 세이브를 타이틀에서 바로 (설정 → 세이브 코드 만들기로 받은 것)
    const code = prompt(`세이브 코드를 붙여 넣는다 (슬롯 ${SAVE_SLOT}에 들어감)`); if (!code || !code.trim()) return;
    try {
      const raw = decodeURIComponent(escape(atob(code.trim()))), s = JSON.parse(raw);
      if (s && s.p && s.season !== SEASON) { alert('지난 시즌 세이브라 불러올 수 없다. 새 시즌은 모두 처음부터 시작한다.'); return; } // v2.1.73
      if (!validSave(s)) throw new Error('bad');
      sanitizeSave(s);
      if (save && !confirm(`슬롯 ${SAVE_SLOT}의 「${save.p.name} Lv${save.p.level}」 위에 ${josa(`「${s.p.name} Lv${s.p.level}」`, '을를')} 덮어쓸까요?`)) return;
      localStorage.setItem(slotKey(SAVE_SLOT), JSON.stringify(s)); slots(); alert(`${josa(`「${s.p.name} Lv${s.p.level}」`, '을를')} 불러왔다. [이어서]를 누르면 된다.`);
    } catch (e) { alert('세이브 코드가 맞지 않다.'); }
  };
  document.getElementById('btn-respawn').onclick = respawn;
  window.addEventListener('beforeunload', () => saveGame());
  window.addEventListener('pagehide', () => { if (G.running) saveGame(); });
  // v1.85 안드로이드 뒤로 가기 (앱 · 브라우저 공통): 열린 창 닫기 → 게임 중이면 일시정지 → 일시정지·타이틀에서 2초 안에 한 번 더 누르면 저장하고 나감
  if (history.pushState) {
    history.pushState({ s2049: 1 }, '');
    let lastBack = 0;
    const hint = txt => { let h = document.getElementById('back-hint'); if (!h) { h = document.createElement('div'); h.id = 'back-hint'; document.body.appendChild(h); } h.textContent = txt; h.classList.remove('hidden'); clearTimeout(hint.t); hint.t = setTimeout(() => h.classList.add('hidden'), 2000); };
    window.addEventListener('popstate', () => {
      const vis = id => { const el = document.getElementById(id); return !!el && !el.classList.contains('hidden'); };
      if (vis('raid-summary')) document.getElementById('btn-summary-ok').click();
      else if (G.running && UI.anyOpen()) UI.closeAll();
      else if (G.running && !G.paused && !(G.player && G.player.dead) && !vis('title-screen')) Pause.toggle();
      else if (Date.now() - lastBack < 2000) { if (G.running) saveGame(); history.back(); return; }
      else { lastBack = Date.now(); hint('뒤로 가기를 한 번 더 누르면 나갑니다 (저장됨)'); if (G.running) saveGame(); }
      history.pushState({ s2049: 1 }, '');
    });
  }
  // v1.85 서비스 워커: 한 번 켠 뒤로는 오프라인에서도 실행 (https · localhost 에서만)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {})); // v1.83.1 모바일은 beforeunload 가 잘 안 옴 — 앱 전환·탭 닫기·새로고침 때 저장
  document.addEventListener('visibilitychange', () => { if (document.hidden && G.running) saveGame(); });
  requestAnimationFrame(frame);
})();
