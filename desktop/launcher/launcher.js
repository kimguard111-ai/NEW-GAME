// v2.0.63 업데이트 런처: 새 소식 · 업데이트(깃) · 게임 시작을 한 창에서. `electron . --launcher` (launcher.bat)
const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..'), DESK = path.join(__dirname, '..');
const BRANCH = 'claude/hangang-test'; // 테스트 채널 (정식판에 같은 코드가 들어가면 여기를 바꿈)
const cfgFile = () => path.join(app.getPath('userData'), 'launcher.json');
const readCfg = () => { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')); } catch (e) { return {}; } };
const writeCfg = o => { try { fs.writeFileSync(cfgFile(), JSON.stringify({ ...readCfg(), ...o })); } catch (e) { /* 무시 */ } };
let win = null;
const send = (ch, v) => { if (win && !win.isDestroyed()) win.webContents.send(ch, v); };

function git(args, { stream = false, timeout = 60000 } = {}) {
  return new Promise(resolve => {
    let out = '', done = false;
    const p = spawn('git', args, { cwd: ROOT, windowsHide: true });
    const fin = code => { if (!done) { done = true; clearTimeout(t); resolve({ code, out: out.trim() }); } };
    const t = setTimeout(() => { try { p.kill(); } catch (e) { /* 무시 */ } fin(-2); }, timeout);
    const on = d => { const s = d.toString(); out += s; if (stream) s.split(/\r?\n/).filter(Boolean).forEach(l => send('log', l)); };
    p.stdout.on('data', on); p.stderr.on('data', on);
    p.on('error', () => fin(-1)); p.on('close', fin);
  });
}
const version = () => { try { return (fs.readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8').match(/GAME_VERSION = '(v[\d.]+)'/) || [])[1] || '?'; } catch (e) { return '?'; } };
function notes() { // CHANGELOG 맨 위 3개 소식
  try { const t = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8'), parts = t.split(/^## /m).slice(1, 4);
    return parts.map(p => { const [h, ...rest] = p.split('\n'); return { title: h.trim(), lines: rest.map(l => l.replace(/^- /, '').trim()).filter(Boolean) }; }); } catch (e) { return []; }
}
function prep() { // 게임 파일을 app/ 으로 복사 (prep.js 는 불러오면 바로 실행됨)
  try { delete require.cache[require.resolve('../prep.js')]; require('../prep.js'); return true; } catch (e) { send('log', '앱 파일 준비 실패: ' + e.message); return false; }
}
const hasApp = () => fs.existsSync(path.join(DESK, 'app', 'index.html'));

ipcMain.handle('l:status', async () => {
  const s = { version: version(), notes: notes(), git: fs.existsSync(path.join(ROOT, '.git')), behind: 0, subjects: [], online: false, auto: !!readCfg().auto, branch: BRANCH };
  if (!s.git) return s;
  const f = await git(['fetch', 'origin', BRANCH], { timeout: 25000 }); s.online = f.code === 0;
  if (s.online) {
    const c = await git(['rev-list', '--count', 'HEAD..origin/' + BRANCH]); s.behind = +c.out || 0;
    if (s.behind) s.subjects = (await git(['log', '--format=%s', '-n', '12', 'HEAD..origin/' + BRANCH])).out.split(/\r?\n/).filter(Boolean);
  }
  return s;
});
ipcMain.handle('l:update', async () => {
  send('log', '업데이트를 받는 중…');
  let r = await git(['checkout', BRANCH], { stream: true }); if (r.code) return { ok: false, msg: '브랜치를 바꾸지 못했습니다 (바꾼 파일이 있나요?)' };
  r = await git(['pull', '--ff-only', 'origin', BRANCH], { stream: true, timeout: 180000 }); if (r.code) return { ok: false, msg: '내려받기에 실패했습니다. 인터넷 연결을 확인해 주세요.' };
  send('log', '게임 파일을 준비하는 중…');
  if (!prep()) return { ok: false, msg: '게임 파일 준비에 실패했습니다.' };
  send('log', '끝났습니다.'); return { ok: true, version: version() };
});
ipcMain.handle('l:play', async (e, mode) => {
  if (!hasApp() && !prep()) return { ok: false, msg: '게임 파일이 없습니다. 업데이트를 먼저 눌러 주세요.' };
  const args = [DESK]; if (mode === 'test') args.push('--test');
  try { const p = spawn(process.execPath, args, { cwd: DESK, detached: true, stdio: 'ignore', windowsHide: false }); p.unref(); } catch (er) { return { ok: false, msg: '게임을 시작하지 못했습니다.' }; }
  setTimeout(() => app.quit(), 400); return { ok: true };
});
ipcMain.on('l:auto', (e, v) => writeCfg({ auto: !!v }));
ipcMain.on('l:quit', () => app.quit());

exports.create = () => {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({ width: 900, height: 540, resizable: false, useContentSize: true, backgroundColor: '#0b0c0e', title: '폐허의 도시 · 런처', icon: path.join(DESK, 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false } });
  win.loadFile(path.join(__dirname, 'launcher.html'));
};
