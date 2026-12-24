// 번역 안 된 글 찾기: js · index.html 의 한국어 글을 화면에 나오는 단위(태그로 나뉜 조각)로 뽑아, js/lang_en.js 에 없는 것을 출력
// 새 글을 넣은 패치마다 돌리고, 나온 글을 EN_DICT(그대로 같은 글) · EN_TPL(값이 끼는 글)에 추가. 실제로 플레이하며 찾기는 EN=1 balance-bot
// 실행: npm i acorn acorn-walk (아무 폴더 · 최초 1회) 후  NODE_PATH=<그 폴더>/node_modules node tools/lang-scan.js
const a = require('acorn'), w = require('acorn-walk'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..'), { EN_DICT, EN_TPL, EN_PATTERNS } = new Function('Lang', fs.readFileSync(R + '/js/lang_en.js', 'utf8') + ';return{EN_DICT,EN_TPL,EN_PATTERNS}')({});
const SKIP = /^(lang|lang_en|city|feedback)\.js$/; // 간판은 한글 그대로 · 피드백 복사 글은 개발자가 읽음
const ICONS = /^(ICON|itemIcon|wsIcon)$/, out = new Map();
const put = (x, f) => { x = x.replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim(); if (/[가-힣]/.test(x) && !out.has(x)) out.set(x, f); };
const add = (s, f) => {
  for (const m of s.matchAll(/(?:title|placeholder|aria-label)="([^"]*[가-힣][^"]*)"/g)) put(m[1], f);
  for (const x of s.replace(/^[^<>]*"[^<>]*>/, m => /[가-힣]/.test(m) ? m : '\u0001').replace(/<[a-z\/!][^<>]*(>|$)/gi, '\u0001').split('\u0001')) put(x, f);
};
for (const f of fs.readdirSync(R + '/js').filter(f => f.endsWith('.js') && !SKIP.test(f))) {
  w.fullAncestor(a.parse(fs.readFileSync(R + '/js/' + f, 'utf8'), { ecmaVersion: 'latest' }), (n, anc) => {
    const p = anc[anc.length - 2];
    if (n.type === 'Literal' && typeof n.value === 'string' && !(p && p.type === 'CallExpression' && p.callee.name === 'josa' && p.arguments[1] === n)) add(n.value, f);
    if (n.type === 'TemplateLiteral') add(n.quasis.map((q, i) => { const e = n.expressions[i]; return q.value.cooked + (!e ? '' : e.type === 'CallExpression' && ICONS.test(e.callee.name) ? '<i>' : '{}'); }).join(''), f);
  });
}
add(fs.readFileSync(R + '/index.html', 'utf8').replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ''), 'index.html');
const miss = [...out].filter(([k]) => EN_DICT[k] === undefined && EN_TPL[k] === undefined && !EN_PATTERNS.some(([r]) => !k.includes('{}') && r.test(k)));
for (const [k, f] of miss) console.log(f + ' | ' + k.replace(/\n/g, '\\n')); console.log(`글 ${out.size}개 중 번역 안 된 것 ${miss.length}개`);
