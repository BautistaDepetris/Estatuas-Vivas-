import { expect, it } from 'vitest'
import { CENTRO_SAN_LORENZO, PINES_ESTATUAS, enlaceLlegar } from './coordenadas'

it('centra el mapa en San Lorenzo, Córdoba, y no en Santa Fe', () => {
  expect(CENTRO_SAN_LORENZO.lat).toBeGreaterThan(-31.7)
  expect(CENTRO_SAN_LORENZO.lat).toBeLessThan(-31.6)
  expect(CENTRO_SAN_LORENZO.lng).toBeLessThan(-64.9)
  expect(PINES_ESTATUAS.map((pin) => pin.slug)).toEqual(['cura-brochero', 'san-lorenzo'])
  expect(enlaceLlegar(-31.66869, -65.01649)).toBe(
    'https://www.google.com/maps/dir/?api=1&destination=-31.66869,-65.01649',
  )
})
