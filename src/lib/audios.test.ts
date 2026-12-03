import { expect, it } from 'vitest'
import { pistasDe } from './audios'

it('Cura Brochero tiene tres audios reales y San Lorenzo ninguno', () => {
  const brochero = pistasDe('cura-brochero')
  expect(brochero.map((pista) => pista.titulo)).toEqual(['Presentación', 'Medio', 'Cierre'])
  expect(brochero.map((pista) => pista.duracion)).toEqual(['0:37', '0:52', '0:42'])
  expect(pistasDe('san-lorenzo')).toEqual([])
})
