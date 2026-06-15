import { calcularTotalesEscenario } from '../utils/calculations.js'

export default function ScenarioCard({ scenario, selected, onOpen, onDelete, onDuplicate, onSelect }) {
  const { degradacionTotal, totalPrcInicial, totalPrcRemanente } = calcularTotalesEscenario(scenario.unidades)

  const degradColor =
    degradacionTotal >= 50 ? '#C0392B' :
    degradacionTotal >= 25 ? '#D4A017' :
    '#1E8449'

  return (
    <div
      className={`panel p-4 relative flex flex-col gap-3 cursor-pointer transition-all duration-150 ${
        selected ? 'border-accent-amber' : 'hover:border-gray-500'
      }`}
      style={{ borderColor: selected ? '#D4A017' : undefined }}
    >
      {/* Esquinas decorativas */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-amber opacity-60" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-amber opacity-60" />

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => { e.stopPropagation(); onSelect() }}
            className="mt-1 accent-amber-500 cursor-pointer"
          />
          <div className="min-w-0">
            <div
              className="font-rajdhani font-semibold text-sm text-text-primary truncate"
              title={scenario.nombre}
            >
              {scenario.nombre}
            </div>
            <div className="text-text-muted text-xs mt-0.5 truncate">{scenario.agrupacion}</div>
          </div>
        </div>
        <div
          className="font-rajdhani font-bold text-2xl flex-shrink-0"
          style={{ color: degradColor }}
        >
          {degradacionTotal.toFixed(1)}%
        </div>
      </div>

      <div className="h-1.5 bg-bg-primary rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${Math.min(degradacionTotal, 100)}%`,
            backgroundColor: degradColor,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
        <div>
          <div className="text-text-muted">PRC Inicial</div>
          <div className="text-text-primary">{totalPrcInicial.toFixed(0)}</div>
        </div>
        <div>
          <div className="text-text-muted">PRC Remanente</div>
          <div style={{ color: '#1E8449' }}>{totalPrcRemanente.toFixed(0)}</div>
        </div>
        <div>
          <div className="text-text-muted">Unidades</div>
          <div className="text-text-primary">{scenario.unidades.length}</div>
        </div>
        <div>
          <div className="text-text-muted">Fecha</div>
          <div className="text-text-primary">{scenario.fecha || '—'}</div>
        </div>
      </div>

      <div className="flex gap-1.5 pt-1 border-t border-border-color">
        <button
          className="btn-primary flex-1 text-center cursor-pointer"
          style={{ fontSize: '11px' }}
          onClick={(e) => { e.stopPropagation(); onOpen() }}
        >
          ABRIR
        </button>
        <button
          className="btn-ghost cursor-pointer"
          style={{ fontSize: '11px', padding: '4px 10px' }}
          onClick={(e) => { e.stopPropagation(); onDuplicate() }}
          title="Duplicar escenario"
        >
          ⊕
        </button>
        <button
          className="btn-danger cursor-pointer"
          onClick={(e) => { e.stopPropagation(); onDelete() }}
          title="Eliminar escenario"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
