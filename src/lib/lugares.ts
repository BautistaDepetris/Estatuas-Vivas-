import { CENTRO_SAN_LORENZO, enlaceLlegar } from '@/lib/coordenadas'

export interface LugarDato {
  id: string
  nombre: string
  nombreEn: string
  descripcion: string
  descripcionEn: string
  categoria: string
  imagen: string
  /** null hasta que la Municipalidad cargue la ubicación real. */
  lat: number | null
  lng: number | null
}

export const LUGARES_BROCHERO: LugarDato[] = [
  {
    id: 'basilica-brochero',
    nombre: 'Santuario / Basílica del Santo Cura Brochero',
    nombreEn: 'Sanctuary and Basilica of Cura Brochero',
    descripcion: 'Nuestra Señora del Tránsito, en Villa Cura Brochero, Córdoba.',
    descripcionEn: 'Our Lady of the Transit, in Villa Cura Brochero, Córdoba.',
    categoria: 'Patrimonio Religioso',
    imagen: '/lugares/basilica.webp',
    lat: -31.7055266,
    lng: -65.0187228,
  },
  {
    id: 'camino-sierras',
    nombre: 'Camino de las Sierras',
    nombreEn: 'Mountain road',
    descripcion: 'El trayecto que recuerda sus recorridas a mula por comunidades alejadas.',
    descripcionEn: 'The route that recalls his journeys by mule.',
    categoria: 'Naturaleza',
    imagen: '/lugares/camino.webp',
    lat: -31.66869,
    lng: -65.01649,
  },
  {
    id: 'escuela-historica',
    nombre: 'Escuela Histórica',
    nombreEn: 'Historic school',
    descripcion: 'Un símbolo de su empeño por llevar educación donde no llegaba el Estado.',
    descripcionEn: 'A sign of his effort to bring schooling where the state did not.',
    categoria: 'Educación',
    imagen: '/lugares/escuela.webp',
    lat: -31.66869,
    lng: -65.01649,
  },
  {
    id: 'acequia-cura',
    nombre: 'Acequia del Cura',
    nombreEn: 'The priest’s ditch',
    descripcion: 'Memoria del agua compartida y de las obras que mejoraron la vida del pueblo.',
    descripcionEn: 'A memory of shared water and works that improved daily life.',
    categoria: 'Obra Comunitaria',
    imagen: '/lugares/acequia.webp',
    lat: -31.66869,
    lng: -65.01649,
  },
]

export const LUGARES_SAN_LORENZO: LugarDato[] = [
  {
    id: 'capilla-san-lorenzo',
    nombre: 'Capilla de San Lorenzo',
    nombreEn: 'San Lorenzo Chapel',
    descripcion: 'Capilla de San Lorenzo, Av. Cura Brochero, X5893 San Lorenzo, Córdoba, Argentina.',
    descripcionEn: 'San Lorenzo Chapel, Av. Cura Brochero, X5893 San Lorenzo, Córdoba, Argentina.',
    categoria: 'Patrimonio Religioso',
    imagen: '/lugares/capilla.webp',
    lat: -31.667635,
    lng: -65.016684,
  },
  {
    id: 'iglesia-san-lorenzo',
    nombre: 'Iglesia San Lorenzo',
    nombreEn: 'San Lorenzo Church',
    descripcion: 'El edificio histórico del pueblo, epicentro de la devoción al mártir romano.',
    descripcionEn: 'The historic church and the heart of devotion in the town.',
    categoria: 'Patrimonio Religioso',
    imagen: '/lugares/iglesia.webp',
    lat: -31.669479,
    lng: -65.016978,
  },
  {
    id: 'plaza-central',
    nombre: 'Plaza Central',
    nombreEn: 'Main square',
    descripcion: 'El corazón cívico de San Lorenzo desde su fundación.',
    descripcionEn: 'The civic heart of San Lorenzo.',
    categoria: 'Espacio Público',
    imagen: '/lugares/plaza.webp',
    lat: -31.669479,
    lng: -65.016978,
  },
  {
    id: 'capilla-colonial',
    nombre: 'Capilla Colonial',
    nombreEn: 'Colonial chapel',
    descripcion: 'Un rincón de oración que conserva la escala íntima de los primeros templos.',
    descripcionEn: 'A small place of prayer from the first temples.',
    categoria: 'Patrimonio',
    imagen: '/lugares/capilla.webp',
    lat: -31.669479,
    lng: -65.016978,
  },
  {
    id: 'gruta-santo',
    nombre: 'Gruta del Santo',
    nombreEn: 'The saint’s grotto',
    descripcion: 'Lugar de pausa y recogimiento asociado a la devoción popular.',
    descripcionEn: 'A pause for popular devotion.',
    categoria: 'Devoción',
    imagen: '/lugares/gruta.webp',
    lat: -31.669479,
    lng: -65.016978,
  },
]

export const LUGARES_PUEBLO: LugarDato[] = [
  {
    id: 'mirador-serrano',
    nombre: 'Mirador serrano',
    nombreEn: 'Mountain lookout',
    descripcion: 'Un alto del camino para mirar el valle. No está ligado a un santo.',
    descripcionEn: 'A stop on the road to look over the valley. Not tied to a saint.',
    categoria: 'Paisaje',
    imagen: '/lugares/mirador.webp',
    lat: null,
    lng: null,
  },
  {
    id: 'paseo-de-piedra',
    nombre: 'Paseo de piedra',
    nombreEn: 'Stone walk',
    descripcion: 'Un paseo corto entre muros viejos, para conocer el pueblo con calma.',
    descripcionEn: 'A short walk among old walls, for seeing the town slowly.',
    categoria: 'Paseo',
    imagen: '/lugares/muro.webp',
    lat: null,
    lng: null,
  },
]

export function lugaresDeSanto(slug: string): LugarDato[] {
  if (slug === 'cura-brochero') return LUGARES_BROCHERO
  if (slug === 'san-lorenzo') return LUGARES_SAN_LORENZO
  return []
}

export function coordsDelLugar(lugar: { lat: number | null; lng: number | null }) {
  if (typeof lugar.lat === 'number' && typeof lugar.lng === 'number') {
    return { lat: lugar.lat, lng: lugar.lng }
  }
  return { lat: CENTRO_SAN_LORENZO.lat, lng: CENTRO_SAN_LORENZO.lng }
}

export function enlaceDelLugar(lugar: { lat: number | null; lng: number | null }) {
  const punto = coordsDelLugar(lugar)
  return enlaceLlegar(punto.lat, punto.lng)
}
