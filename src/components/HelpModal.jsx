import { useState } from 'react'
import { FACTORES_DEFAULT } from '../utils/calculations.js'

const SECCIONES = ['Propósito', 'Cómo usar', 'Fórmulas', 'Tipos de Fuego', 'Glosario']

export default function HelpModal({ onClose }) {
  const [seccion, setSeccion] = useState('Propósito')

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.82)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="panel flex flex-col"
        style={{ width: 820, maxHeight: '88vh' }}
      >
        {/* Encabezado */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-color flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-accent-amber text-lg">📖</span>
            <div>
              <div className="font-rajdhani font-bold text-accent-amber tracking-widest uppercase text-base">
                MANUAL DE USO
              </div>
              <div className="text-text-muted text-xs font-mono">Fire Effects Planner — Guía de referencia</div>
            </div>
          </div>
          <button
            className="text-text-muted hover:text-text-primary cursor-pointer text-xl leading-none"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Navegación lateral */}
          <nav className="flex-shrink-0 border-r border-border-color py-4" style={{ width: 160 }}>
            {SECCIONES.map(s => (
              <button
                key={s}
                onClick={() => setSeccion(s)}
                className={`w-full text-left px-5 py-2.5 text-xs font-rajdhani font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                  seccion === s
                    ? 'text-accent-amber border-r-2 border-accent-amber bg-amber-950/20'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {s}
              </button>
            ))}
          </nav>

          {/* Contenido */}
          <div className="flex-1 overflow-y-auto p-6">
            {seccion === 'Propósito' && <SeccionProposito />}
            {seccion === 'Cómo usar' && <SeccionComoUsar />}
            {seccion === 'Fórmulas' && <SeccionFormulas />}
            {seccion === 'Tipos de Fuego' && <SeccionTiposFuego />}
            {seccion === 'Glosario' && <SeccionGlosario />}
          </div>
        </div>

        <div className="px-6 py-3 border-t border-border-color flex justify-end flex-shrink-0">
          <button className="btn-primary cursor-pointer" onClick={onClose}>
            CERRAR MANUAL
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Secciones de contenido ─────────────────────────────────────── */

function SeccionProposito() {
  return (
    <div className="flex flex-col gap-5">
      <Titulo>¿Qué es Fire Effects Planner?</Titulo>
      <Parrafo>
        Es una herramienta de planificación táctica que calcula el <Em>impacto cuantificado</Em> de
        los fuegos de artillería, morteros y otros medios de apoyo sobre una agrupación táctica
        enemiga. Permite al planificador estimar cuánta capacidad de combate (PRC) pierde el
        adversario luego de recibir fuegos de diferentes tipos.
      </Parrafo>

      <Alerta tipo="info">
        La app no decide qué disparar ni cuándo. Su función es ayudar al oficial de fuegos a
        comparar escenarios y fundamentar la decisión táctica con números.
      </Alerta>

      <Titulo>¿Para qué sirve?</Titulo>
      <ul className="flex flex-col gap-2">
        <Li>Estimar la <Em>degradación total</Em> de una fuerza enemiga antes o después de ejecutar un plan de fuegos.</Li>
        <Li>Comparar el efecto de distintos tipos de fuego (neutralización vs. hostigamiento, etc.) sobre las mismas unidades.</Li>
        <Li>Guardar y comparar múltiples <Em>escenarios</Em> para diferentes fases de una operación.</Li>
        <Li>Producir un cuadro de situación rápido con las métricas PRC Inicial, Reducida y Remanente.</Li>
      </ul>

      <Titulo>¿Qué es el PRC?</Titulo>
      <Parrafo>
        El <Em>Potencial Relativo de Combate (PRC)</Em> es un número que expresa la capacidad de
        combate de una unidad. Se calcula como <code className="text-accent-amber">Cantidad × Valor Unitario</code>.
        No tiene unidades físicas — es un índice relativo que permite sumar y comparar unidades de
        distinta naturaleza (tanques, infantería, artillería) en una misma escala.
      </Parrafo>
    </div>
  )
}

function SeccionComoUsar() {
  return (
    <div className="flex flex-col gap-5">
      <Titulo>Flujo de trabajo básico</Titulo>

      <div className="flex flex-col gap-3">
        <Paso num="1" titulo="Crear un escenario">
          Desde el Dashboard, presione <Tag>+ NUEVO ESCENARIO</Tag>. Asigne un nombre descriptivo
          (ej: "FASE II — Desbordamiento"), el nombre de la agrupación enemiga y la fecha del análisis.
        </Paso>
        <Paso num="2" titulo="Agregar las unidades enemigas">
          En el editor, presione <Tag>+ AGREGAR UNIDAD</Tag>. Para cada unidad ingrese:
          su nombre, tipo, cantidad de elementos, valor unitario (PRC individual) y el tipo de
          fuego que se empleará sobre ella.
        </Paso>
        <Paso num="3" titulo="Revisar el factor de efecto">
          El sistema asigna un factor de efecto por defecto según el tipo de fuego. Si dispone de
          datos más precisos (inteligencia, experiencia previa), active <Tag>Manual</Tag> y
          ajuste el factor entre 0.00 y 1.00.
        </Paso>
        <Paso num="4" titulo="Analizar los resultados">
          El panel derecho actualiza en tiempo real el porcentaje de degradación total y el gráfico
          de anillo rojo/verde. Cuando el análisis sea satisfactorio, presione <Tag>GUARDAR ESCENARIO</Tag>.
        </Paso>
        <Paso num="5" titulo="Comparar escenarios">
          En el Dashboard, marque 2 o más escenarios con el checkbox y presione <Tag>⊞ COMPARAR</Tag>.
          Verá una tabla y un gráfico de barras con las métricas lado a lado.
        </Paso>
      </div>

      <Alerta tipo="tip">
        Puede hacer clic en cualquier fila de la tabla para editar esa unidad. El botón <Tag>✕</Tag> rojo
        la elimina directamente.
      </Alerta>

      <Titulo>Duplicar un escenario</Titulo>
      <Parrafo>
        El botón <Tag>⊕</Tag> en la tarjeta del Dashboard crea una copia exacta del escenario con
        el nombre "Copia de X". Útil para explorar variaciones (más fuegos, distintos tipos) sin
        perder el análisis original.
      </Parrafo>
    </div>
  )
}

function SeccionFormulas() {
  return (
    <div className="flex flex-col gap-5">
      <Titulo>Cálculo por unidad</Titulo>
      <Parrafo>Para cada unidad de la tabla se aplican estas fórmulas:</Parrafo>

      <div className="flex flex-col gap-2">
        <FormulaRow
          nombre="PRC Inicial"
          formula="Cantidad  ×  Valor Unitario"
          desc="Capacidad de combate total de la unidad sin fuegos."
          color="#E8EAF0"
        />
        <FormulaRow
          nombre="PRC Reducida"
          formula="PRC Inicial  ×  Factor de Efecto"
          desc="Capacidad de combate destruida o degradada por el fuego."
          color="#C0392B"
        />
        <FormulaRow
          nombre="PRC Remanente"
          formula="PRC Inicial  −  PRC Reducida"
          desc="Capacidad de combate que sobrevive al fuego."
          color="#1E8449"
        />
        <FormulaRow
          nombre="% Reducción"
          formula="( PRC Reducida / PRC Inicial )  ×  100"
          desc="Porcentaje de la unidad que fue degradado."
          color="#D4A017"
        />
      </div>

      <Titulo>Cálculo del escenario completo</Titulo>
      <Parrafo>Los totales del escenario son la suma de todas las unidades:</Parrafo>

      <div className="flex flex-col gap-2">
        <FormulaRow
          nombre="Total PRC Inicial"
          formula="Σ PRC Inicial (todas las unidades)"
          desc="Potencial total de la agrupación antes de recibir fuegos."
          color="#E8EAF0"
        />
        <FormulaRow
          nombre="Total PRC Reducida"
          formula="Σ PRC Reducida (todas las unidades)"
          desc="Potencial total destruido o degradado."
          color="#C0392B"
        />
        <FormulaRow
          nombre="Degradación Total"
          formula="( Total PRC Reducida / Total PRC Inicial )  ×  100"
          desc="Porcentaje global de capacidad de combate perdida por la agrupación enemiga."
          color="#D4A017"
        />
      </div>

      <Alerta tipo="info">
        Un factor de efecto de <Em>1.00</Em> representa destrucción total de la unidad.
        Un factor de <Em>0.00</Em> significa que el fuego no tiene ningún efecto.
        Los valores reales están siempre entre estos extremos.
      </Alerta>

      <Titulo>Ejemplo numérico</Titulo>
      <div className="bg-bg-primary border border-border-color p-4 font-mono text-xs flex flex-col gap-1.5 text-text-muted">
        <div><span className="text-text-primary">Batallón Inf. Mec.:</span>  1 unidad × 480 PRC = <span className="text-text-primary">480 PRC Inicial</span></div>
        <div>Tipo de fuego: Neutralización → Factor = 0.30</div>
        <div>PRC Reducida = 480 × 0.30 = <span className="text-accent-red">144</span></div>
        <div>PRC Remanente = 480 − 144 = <span className="text-accent-green">336</span></div>
        <div>% Reducción = (144 / 480) × 100 = <span className="text-accent-amber">30.0%</span></div>
      </div>
    </div>
  )
}

function SeccionTiposFuego() {
  const tipos = [
    {
      nombre: 'Neutralización',
      factor: FACTORES_DEFAULT['Neutralización'],
      desc: 'Fuego destinado a impedir que el enemigo cumpla su misión durante el período en que está sometido a los fuegos. Efecto temporal pero contundente.',
      uso: 'Contra posiciones defensivas activas, reservas o medios en movimiento.',
    },
    {
      nombre: 'Supresión',
      factor: FACTORES_DEFAULT['Supresión'],
      desc: 'Reduce temporalmente la capacidad de acción del enemigo obligándolo a cubrirse. Es el de menor efecto permanente.',
      uso: 'Apoyo inmediato a fuerzas propias en contacto. Breaching, flanqueo.',
    },
    {
      nombre: 'Hostigamiento',
      factor: FACTORES_DEFAULT['Hostigamiento'],
      desc: 'Fuego irregular para perturbar, cansar y disminuir la moral del enemigo sin objetivos definidos de destrucción.',
      uso: 'Zonas de retaguardia enemigas, caminos de abastecimiento, áreas de descanso.',
    },
    {
      nombre: 'Contrabatería',
      factor: FACTORES_DEFAULT['Contrabatería'],
      desc: 'Fuego dirigido específicamente a destruir o neutralizar los medios de artillería, morteros y sistemas de fuego del enemigo.',
      uso: 'Baterías de artillería, posiciones de morteros, lanzacohetes.',
    },
    {
      nombre: 'Interdicción',
      factor: FACTORES_DEFAULT['Interdicción'],
      desc: 'Fuego sobre zonas, rutas o instalaciones para impedir o dificultar el movimiento, mantenimiento y refuerzo del enemigo.',
      uso: 'Cruces de puentes, nudos viales, zonas de concentración, depósitos logísticos.',
    },
    {
      nombre: 'Desorganización',
      factor: FACTORES_DEFAULT['Desorganización'],
      desc: 'Fuego sobre puestos de mando, nodos de comunicación y elementos de coordinación para degradar la capacidad de mando del adversario.',
      uso: 'Puestos de mando, centros de comunicaciones, nodos C2.',
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <Titulo>Tipos de Fuego y Factores de Efecto</Titulo>
      <Parrafo>
        El factor de efecto refleja qué fracción del PRC es degradado por ese tipo de fuego.
        Son valores doctrinales de referencia — pueden ajustarse manualmente en cada unidad.
      </Parrafo>

      <div className="flex flex-col gap-3">
        {tipos.map(t => (
          <div key={t.nombre} className="bg-bg-primary border border-border-color p-4 flex gap-4">
            <div className="flex-shrink-0 flex flex-col items-center justify-center w-20">
              <div className="font-rajdhani font-bold text-2xl text-accent-amber">
                {(t.factor * 100).toFixed(0)}%
              </div>
              <div className="text-text-muted text-xs text-center">factor {t.factor}</div>
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="font-rajdhani font-semibold text-accent-amber text-sm uppercase tracking-wider">
                {t.nombre}
              </div>
              <div className="text-text-primary text-xs leading-relaxed">{t.desc}</div>
              <div className="text-text-muted text-xs mt-1">
                <span className="text-accent-amber">Empleo:</span> {t.uso}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SeccionGlosario() {
  const terminos = [
    ['PRC', 'Potencial Relativo de Combate. Índice numérico que expresa la capacidad de combate de una unidad. Se calcula multiplicando la cantidad de elementos por su valor unitario.'],
    ['PRC Inicial', 'PRC total de la unidad antes de recibir fuegos. Representa su capacidad máxima.'],
    ['PRC Reducida', 'Fracción del PRC que es destruida o degradada por el efecto del fuego. Se obtiene multiplicando el PRC Inicial por el Factor de Efecto.'],
    ['PRC Remanente', 'Capacidad de combate que conserva la unidad luego de recibir fuegos. Es la diferencia entre PRC Inicial y PRC Reducida.'],
    ['Factor de Efecto', 'Número entre 0.00 y 1.00 que expresa qué porción del PRC es degradado por un determinado tipo de fuego. 0 = sin efecto, 1 = destrucción total.'],
    ['Degradación Total', 'Porcentaje de la capacidad de combate total de la agrupación enemiga que se pierde luego de recibir todos los fuegos del plan. Es la métrica principal del escenario.'],
    ['Escenario', 'Conjunto de datos que representa una situación táctica: una agrupación enemiga con sus unidades y el plan de fuegos asociado. Puede guardarse y compararse con otros.'],
    ['Agrupación', 'Nombre o designación de la fuerza enemiga analizada (ej: "Agrupación Táctica TERRAN"). Puede ser un batallón, un regimiento o cualquier otro escalón.'],
    ['Neutralización', 'Reducción temporal de la capacidad de acción del enemigo. En doctrina: el enemigo no puede cumplir su misión pero puede recuperarse al cesar el fuego.'],
    ['Contrabatería', 'Fuego destinado a destruir o suprimir los medios de artillería y apoyo de fuego del enemigo.'],
  ]

  return (
    <div className="flex flex-col gap-4">
      <Titulo>Glosario de Términos</Titulo>
      <div className="flex flex-col gap-2">
        {terminos.map(([term, def]) => (
          <div key={term} className="bg-bg-primary border border-border-color p-3">
            <div className="font-rajdhani font-semibold text-accent-amber text-sm mb-1">{term}</div>
            <div className="text-text-muted text-xs leading-relaxed">{def}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Componentes auxiliares de diseño ───────────────────────────── */

function Titulo({ children }) {
  return (
    <h2 className="font-rajdhani font-bold text-text-primary text-base uppercase tracking-wider border-b border-border-color pb-2">
      {children}
    </h2>
  )
}

function Parrafo({ children }) {
  return <p className="text-text-muted text-xs leading-relaxed">{children}</p>
}

function Em({ children }) {
  return <span className="text-text-primary font-semibold">{children}</span>
}

function Li({ children }) {
  return (
    <li className="flex gap-2 text-xs text-text-muted leading-relaxed">
      <span className="text-accent-amber flex-shrink-0 mt-0.5">▸</span>
      <span>{children}</span>
    </li>
  )
}

function Tag({ children }) {
  return (
    <span className="inline-block bg-amber-950/40 border border-amber-800 text-accent-amber text-xs px-1.5 py-0.5 font-mono mx-0.5">
      {children}
    </span>
  )
}

function Paso({ num, titulo, children }) {
  return (
    <div className="flex gap-3">
      <div
        className="flex-shrink-0 w-6 h-6 flex items-center justify-center font-rajdhani font-bold text-xs text-bg-primary"
        style={{ backgroundColor: '#D4A017' }}
      >
        {num}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-rajdhani font-semibold text-text-primary text-sm mb-0.5">{titulo}</div>
        <div className="text-text-muted text-xs leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

function FormulaRow({ nombre, formula, desc, color }) {
  return (
    <div className="bg-bg-primary border border-border-color p-3 flex flex-col gap-1">
      <div className="flex items-center justify-between gap-4">
        <div className="font-rajdhani font-semibold text-xs uppercase tracking-wider" style={{ color }}>
          {nombre}
        </div>
        <div className="font-mono text-xs text-accent-amber bg-black/30 px-2 py-1 whitespace-nowrap">
          {formula}
        </div>
      </div>
      <div className="text-text-muted text-xs">{desc}</div>
    </div>
  )
}

function Alerta({ tipo, children }) {
  const estilos = {
    info: { border: '#2563EB', bg: 'rgba(37,99,235,0.08)', icon: 'ℹ', color: '#60A5FA' },
    tip:  { border: '#1E8449', bg: 'rgba(30,132,73,0.08)', icon: '✓', color: '#4ADE80' },
  }
  const e = estilos[tipo] || estilos.info
  return (
    <div
      className="flex gap-3 p-3 text-xs leading-relaxed"
      style={{ borderLeft: `3px solid ${e.border}`, backgroundColor: e.bg }}
    >
      <span style={{ color: e.color }} className="flex-shrink-0 font-bold">{e.icon}</span>
      <span className="text-text-muted">{children}</span>
    </div>
  )
}
