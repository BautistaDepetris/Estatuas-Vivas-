export function nombreVisible(estatua: { slug: string; nombre: string }) {
  return estatua.slug === 'san-lorenzo' ? 'San Lorenzo mártir' : estatua.nombre
}

export function posterDe(slug: string, fallback?: string | null) {
  if (slug === 'cura-brochero' || slug === 'san-lorenzo') return `/posters/${slug}.jpg`
  return fallback || '/posters/cura-brochero.jpg'
}

export function subtitulosDe(slug: string, idioma: 'es' | 'en' = 'es') {
  if (slug === 'cura-brochero' || slug === 'san-lorenzo') return `/captions/${slug}.${idioma}.vtt`
  return `/captions/audio-muestra.${idioma}.vtt`
}

export function videoDe(slug: string) {
  if (slug === 'cura-brochero' || slug === 'san-lorenzo') return `/videos/${slug}.mp4`
  return null
}

export function enlaceMapa(nombre: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nombre}, San Lorenzo, Córdoba`)}`
}
