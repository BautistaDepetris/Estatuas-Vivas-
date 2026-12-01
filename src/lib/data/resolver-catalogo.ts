import { Estatua } from '@/types'

export type OrigenDatos = 'supabase' | 'muestra'

export interface ListaResuelta<T> {
  filas: T[]
  origen: OrigenDatos
}

export interface FilaResuelta<T> {
  fila: T | null
  origen: OrigenDatos
}

// Un solo lugar para decidir entre el catálogo real y la muestra.
// Si llegaron filas, se usan tal cual. La muestra no se mezcla adentro.
export function resolverLista<T>(entrada: {
  configurado: boolean
  error: boolean
  filas: T[] | null | undefined
  muestra: T[]
}): ListaResuelta<T> {
  if (entrada.filas && entrada.filas.length > 0) {
    return { filas: entrada.filas, origen: 'supabase' }
  }

  if (!entrada.configurado || entrada.error) {
    return { filas: entrada.muestra, origen: 'muestra' }
  }

  return { filas: entrada.filas ?? [], origen: 'supabase' }
}

export function resolverFila<T>(entrada: {
  configurado: boolean
  error: boolean
  noEncontrado: boolean
  fila: T | null
  muestra: T | null
}): FilaResuelta<T> {
  if (entrada.fila) {
    return { fila: entrada.fila, origen: 'supabase' }
  }

  if (entrada.configurado && entrada.noEncontrado && !entrada.error) {
    return { fila: null, origen: 'supabase' }
  }

  if (!entrada.configurado || entrada.error) {
    return { fila: entrada.muestra, origen: 'muestra' }
  }

  return { fila: null, origen: 'supabase' }
}

export function ordenarPorOrden<T>(items: T[] | null | undefined): T[] {
  return [...(items ?? [])].sort((a, b) => {
    const ordenA = typeof (a as { orden?: unknown }).orden === 'number' ? (a as { orden: number }).orden : 0
    const ordenB = typeof (b as { orden?: unknown }).orden === 'number' ? (b as { orden: number }).orden : 0
    return ordenA - ordenB
  })
}

// Ordena lo que vino de la base. No completa huecos con la muestra.
export function normalizarEstatua(estatua: Estatua): Estatua {
  return {
    ...estatua,
    capitulos: ordenarPorOrden(estatua.capitulos),
    imagenes: ordenarPorOrden(estatua.imagenes),
    lugares: ordenarPorOrden(estatua.lugares),
    audios: estatua.audios ?? [],
    audio_url: estatua.audio_url ?? null,
    visitas: typeof estatua.visitas === 'number' ? estatua.visitas : 0,
  }
}

export function esNoEncontrado(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false
  return error.code === 'PGRST116' || /0 rows|no rows|multiple \(or no\) rows/i.test(error.message ?? '')
}
