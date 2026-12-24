// 공용 유틸리티
const TAU = Math.PI * 2;

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angleTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }; // a-b (-π~π)
const fmt = n => Math.floor(n).toLocaleString('ko-KR');

// 가중치 랜덤 선택: [[value, weight], ...]
function weighted(list) {
  let total = 0;
  for (const [, w] of list) total += w;
  let r = Math.random() * total;
  for (const [v, w] of list) { if ((r -= w) < 0) return v; }
  return list[list.length - 1][0];
}
// 터치 기기 (v0.14 모바일): 손가락이 주 입력이면 가상 조이스틱 UI 사용
const IS_TOUCH = typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window && navigator.maxTouchPoints > 0));

// v2.1.87 조사 붙이기: josa('한 대장', '이가') → '한 대장이' · 「이(가)」「을(를)」처럼 괄호로 둘 다 쓰던 것 대신 받침을 보고 하나만
// p: '이가' · '을를' · '은는' · '와과' · 끝의 괄호 · 따옴표 · 태그는 건너뛰고 마지막 글자로 판단 (숫자 · 영문 끝도 읽는 소리로)
function josa(w, p) {
  if (typeof Lang !== 'undefined' && Lang.code === 'en') return w; // 영어에는 조사가 없음
  const s = String(w).replace(/<[^>]*>/g, '').replace(/[\s)\]」』"'.,!?·]+$/, ''), ch = s.slice(-1), c = ch.charCodeAt(0);
  const b = c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 !== 0 : /[0-9]/.test(ch) ? '013678'.includes(ch) : /[lmnr]/i.test(ch);
  const P = { 이가: ['이', '가'], 을를: ['을', '를'], 은는: ['은', '는'], 와과: ['과', '와'] }[p] || ['', ''];
  return w + (b ? P[0] : P[1]);
}

// v2.1.135 거리 간판 · 현수막 · 역 이름판은 영어판에서도 한글 그대로 (서울이니까) — 나머지 캔버스 글자는 Lang 이 번역
function signText(c, t, x, y) { (c.rawFillText || c.fillText).call(c, t, x, y); }

// v2.1.95 마이작(전체이용가) 모드: 피 · 핏안개 · 핏자국을 회색 먼지로 (index.html 이 window.MYZAK 을 정함)
const NO_GORE = typeof window !== 'undefined' && !!window.MYZAK;
const GORE_GRAY = 'rgba(116,110,100,0.95)'; // 피 그림을 이 색으로 덮어 칠함 (vfxTint)
function goreCol(c) { // 붉은 계열 색 → 회색 먼지 색 (마이작 모드에서만)
  if (!NO_GORE || typeof c !== 'string') return c;
  const m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i), rgb = m ? (m[1].length === 3 ? m[1].split('').map(h => parseInt(h + h, 16)) : [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16))) : (c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/) || []).slice(1, 4).map(Number);
  if (rgb.length < 3 || !(rgb[0] > rgb[1] * 2 && rgb[0] > rgb[2] * 2)) return c;
  const v = Math.round(70 + (rgb[0] / 255) * 60), a = (c.match(/rgba\([^)]*,\s*([\d.]+)\)/) || [])[1];
  const hx = n => n.toString(16).padStart(2, '0');
  return a ? `rgba(${v},${v - 4},${v - 10},${a})` : `#${hx(v)}${hx(v - 4)}${hx(v - 10)}`; // # 형식으로 (핏안개 등은 # 색을 쪼개 rgba 로 만듦)
}
