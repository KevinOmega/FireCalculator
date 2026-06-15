const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  scenarios: {
    getAll: () => ipcRenderer.invoke('scenarios:getAll'),
    save: (scenario) => ipcRenderer.invoke('scenarios:save', scenario),
    delete: (id) => ipcRenderer.invoke('scenarios:delete', id),
    duplicate: (id) => ipcRenderer.invoke('scenarios:duplicate', id),
  },
  tiposFuego: {
    getAll: () => ipcRenderer.invoke('tiposFuego:getAll'),
    saveAll: (tipos) => ipcRenderer.invoke('tiposFuego:saveAll', tipos),
  },
  app: {
    exportPNG: (dataUrl) => ipcRenderer.invoke('app:exportPNG', dataUrl),
  },
})
