import { useState } from 'react'
import ScenarioCard from '../components/ScenarioCard.jsx'
import CompareView from '../components/CompareView.jsx'

export default function Dashboard({ scenarios, onNew, onOpen, onDelete, onDuplicate }) {
  const [selected, setSelected] = useState(new Set())
  const [showCompare, setShowCompare] = useState(false)

  function toggleSelect(id) {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedScenarios = scenarios.filter(s => selected.has(s.id))

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border-color flex-shrink-0">
        <div>
          <div className="font-rajdhani font-bold text-2xl text-text-primary tracking-widest uppercase">
            FIRE EFFECTS PLANNER
          </div>
          <div className="text-text-muted text-xs mt-0.5 font-mono">
            {scenarios.length} ESCENARIOS REGISTRADOS
          </div>
        </div>
        <div className="flex gap-2 items-center">
          {selected.size >= 2 && (
            <button
              className="btn-ghost cursor-pointer"
              onClick={() => setShowCompare(true)}
            >
              ⊞ COMPARAR ({selected.size})
            </button>
          )}
          <button className="btn-primary cursor-pointer" onClick={onNew}>
            + NUEVO ESCENARIO
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 grid-bg">
        {scenarios.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-muted">
            <div className="text-6xl mb-4 opacity-30">⊕</div>
            <div className="font-rajdhani text-xl mb-2">Sin escenarios registrados</div>
            <div className="text-xs mb-6">Cree su primer escenario de efectos de fuego</div>
            <button className="btn-primary cursor-pointer" onClick={onNew}>
              + CREAR ESCENARIO
            </button>
          </div>
        ) : (
          <div>
            {selected.size > 0 && (
              <div className="mb-4 px-3 py-2 bg-amber-950/30 border border-amber-800 text-accent-amber text-xs font-mono flex items-center gap-3">
                <span>◈ {selected.size} escenario(s) seleccionado(s)</span>
                {selected.size >= 2 && (
                  <button
                    className="underline cursor-pointer"
                    onClick={() => setShowCompare(true)}
                  >
                    → Ver comparación
                  </button>
                )}
                <button
                  className="ml-auto text-text-muted hover:text-text-primary cursor-pointer"
                  onClick={() => setSelected(new Set())}
                >
                  Deseleccionar todo
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {scenarios.map(s => (
                <ScenarioCard
                  key={s.id}
                  scenario={s}
                  selected={selected.has(s.id)}
                  onOpen={() => onOpen(s.id)}
                  onDelete={() => onDelete(s.id)}
                  onDuplicate={() => onDuplicate(s.id)}
                  onSelect={() => toggleSelect(s.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {showCompare && selectedScenarios.length >= 2 && (
        <CompareView
          scenarios={selectedScenarios}
          onClose={() => setShowCompare(false)}
        />
      )}
    </div>
  )
}
