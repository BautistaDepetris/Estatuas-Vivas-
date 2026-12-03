// Audios reales de Cura Brochero. Para cambiar un archivo, reemplazá `src`.
// Duraciones medidas del mp3 (mono, 64 kbps). San Lorenzo mártir no tiene audio.

export interface PistaAudio {
  titulo: string
  sub: string
  duracion: string
  src: string
}

export const PISTAS_POR_ESTATUA: Record<string, PistaAudio[]> = {
  'cura-brochero': [
    { titulo: 'Presentación', sub: 'Cura Brochero', duracion: '0:37', src: '/audio/brochero/presentacion.mp3' },
    { titulo: 'Medio', sub: 'Cura Brochero', duracion: '0:52', src: '/audio/brochero/medio.mp3' },
    { titulo: 'Cierre', sub: 'Cura Brochero', duracion: '0:42', src: '/audio/brochero/cierre.mp3' },
  ],
}

export function pistasDe(slug: string): PistaAudio[] {
  return PISTAS_POR_ESTATUA[slug] ?? []
}
