// v2.1.16 영어 지원 틀 (1단계). v2.1.136 언어 정하기: ?lang= 주소 → 설정 · 첫 화면에서 고른 것 → 기기 언어(한국어가 없으면 영어) 순서
// 방식: ① 데이터의 이름 · 설명(무기 · 방어구 · 적 · 지역 · 스킬 …)을 시작할 때 영어로 바꿔 끼움 ② 화면에 들어오는 글자(HTML · 로그 · 알림)를 MutationObserver 가 사전으로 바꿈
// 사전: js/lang_en.js (EN_DICT 정확히 같은 글 · EN_PATTERNS 숫자가 들어간 글). 사전에 없는 글은 한국어 그대로 → 사전을 늘리면 번역이 늘어남. 진행도: Lang.coverage()
const EN_READY = false; // 번역이 끝나면 true: 본서버에도 언어 선택이 보이고, 한국어를 안 쓰는 기기는 자동으로 영어 (그 전엔 시험판에서만)
const Lang = {
  code: 'ko',
  miss: new Set(),
  show: false, // 설정에 언어 칸을 보일지 (번역이 다 끝나기 전엔 시험판 · ?lang 주소에서만)
  init() {
    const open = EN_READY || TEST_BUILD, dev = [...(navigator.languages || []), navigator.language || 'ko'];
    let c = open && !dev.some(l => /^ko/i.test(l)) ? 'en' : 'ko';
    try { const m = /[?&]lang=(\w+)/.exec(location.search); if (m) { c = m[1]; localStorage.setItem('seoul_lang', c); } else c = localStorage.getItem('seoul_lang') || c; } catch (e) { /* 저장소 없음 */ }
    this.code = c === 'en' ? 'en' : 'ko';
    this.show = open || /[?&]lang=/.test(location.search);
    const ts = document.getElementById('title-save');
    if (this.show && ts) { const a = document.createElement('a'), to = this.code === 'en' ? 'ko' : 'en'; a.id = 'btn-lang'; a.textContent = to === 'en' ? 'English' : '한국어'; a.onclick = () => this.set(to); ts.prepend(a, ' · '); } // 첫 화면에서도 바꾸기
    if (this.code !== 'en' || typeof EN_DICT === 'undefined') return;
    document.documentElement.lang = 'en';
    this.walk(WEAPONS, 0); this.walk(ARMORS, 0); this.walk(HELMETS, 0); this.walk(ENEMIES, 0); this.walk(ZONES, 0); this.walk(MAPS, 0); this.walk(RARITIES, 0);
    for (const k of ['CONSUMABLES', 'SKILLS', 'PERKS', 'PERK_TIERS', 'AFFIXES', 'AFFIX', 'STATS', 'SETS', 'UNIQUES', 'BELTS', 'AMMO', 'MODS', 'CHAPTERS', 'ELITES', 'ACHIEVEMENTS', 'TIPS', 'ATTACHMENTS', 'BAGS', 'DUNGEONS', 'LEGENDARY', 'DIFFS', 'PASSIVES', 'PASSIVE_BRANCHES', 'SKILL_MODS', 'COMPANIONS', 'MEAL_BUFFS', 'PARTS', 'MATS']) { try { const o = (0, eval)(k); if (o) this.walk(o, 0); } catch (e) { /* 없는 이름은 건너뜀 */ } }
    this.canvas(); this.dom(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') this.node(m.target); else for (const n of m.addedNodes) this.dom(n); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  },
  set(code) {
    try { localStorage.setItem('seoul_lang', code); } catch (e) { /* 무시 */ }
    const u = new URL(location.href); if (!u.searchParams.has('lang')) return location.reload();
    u.searchParams.delete('lang'); location.replace(u.href); // 주소의 ?lang= 이 방금 고른 언어를 덮어쓰지 않게
  },
  // 한국어 글 → 영어 (없으면 그대로)
  tr(s, d) {
    if (this.code !== 'en' || typeof s !== 'string' || !/[가-힣]/.test(s)) return s;
    const t = s.trim(); let r = EN_DICT[t];
    if (r !== undefined) return s.replace(t, () => r);
    r = this.tpl(t, d || 0); if (r !== null) return s.replace(t, () => r);
    for (const [re, f] of EN_PATTERNS) { const m = re.exec(t); if (m) return s.replace(t, typeof f === 'function' ? f(...m.slice(1)) : t.replace(re, f)); }
    if (this.miss.size < 4000) this.miss.add(t); // 아직 번역이 없는 글 (EN=1 balance-bot 이 모아 봄)
    return s;
  },
  // v2.1.135 값이 끼는 문장: EN_TPL = { '장비 {}개를 {}에 맡겼다': 'Stored {1} gear in {2}' } — {} 는 차례대로, 옮긴 쪽은 {1} {2} 로 순서를 바꿀 수 있음. 낀 값도 사전을 거침
  tpl(t, d) {
    if (d > 3) return null;
    if (!this.tpls) {
      const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      this.tpls = Object.keys(typeof EN_TPL === 'undefined' ? {} : EN_TPL).map(k => { const p = k.split('{}'); return { re: new RegExp('^' + p.map(esc).join('([\\s\\S]*?)') + '$'), key: p.reduce((a, b) => b.length > a.length ? b : a, ''), n: p.join('').length, out: EN_TPL[k] }; }).sort((a, b) => b.n - a.n); // 고정 글이 긴 것부터 맞춰 봄
    }
    for (const q of this.tpls) {
      if (!t.includes(q.key)) continue; const m = q.re.exec(t); if (!m) continue;
      let i = 0; return q.out.replace(/\{(\d*)\}/g, (_, n) => this.tr(m[n ? +n : ++i] ?? '', d + 1));
    }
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
window.addEventListener('DOMContentLoaded', () => Lang.init());
