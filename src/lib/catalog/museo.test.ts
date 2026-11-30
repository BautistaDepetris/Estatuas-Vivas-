import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ACTIVOS, RETRATOS, mediosDeEstatua } from '@/lib/catalog/activos'
import { tokens } from '@/lib/design/tokens'
import { ESTATUAS_MOCK } from '@/lib/data/estatuas-mock'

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

  it('muestra el afiche y no pide el video hasta el gesto', () => {
    const video = readFileSync(path.join(raiz, 'src/components/estatua/HeroLivingVideo.tsx'), 'utf8')
    const fondo = readFileSync(path.join(raiz, 'src/app/globals.css'), 'utf8')
    expect(video).toContain('preload="none"')
    expect(video).toContain('fetchPriority="high"')
    expect(video).not.toContain('src={src}')
    expect(video).toContain('video.src = src')
    expect(fondo).not.toContain("url('/assets/paper.png')")
  })

  it('la página de la estatua no hardcodea las pistas', () => {
    const pagina = readFileSync(path.join(raiz, 'src/app/estatuas/[slug]/page.tsx'), 'utf8')
    expect(pagina).not.toContain('El Santo cuenta su historia')
    expect(pagina).toContain('estatua.audios')
  })
})
