import { useState } from 'react'
import { calcularUnidad, fmt, fmtPct } from '../utils/calculations.js'
import UnitModal from './UnitModal.jsx'

export default function UnitTable({ unidades, tiposDeFuego, onChange }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingUnit, setEditingUnit] = useState(null)

  function handleAddUnit(unit) {
    onChange([...unidades, unit])
    setModalOpen(false)
  }

  function handleEditUnit(unit) {
    onChange(unidades.map(u => u.id === unit.id ? unit : u))
    setEditingUnit(null)
  }

  function handleDeleteUnit(id) {
    onChange(unidades.filter(u => u.id !== id))
  }

  function handleOpenEdit(unit) {
    setEditingUnit(unit)
  }

  const totals = unidades.reduce(
    (acc, u) => {
      const c = calcularUnidad(u)
      return {
        prcInicial: acc.prcInicial + c.prcInicial,
        prcReducida: acc.prcReducida + c.prcReducida,
        prcRemanente: acc.prcRemanente + c.prcRemanente,
      }
    },
    { prcInicial: 0, prcReducida: 0, prcRemanente: 0 }
  )

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="section-label mb-0">▶ ORDEN DE BATALLA — UNIDADES ENEMIGAS</div>
        <button
          className="btn-primary cursor-pointer"
          onClick={() => setModalOpen(true)}
        >
          + AGREGAR UNIDAD
        </button>
      </div>

      <div className="overflow-auto flex-1">
        <table className="w-full border-collapse min-w-max">
          <thead className="sticky top-0 bg-bg-secondary z-10">
            <tr>
              <th className="table-header text-left">UNIDAD</th>
              <th className="table-header text-right">CANT.</th>
              <th className="table-header text-right">VAL. UNIT.</th>
              <th className="table-header text-right">PRC INICIAL</th>
              <th className="table-header text-left">TIPO DE FUEGO</th>
              <th className="table-header text-right">FACTOR EF.</th>
              <th className="table-header text-right">% REDUCCIÓN</th>
              <th className="table-header text-right" style={{ color: '#C0392B' }}>PRC REDUCIDA</th>
              <th className="table-header text-right" style={{ color: '#1E8449' }}>PRC REMANENTE</th>
              <th className="table-header"></th>
            </tr>
          </thead>
          <tbody>
            {unidades.map((u) => {
              const c = calcularUnidad(u)
              return (
                <tr
                  key={u.id}
                  className="hover:bg-bg-secondary transition-colors duration-100 cursor-pointer"
                  onClick={() => handleOpenEdit(u)}
                >
                  <td className="table-cell">
                    <span className="mr-2">{u.icono}</span>
                    <span className="text-text-primary">{u.nombre}</span>
                    <div className="text-text-muted text-xs">{u.tipo}</div>
                  </td>
                  <td className="table-cell text-right">{u.cantidad}</td>
                  <td className="table-cell text-right">{fmt(u.valorUnitario)}</td>
                  <td className="table-cell text-right font-semibold">{fmt(c.prcInicial)}</td>
                  <td className="table-cell">
                    <span className="text-accent-amber text-xs px-2 py-0.5 border border-amber-800 bg-amber-950/30">
                      {u.tipoDeFuego}
                    </span>
                  </td>
                  <td className="table-cell text-right">{u.factorDeEfecto.toFixed(2)}</td>
                  <td className="table-cell text-right text-accent-amber">{fmtPct(c.porcentajeReduccion)}</td>
                  <td className="table-cell text-right" style={{ color: '#C0392B', fontWeight: '600' }}>
                    {fmt(c.prcReducida)}
                  </td>
                  <td className="table-cell text-right" style={{ color: '#1E8449', fontWeight: '600' }}>
                    {fmt(c.prcRemanente)}
                  </td>
                  <td className="table-cell" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="btn-danger cursor-pointer"
                      onClick={() => handleDeleteUnit(u.id)}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
          {unidades.length > 0 && (
            <tfoot>
              <tr className="bg-bg-secondary">
                <td className="table-cell font-rajdhani font-bold text-accent-amber" colSpan={3}>
                  TOTALES
                </td>
                <td className="table-cell text-right font-bold">{fmt(totals.prcInicial)}</td>
                <td className="table-cell" colSpan={3}></td>
                <td className="table-cell text-right font-bold" style={{ color: '#C0392B' }}>
                  {fmt(totals.prcReducida)}
                </td>
                <td className="table-cell text-right font-bold" style={{ color: '#1E8449' }}>
                  {fmt(totals.prcRemanente)}
                </td>
                <td className="table-cell"></td>
              </tr>
            </tfoot>
          )}
        </table>

        {unidades.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-text-muted">
            <div className="text-4xl mb-3">⊕</div>
            <div className="font-rajdhani text-lg">Sin unidades registradas</div>
            <div className="text-xs mt-1">Presione [+ AGREGAR UNIDAD] para comenzar</div>
          </div>
        )}
      </div>

      {(modalOpen || editingUnit) && (
        <UnitModal
          unit={editingUnit}
          tiposDeFuego={tiposDeFuego}
          onSave={editingUnit ? handleEditUnit : handleAddUnit}
          onClose={() => {
            setModalOpen(false)
            setEditingUnit(null)
          }}
        />
      )}
    </div>
  )
}
