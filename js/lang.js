// v2.1.16 영어 지원 틀 (1단계). v2.1.136 언어 정하기: ?lang= 주소 → 설정 · 첫 화면에서 고른 것 → 기기 언어(한국어가 없으면 영어) 순서
// 방식: ① 데이터의 이름 · 설명(무기 · 방어구 · 적 · 지역 · 스킬 …)을 시작할 때 영어로 바꿔 끼움 ② 화면에 들어오는 글자(HTML · 로그 · 알림)를 MutationObserver 가 사전으로 바꿈
// 사전: js/lang_en.js (EN_DICT 정확히 같은 글 · EN_PATTERNS 숫자가 들어간 글). 사전에 없는 글은 한국어 그대로 → 사전을 늘리면 번역이 늘어남. 진행도: Lang.coverage()
const EN_READY = true; // v2.1.137 번역 완료: 설정 · 첫 화면에 언어 선택이 보이고, 한국어를 안 쓰는 기기는 자동으로 영어 (false 면 시험판에서만)
const Lang = {
  code: 'ko',
  KEY: 'seoul2049-lang', // PC 앱 파일 백업 · 「내 데이터 전부 삭제」에 같이 들어가는 이름
  miss: new Set(),
  show: false, // 설정에 언어 칸을 보일지 (번역이 다 끝나기 전엔 시험판 · ?lang 주소에서만)
  // 언어 정하기 (이 파일을 읽을 때 바로): ?lang= 주소 → 고른 것 → 기기 언어. 영어면 사전 파일을 이어서 불러옴 (한국어로 하는 사람은 안 받음)
  pick() {
    const open = EN_READY || TEST_BUILD, dev = [...(navigator.languages || []), navigator.language || 'ko'];
    let c = open && !dev.some(l => /^ko/i.test(l)) ? 'en' : 'ko';
    try { // 처음 온 사람만 기기 언어로 정하고 기억. 이미 하던 사람(저장이 있음)은 고르기 전까지 한국어 그대로
      const m = /[?&]lang=(ko|en)\b/.exec(location.search), had = [1, 2, 3].some(n => localStorage.getItem(slotKey(n)));
      c = (m && m[1]) || localStorage.getItem(this.KEY) || localStorage.getItem('seoul_lang') || (had ? 'ko' : c);
      if (open || m) localStorage.setItem(this.KEY, c);
    } catch (e) { const m = /[?&]lang=(ko|en)\b/.exec(location.search); if (m) c = m[1]; }
    this.code = c === 'en' ? 'en' : 'ko';
    this.show = open || /[?&]lang=/.test(location.search);
    if (this.code === 'en') document.write(`<script src="${document.currentScript.src.replace(/lang\.js/, 'lang_en.js')}"><\/script>`);
  },
  init() {
    if (typeof EN_DICT === 'undefined') this.code = 'ko'; // 사전을 못 받았으면 한국어로
    const ts = document.getElementById('title-save');
    if (this.show && ts) { const a = document.createElement('a'), to = this.code === 'en' ? 'ko' : 'en'; a.id = 'btn-lang'; a.textContent = to === 'en' ? 'English' : '한국어'; a.onclick = () => this.set(to); ts.prepend(a, ' · '); } // 첫 화면에서도 바꾸기
    if (this.code !== 'en') return;
    for (const L of [ENEMIES, ELITES]) for (const d of Object.values(L)) d.ko = d.name; // 도감 처치 기록은 한국어 이름으로 저장 (Journal.foeKey)
    document.documentElement.lang = 'en';
    this.walk(WEAPONS, 0); this.walk(ARMORS, 0); this.walk(HELMETS, 0); this.walk(ENEMIES, 0); this.walk(ZONES, 0); this.walk(MAPS, 0); this.walk(RARITIES, 0);
    for (const k of ['CONSUMABLES', 'SKILLS', 'PERKS', 'PERK_TIERS', 'AFFIXES', 'AFFIX', 'STATS', 'SETS', 'UNIQUES', 'BELTS', 'AMMO', 'MODS', 'CHAPTERS', 'ELITES', 'ACHIEVEMENTS', 'TIPS', 'ATTACHMENTS', 'BAGS', 'DUNGEONS', 'LEGENDARY', 'DIFFS', 'PASSIVES', 'PASSIVE_BRANCHES', 'SKILL_MODS', 'COMPANIONS', 'MEAL_BUFFS', 'PARTS', 'MATS']) { try { const o = (0, eval)(k); if (o) this.walk(o, 0); } catch (e) { /* 없는 이름은 건너뜀 */ } }
    this.canvas(); for (const k of ['alert', 'confirm', 'prompt']) { const f = window[k].bind(window); window[k] = (s, ...a) => f(this.tr(s), ...a); }
    this.dom(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') this.node(m.target); else for (const n of m.addedNodes) this.dom(n); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  },
  set(code) {
    let ok = false; try { localStorage.setItem(this.KEY, code); ok = localStorage.getItem(this.KEY) === code; } catch (e) { /* 저장이 막힌 곳 */ }
    const u = new URL(location.href); if (ok && !u.searchParams.has('lang')) return location.reload();
    if (ok) u.searchParams.delete('lang'); else u.searchParams.set('lang', code); location.replace(u.href); // 주소의 ?lang= 이 방금 고른 언어를 덮어쓰지 않게
  },
  // 한국어 글 → 영어 (없으면 그대로)
  tr(s, d) {
    if (this.code !== 'en' || typeof s !== 'string' || !/[가-힣]/.test(s)) return s;
    const t = s.trim(); let r = EN_DICT[t];
    if (r !== undefined) return s.replace(t, () => r);
    { const m = /^(\d+\. |\(\d+\) )(.+)$/.exec(t); if (m) return s.replace(t, () => m[1] + this.tr(m[2], d)); } // 「2. 목표」
    r = this.tpl(t, d || 0); if (r !== null) return s.replace(t, () => r);
    for (const [re, f] of EN_PATTERNS) { const m = re.exec(t); if (m) return s.replace(t, typeof f === 'function' ? f(...m.slice(1)) : t.replace(re, f)); }
    r = this.split(t, d || 0); if (r !== null) return s.replace(t, () => r);
    if (this.miss.size < 4000) this.miss.add(t); // 아직 번역이 없는 글 (EN=1 balance-bot 이 모아 봄)
    return s;
  },
  // v2.1.135 값이 끼는 문장: EN_TPL = { '장비 {}개를 {}에 맡겼다': 'Stored {1} gear in {2}' } — {} 는 차례대로, 옮긴 쪽은 {1} {2} 로 순서를 바꿀 수 있음. 낀 값도 사전을 거침
  tpl(t, d) {
    if (d > 3) return null;
    if (!this.tpls) {
      const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const unit = /^(초|개|발|명|층|칸|회|배|점|마리|분|시간|번|단계|등급|일(?! )|포인트|페이즈|h|m|s)/; // 세는 말 앞은 숫자만
      const hole = '([\\s\\S]*?)';
      for (const o of [EN_DICT, EN_TPL]) for (const k of Object.keys(o)) if (k.startsWith('· ') && !(k.slice(2) in o)) o[k.slice(2)] = o[k].replace(/^· /, ''); // 앞의 · 없이도 찾게
      this.tpls = Object.keys(EN_TPL).map(k => {
        const p = k.split('{}'), fix = p.join('');
        let re = p.map(esc).reduce((a, b, i) => a + (p[i] === '/' || (b === '/' && i) || unit.test(b) ? '([\\d,.:~+-]*)' : b === ' ' && i && p[i + 1] ? '([\\s\\S]*)' : hole) + b); // 「{}/{}」는 숫자만 · 「{} {}」는 앞쪽이 길게
        if (k.startsWith('{} ')) re = '(?:' + (k.startsWith('{} {}') ? '([\\s\\S]*)' : hole) + ' )?' + re.slice(re.indexOf(')') + 2); // 앞 · 뒤 칸은 아이콘이거나 비어 있을 수 있음
        if (k.endsWith(' {}')) re = re.slice(0, -hole.length - 1) + '(?: ' + hole + ')?';
        return { re: new RegExp('^' + re + '$'), key: p.reduce((a, b) => b.trim().length > a.length ? b.trim() : a, ''), n: fix.length, weak: fix.replace(/[\s·]/g, '').length < 2 && !unit.test(p[1] || '') && !unit.test(p[2] || ''), out: EN_TPL[k] };
      }).sort((a, b) => b.n - a.n); // 고정 글이 긴 것부터 맞춰 봄
    }
    for (const q of this.tpls) {
      if (!t.includes(q.key)) continue; const m = q.re.exec(t); if (!m || (q.weak && m.slice(1).some(x => /[가-힣]/.test(x || '')))) continue; // 「{}개」처럼 짧은 틀은 숫자에만
      let i = 0; return q.out.replace(/\{(\d*)\}/g, (_, n) => this.tr(m[n ? +n : ++i] ?? '', d + 1)).replace(/^\s+(?=\S)/, q.out[0] === ' ' ? ' ' : '').trimEnd();
    }
    return null;
  },
  // 이어 붙인 글 (「피해 13~16 · 탄창 12 · 요구 Lv1」): 나눠서 하나씩 번역. 앞뒤 숫자 · 기호 · [키] 는 떼고 봄
  split(t, d) {
    if (d > 7) return null;
    const T = x => this.tr(x, d + 1); let m;
    for (const sep of [' · ', ' / ', ' → ', ' ▲ ', ' ▼ ']) if (t.includes(sep)) return t.split(sep).map(T).join(sep);
    if ((m = /^([·▲▼◆+\-]|\[[^\]]*\]|[\d.,₵%:~×+\/-]+)(\s*)(.+)$/.exec(t))) return m[1] + m[2] + T(m[3]);
    if ((m = /^(.+?)\s*([·:]|\s[\d.,₵%~×+\/-]+m?)$/.exec(t))) return T(m[1]) + (m[2] === '·' ? ' ·' : m[2]);
    if (t.endsWith(' (')) return T(t.slice(0, -2)) + ' (';
    if (/[.!?…] /.test(t)) return t.split(/(?<=[.!?…]) /).map(T).join(' ');
    if (t.includes(': ')) return t.split(': ').map(T).join(': ');
    if ((m = /^(.*?)\s*\(([^()]*)\)\s*(.*)$/.exec(t))) return [m[1] && T(m[1]), '(' + T(m[2]) + ')', m[3] && T(m[3])].filter(Boolean).join(' ');
    if (t.includes(', ')) return t.split(', ').map(T).join(', ');
    if (t.includes('·')) return t.split('·').map(T).join(', ');
    return null;
  },
  // v2.1.135 캔버스에 그리는 글자(이름표 · 떠오르는 글 · 지도 · 이동 화면)도 사전을 거치게. 영어일 때만 끼우므로 한국어판은 그대로
  canvas() {
    const P = CanvasRenderingContext2D.prototype, memo = new Map();
    const t = s => { if (typeof s !== 'string') return s; let r = memo.get(s); if (r === undefined) { if (memo.size > 3000) memo.clear(); memo.set(s, r = this.tr(s)); } return r; };
    P.rawFillText = P.fillText;
    for (const k of ['fillText', 'strokeText', 'measureText']) { const f = P[k]; P[k] = function (s, ...a) { return f.call(this, t(s), ...a); }; }
  },
  walk(o, d) {
    if (!o || d > 4) return;
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === 'string') { if (['name', 'desc', 'gearText', 'text', 'lab', 'label', 'sub', 'title', 'hint', 'brief', 'intro', 'lock', 'tag'].includes(k)) o[k] = this.tr(v); }
      else if (Array.isArray(v) || (v && typeof v === 'object' && d < 4)) this.walk(v, d + 1);
    }
  },
  node(n) { const v = n.nodeValue; if (v && /[가-힣]/.test(v)) { const r = this.tr(v); if (r !== v) n.nodeValue = r; } },
  dom(root) {
    if (!root) return;
    if (root.nodeType === 3) return this.node(root);
    if (root.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|CANVAS)$/.test(root.tagName)) return;
    for (const a of ['title', 'placeholder', 'aria-label']) { const v = root.getAttribute && root.getAttribute(a); if (v && /[가-힣]/.test(v)) root.setAttribute(a, this.tr(v)); }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) this.node(n);
    if (root.querySelectorAll) for (const e of root.querySelectorAll('[title],[placeholder]')) for (const a of ['title', 'placeholder']) { const v = e.getAttribute(a); if (v && /[가-힣]/.test(v)) e.setAttribute(a, this.tr(v)); }
  },
};
Lang.pick();
window.addEventListener('DOMContentLoaded', () => Lang.init());
