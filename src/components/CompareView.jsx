import { useRef } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { calcularTotalesEscenario } from '../utils/calculations.js'
import html2canvas from 'html2canvas'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-secondary border border-border-color px-3 py-2 text-xs font-mono">
      <div className="text-accent-amber font-semibold mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.fill }}>
          {p.name}: {Number(p.value).toFixed(1)}
        </div>
      ))}
    </div>
  )
}

export default function CompareView({ scenarios, onClose }) {
  const exportRef = useRef(null)

  const data = scenarios.map(s => {
    const t = calcularTotalesEscenario(s.unidades)
    return {
      name: s.nombre.length > 16 ? s.nombre.slice(0, 14) + '…' : s.nombre,
      nombreCompleto: s.nombre,
      'PRC Inicial': Number(t.totalPrcInicial.toFixed(1)),
      'PRC Reducida': Number(t.totalPrcReducida.toFixed(1)),
      'PRC Remanente': Number(t.totalPrcRemanente.toFixed(1)),
      degradacion: Number(t.degradacionTotal.toFixed(1)),
      unidades: s.unidades.length,
      fecha: s.fecha,
    }
  })

  async function handleExport() {
    if (!exportRef.current) return
    try {
      const canvas = await html2canvas(exportRef.current, {
        backgroundColor: '#0A0E1A',
        scale: 2,
      })
      const dataUrl = canvas.toDataURL('image/png')
      if (window.electronAPI) {
        await window.electronAPI.app.exportPNG(dataUrl)
      } else {
        const a = document.createElement('a')
        a.href = dataUrl
        a.download = 'comparacion-escenarios.png'
        a.click()
      }
    } catch (err) {
      console.error('Error exportando:', err)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: '#0A0E1A' }}>
      <div className="flex items-center justify-between px-6 py-3 border-b border-border-color bg-bg-secondary flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="font-rajdhani font-bold text-lg text-accent-amber tracking-widest uppercase">
            ◈ COMPARADOR DE ESCENARIOS
          </div>
          <div className="text-text-muted text-xs font-mono">{scenarios.length} escenarios</div>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost cursor-pointer" onClick={handleExport}>
            ↓ EXPORTAR PNG
          </button>
          <button className="btn-danger cursor-pointer" onClick={onClose}>
            ✕ CERRAR
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6" ref={exportRef}>
        <div className="section-label">▶ COMPARACIÓN DE MÉTRICAS PRC</div>
        <div className="panel mb-6" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" />
              <XAxis
                dataKey="name"
                tick={{ fill: '#6B7280', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}
                axisLine={{ stroke: '#2D3748' }}
              />
              <YAxis
                tick={{ fill: '#6B7280', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}
                axisLine={{ stroke: '#2D3748' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(v) => (
                  <span style={{ color: '#E8EAF0', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>
                    {v}
                  </span>
                )}
              />
              <Bar dataKey="PRC Inicial" fill="#4A5568" />
              <Bar dataKey="PRC Reducida" fill="#C0392B" />
              <Bar dataKey="PRC Remanente" fill="#1E8449" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="section-label">▶ TABLA COMPARATIVA</div>
        <div className="panel overflow-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-bg-secondary">
                <th className="table-header text-left">ESCENARIO</th>
                <th className="table-header text-left">AGRUPACIÓN</th>
                <th className="table-header text-right">PRC INICIAL</th>
                <th className="table-header text-right" style={{ color: '#C0392B' }}>PRC REDUCIDA</th>
                <th className="table-header text-right" style={{ color: '#1E8449' }}>PRC REMANENTE</th>
                <th className="table-header text-right">DEGRADACIÓN</th>
                <th className="table-header text-right">UNIDADES</th>
                <th className="table-header text-right">FECHA</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s, i) => {
                const row = data[i]
                const dc = row.degradacion >= 50 ? '#C0392B' : row.degradacion >= 25 ? '#D4A017' : '#1E8449'
                return (
                  <tr key={s.id} className="hover:bg-bg-secondary transition-colors">
                    <td className="table-cell font-semibold">{s.nombre}</td>
                    <td className="table-cell text-text-muted">{s.agrupacion}</td>
                    <td className="table-cell text-right">{row['PRC Inicial']}</td>
                    <td className="table-cell text-right" style={{ color: '#C0392B' }}>{row['PRC Reducida']}</td>
                    <td className="table-cell text-right" style={{ color: '#1E8449' }}>{row['PRC Remanente']}</td>
                    <td className="table-cell text-right font-bold" style={{ color: dc }}>
                      {row.degradacion}%
                    </td>
                    <td className="table-cell text-right">{row.unidades}</td>
                    <td className="table-cell text-right text-text-muted">{s.fecha || '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
