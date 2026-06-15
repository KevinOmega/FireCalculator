import { useState } from 'react'

const FACTOR_MIN = 0.01
const FACTOR_MAX = 1.00

export default function TiposFuegoModal({ tipos, onSave, onClose }) {
  const [lista, setLista] = useState(tipos.map(t => ({ ...t })))
  const [editIdx, setEditIdx] = useState(null)
  const [form, setForm] = useState({ nombre: '', factor: 0.30 })
  const [error, setError] = useState('')
  const [modoEdicion, setModoEdicion] = useState(false) // true = editando existente

  function abrirNuevo() {
    setForm({ nombre: '', factor: 0.30 })
    setEditIdx(null)
    setModoEdicion(false)
    setError('')
  }

  function abrirEdicion(idx) {
    setForm({ nombre: lista[idx].nombre, factor: lista[idx].factor })
    setEditIdx(idx)
    setModoEdicion(true)
    setError('')
  }

  function cancelarForm() {
    setEditIdx(null)
    setModoEdicion(false)
    setError('')
  }

  function validar() {
    const nombre = form.nombre.trim()
    if (!nombre) return 'El nombre no puede estar vacío.'
    const factor = parseFloat(form.factor)
    if (isNaN(factor) || factor < FACTOR_MIN || factor > FACTOR_MAX)
      return `El factor debe estar entre ${FACTOR_MIN} y ${FACTOR_MAX}.`
    const duplicado = lista.some((t, i) =>
      t.nombre.toLowerCase() === nombre.toLowerCase() && i !== editIdx
    )
    if (duplicado) return `Ya existe un tipo llamado "${nombre}".`
    return null
  }

  function guardarForm() {
    const err = validar()
    if (err) { setError(err); return }

    const factor = parseFloat(parseFloat(form.factor).toFixed(2))
    const nombre = form.nombre.trim()
    const nueva = [...lista]

    if (modoEdicion && editIdx !== null) {
      nueva[editIdx] = { ...nueva[editIdx], nombre, factor }
    } else {
      nueva.push({ nombre, factor, esDefault: false })
    }

    setLista(nueva)
    setEditIdx(null)
    setModoEdicion(false)
    setError('')
    setForm({ nombre: '', factor: 0.30 })
  }

  function eliminar(idx) {
    if (lista[idx].esDefault) return
    setLista(lista.filter((_, i) => i !== idx))
    if (editIdx === idx) cancelarForm()
  }

  function moverArriba(idx) {
    if (idx === 0) return
    const nueva = [...lista]
    ;[nueva[idx - 1], nueva[idx]] = [nueva[idx], nueva[idx - 1]]
    setLista(nueva)
  }

  function moverAbajo(idx) {
    if (idx === lista.length - 1) return
    const nueva = [...lista]
    ;[nueva[idx], nueva[idx + 1]] = [nueva[idx + 1], nueva[idx]]
    setLista(nueva)
  }

  function handleGuardarTodo() {
    onSave(lista)
    onClose()
  }

  const editandoAlgo = modoEdicion || editIdx === null && form.nombre !== ''

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.80)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="panel flex flex-col" style={{ width: 640, maxHeight: '86vh' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-color flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-accent-amber text-lg">🔥</span>
            <div>
              <div className="font-rajdhani font-bold text-accent-amber tracking-widest uppercase text-sm">
                TIPOS DE FUEGO
              </div>
              <div className="text-text-muted text-xs font-mono">{lista.length} tipos configurados</div>
            </div>
          </div>
          <button className="text-text-muted hover:text-text-primary cursor-pointer text-xl" onClick={onClose}>✕</button>
        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* Lista de tipos */}
          <div className="flex-1 overflow-y-auto border-r border-border-color">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 bg-bg-secondary">
                <tr>
                  <th className="table-header text-left">NOMBRE</th>
                  <th className="table-header text-right">FACTOR</th>
                  <th className="table-header text-right">EFECTO</th>
                  <th className="table-header text-center w-24">ORD.</th>
                  <th className="table-header w-20"></th>
                </tr>
              </thead>
              <tbody>
                {lista.map((t, idx) => {
                  const isSelected = editIdx === idx
                  const barW = Math.round(t.factor * 100)
                  return (
                    <tr
                      key={idx}
                      className={`transition-colors cursor-pointer ${isSelected ? 'bg-amber-950/30' : 'hover:bg-bg-secondary'}`}
                      onClick={() => abrirEdicion(idx)}
                    >
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          {t.esDefault && (
                            <span className="text-text-muted text-xs" title="Tipo predefinido">◈</span>
                          )}
                          <span className={t.esDefault ? 'text-text-primary' : 'text-accent-amber'}>
                            {t.nombre}
                          </span>
                        </div>
                      </td>
                      <td className="table-cell text-right font-mono">{t.factor.toFixed(2)}</td>
                      <td className="table-cell text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${barW}%`,
                                backgroundColor: barW >= 40 ? '#C0392B' : barW >= 25 ? '#D4A017' : '#1E8449',
                              }}
                            />
                          </div>
                          <span className="text-xs text-text-muted w-8 text-right">{barW}%</span>
                        </div>
                      </td>
                      <td className="table-cell text-center" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-center gap-0.5">
                          <button
                            className="text-text-muted hover:text-text-primary px-1 cursor-pointer disabled:opacity-30"
                            onClick={() => moverArriba(idx)}
                            disabled={idx === 0}
                            title="Subir"
                          >▲</button>
                          <button
                            className="text-text-muted hover:text-text-primary px-1 cursor-pointer disabled:opacity-30"
                            onClick={() => moverAbajo(idx)}
                            disabled={idx === lista.length - 1}
                            title="Bajar"
                          >▼</button>
                        </div>
                      </td>
                      <td className="table-cell" onClick={e => e.stopPropagation()}>
                        {!t.esDefault ? (
                          <button
                            className="btn-danger cursor-pointer w-full"
                            onClick={() => eliminar(idx)}
                          >✕</button>
                        ) : (
                          <span className="text-text-muted text-xs px-2">fijo</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {lista.length === 0 && (
              <div className="p-8 text-center text-text-muted text-xs">
                Sin tipos de fuego. Agregue uno desde el panel derecho.
              </div>
            )}
          </div>

          {/* Panel de edición / nuevo */}
          <div className="flex-shrink-0 flex flex-col p-4 gap-4" style={{ width: 220 }}>
            <div className="section-label mb-0">
              {modoEdicion ? '✎ EDITAR TIPO' : '+ NUEVO TIPO'}
            </div>

            <div>
              <label className="text-text-muted text-xs font-mono block mb-1">Nombre</label>
              <input
                className="input-field"
                placeholder="Ej: Destrucción"
                value={form.nombre}
                onChange={e => { setForm(f => ({ ...f, nombre: e.target.value })); setError('') }}
                onKeyDown={e => { if (e.key === 'Enter') guardarForm() }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-text-muted text-xs font-mono">Factor de Efecto</label>
                <span className="text-accent-amber text-xs font-mono">
                  {(parseFloat(form.factor) * 100 || 0).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min={FACTOR_MIN}
                max={FACTOR_MAX}
                step="0.01"
                value={form.factor}
                onChange={e => setForm(f => ({ ...f, factor: e.target.value }))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <input
                type="number"
                className="input-field mt-1"
                min={FACTOR_MIN}
                max={FACTOR_MAX}
                step="0.01"
                value={form.factor}
                onChange={e => setForm(f => ({ ...f, factor: e.target.value }))}
              />
              <div className="text-text-muted text-xs mt-1">0.00 = sin efecto · 1.00 = total</div>
            </div>

            {error && (
              <div className="text-accent-red text-xs border border-red-900 bg-red-950/20 px-2 py-1.5">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5 mt-auto">
              <button className="btn-primary cursor-pointer w-full" onClick={guardarForm}>
                {modoEdicion ? 'ACTUALIZAR' : 'AGREGAR'}
              </button>
              {modoEdicion && (
                <button className="btn-ghost cursor-pointer w-full" onClick={cancelarForm}>
                  CANCELAR
                </button>
              )}
            </div>

            <div className="text-text-muted text-xs border-t border-border-color pt-3 leading-relaxed">
              <span className="text-text-primary">◈</span> Los tipos predefinidos no se pueden eliminar, pero sí editar su factor.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border-color flex-shrink-0">
          <span className="text-text-muted text-xs font-mono">
            Los cambios aplican a nuevas unidades. Las existentes conservan su factor guardado.
          </span>
          <div className="flex gap-2">
            <button className="btn-ghost cursor-pointer" onClick={onClose}>CANCELAR</button>
            <button className="btn-primary cursor-pointer" onClick={handleGuardarTodo}>
              ◉ GUARDAR CAMBIOS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
