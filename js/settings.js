// 설정 (v0.15): 기기 저장, 저사양·모바일용 옵션
const Settings = {
  light: true,   // 조명 효과 (끄면 단순 어둠 — 가벼움)
  weather: true, // v2.1.19 비 · 안개 · 먼지 오버레이
  shake: true,   // 화면 흔들림 (v1.90부터 shakeAmt > 0 과 같음)
  shakeAmt: IS_TOUCH ? 0.7 : 1, // v1.90 흔들림 세기 0~1 (폰은 작은 화면이라 기본 70%)
  vibrate: true, // v1.90 폰 진동
  camLead: true, // v1.28 조준 방향으로 시야 내밀기
  rmbAim: true,  // v1.49.9 PC 오른쪽 클릭 = 조준 (끄면 예전처럼 회피)
  dmgNum: true,  // 피해 숫자
  detail: true,  // v1.11 세부 묘사 (옥상 난간·물탱크 · 1층 셔터 · 도로 마모 · 차 디테일)
  tips: true,    // 도움말 팁 (v1.0)
  sound: true,   // 효과음 (v0.16)
  bgm: true,     // v1.17 배경 음악
  musicVol: 0.5,
  volume: 0.7,
  reverb: !(('ontouchstart' in window) || navigator.maxTouchPoints > 0), // v1.37 울림 (모바일은 기본 끔 — CPU)
  ambient: true, // v1.37 환경음
  xray: false,   // v1.37 건물에 가려진 적 투시 윤곽 (v2.0.90 기본 끔 — 건물 뒤 적은 안 보이는 게 맞음 · 설정에서 켤 수 있음)
  foeMark: 'none', // v2.0.48 적 표시: 'none' 기본 · 'ring' 발밑 작은 빨간 원 · 'outline' 빨간 테두리 (예전 「적 테두리」 켜짐이 기본이라 너무 캐주얼해 보였음)
  pcFull: true, // v2.0.48 PC: 시작은 전체 화면 (Alt+Enter 로 창 모드)
  winW: 1280, // v2.0.48 PC 창 모드 가로 크기 (1280 · 1600 · 1920 · 2560)
  mip: true,     // v1.49 그림 축소 캐시 (끄면 원본을 매번 줄여 그림 — 문제 확인용)
  keys: null,    // v1.37 조작 키 (null = 기본)
  textScale: null, // v1.64 글자 크기 (null = 기본: PC 1.15 · 모바일 1.0) — 「글자가 너무 작다」 피드백
  cb: false, // v1.92 색약 모드
  bagPause: true, // v1.96 출격 중 창(가방 · 능력치 · 스킬 · 임무 · 설정)을 열면 멈춤
  autoFire: false, // v1.96 폰 자동 공격 (탄이 무한이 아니라 기본 끔 — 화면 「자동」 버튼으로)
  nearHud: true, // v1.94 캐릭터 옆 상태 (체력 · 회피 · 탄 · 버프)
  resMode: 'auto', // v1.93 화면 해상도: 'auto' · '0' 높음 · '1' 보통 · '2' 낮음
  fps: false, // v1.85 프레임 표시 (저가폰 측정)
  fullscreen: true, // v1.45.2 모바일: 화면을 처음 누르면 전체 화면 (나갔다가도 다시 누르면 돌아감)
  load() { // v1.84.10 외부 점검: 아는 항목만 · 기본값과 같은 자료형만 · 음량은 0~1 · 글자 크기는 0.8~1.6
    try {
      const s = JSON.parse(localStorage.getItem('seoul2049-settings') || '{}'); if (!s || typeof s !== 'object') return;
      for (const k of Object.keys(s)) {
        if (!(k in this) || typeof this[k] === 'function') continue;
        const d = this[k], v = s[k];
        if (k === 'textScale') this.textScale = v === null ? null : Number.isFinite(+v) ? clamp(+v, 0.8, 1.6) : null;
        else if (k === 'keys') this.keys = v && typeof v === 'object' && !Array.isArray(v) ? v : null;
        else if (k === 'foeMark') this.foeMark = ['none', 'ring', 'outline'].includes(v) ? v : 'none';
        else if (typeof d === 'boolean') this[k] = !!v;
        else if (typeof d === 'number') { if (Number.isFinite(+v)) this[k] = /vol/i.test(k) ? clamp(+v, 0, 1) : +v; }
        else if (d === null || typeof d === typeof v) this[k] = v;
      }
      if (s.shake === false && s.shakeAmt === undefined) this.shakeAmt = 0; // 예전에 흔들림을 끈 사람은 0%
      this.shakeAmt = clamp(+this.shakeAmt || 0, 0, 1); this.shake = this.shakeAmt > 0;
      try { if (!localStorage.getItem('seoul2049-xray-off')) { this.xray = false; localStorage.setItem('seoul2049-xray-off', '1'); } } catch (e) { /* 무시 */ } // v2.0.90 한 번 끔으로 맞춤 (이후 사용자가 켠 값은 유지)
    } catch (e) { /* 저장 불가 */ }
  },
  save() { try { localStorage.setItem('seoul2049-settings', JSON.stringify({ fps: this.fps, light: this.light, shake: this.shake, shakeAmt: this.shakeAmt, cb: this.cb, nearHud: this.nearHud, autoFire: this.autoFire, bagPause: this.bagPause, resMode: this.resMode, vibrate: this.vibrate, dmgNum: this.dmgNum, detail: this.detail, sound: this.sound, bgm: this.bgm, musicVol: this.musicVol, volume: this.volume, tips: this.tips, reverb: this.reverb, ambient: this.ambient, xray: this.xray, foeMark: this.foeMark, pcFull: this.pcFull, winW: this.winW, keys: this.keys, fullscreen: this.fullscreen, textScale: this.textScale, camLead: this.camLead, rmbAim: this.rmbAim, mip: this.mip })); } catch (e) { /* 저장 불가 */ } },
};
// v1.37 키 바꾸기: 행동 → 키 (소문자 e.key). 벨트 1~8 · ESC 는 고정
const KEY_DEFAULTS = { up: 'w', left: 'a', down: 's', right: 'd', dodge: ' ', reload: 'r', swap: 'q', interact: 'e', inventory: 'i', stats: 'c', skills: 'k', quest: 'j', settings: 'o', belt: 'b', compCmd: 'f', useMed: 'x', gl: 'g', eat: 'v', map: 'm' };
const KEY_NAMES = { up: '위로 이동', left: '왼쪽 이동', down: '아래로 이동', right: '오른쪽 이동', dodge: '회피', reload: '재장전', swap: '무기 교체', interact: '상호작용', inventory: '가방', stats: '능력치', skills: '스킬', quest: '미션', settings: '설정', belt: '벨트(소모품) 칸 등록', compCmd: '동료 명령', useMed: '구급상자 (바로)', eat: '먹고 마시기 (급한 쪽부터)', gl: '유탄 (OX-20)', map: '큰 지도' };
function keyOf(act) { return (Settings.keys && Settings.keys[act]) || KEY_DEFAULTS[act]; }
function keyLabel(k) {
  if (typeof Pad !== 'undefined' && Pad.on) { const act = Object.keys(KEY_DEFAULTS).find(a => keyOf(a) === k), pl = act && Pad.label(act); if (pl) return pl; } // v1.91 패드를 쓰는 중이면 패드 버튼 글자
  return k === ' ' ? 'Space' : k.startsWith('arrow') ? ({ arrowup: '↑', arrowdown: '↓', arrowleft: '←', arrowright: '→' })[k] : k.length === 1 ? k.toUpperCase() : k; }
