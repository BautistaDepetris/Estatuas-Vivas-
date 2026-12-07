import 'server-only'

// Funciones de consulta a Supabase para Server Components.
// Sin variables de entorno no hay red: se usan los datos de muestra.
// Con variables, toda la lectura de este proceso comparte un tope de 1,5 s.

import { ARCHIVO } from '@/lib/archivo'
import { ESTATUAS_MOCK } from '@/lib/data/estatuas-mock'
import { LUGARES_PUEBLO } from '@/lib/lugares'
import { Estatua, EstatuaImagen, Lugar } from '@/types'
import { createClient } from './server'
import { getSupabaseConfig } from './url'

export const LIMITE_LECTURA_MS = 1500

const muestras = new WeakMap<object, true>()
let controlador: AbortController | null = null
let vence = 0

function marcarMuestra<T extends object>(valor: T): T {
  muestras.set(valor, true)
  return valor
}

export function esLecturaDeMuestra(valor: object): boolean {
  return muestras.get(valor) === true
}

function señalDeLectura(): AbortSignal {
  const ahora = Date.now()
  if (!controlador || ahora >= vence) {
    controlador = new AbortController()
    vence = ahora + LIMITE_LECTURA_MS
    const vigente = controlador
    const timer = setTimeout(() => {
      if (controlador === vigente) vigente.abort()
    }, LIMITE_LECTURA_MS)
    if (!process.env.VITEST) timer.unref?.()
  }
  return controlador.signal
}

type Resultado<T> = { data: T | null; error: unknown }

async function consultar<T>(
  armar: (supabase: NonNullable<Awaited<ReturnType<typeof createClient>>>, signal: AbortSignal) => PromiseLike<Resultado<T>>,
): Promise<T | null> {
  if (!supabaseConfigurado()) return null

  const signal = señalDeLectura()
  if (signal.aborted) return null

  try {
    const supabase = await createClient()
    if (!supabase) return null

    const resultado = await Promise.race([
      Promise.resolve(armar(supabase, signal)),
      new Promise<null>((resolve) => {
        if (signal.aborted) resolve(null)
        else signal.addEventListener('abort', () => resolve(null), { once: true })
      }),
    ])

    if (!resultado || resultado.error || resultado.data == null) return null
    if (Array.isArray(resultado.data) && resultado.data.length === 0) return null
    return resultado.data
  } catch (err) {
    console.error('[supabase] Lectura interrumpida:', err)
    return null
  }
}

export interface GaleriaItem extends EstatuaImagen {
  id: string
  created_at?: string
  orden?: number
}

export interface LugarPueblo extends Lugar {
  id: string
  imagen_url: string | null
  orden?: number
}

export interface AdminDashboardData {
  estatuas: Estatua[]
  totalImagenes: number
  totalVisitas: number
  esMuestra: boolean
}

function supabaseConfigurado(): boolean {
  return !!getSupabaseConfig()
}

const SELECT_ESTATUA = `
  id,
  slug,
  nombre,
  subtitulo,
  frase,
  audio_url,
  activa,
  orden,
  visitas,
  created_at,
  updated_at,
  capitulos(id, estatua_id, titulo, texto, orden),
  imagenes:estatua_imagenes(id, estatua_id, url, titulo, descripcion, categoria, orden),
  lugares(id, estatua_id, nombre, descripcion, categoria, orden, imagen_url)
`

export async function getEstatua(slug: string): Promise<Estatua | null> {
  const mock = ESTATUAS_MOCK.find((e) => e.slug === slug) ?? null
  const estatua = await consultar<Estatua>((supabase, signal) =>
    supabase.from('estatuas').select(SELECT_ESTATUA).eq('slug', slug).eq('activa', true).abortSignal(signal).single(),
  )

  if (!estatua) return mock
  return completarEstatuaConFallback(estatua, mock)
}

function copiaDeMuestra(): Estatua[] {
  return marcarMuestra(ESTATUAS_MOCK.map((estatua) => ({ ...estatua })))
}

export async function getTodasEstatuas(): Promise<Estatua[]> {
  const data = await consultar<Estatua[]>((supabase, signal) =>
    supabase.from('estatuas').select(SELECT_ESTATUA).eq('activa', true).order('orden', { ascending: true }).abortSignal(signal),
  )

  if (!data) return copiaDeMuestra()

  return data.map((estatua) => {
    const mock = ESTATUAS_MOCK.find((item) => item.slug === estatua.slug) ?? null
    return completarEstatuaConFallback(estatua, mock)
  })
}

