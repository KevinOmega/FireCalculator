import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getFactorTipo } from '../utils/calculations.js'

const ICONOS = ['⚔️','🛡️','💥','🎯','🔭','⚙️','🚀','📡','🗺️','🚛','🛸','🏴','⭐','🔱']

const TIPOS_UNIDAD = [
  'Infantería', 'Blindado', 'Artillería', 'Apoyo de Fuego',
  'Reconocimiento', 'Ingeniería', 'Defensa Aérea', 'Guerra Electrónica',
  'Mando y Control', 'Logística', 'ISR', 'Otro',
]

export default function UnitModal({ unit, tiposDeFuego, onSave, onClose }) {
  const primerTipo = tiposDeFuego[0]?.nombre ?? 'Neutralización'

  const [form, setForm] = useState({
    id: unit?.id || uuidv4(),
    nombre: unit?.nombre || '',
    tipo: unit?.tipo || 'Infantería',
    icono: unit?.icono || '⚔️',
    cantidad: unit?.cantidad || 1,
    valorUnitario: unit?.valorUnitario || 100,
    tipoDeFuego: unit?.tipoDeFuego || primerTipo,
    factorDeEfecto: unit?.factorDeEfecto ?? getFactorTipo(tiposDeFuego, primerTipo),
  })

  const [factorManual, setFactorManual] = useState(false)

  function handleTipoFuego(nombre) {
    setForm(f => ({
      ...f,
      tipoDeFuego: nombre,
      factorDeEfecto: factorManual ? f.factorDeEfecto : getFactorTipo(tiposDeFuego, nombre),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nombre.trim()) return
    onSave({
      ...form,
      cantidad: Number(form.cantidad),
      valorUnitario: Number(form.valorUnitario),
      factorDeEfecto: Number(form.factorDeEfecto),
    })
  }

  const factorActual = getFactorTipo(tiposDeFuego, form.tipoDeFuego)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="panel w-full max-w-lg mx-4 relative">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border-color">
          <div className="font-rajdhani font-semibold text-accent-amber tracking-widest uppercase text-sm">
            {unit ? '✎ EDITAR UNIDAD' : '+ NUEVA UNIDAD'}
          </div>
          <button className="text-text-muted hover:text-text-primary cursor-pointer text-lg" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="section-label">Nombre de la Unidad</label>
              <input
                className="input-field"
                placeholder="Ej: Batallón Inf. Mec."
                value={form.nombre}
                onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="section-label">Tipo / Categoría</label>
              <select
                className="input-field"
                value={form.tipo}
                onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}
              >
                {TIPOS_UNIDAD.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="section-label">Ícono</label>
              <select
                className="input-field text-lg"
                value={form.icono}
                onChange={e => setForm(f => ({ ...f, icono: e.target.value }))}
              >
                {ICONOS.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>

            <div>
              <label className="section-label">Cantidad</label>
              <input
                type="number"
                className="input-field"
                min="1"
                value={form.cantidad}
                onChange={e => setForm(f => ({ ...f, cantidad: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="section-label">Valor Unitario (PRC)</label>
              <input
                type="number"
                className="input-field"
                min="0"
                step="0.01"
                value={form.valorUnitario}
                onChange={e => setForm(f => ({ ...f, valorUnitario: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className="section-label">Tipo de Fuego</label>
            <div className="flex flex-wrap gap-1.5">
              {tiposDeFuego.map(t => (
                <button
                  type="button"
                  key={t.nombre}
                  className={`px-2 py-1.5 text-xs font-rajdhani font-semibold border transition-colors cursor-pointer ${
                    form.tipoDeFuego === t.nombre
                      ? 'border-accent-amber bg-amber-950/40 text-accent-amber'
                      : 'border-border-color text-text-muted hover:border-accent-amber/50'
                  }`}
                  onClick={() => handleTipoFuego(t.nombre)}
                  title={`Factor: ${t.factor}`}
                >
                  {t.nombre}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="section-label mb-0">Factor de Efecto</label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={factorManual}
                  onChange={e => setFactorManual(e.target.checked)}
                  className="accent-amber-500"
                />
                <span className="text-text-muted text-xs">Manual</span>
              </label>
            </div>
            <input
              type="number"
              className="input-field"
              min="0"
              max="1"
              step="0.01"
              value={form.factorDeEfecto}
              onChange={e => {
                setFactorManual(true)
                setForm(f => ({ ...f, factorDeEfecto: e.target.value }))
              }}
              readOnly={!factorManual}
              style={{ opacity: factorManual ? 1 : 0.7 }}
            />
            <div className="text-text-muted text-xs mt-1">
              Default para {form.tipoDeFuego}: {factorActual}
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2 border-t border-border-color">
            <button type="button" className="btn-ghost cursor-pointer" onClick={onClose}>CANCELAR</button>
            <button type="submit" className="btn-primary cursor-pointer">
              {unit ? 'ACTUALIZAR' : 'AGREGAR'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
