const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const fs = require('fs')
const SimpleStore = require('./store.js')

// ── Fix pantalla negra en Windows: desactivar GPU antes de todo ──────
app.disableHardwareAcceleration()

// Flags adicionales para compatibilidad con GPUs integradas / VMs
app.commandLine.appendSwitch('disable-gpu-sandbox')
app.commandLine.appendSwitch('disable-software-rasterizer')
app.commandLine.appendSwitch('disable-gpu-compositing')

let store = null

function initStore() {
  store = new SimpleStore({
    name: 'fire-effects-data',
    defaults: { scenarios: [] },
  })
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#0A0E1A',
    show: false,           // evita el flash negro al arrancar
    frame: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,      // necesario para que preload pueda hacer require('electron')
    },
    title: 'FIRE EFFECTS PLANNER',
  })

  // Mostrar la ventana sólo cuando el contenido esté listo
  win.once('ready-to-show', () => win.show())

  // ── Ruta correcta en producción ──────────────────────────────────
  const isProd = app.isPackaged || process.env.FORCE_PROD_PATH === '1'
  if (isProd) {
    win.loadFile(path.join(app.getAppPath(), 'dist', 'index.html'))
  } else {
    win.loadURL('http://localhost:5173')
  }

  // Si la carga falla, mostrar página de error descriptiva
  win.webContents.on('did-fail-load', (_e, errorCode, errorDesc, url) => {
    console.error(`[did-fail-load] code=${errorCode} desc=${errorDesc} url=${url}`)
    const errHtml = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8">
      <style>
        body { background:#0A0E1A; color:#E8EAF0; font-family:monospace;
               display:flex; align-items:center; justify-content:center;
               height:100vh; margin:0; flex-direction:column; gap:16px; }
        h1 { color:#C0392B; font-size:20px; margin:0; }
        p  { color:#6B7280; font-size:12px; margin:0; max-width:500px; text-align:center; }
        code { color:#D4A017; }
      </style>
      </head>
      <body>
        <h1>⚠ ERROR AL CARGAR LA APLICACIÓN</h1>
        <p>Código: <code>${errorCode}</code> — ${errorDesc}</p>
        <p>URL intentada: <code>${url}</code></p>
        <p>Cierre e intente abrir de nuevo. Si el error persiste, reinstale la aplicación.</p>
      </body>
      </html>`
    win.webContents.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(errHtml)}`)
  })

  win.webContents.on('render-process-gone', (_e, details) => {
    console.error('[render-process-gone]', details)
  })

  return win
}

app.whenReady().then(() => {
  initStore()
  registerIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

function registerIpcHandlers() {
  ipcMain.handle('scenarios:getAll', () => {
    return store.get('scenarios', [])
  })

  ipcMain.handle('scenarios:save', (_event, scenario) => {
    const scenarios = store.get('scenarios', [])
    const idx = scenarios.findIndex(s => s.id === scenario.id)
    if (idx >= 0) scenarios[idx] = scenario
    else scenarios.push(scenario)
    store.set('scenarios', scenarios)
    return scenario
  })

  ipcMain.handle('scenarios:delete', (_event, id) => {
    const scenarios = store.get('scenarios', [])
    store.set('scenarios', scenarios.filter(s => s.id !== id))
    return true
  })

  ipcMain.handle('scenarios:duplicate', (_event, id) => {
    const { v4: uuidv4 } = require('uuid')
    const scenarios = store.get('scenarios', [])
    const original = scenarios.find(s => s.id === id)
    if (!original) return null
    const copy = {
      ...original,
      id: uuidv4(),
      nombre: `Copia de ${original.nombre}`,
      createdAt: Date.now(),
      unidades: original.unidades.map(u => ({ ...u, id: uuidv4() })),
    }
    scenarios.push(copy)
    store.set('scenarios', scenarios)
    return copy
  })

  ipcMain.handle('tiposFuego:getAll', () => {
    return store.get('tiposFuego', null)
  })

  ipcMain.handle('tiposFuego:saveAll', (_event, tipos) => {
    store.set('tiposFuego', tipos)
    return tipos
  })

  ipcMain.handle('app:exportPNG', async (_event, dataUrl) => {
    const { canceled, filePath } = await dialog.showSaveDialog({
      defaultPath: 'fire-effects-export.png',
      filters: [{ name: 'PNG Image', extensions: ['png'] }],
    })
    if (canceled || !filePath) return false
    const base64 = dataUrl.replace(/^data:image\/png;base64,/, '')
    fs.writeFileSync(filePath, Buffer.from(base64, 'base64'))
    return true
  })
}