function panelDesde(estatuas: Estatua[], esMuestra: boolean): AdminDashboardData {
  return {
    estatuas,
    totalImagenes: estatuas.reduce((acc, estatua) => acc + estatua.imagenes.length, 0),
    totalVisitas: estatuas.reduce((acc, estatua) => acc + estatua.visitas, 0),
    esMuestra,
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const data = await consultar<Estatua[]>((supabase, signal) =>
    supabase.from('estatuas').select(SELECT_ESTATUA).order('orden', { ascending: true }).abortSignal(signal),
  )

  if (!data) return panelDesde(copiaDeMuestra(), true)

  const estatuas = data.map((estatua) => ({
    ...estatua,
    capitulos: ordenarPorOrden(estatua.capitulos),
    imagenes: ordenarPorOrden(estatua.imagenes),
    lugares: ordenarPorOrden(estatua.lugares),
  }))

  return panelDesde(estatuas, false)
}

export async function getSiguienteEstatuaPublica(slugActual: string): Promise<Estatua | null> {
  const estatuas = await getTodasEstatuas()
  const index = estatuas.findIndex((estatua) => estatua.slug === slugActual)

  if (index === -1 || !estatuas.length) return null

  return estatuas[(index + 1) % estatuas.length]
}

export async function getGaleriaPublica(): Promise<GaleriaItem[]> {
  const data = await consultar<GaleriaItem[]>((supabase, signal) =>
    supabase.from('galeria').select('id, url, titulo, descripcion, categoria, orden, created_at').order('orden', { ascending: true }).abortSignal(signal),
  )

  if (!data) return getGaleriaMock()

  return data.map((item) => ({
    id: String(item.id),
    url: item.url,
    titulo: item.titulo,
    descripcion: item.descripcion,
    categoria: item.categoria,
    orden: item.orden,
    created_at: item.created_at,
  }))
}

export async function getLugaresPueblo(): Promise<LugarPueblo[]> {
  const data = await consultar<LugarPueblo[]>((supabase, signal) =>
    supabase.from('lugares_pueblo').select('id, nombre, descripcion, categoria, imagen_url, orden').order('orden', { ascending: true }).abortSignal(signal),
  )

  if (!data) return getLugaresPuebloMock()

  return data.map((item) => ({
    id: String(item.id),
    nombre: item.nombre,
    descripcion: item.descripcion,
    categoria: item.categoria,
    imagen_url: item.imagen_url ?? null,
    orden: item.orden,
  }))
}

function completarEstatuaConFallback(estatua: Estatua, mock: Estatua | null): Estatua {
  return {
    ...estatua,
    capitulos: ordenarPorOrden(estatua.capitulos).length ? ordenarPorOrden(estatua.capitulos) : mock?.capitulos ?? [],
    imagenes: ordenarPorOrden(estatua.imagenes).length ? ordenarPorOrden(estatua.imagenes) : mock?.imagenes ?? [],
    lugares: ordenarPorOrden(estatua.lugares).length ? ordenarPorOrden(estatua.lugares) : mock?.lugares ?? [],
  }
}

function ordenarPorOrden<T>(items: T[] | null | undefined): T[] {
  return [...(items ?? [])].sort((a, b) => {
    const ordenA = typeof (a as { orden?: unknown }).orden === 'number' ? (a as { orden: number }).orden : 0
    const ordenB = typeof (b as { orden?: unknown }).orden === 'number' ? (b as { orden: number }).orden : 0
    return ordenA - ordenB
  })
}

function getGaleriaMock(): GaleriaItem[] {
  return ARCHIVO.map((item, index) => ({
    id: item.id,
    url: item.url,
    titulo: item.titulo,
    descripcion: item.descripcion,
    categoria: item.categoria,
    orden: index,
  }))
}

function getLugaresPuebloMock(): LugarPueblo[] {
  return LUGARES_PUEBLO.map((item, index) => ({
    id: item.id,
    nombre: item.nombre,
    descripcion: item.descripcion,
    categoria: item.categoria,
    imagen_url: item.imagen,
    lat: item.lat,
    lng: item.lng,
    orden: index,
  }))
}