// v1.92 색약 모드: 탈출 지점이 하늘색이 되므로 안내 글의 「초록 ◎ · 초록 원」도 같이
function cbText(s) { return Settings.cb && typeof s === 'string' ? s.replace(/초록( ?◎| 원)/g, '하늘색$1') : s; }
Settings.load();
if (document.body) document.body.classList.toggle('cb', Settings.cb);
// v1.64 글자 크기: HUD 글자 칸은 그대로 · 창은 덜 키움 (화면 밖으로 안 넘치게)
// v2.1.54 PC는 화면 높이에 맞춰 자동으로 키움 (1080p 에서 1.3배 · 720p 1.15배) · 설정에서 직접 고르면 그 값 · 모바일은 1
function autoScale() { return (('ontouchstart' in window) || navigator.maxTouchPoints > 0) ? 1 : Math.round(Math.max(1.15, Math.min(1.45, innerHeight / 830)) * 20) / 20; }
function textScale() { return Settings.textScale || autoScale(); }
function applyTextScale() {
  const t = textScale(), r = document.documentElement.style;
  r.setProperty('--ts', t); r.setProperty('--tsp', 1 + (t - 1) * 0.6);
  // 하단 칸(벨트·스킬·메뉴 버튼)은 넓은 화면에서만 키움 · 가운데 칸과 왼쪽 메뉴 버튼이 겹치지 않는 한도까지
  r.setProperty('--hs', innerWidth >= 1500 && !(('ontouchstart' in window) || navigator.maxTouchPoints > 0) ? Math.max(1, Math.min(1 + (t - 1) * 0.7, (innerWidth / 2 - 28) / 700)).toFixed(3) : 1);
}
applyTextScale(); window.addEventListener('resize', applyTextScale);
// v2.0.110 웹(PC 브라우저): 새 게임 · 이어하기를 누르면 전체 화면으로 시작 (브라우저는 클릭이 있어야 전체 화면이 됨)
if (!window.desktop && !IS_TOUCH) document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#btn-new, #btn-continue') && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }, true);
// v2.0.48 웹(PC 브라우저)에서도 Alt+Enter = 전체 화면 ↔ 창 (PC 앱은 앱 쪽에서 처리)
if (!window.desktop && !IS_TOUCH) window.addEventListener('keydown', e => { if (e.altKey && e.key === 'Enter') { e.preventDefault(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); } });
