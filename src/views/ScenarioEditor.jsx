import { useState, useCallback } from 'react'
import UnitTable from '../components/UnitTable.jsx'
import ResultsPanel from '../components/ResultsPanel.jsx'

export default function ScenarioEditor({ scenario, tiposDeFuego, onSave, onBack }) {
  const [form, setForm] = useState({
    nombre: scenario?.nombre || 'Nuevo Escenario',
    agrupacion: scenario?.agrupacion || '',
    fecha: scenario?.fecha || new Date().toISOString().split('T')[0],
  })
  const [unidades, setUnidades] = useState(scenario?.unidades || [])
  const [isSaving, setIsSaving] = useState(false)
  const [savedFlash, setSavedFlash] = useState(false)

  const handleSave = useCallback(async () => {
    setIsSaving(true)
    const payload = {
      ...scenario,
      ...form,
      unidades,
      createdAt: scenario?.createdAt || Date.now(),
    }
    try {
      await onSave(payload)
      setSavedFlash(true)
      setTimeout(() => setSavedFlash(false), 2000)
    } finally {
      setIsSaving(false)
    }
  }, [form, unidades, scenario, onSave])

  return (
    <div className="flex flex-col h-full">
      {/* Barra de navegación superior */}
      <div className="flex items-center gap-3 px-6 py-3 border-b border-border-color bg-bg-secondary flex-shrink-0">
        <button
          className="btn-ghost cursor-pointer"
          onClick={onBack}
        >
          ← VOLVER
        </button>
        <div className="h-4 w-px bg-border-color" />
        <div className="font-rajdhani font-semibold text-text-primary tracking-wider">
          {form.nombre || 'Sin nombre'}
        </div>
        {savedFlash && (
          <div className="text-xs text-accent-green font-mono ml-auto animate-pulse">
            ✓ GUARDADO
          </div>
        )}
      </div>

      {/* Encabezado del escenario */}
      <div className="px-6 py-4 border-b border-border-color bg-bg-surface flex-shrink-0">
        <div className="section-label">▶ DATOS DEL ESCENARIO</div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-text-muted text-xs font-mono block mb-1">
              Nombre del Escenario
            </label>
            <input
              className="input-field"
              value={form.nombre}
              onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
              placeholder="Ej: TERRAN - Fase II"
            />
          </div>
          <div>
            <label className="text-text-muted text-xs font-mono block mb-1">
              Agrupación Enemiga
            </label>
            <input
              className="input-field"
              value={form.agrupacion}
              onChange={e => setForm(f => ({ ...f, agrupacion: e.target.value }))}
              placeholder="Ej: Agrupación Táctica TERRAN"
            />
          </div>
          <div>
            <label className="text-text-muted text-xs font-mono block mb-1">
              Fecha
            </label>
            <input
              type="date"
              className="input-field"
              value={form.fecha}
              onChange={e => setForm(f => ({ ...f, fecha: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Contenido principal: tabla + panel de resultados */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-hidden flex flex-col p-4">
          <UnitTable unidades={unidades} tiposDeFuego={tiposDeFuego} onChange={setUnidades} />
        </div>

        {/* Panel lateral de resultados */}
        <div
          className="flex-shrink-0 border-l border-border-color p-4 overflow-y-auto"
          style={{ width: 280 }}
        >
          <ResultsPanel
            unidades={unidades}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </div>
      </div>
    </div>
  )
}
