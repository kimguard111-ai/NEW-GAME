// PC 앱 (스팀용 껍데기): 웹 게임을 app:// 주소로 열어 저장소 주소가 늘 같게 함 · 세이브는 파일에도 복사
const { app, BrowserWindow, protocol, net, ipcMain, Menu, shell } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const APP = path.join(__dirname, 'app');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const TEST = process.argv.includes('--test'); // 테스트판: 저장 · 세이브를 따로 쓰고, 주소 끝에 ?test&v3 (만렙 테스트 계정 · 인천 편 열림)
if (TEST) app.setPath('userData', app.getPath('userData') + '-test');
if (!app.requestSingleInstanceLock()) app.quit();

const saveFile = () => path.join(app.getPath('userData'), 'saves.json');
const readSaves = () => { try { return JSON.parse(fs.readFileSync(saveFile(), 'utf8')); } catch (e) { return {}; } };
ipcMain.on('save:readAll', e => { e.returnValue = readSaves(); });
ipcMain.on('save:write', (e, o) => { const s = readSaves(); for (const k of Object.keys(o || {})) { if (o[k] === null) delete s[k]; else s[k] = o[k]; }
  try { const tmp = saveFile() + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(s)); fs.renameSync(tmp, saveFile()); } catch (er) { /* 디스크 문제는 무시 (브라우저 저장소가 본 저장) */ } });
ipcMain.on('app:quit', () => app.quit());

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1280, height: 720, minWidth: 960, minHeight: 540, backgroundColor: '#0b0c0e', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, title: TEST ? 'City of Ruins - TEST BUILD' : 'City of Ruins - Extraction',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false } });
  win.loadURL('app://game/index.html' + (TEST ? '?test&v3' : ''));
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; }); // 링크는 기본 브라우저로
}
app.whenReady().then(() => {
  protocol.handle('app', req => { // app://game/경로 → desktop/app/경로 (밖으로 나가는 경로는 막음)
    const rel = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, '') || 'index.html', f = path.normalize(path.join(APP, rel));
    if (!f.startsWith(APP)) return new Response('forbidden', { status: 403 });
    return net.fetch(pathToFileURL(f).toString());
  });
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => app.quit());
