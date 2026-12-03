// San Lorenzo, departamento San Alberto, Córdoba (Traslasierra).
// Wikipedia: 31°40′12″S 65°01′05″W. No es San Lorenzo, Santa Fe.
// La comuna y la plaza salen de OpenStreetMap. No hay GPS publicado de cada estatua,
// así que cada pin usa uno de esos dos puntos reales del pueblo.

export const CENTRO_SAN_LORENZO = { lat: -31.66908, lng: -65.01673, zoom: 17 }

export const PINES_ESTATUAS = [
  {
    slug: 'cura-brochero',
    es: 'Cura Brochero',
    en: 'Cura Brochero',
    lat: -31.66869,
    lng: -65.01649,
    href: '/estatuas/cura-brochero',
  },
  {
    slug: 'san-lorenzo',
    es: 'San Lorenzo mártir',
    en: 'Saint Lawrence the martyr',
    lat: -31.669479,
    lng: -65.016978,
    href: '/estatuas/san-lorenzo',
  },
] as const

export function enlaceLlegar(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
}

export function enlaceDeEstatua(slug: string) {
  const pin = PINES_ESTATUAS.find((item) => item.slug === slug)
  if (!pin) return enlaceLlegar(CENTRO_SAN_LORENZO.lat, CENTRO_SAN_LORENZO.lng)
  return enlaceLlegar(pin.lat, pin.lng)
}

const COORDS_LUGARES: Record<string, { lat: number; lng: number }> = {
  'Capilla Brochero': { lat: -31.66869, lng: -65.01649 },
  'Camino de las Sierras': { lat: -31.66869, lng: -65.01649 },
  'Escuela Histórica': { lat: -31.66869, lng: -65.01649 },
  'Acequia del Cura': { lat: -31.66869, lng: -65.01649 },
  'Iglesia San Lorenzo': { lat: -31.669479, lng: -65.016978 },
  'Plaza Central': { lat: -31.669479, lng: -65.016978 },
  'Capilla Colonial': { lat: -31.669479, lng: -65.016978 },
  'Gruta del Santo': { lat: -31.669479, lng: -65.016978 },
}

export function enlaceDeLugar(nombre: string) {
  const punto = COORDS_LUGARES[nombre] ?? CENTRO_SAN_LORENZO
  return enlaceLlegar(punto.lat, punto.lng)
}
