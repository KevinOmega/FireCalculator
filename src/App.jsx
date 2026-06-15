import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import Dashboard from './views/Dashboard.jsx'
import ScenarioEditor from './views/ScenarioEditor.jsx'
import HelpModal from './components/HelpModal.jsx'
import TiposFuegoModal from './components/TiposFuegoModal.jsx'
import { DEMO_SCENARIO } from './utils/demoData.js'
import { TIPOS_FUEGO_INICIALES } from './utils/calculations.js'

const api = window.electronAPI

/* ── Scenarios ───────────────────────────────────────────────────── */
async function loadAll() {
  if (api) return api.scenarios.getAll()
  const raw = localStorage.getItem('scenarios')
  return raw ? JSON.parse(raw) : []
}

async function saveOne(scenario) {
  if (api) return api.scenarios.save(scenario)
  const all = JSON.parse(localStorage.getItem('scenarios') || '[]')
  const idx = all.findIndex(s => s.id === scenario.id)
  if (idx >= 0) all[idx] = scenario
  else all.push(scenario)
  localStorage.setItem('scenarios', JSON.stringify(all))
  return scenario
}

async function deleteOne(id) {
  if (api) return api.scenarios.delete(id)
  const all = JSON.parse(localStorage.getItem('scenarios') || '[]')
  localStorage.setItem('scenarios', JSON.stringify(all.filter(s => s.id !== id)))
}

async function duplicateOne(id) {
  if (api) return api.scenarios.duplicate(id)
  const all = JSON.parse(localStorage.getItem('scenarios') || '[]')
  const original = all.find(s => s.id === id)
  if (!original) return null
  const copy = {
    ...original,
    id: uuidv4(),
    nombre: `Copia de ${original.nombre}`,
    createdAt: Date.now(),
    unidades: original.unidades.map(u => ({ ...u, id: uuidv4() })),
  }
  all.push(copy)
  localStorage.setItem('scenarios', JSON.stringify(all))
  return copy
}

/* ── Tipos de Fuego ──────────────────────────────────────────────── */
async function loadTipos() {
  if (api) {
    const stored = await api.tiposFuego.getAll()
    return stored ?? TIPOS_FUEGO_INICIALES
  }
  const raw = localStorage.getItem('tiposFuego')
  return raw ? JSON.parse(raw) : TIPOS_FUEGO_INICIALES
}

async function saveTipos(tipos) {
  if (api) return api.tiposFuego.saveAll(tipos)
  localStorage.setItem('tiposFuego', JSON.stringify(tipos))
}

/* ── Componente principal ────────────────────────────────────────── */
export default function App() {
  const [scenarios, setScenarios] = useState([])
  const [tiposDeFuego, setTiposDeFuego] = useState(TIPOS_FUEGO_INICIALES)
  const [view, setView] = useState('dashboard')
  const [editingScenario, setEditingScenario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showHelp, setShowHelp] = useState(false)
  const [showTipos, setShowTipos] = useState(false)

  useEffect(() => {
    Promise.all([loadAll(), loadTipos()]).then(([data, tipos]) => {
      setTiposDeFuego(tipos)
      if (data.length === 0) {
        setScenarios([DEMO_SCENARIO])
        saveOne(DEMO_SCENARIO)
      } else {
        setScenarios(data)
      }
      setLoading(false)
    })
  }, [])

  const handleSaveTipos = useCallback(async (tipos) => {
    await saveTipos(tipos)
    setTiposDeFuego(tipos)
  }, [])

  const handleNew = useCallback(() => {
    setEditingScenario({
      id: uuidv4(),
      nombre: 'Nuevo Escenario',
      agrupacion: '',
      fecha: new Date().toISOString().split('T')[0],
      unidades: [],
      createdAt: Date.now(),
    })
    setView('editor')
  }, [])

  const handleOpen = useCallback((id) => {
    const s = scenarios.find(x => x.id === id)
    if (s) { setEditingScenario(s); setView('editor') }
  }, [scenarios])

  const handleSave = useCallback(async (scenario) => {
    const saved = await saveOne(scenario)
    setScenarios(prev => {
      const idx = prev.findIndex(s => s.id === saved.id)
      if (idx >= 0) { const next = [...prev]; next[idx] = saved; return next }
      return [...prev, saved]
    })
    setEditingScenario(saved)
  }, [])

  const handleDelete = useCallback(async (id) => {
    await deleteOne(id)
    setScenarios(prev => prev.filter(s => s.id !== id))
  }, [])

  const handleDuplicate = useCallback(async (id) => {
    const copy = await duplicateOne(id)
    if (copy) setScenarios(prev => [...prev, copy])
  }, [])

  const handleBack = useCallback(() => {
    loadAll().then(data => setScenarios(data))
    setView('dashboard')
    setEditingScenario(null)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-primary">
        <div className="text-accent-amber font-rajdhani text-2xl tracking-widest animate-pulse">
          CARGANDO SISTEMA...
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-bg-primary overflow-hidden">
      <header className="flex items-center gap-4 px-6 py-2 border-b border-border-color bg-bg-secondary flex-shrink-0 scanline-effect relative">
        <div className="flex items-center gap-2">
          <span className="text-accent-red text-lg">🔥</span>
          <span className="font-rajdhani font-bold text-accent-amber tracking-widest text-sm uppercase">
            FIRE EFFECTS PLANNER
          </span>
          <span className="text-border-color">|</span>
          <span className="text-text-muted text-xs font-mono">v1.0.0</span>
        </div>
        <div className="ml-auto flex items-center gap-3 text-xs font-mono text-text-muted">
          <button
            className="btn-ghost cursor-pointer"
            style={{ fontSize: '11px', padding: '3px 12px' }}
            onClick={() => setShowTipos(true)}
          >
            🔥 TIPOS DE FUEGO
          </button>
          <button
            className="btn-ghost cursor-pointer"
            style={{ fontSize: '11px', padding: '3px 12px' }}
            onClick={() => setShowHelp(true)}
          >
            ? MANUAL
          </button>
          <StatusDot />
          <span>SISTEMA OPERATIVO</span>
        </div>
      </header>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
      {showTipos && (
        <TiposFuegoModal
          tipos={tiposDeFuego}
          onSave={handleSaveTipos}
          onClose={() => setShowTipos(false)}
        />
      )}

      <main className="flex-1 overflow-hidden">
        {view === 'dashboard' && (
          <Dashboard
            scenarios={scenarios}
            onNew={handleNew}
            onOpen={handleOpen}
            onDelete={handleDelete}
            onDuplicate={handleDuplicate}
          />
        )}
        {view === 'editor' && editingScenario && (
          <ScenarioEditor
            scenario={editingScenario}
            tiposDeFuego={tiposDeFuego}
            onSave={handleSave}
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  )
}

function StatusDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green" />
    </span>
  )
}
