import { nombreVisible } from '@/lib/presentacion'
import type { Estatua } from '@/types'

export type Lang = 'es' | 'en'

const UI = {
  es: {
    empezar: 'Empezar',
    volver: 'Volver',
    descubrir: 'Descubrí las estatuas vivas de San Lorenzo',
    bajada: 'Acercate, escaneá el QR y escuchá la historia de cada estatua.',
    inicio: 'Inicio',
    explorar: 'Explorar',
    mapa: 'Mapa',
    escanear: 'Escanear QR',
    estatuas: 'Estatuas',
    lugares: 'Lugares',
    archivo: 'Archivo',
    verHistoria: 'Ver historia',
    verLaHistoria: 'Ver la historia',
    comoLlegar: 'Cómo llegar',
    laHistoria: 'La historia',
    audio: 'Audio',
    audioCuenta: 'cuenta su historia.',
    audioFallo: 'Tu navegador no reproduce este audio.',
    cercanos: 'Lugares cercanos',
    sinLugares: 'Todavía no hay lugares recomendados para esta estatua.',
    siguiente: 'Siguiente',
    terminos: 'Términos y condiciones',
    pueblo: 'San Lorenzo, Córdoba',
    noTitulo: 'No encontramos esta página',
    noTexto: 'El enlace no corresponde a una estatua ni a un lugar de San Lorenzo.',
    alInicio: 'Volver al inicio',
    cargando: 'Cargando…',
    guia: 'Una guía para caminar San Lorenzo y encontrar las estatuas, las capillas y la plaza.',
    paraVisitar: 'Para visitar',
    legalTitulo: 'Términos',
    legal1: 'Estatuas Vivas es una experiencia de la Municipalidad de San Lorenzo, Córdoba. Al escanear un QR aceptás ver historias, imágenes y videos de las estatuas en este sitio.',
    legal2: 'Si Supabase no está disponible, el sitio muestra datos de muestra marcados como tales. Esos textos, subtítulos y conteos no reemplazan el archivo oficial.',
    legal3: 'Las imágenes y los videos se usan para contar la historia del pueblo. No está permitido copiarlos para otro fin sin autorización de la Municipalidad.',
    idioma: 'Idioma',
    reproducir: 'Reproducir',
    escuchar: '🔊 Escuchar',
    muestraVoz: 'Audio de muestra. No es una grabación real.',
  },
  en: {
    empezar: 'Begin',
    volver: 'Back',
    descubrir: 'Discover the living statues of San Lorenzo',
    bajada: 'Come close, scan the QR code, and hear each statue’s story.',
    inicio: 'Home',
    explorar: 'Explore',
    mapa: 'Map',
    escanear: 'Scan QR',
    estatuas: 'Statues',
    lugares: 'Places',
    archivo: 'Archive',
    verHistoria: 'Read the story',
    verLaHistoria: 'Read the story',
    comoLlegar: 'Directions',
    laHistoria: 'The story',
    audio: 'Audio',
    audioCuenta: 'tells the story.',
    audioFallo: 'Your browser cannot play this audio.',
    cercanos: 'Nearby places',
    sinLugares: 'There are no recommended places for this statue yet.',
    siguiente: 'Next',
    terminos: 'Terms and conditions',
    pueblo: 'San Lorenzo, Córdoba',
    noTitulo: 'We could not find this page',
    noTexto: 'This link does not match a statue or a place in San Lorenzo.',
    alInicio: 'Back home',
    cargando: 'Loading…',
    guia: 'A walk through San Lorenzo: the statues, the chapels, and the square.',
    paraVisitar: 'Places to visit',
    legalTitulo: 'Terms',
    legal1: 'Estatuas Vivas is an experience of the Municipality of San Lorenzo, Córdoba. Scanning a QR code means you agree to view the stories, images, and videos on this site.',
    legal2: 'If Supabase is unavailable, the site shows sample data and marks it as such. Those texts, captions, and counts are not the official archive.',
    legal3: 'The images and videos tell the story of the town. Copying them for another purpose needs the Municipality’s permission.',
    idioma: 'Language',
    reproducir: 'Play',
    escuchar: '🔊 Listen',
    muestraVoz: 'Sample audio. This is not a real recording.',
  },
} as const

export type Clave = keyof typeof UI.es

export function t(lang: Lang, clave: Clave): string {
  return UI[lang][clave] ?? UI.es[clave]
}

