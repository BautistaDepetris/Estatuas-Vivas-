import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ACTIVOS, RETRATOS, mediosDeEstatua } from '@/lib/catalog/activos'
import { tokens } from '@/lib/design/tokens'
import { ESTATUAS_MOCK } from '@/lib/data/estatuas-mock'
import { normalizarEstatua, resolverFila, resolverLista } from '@/lib/data/resolver-catalogo'
import { armarPistas, puedeActivarPista, srcDelVideo } from '@/lib/experiencia'
import { Estatua } from '@/types'

const raiz = path.resolve(__dirname, '../../..')

function archivoPublico(url: string) {
  return path.join(raiz, 'public', decodeURI(url))
}

describe('sistema visual', () => {
  it('usa el papel crema, el rojo museo y Cormorant Garamond', () => {
    expect(tokens.color.paper).toBe('#F5EDD8')
    expect(tokens.color.rojo).toBe('#8B2020')
    expect(tokens.font.display).toBe('Cormorant Garamond')
    expect(tokens.font.body).toBe('Inter')
    expect(tokens.radius).toBe('0')
  })
})

describe('activos reales', () => {
  it('apunta a archivos que existen en public/', () => {
    for (const url of Object.values(ACTIVOS)) {
      expect(existsSync(archivoPublico(url)), url).toBe(true)
    }
    for (const medios of Object.values(RETRATOS)) {
      expect(existsSync(archivoPublico(medios.src)), medios.src).toBe(true)
      expect(existsSync(archivoPublico(medios.video)), medios.video).toBe(true)
    }
  })

  it('recorta cada santo del modelo y usa su video', () => {
    expect(mediosDeEstatua('cura-brochero').video).toBe('/videos/cura-brochero.mp4')
    expect(mediosDeEstatua('san-lorenzo').video).toBe('/videos/san-lorenzo.mp4')
    expect(mediosDeEstatua('cura-brochero').posicion).not.toBe(mediosDeEstatua('san-lorenzo').posicion)
  })
})

describe('catálogo', () => {
  it('tiene solo las dos estatuas y los audios salen de los datos', () => {
    expect(ESTATUAS_MOCK.map((estatua) => estatua.slug)).toEqual(['cura-brochero', 'san-lorenzo'])
    for (const estatua of ESTATUAS_MOCK) {
      expect(estatua.audios?.length).toBeGreaterThan(0)
      for (const pista of estatua.audios ?? []) {
        expect(pista.titulo.trim().length).toBeGreaterThan(0)
        expect(pista).toHaveProperty('url')
      }
    }
  })

  it('no llama Villa San Lorenzo al pueblo', () => {
    const texto = JSON.stringify(ESTATUAS_MOCK)
    expect(texto).not.toContain('Villa San Lorenzo')
    expect(texto).toContain('San Lorenzo')
  })

  it('no adjunta el video hasta que alguien lo pide', () => {
    expect(srcDelVideo(false, '/videos/cura-brochero.mp4')).toBeUndefined()
    expect(srcDelVideo(true, '/videos/cura-brochero.mp4')).toBe('/videos/cura-brochero.mp4')
  })

  it('arma las pistas desde los datos y no activa una pista vacía', () => {
    const pistas = armarPistas(ESTATUAS_MOCK[0]?.audios)
    expect(pistas.map((pista) => pista.titulo)).toEqual(ESTATUAS_MOCK[0]?.audios?.map((pista) => pista.titulo))
    expect(pistas.every((pista) => puedeActivarPista(pista.url))).toBe(false)
    expect(puedeActivarPista('/audios/brochero.mp3')).toBe(true)
    expect(armarPistas(undefined)).toEqual([])
  })
})

describe('fallback del catálogo', () => {
  const real: Estatua = {
    ...ESTATUAS_MOCK[0],
    audios: [],
    capitulos: [],
    imagenes: [],
    visitas: 12,
  }

  it('usa las filas reales y no les copia audios de la muestra', () => {
    const resuelto = resolverLista({
      configurado: true,
      error: false,
      filas: [real],
      muestra: ESTATUAS_MOCK,
    })

    expect(resuelto.origen).toBe('supabase')
    expect(normalizarEstatua(resuelto.filas[0]).audios).toEqual([])
    expect(resuelto.filas[0].visitas).toBe(12)
    expect(resuelto.filas[0].capitulos).toEqual([])
  })

  it('si la consulta responde vacío, no rellena con la muestra', () => {
    const resuelto = resolverLista({
      configurado: true,
      error: false,
      filas: [],
      muestra: ESTATUAS_MOCK,
    })

    expect(resuelto.origen).toBe('supabase')
    expect(resuelto.filas).toEqual([])
  })

  it('sin configuración, o si la lectura falla, devuelve la muestra marcada', () => {
    expect(resolverLista({ configurado: false, error: false, filas: null, muestra: ESTATUAS_MOCK }).origen).toBe('muestra')
    const fallo = resolverLista({ configurado: true, error: true, filas: null, muestra: ESTATUAS_MOCK })
    expect(fallo.origen).toBe('muestra')
    expect(fallo.filas).toHaveLength(2)
  })

  it('si igual llegaron filas, no las descarta por un error', () => {
    const resuelto = resolverLista({
      configurado: true,
      error: true,
      filas: [real],
      muestra: ESTATUAS_MOCK,
    })
    expect(resuelto.origen).toBe('supabase')
    expect(resuelto.filas).toHaveLength(1)
  })

  it('una estatua que no está en la base no se reemplaza por la muestra', () => {
    const resuelto = resolverFila({
      configurado: true,
      error: false,
      noEncontrado: true,
      fila: null,
      muestra: ESTATUAS_MOCK[0],
    })
    expect(resuelto.origen).toBe('supabase')
    expect(resuelto.fila).toBeNull()
  })
})
