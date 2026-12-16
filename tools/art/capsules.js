// Steam 캡슐 · 헤더 · 히어로 · 로고 생성 (v2.0.92): node tools/art/capsules.js <키 아트.png> [출력폴더=docs/steam/capsules]
// 필요: 로컬 서버(http://localhost:8770) + Playwright · 글꼴 assets/fonts/BlackHanSans.woff2
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const src = process.argv[2], outd = process.argv[3] || 'docs/steam/capsules';
// [파일, 가로, 세로, 자르기 중심 x(0~1), 중심 y(0~1), 글자: null | {x,y,w}(비율)]
const SPEC = [
  ['main_capsule_616x353.png', 616, 353, 0.5, 0.5, { x: 0.05, y: 0.08, w: 0.56 }],
  ['header_capsule_460x215.png', 460, 215, 0.5, 0.42, { x: 0.05, y: 0.1, w: 0.58 }],
  ['small_capsule_231x87.png', 231, 87, 0.5, 0.4, { x: 0.05, y: 0.1, w: 0.9, small: true }],
  ['vertical_capsule_374x448.png', 374, 448, 0.36, 0.5, { x: 0.08, y: 0.06, w: 0.84 }],
  ['library_capsule_600x900.png', 600, 900, 0.36, 0.5, { x: 0.08, y: 0.05, w: 0.84 }],
  ['library_hero_3840x1240.png', 3840, 1240, 0.5, 0.6, null],
];
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }); const pg = await b.newPage();
  await pg.goto('http://localhost:8770/css/theme.css'); // 같은 출처에서 글꼴 읽기
  const data = 'data:image/png;base64,' + fs.readFileSync(src).toString('base64');
  fs.mkdirSync(outd, { recursive: true });
  const res = await pg.evaluate(async ([data, SPEC]) => {
    const ff = new FontFace('BlackHan', 'url(/assets/fonts/BlackHanSans.woff2)'); await ff.load(); document.fonts.add(ff);
    const im0 = new Image(); im0.src = data; await im0.decode(); const out = {};
    // Gemini ✦ 표시 지우기 (오른쪽 아래): 바로 왼쪽의 같은 크기 조각으로 덮음
    const imc = document.createElement('canvas'); imc.width = im0.width; imc.height = im0.height; { const q = imc.getContext('2d'); q.drawImage(im0, 0, 0); const k = im0.width / 2720, L = Math.round(130 * k); q.drawImage(imc, Math.round(2440 * k), Math.round(1350 * k), L, L, Math.round(2440 * k) + L, Math.round(1350 * k), L, L); }
    const im = imc;
    const drawLogo = (g, x, y, w, small, transparentBg) => { // 제목 「폐허의 도시」 + 부제
      const fs1 = w / 5.2; g.textBaseline = 'top'; g.font = `${fs1}px BlackHan`;
      const a = '폐허의 ', b = '도시', wa = g.measureText(a).width, wb = g.measureText(b).width, tw = wa + wb, sc = w / tw, fz = fs1 * sc; g.font = `${fz}px BlackHan`;
      g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = fz * 0.18; g.shadowOffsetY = fz * 0.04;
      g.fillStyle = '#ffffff'; g.fillText(a, x, y); g.fillStyle = '#d8402e'; g.fillText(b, x + g.measureText(a).width, y);
      if (!small) { const sz = fz * 0.2; g.font = `${sz}px BlackHan`; g.fillStyle = '#e8d9a8'; g.shadowBlur = sz * 0.5; const t = 'CITY OF RUINS · EXTRACTION'; g.letterSpacing = (sz * 0.16) + 'px'; g.fillText(t, x + fz * 0.04, y + fz * 1.02); g.letterSpacing = '0px'; }
      g.shadowColor = 'transparent'; return fz;
    };
    for (const [name, W, H, cx, cy, tx] of SPEC) {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      const ar = W / H; let sw, sh; if (im.width / im.height > ar) { sh = im.height; sw = sh * ar; } else { sw = im.width; sh = sw / ar; }
      const sx = Math.max(0, Math.min(im.width - sw, cx * im.width - sw / 2)), sy = Math.max(0, Math.min(im.height - sh, cy * im.height - sh / 2));
      g.drawImage(im, sx, sy, sw, sh, 0, 0, W, H);
      if (tx) { const gr = g.createLinearGradient(0, 0, 0, H * 0.55); gr.addColorStop(0, 'rgba(6,8,14,0.72)'); gr.addColorStop(1, 'rgba(6,8,14,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H * 0.55); drawLogo(g, W * tx.x, H * tx.y, W * tx.w, !!tx.small); }
      out[name] = c.toDataURL('image/png');
    }
    // 로고 (투명 · 1280×460)
    { const c = document.createElement('canvas'); c.width = 1280; c.height = 460; const g = c.getContext('2d'); drawLogo(g, 150, 110, 980, false); out['library_logo_1280.png'] = c.toDataURL('image/png'); }
    // 원본 가로 그림 (홍보용 · 4K 규격 16:9)
    { const c = document.createElement('canvas'); c.width = 3840; c.height = 2160; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 3840, 2160); out['key_art_3840x2160.jpg'] = c.toDataURL('image/jpeg', 0.92); }
    return out; }, [data, SPEC]);
  for (const [n, u] of Object.entries(res)) { fs.writeFileSync(path.join(outd, n), Buffer.from(u.split(',')[1], 'base64')); console.log(n); }
  await b.close();
})();
