// PC 앱 (스팀용 껍데기): 웹 게임을 app:// 주소로 열어 저장소 주소가 늘 같게 함 · 세이브는 파일에도 복사
const { app, BrowserWindow, protocol, net, ipcMain, Menu, shell, screen } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const APP = path.join(__dirname, 'app');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const TEST = !app.isPackaged && process.argv.includes('--test'); // 테스트판: 저장 · 세이브를 따로 쓰고, 주소 끝에 ?test&v3 (만렙 테스트 계정 · 인천 편 열림)
if (TEST) app.setPath('userData', app.getPath('userData') + '-test');
const LAUNCHER = !app.isPackaged && process.argv.includes('--launcher'); // v2.0.63 업데이트 런처 (게임 창 대신 런처 창)
if (!LAUNCHER && !app.requestSingleInstanceLock()) app.quit();

const saveFile = () => path.join(app.getPath('userData'), 'saves.json');
const readSaves = () => { try { return JSON.parse(fs.readFileSync(saveFile(), 'utf8')); } catch (e) { return {}; } };
ipcMain.on('save:readAll', e => { e.returnValue = readSaves(); });
ipcMain.on('save:write', (e, o) => { const s = readSaves(); for (const k of Object.keys(o || {})) { if (o[k] === null) delete s[k]; else s[k] = o[k]; }
  try { const tmp = saveFile() + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(s)); fs.renameSync(tmp, saveFile()); } catch (er) { /* 디스크 문제는 무시 (브라우저 저장소가 본 저장) */ } });
ipcMain.on('app:quit', () => app.quit());
// v2.1.0 Steam 업적: 앱 ID 가 정해지면 `STEAM_APP_ID=숫자` 로 켜고 `npm i steamworks.js` — 그 전에는 아무 일도 안 함
let steam = null; try { if (process.env.STEAM_APP_ID) steam = require('steamworks.js').init(+process.env.STEAM_APP_ID); } catch (e) { steam = null; }
ipcMain.on('steam:ach', (e, id) => { try { if (steam && typeof id === 'string') steam.achievement.activate(id); } catch (er) { /* 무시 */ } });

// v2.0.48 화면: 처음엔 전체 화면 · Alt+Enter(또는 F11)로 창 모드 ↔ 전체 화면 · 창 크기는 1280×720 기본 (설정에서 클릭으로 변경)
const SIZES = [1280, 1600, 1920, 2560];
function readDisplay() { try { const st = JSON.parse(readSaves()['seoul2049-settings'] || '{}'); return { full: true, w: SIZES.includes(+st.winW) ? +st.winW : 1280 }; } catch (e) { return { full: true, w: 1280 }; } }
let disp = readDisplay(), mainWin = null;
function applyDisplay(win, full, w) {
  if (SIZES.includes(+w)) disp.w = +w;
  disp.full = !!full;
  if (disp.full) win.setFullScreen(true);
  else {
    const mw = screen.getPrimaryDisplay().workAreaSize.width, ww = Math.min(disp.w, mw), hh = Math.round(ww * 9 / 16);
    const place = () => { win.setContentSize(ww, hh); win.center(); };
    if (win.isFullScreen()) { win.once('leave-full-screen', () => setTimeout(place, 60)); win.setFullScreen(false); } else place();
  }
  win.webContents.send('display', { full: disp.full, w: disp.w });
}
ipcMain.on('display:set', (e, o) => { if (mainWin && o) applyDisplay(mainWin, !!o.full, o.w); });
ipcMain.on('display:info', e => { const d = screen.getPrimaryDisplay(); e.returnValue = { maxW: d.size.width, maxH: d.size.height, full: disp.full, w: disp.w }; });
function createWindow() {
  Menu.setApplicationMenu(null);
  const hh = Math.round(disp.w * 9 / 16);
  const win = mainWin = new BrowserWindow({ width: disp.w, height: hh, useContentSize: true, fullscreen: disp.full, minWidth: 960, minHeight: 540, backgroundColor: '#0b0c0e', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, title: TEST ? 'City of Ruins - TEST BUILD' : 'City of Ruins - Extraction',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false } });
  win.loadURL('app://game/index.html' + (TEST ? '?test&v3' : ''));
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { applyDisplay(win, !win.isFullScreen(), disp.w); e.preventDefault(); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; }); // 링크는 기본 브라우저로
}
app.whenReady().then(() => {
  protocol.handle('app', req => { // app://game/경로 → desktop/app/경로 (밖으로 나가는 경로는 막음)
    const rel = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, '') || 'index.html', f = path.normalize(path.join(APP, rel));
    if (!f.startsWith(APP)) return new Response('forbidden', { status: 403 });
    return net.fetch(pathToFileURL(f).toString());
  });
  if (LAUNCHER) { require('./launcher/launcher.js').create(); return; }
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => app.quit());
