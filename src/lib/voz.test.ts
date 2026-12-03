import { expect, it } from 'vitest'
import { escalaPorVoz, nivelDeVoz } from './voz'

it('la voz en silencio no escala y el movimiento reducido tampoco', () => {
  const silencio = nivelDeVoz(new Uint8Array(32).fill(128))
  const fuerte = nivelDeVoz(Uint8Array.from({ length: 32 }, (_, i) => (i % 2 ? 20 : 230)))

  expect(silencio).toBe(0)
  expect(fuerte).toBeGreaterThan(silencio)
  expect(escalaPorVoz(fuerte, true)).toBe(1)
  expect(escalaPorVoz(fuerte, false)).toBeGreaterThan(1)
})
