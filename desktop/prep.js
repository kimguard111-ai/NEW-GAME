// 게임 파일(웹)을 desktop/app/ 로 복사: 원본 소스 · 아트 원본 · 문서는 빼고 실행에 필요한 것만
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(__dirname, 'app');
const COPY = ['index.html', 'manifest.json', 'privacy.html', 'terms.html', 'css', 'js', 'assets'];
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
for (const n of COPY) { const s = path.join(ROOT, n); if (fs.existsSync(s)) fs.cpSync(s, path.join(OUT, n), { recursive: true }); }
console.log('앱 파일 복사 끝:', OUT);
