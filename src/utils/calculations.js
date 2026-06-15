// Tipos de fuego predefinidos — usados como semilla al primer arranque
export const TIPOS_FUEGO_INICIALES = [
  { nombre: 'Neutralización',  factor: 0.30, esDefault: true },
  { nombre: 'Supresión',       factor: 0.20, esDefault: true },
  { nombre: 'Hostigamiento',   factor: 0.10, esDefault: true },
  { nombre: 'Contrabatería',   factor: 0.40, esDefault: true },
  { nombre: 'Interdicción',    factor: 0.35, esDefault: true },
  { nombre: 'Desorganización', factor: 0.30, esDefault: true },
]

// Helpers para usar con un array de tipos de fuego dinámico
export function getNombresTipos(tipos) {
  return tipos.map(t => t.nombre)
}

export function getFactorTipo(tipos, nombre) {
  return tipos.find(t => t.nombre === nombre)?.factor ?? 0.30
}

// Retrocompatibilidad (usado en HelpModal)
export const FACTORES_DEFAULT = Object.fromEntries(
  TIPOS_FUEGO_INICIALES.map(t => [t.nombre, t.factor])
)

export function calcularUnidad(unidad) {
  const prcInicial = unidad.cantidad * unidad.valorUnitario
  const prcReducida = prcInicial * unidad.factorDeEfecto
  const prcRemanente = prcInicial - prcReducida
  const porcentajeReduccion = prcInicial > 0
    ? (prcReducida / prcInicial) * 100
    : 0
  return { prcInicial, prcReducida, prcRemanente, porcentajeReduccion }
}

export function calcularTotalesEscenario(unidades) {
  const totales = unidades.reduce(
    (acc, u) => {
      const calc = calcularUnidad(u)
      return {
        totalPrcInicial: acc.totalPrcInicial + calc.prcInicial,
        totalPrcReducida: acc.totalPrcReducida + calc.prcReducida,
        totalPrcRemanente: acc.totalPrcRemanente + calc.prcRemanente,
      }
    },
    { totalPrcInicial: 0, totalPrcReducida: 0, totalPrcRemanente: 0 }
  )

  const degradacionTotal = totales.totalPrcInicial > 0
    ? (totales.totalPrcReducida / totales.totalPrcInicial) * 100
    : 0

  return { ...totales, degradacionTotal }
}

export function fmt(num) {
  return Number(num).toFixed(2)
}

export function fmtPct(num) {
  return `${Number(num).toFixed(1)}%`
}