const EN: Record<string, Pick<Estatua, 'nombre' | 'subtitulo' | 'frase' | 'capitulos' | 'lugares'>> = {
  'cura-brochero': {
    nombre: 'Cura Brochero',
    subtitulo: 'Saint of the roads · 1840–1914',
    frase: 'Faith is not preached. It is lived. Sample translation.',
    capitulos: [
      { titulo: 'His origins', texto: 'José Gabriel Brochero was born in 1840 in Santa Rosa de Río Primero, Córdoba. Sample translation.' },
      { titulo: 'The mountain roads', texto: 'On muleback he traveled the sierras for decades, opening chapels, ditches, and schools. Sample translation.' },
      { titulo: 'A man of the people', texto: 'He spoke as a neighbor, not from above the pulpit. Sample translation.' },
      { titulo: 'His legacy', texto: 'In 2016 Pope Francis canonized him, the first Argentine saint born in the country. Sample translation.' },
      { titulo: 'Faith in action', texto: 'His faith became roads, meeting places, and help for those who had been forgotten. Sample translation.' },
      { titulo: 'Leprosy and sacrifice', texto: 'When illness reached his people, he stayed close. Sample translation.' },
      { titulo: 'The path to sainthood', texto: 'His holiness was made of dust, prayer, and public work. Sample translation.' },
    ],
    lugares: [
      { nombre: 'Brochero Chapel', descripcion: 'A place of devotion tied to his memory. Sample translation.', categoria: 'Religious heritage' },
      { nombre: 'Mountain road', descripcion: 'The route that recalls his journeys by mule. Sample translation.', categoria: 'Nature' },
      { nombre: 'Historic school', descripcion: 'A sign of his effort to bring education where the state did not. Sample translation.', categoria: 'Education' },
      { nombre: 'The priest’s ditch', descripcion: 'A memory of shared water and works that improved daily life. Sample translation.', categoria: 'Community work' },
    ],
  },
  'san-lorenzo': {
    nombre: 'San Lorenzo',
    subtitulo: 'Patron of the town · Roman martyr',
    frase: 'Grant me the grace to know how to suffer. Sample translation.',
    capitulos: [
      { titulo: 'The Roman Empire', texto: 'The third century was a violent time, and Christians were persecuted. Sample translation.' },
      { titulo: 'The brave deacon', texto: 'Lawrence called the poor the true treasure of the Church. Sample translation.' },
      { titulo: 'Martyrdom', texto: 'On 10 August 258 he was condemned to die on an iron grill. Sample translation.' },
      { titulo: 'His name in the town', texto: 'San Lorenzo took his name when the first settlers chose a patron. Sample translation.' },
      { titulo: 'Devotion', texto: 'Devotion to Lawrence became part of the town’s identity. Sample translation.' },
      { titulo: 'The fire of faith', texto: 'The fire of his martyrdom became a sign of a faith that gives light. Sample translation.' },
      { titulo: 'His name in America', texto: 'His name crossed the ocean and stayed with towns, churches, and squares. Sample translation.' },
    ],
    lugares: [
      { nombre: 'San Lorenzo Church', descripcion: 'The historic church and the heart of devotion to the Roman martyr. Sample translation.', categoria: 'Religious heritage' },
      { nombre: 'Main square', descripcion: 'The civic heart of San Lorenzo. Sample translation.', categoria: 'Public space' },
      { nombre: 'Colonial chapel', descripcion: 'A small place of prayer from the first temples. Sample translation.', categoria: 'Heritage' },
      { nombre: 'The saint’s grotto', descripcion: 'A pause for popular devotion. Sample translation.', categoria: 'Devotion' },
    ],
  },
}

export function traducirEstatua(estatua: Estatua, lang: Lang): Estatua {
  if (lang === 'es') return { ...estatua, nombre: nombreVisible(estatua) }
  const en = EN[estatua.slug]
  if (!en) return { ...estatua, frase: `${estatua.frase} Sample translation.` }
  return {
    ...estatua,
    nombre: en.nombre,
    subtitulo: en.subtitulo,
    frase: en.frase,
    capitulos: estatua.capitulos.map((capitulo, indice) => en.capitulos[indice] ?? capitulo),
    lugares: estatua.lugares.map((lugar, indice) => ({ ...lugar, ...(en.lugares[indice] ?? {}) })),
  }
}

const LUGAR_EN: Record<string, { nombre: string; descripcion: string; categoria: string }> = {}
for (const estatua of Object.values(EN)) {
  for (const lugar of estatua.lugares) LUGAR_EN[lugar.nombre] = lugar
}
// También por el nombre en español, para el listado del pueblo.
const NOMBRES_ES = [
  ['Capilla Brochero', EN['cura-brochero'].lugares[0]],
  ['Camino de las Sierras', EN['cura-brochero'].lugares[1]],
  ['Escuela Histórica', EN['cura-brochero'].lugares[2]],
  ['Acequia del Cura', EN['cura-brochero'].lugares[3]],
  ['Iglesia San Lorenzo', EN['san-lorenzo'].lugares[0]],
  ['Plaza Central', EN['san-lorenzo'].lugares[1]],
  ['Capilla Colonial', EN['san-lorenzo'].lugares[2]],
  ['Gruta del Santo', EN['san-lorenzo'].lugares[3]],
] as const

export function traducirLugar<T extends { nombre: string; descripcion: string; categoria: string }>(lugar: T, lang: Lang): T {
  if (lang === 'es') return lugar
  const en = NOMBRES_ES.find(([nombre]) => nombre === lugar.nombre)?.[1] ?? LUGAR_EN[lugar.nombre]
  return en ? { ...lugar, ...en } : lugar
}
