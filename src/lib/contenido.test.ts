import { expect, it } from 'vitest'
import { ARCHIVO } from '@/lib/archivo'
import { CENTRO_SAN_LORENZO, PINES_ESTATUAS } from '@/lib/coordenadas'
import { LUGARES_BROCHERO, LUGARES_PUEBLO, LUGARES_SAN_LORENZO, coordsDelLugar, enlaceDelLugar } from '@/lib/lugares'

const POSTERS = ['/posters/cura-brochero.jpg', '/posters/san-lorenzo.jpg']

it('el archivo no reutiliza las fotos de las estatuas', () => {
  expect(ARCHIVO.length).toBeGreaterThan(0)
  for (const item of ARCHIVO) {
    expect(POSTERS).not.toContain(item.url)
    expect(item.url.startsWith('/archivo/')).toBe(true)
  }
})

it('cada lugar arma Cómo llegar con sus coordenadas o con el centro', () => {
  const basilica = LUGARES_BROCHERO[0]
  expect(basilica.nombre).toBe('Santuario / Basílica del Santo Cura Brochero')
  expect(enlaceDelLugar(basilica)).toBe('https://www.google.com/maps/dir/?api=1&destination=-31.7055266,-65.0187228')
  const capilla = LUGARES_SAN_LORENZO[0]
  expect(capilla.nombre).toBe('Capilla de San Lorenzo')
  expect(enlaceDelLugar(capilla)).toBe('https://www.google.com/maps/dir/?api=1&destination=-31.667635,-65.016684')

  for (const lugar of [...LUGARES_BROCHERO, ...LUGARES_SAN_LORENZO, ...LUGARES_PUEBLO]) {
    const punto = coordsDelLugar(lugar)
    expect(enlaceDelLugar(lugar)).toBe(`https://www.google.com/maps/dir/?api=1&destination=${punto.lat},${punto.lng}`)
    expect(POSTERS).not.toContain(lugar.imagen)
    if (lugar.lat == null || lugar.lng == null) {
      expect(punto).toEqual({ lat: CENTRO_SAN_LORENZO.lat, lng: CENTRO_SAN_LORENZO.lng })
    }
  }

  expect(PINES_ESTATUAS.find((pin) => pin.slug === 'san-lorenzo')?.lat).toBe(-31.669479)
  expect(PINES_ESTATUAS.find((pin) => pin.slug === 'cura-brochero')?.lat).toBe(-31.66869)
})
