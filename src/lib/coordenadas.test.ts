import { expect, it } from 'vitest'
import { PINES_ESTATUAS, enlaceDeEstatua } from './coordenadas'

it('las dos estatuas están en Argentina y Cómo llegar usa esas coordenadas', () => {
  const lorenzo = PINES_ESTATUAS.find((pin) => pin.slug === 'san-lorenzo')
  const brochero = PINES_ESTATUAS.find((pin) => pin.slug === 'cura-brochero')
  expect(lorenzo?.lat).toBe(-31.669479)
  expect(lorenzo?.lng).toBe(-65.016978)

  for (const pin of [lorenzo, brochero]) {
    expect(pin).toBeTruthy()
    expect(pin!.lat).toBeGreaterThan(-32)
    expect(pin!.lat).toBeLessThan(-31)
    expect(pin!.lng).toBeGreaterThan(-66)
    expect(pin!.lng).toBeLessThan(-64)
    const url = enlaceDeEstatua(pin!.slug)
    expect(url).toBe(`https://www.google.com/maps/dir/?api=1&destination=${pin!.lat},${pin!.lng}`)
    expect(url).not.toContain('query=')
  }
})
