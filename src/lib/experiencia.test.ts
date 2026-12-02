import { expect, it } from 'vitest'
import { ESTATUAS_MOCK } from '@/lib/data/estatuas-mock'
import { traducirEstatua } from '@/lib/i18n'
import { muestraQr, serieQr, sumarQr } from '@/lib/qr-visitas'

it('pasa la historia al inglés de muestra y conserva el nombre en español', () => {
  const brochero = traducirEstatua(ESTATUAS_MOCK[0], 'en')
  const lorenzo = traducirEstatua(ESTATUAS_MOCK[1], 'es')

  expect(brochero.frase).toContain('Sample translation')
  expect(brochero.capitulos[0].titulo).toBe('His origins')
  expect(lorenzo.nombre).toBe('San Lorenzo mártir')
})

it('suma la visita de un QR en el último día de la serie', () => {
  const hoy = new Date(2026, 11, 2, 12)
  const registro = sumarQr(muestraQr(hoy), 'cura-brochero', hoy)
  const serie = serieQr(registro, 'cura-brochero', hoy)

  expect(serie).toHaveLength(7)
  expect(serie[6].fecha).toBe('2026-12-02')
  expect(serie[6].cantidad).toBe(10)
})
