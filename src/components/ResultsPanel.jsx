import { calcularTotalesEscenario, fmt } from '../utils/calculations.js'
import DegradationChart from './DegradationChart.jsx'
import CountUp from './CountUp.jsx'

export default function ResultsPanel({ unidades, onSave, isSaving }) {
  const totales = calcularTotalesEscenario(unidades)
  const { totalPrcInicial, totalPrcReducida, totalPrcRemanente, degradacionTotal } = totales
  const pctRemanente = 100 - degradacionTotal

  const degradColor =
    degradacionTotal >= 50 ? '#C0392B' :
    degradacionTotal >= 25 ? '#D4A017' :
    '#1E8449'

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="section-label">▶ RESULTADOS DEL ANÁLISIS</div>

      <div className="panel p-4 flex flex-col items-center relative">
        <div className="text-xs text-text-muted font-mono tracking-widest uppercase mb-1">
          DEGRADACIÓN TOTAL
        </div>
        <div
          className="font-rajdhani font-bold leading-none"
          style={{ fontSize: '3.5rem', color: degradColor }}
        >
          <CountUp value={degradacionTotal} decimals={1} suffix="%" duration={800} />
        </div>
        <div className="w-full mt-2">
          <DegradationChart degradacion={degradacionTotal} remanente={pctRemanente} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <MetricCard
          label="PRC INICIAL"
          value={fmt(totalPrcInicial)}
          color="#E8EAF0"
          icon="◈"
        />
        <MetricCard
          label="PRC REDUCIDA"
          value={fmt(totalPrcReducida)}
          color="#C0392B"
          icon="▼"
        />
        <MetricCard
          label="PRC REMANENTE"
          value={fmt(totalPrcRemanente)}
          color="#1E8449"
          icon="▲"
        />
      </div>

      <div className="flex-1" />

      <button
        className="btn-primary w-full cursor-pointer"
        onClick={onSave}
        disabled={isSaving}
      >
        {isSaving ? '◌ GUARDANDO...' : '◉ GUARDAR ESCENARIO'}
      </button>
    </div>
  )
}

function MetricCard({ label, value, color, icon }) {
  return (
    <div className="metric-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: color }} />
      <div className="pl-3">
        <div className="text-text-muted text-xs tracking-wider uppercase font-mono">
          {icon} {label}
        </div>
        <div
          className="font-rajdhani font-bold text-xl mt-0.5"
          style={{ color }}
        >
          {value}
        </div>
      </div>
    </div>
  )
}
