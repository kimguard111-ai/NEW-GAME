const { contextBridge, ipcRenderer } = require('electron');
// 파일에 복사해 둔 세이브 (동기로 읽어서 게임이 켜지기 전에 저장소로 되살림)
let saved = {}; try { saved = ipcRenderer.sendSync('save:readAll') || {}; } catch (e) { /* 없음 */ }
contextBridge.exposeInMainWorld('desktop', { saved, write: o => ipcRenderer.send('save:write', o), platform: process.platform, quit: () => ipcRenderer.send('app:quit') });
