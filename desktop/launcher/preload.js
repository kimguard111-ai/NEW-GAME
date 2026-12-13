const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('launcher', {
  status: () => ipcRenderer.invoke('l:status'), update: () => ipcRenderer.invoke('l:update'), play: m => ipcRenderer.invoke('l:play', m),
  setAuto: v => ipcRenderer.send('l:auto', v), quit: () => ipcRenderer.send('l:quit'), onLog: cb => ipcRenderer.on('log', (e, l) => cb(l)),
});
