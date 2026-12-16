// v2.1.16 영어 지원 틀 (1단계): ?lang=en 또는 설정 → 화면 → 언어. 기본은 한국어.
// 방식: ① 데이터의 이름 · 설명(무기 · 방어구 · 적 · 지역 · 스킬 …)을 시작할 때 영어로 바꿔 끼움 ② 화면에 들어오는 글자(HTML · 로그 · 알림)를 MutationObserver 가 사전으로 바꿈
// 사전: js/lang_en.js (EN_DICT 정확히 같은 글 · EN_PATTERNS 숫자가 들어간 글). 사전에 없는 글은 한국어 그대로 → 사전을 늘리면 번역이 늘어남. 진행도: Lang.coverage()
const Lang = {
  code: 'ko',
  show: false, // 설정에 언어 칸을 보일지 (번역이 다 끝나기 전엔 시험판 · ?lang 주소에서만)
  init() {
    let c = 'ko';
    try { const m = /[?&]lang=(\w+)/.exec(location.search); if (m) { c = m[1]; localStorage.setItem('seoul_lang', c); } else c = localStorage.getItem('seoul_lang') || 'ko'; } catch (e) { /* 저장소 없음 */ }
    this.code = c === 'en' ? 'en' : 'ko';
    this.show = TEST_BUILD || /[?&]lang=/.test(location.search);
    if (this.code !== 'en' || typeof EN_DICT === 'undefined') return;
    document.documentElement.lang = 'en';
    this.walk(WEAPONS, 0); this.walk(ARMORS, 0); this.walk(HELMETS, 0); this.walk(ENEMIES, 0); this.walk(ZONES, 0); this.walk(MAPS, 0); this.walk(RARITIES, 0);
    for (const k of ['CONSUMABLES', 'SKILLS', 'PERKS', 'PERK_TIERS', 'AFFIXES', 'AFFIX', 'STATS', 'SETS', 'UNIQUES', 'BELTS', 'AMMO', 'MODS', 'CHAPTERS', 'ELITES', 'ACHIEVEMENTS', 'TIPS']) { try { const o = (0, eval)(k); if (o) this.walk(o, 0); } catch (e) { /* 없는 이름은 건너뜀 */ } }
    this.dom(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') this.node(m.target); else for (const n of m.addedNodes) this.dom(n); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  },
  set(code) { try { localStorage.setItem('seoul_lang', code); } catch (e) { /* 무시 */ } location.reload(); },
  // 한국어 글 → 영어 (없으면 그대로)
  tr(s) {
    if (this.code !== 'en' || typeof s !== 'string' || !/[가-힣]/.test(s)) return s;
    const t = s.trim(); let r = EN_DICT[t];
    if (r !== undefined) return s.replace(t, r);
    for (const [re, f] of EN_PATTERNS) { const m = re.exec(t); if (m) return s.replace(t, typeof f === 'function' ? f(...m.slice(1)) : t.replace(re, f)); }
    return s;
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
