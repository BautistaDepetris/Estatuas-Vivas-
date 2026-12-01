import 'server-only'

// Funciones de consulta a Supabase para Server Components.
// Si las variables de entorno no están configuradas, se usan datos mock sin romper la app.

import { ESTATUAS_MOCK } from '@/lib/data/estatuas-mock'
import { esNoEncontrado, normalizarEstatua, ordenarPorOrden, OrigenDatos, resolverFila, resolverLista } from '@/lib/data/resolver-catalogo'
import { Estatua, EstatuaImagen, Lugar } from '@/types'
import { createClient } from './server'
import { getSupabaseConfig } from './url'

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
  origen: OrigenDatos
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
  const muestra = ESTATUAS_MOCK.find((e) => e.slug === slug) ?? null
  const configurado = supabaseConfigurado()

  if (!configurado) {
    return resolverFila({ configurado, error: false, noEncontrado: false, fila: null, muestra }).fila
  }

  try {
    const supabase = await createClient()
    if (!supabase) {
      return resolverFila({ configurado: false, error: true, noEncontrado: false, fila: null, muestra }).fila
    }

    const { data: estatua, error } = await supabase
      .from('estatuas')
      .select(SELECT_ESTATUA)
      .eq('slug', slug)
      .eq('activa', true)
      .single()

    const resuelto = resolverFila({
      configurado: true,
      error: !!error && !esNoEncontrado(error),
      noEncontrado: esNoEncontrado(error) || !estatua,
      fila: estatua ? normalizarEstatua(estatua as Estatua) : null,
      muestra,
    })
    return resuelto.fila
  } catch (err) {
    console.error('[getEstatua] Error al consultar Supabase:', err)
    return resolverFila({ configurado: true, error: true, noEncontrado: false, fila: null, muestra }).fila
  }
}

export async function getTodasEstatuas(): Promise<Estatua[]> {
  const leidas = await leerEstatuas(true)
  return resolverLista({
    configurado: leidas.configurado,
    error: leidas.error,
    filas: leidas.filas,
    muestra: ESTATUAS_MOCK,
  }).filas
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const leidas = await leerEstatuas(false)
  const resuelto = resolverLista({
    configurado: leidas.configurado,
    error: leidas.error,
    filas: leidas.filas,
    muestra: ESTATUAS_MOCK,
  })

  return resumenAdmin(resuelto.filas, resuelto.origen)
}

export async function getSiguienteEstatuaPublica(slugActual: string): Promise<Estatua | null> {
  const estatuas = await getTodasEstatuas()
  const index = estatuas.findIndex((estatua) => estatua.slug === slugActual)

  if (index === -1 || !estatuas.length) return null

  return estatuas[(index + 1) % estatuas.length]
}

export async function getGaleriaPublica(): Promise<GaleriaItem[]> {
  const muestra = getGaleriaMock()
  if (!supabaseConfigurado()) {
    return resolverLista({ configurado: false, error: false, filas: null, muestra }).filas
  }

  try {
    const supabase = await createClient()
    if (!supabase) return resolverLista({ configurado: false, error: true, filas: null, muestra }).filas

    const { data, error } = await supabase
      .from('galeria')
      .select('id, url, titulo, descripcion, categoria, orden, created_at')
      .order('orden', { ascending: true })

    const filas = data?.map((item) => ({
      id: String(item.id),
      url: item.url,
      titulo: item.titulo,
      descripcion: item.descripcion,
      categoria: item.categoria,
      orden: item.orden,
      created_at: item.created_at,
    }))

    return resolverLista<GaleriaItem>({ configurado: true, error: !!error, filas: filas ?? null, muestra }).filas
  } catch (err) {
    console.error('[getGaleriaPublica] Error al consultar Supabase:', err)
    return resolverLista({ configurado: true, error: true, filas: null, muestra }).filas
  }
}

export async function getLugaresPueblo(): Promise<LugarPueblo[]> {
  const muestra = getLugaresPuebloMock()
  if (!supabaseConfigurado()) {
    return resolverLista({ configurado: false, error: false, filas: null, muestra }).filas
  }

  try {
    const supabase = await createClient()
    if (!supabase) return resolverLista({ configurado: false, error: true, filas: null, muestra }).filas

    const { data, error } = await supabase
      .from('lugares_pueblo')
      .select('id, nombre, descripcion, categoria, imagen_url, orden')
      .order('orden', { ascending: true })

    const filas = data?.map((item) => ({
      id: String(item.id),
      nombre: item.nombre,
      descripcion: item.descripcion,
      categoria: item.categoria,
      imagen_url: item.imagen_url ?? null,
      orden: item.orden,
    }))

    return resolverLista<LugarPueblo>({ configurado: true, error: !!error, filas: filas ?? null, muestra }).filas
  } catch (err) {
    console.error('[getLugaresPueblo] Error al consultar Supabase:', err)
    return resolverLista({ configurado: true, error: true, filas: null, muestra }).filas
  }
}

async function leerEstatuas(soloActivas: boolean): Promise<{
  configurado: boolean
  error: boolean
  filas: Estatua[] | null
}> {
  const configurado = supabaseConfigurado()
  if (!configurado) return { configurado, error: false, filas: null }

  try {
    const supabase = await createClient()
    if (!supabase) return { configurado: false, error: true, filas: null }

    const base = supabase.from('estatuas').select(SELECT_ESTATUA).order('orden', { ascending: true })
    const respuesta = soloActivas ? await base.eq('activa', true) : await base
    const data = (respuesta.data ?? null) as Estatua[] | null
    const error = respuesta.error
    if (error && !data?.length) {
      console.error('[leerEstatuas] Error al consultar Supabase:', error.message)
      return { configurado: true, error: true, filas: null }
    }

    return {
      configurado: true,
      error: false,
      filas: (data ?? []).map((estatua) => normalizarEstatua(estatua)),
    }
  } catch (err) {
    console.error('[leerEstatuas] Error al consultar Supabase:', err)
    return { configurado: true, error: true, filas: null }
  }
}

function resumenAdmin(estatuas: Estatua[], origen: OrigenDatos): AdminDashboardData {
  return {
    estatuas,
    origen,
    totalImagenes: estatuas.reduce((acc, estatua) => acc + (estatua.imagenes?.length ?? 0), 0),
    totalVisitas: estatuas.reduce((acc, estatua) => acc + (estatua.visitas ?? 0), 0),
  }
}

function getGaleriaMock(): GaleriaItem[] {
  return ESTATUAS_MOCK.flatMap((estatua) => estatua.imagenes)
    .slice(0, 8)
    .map((item, index) => ({ id: `mock-galeria-${index}`, ...item, orden: index }))
}

function getLugaresPuebloMock(): LugarPueblo[] {
  return ESTATUAS_MOCK.flatMap((estatua) => estatua.lugares)
    .slice(0, 6)
    .map((item, index) => ({
      id: `mock-lugar-pueblo-${index}`,
      ...item,
      imagen_url: null,
      orden: index,
    }))
}
