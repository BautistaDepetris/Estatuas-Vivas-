// Fotos, marcos y videos reales del repositorio.
// Para cambiar un retrato, un video o el óleo del inicio, editá solo este archivo.

export const ACTIVOS = {
  hero: '/images/nuevo Hero.png',
  papel: '/assets/paper.png',
  paisajePapel: '/assets/casi final.png',
  lienzo: '/images/backgrounds/paper-canvas-final.png',
  marcoLateral: '/assets/frame-lr.png',
  marcoHorizontal: '/assets/cuadro-superior-inferior-alpha.png',
  retratoConjunto: '/assets/estatuas sin fondo.png',
} as const

export interface MediosEstatua {
  src: string
  posicion: string
  video: string
}

// El PNG trae las dos figuras juntas, con fondo transparente.
// La posición recorta a cada santo dentro del marco.
export const RETRATOS: Record<string, MediosEstatua> = {
  'cura-brochero': {
    src: ACTIVOS.retratoConjunto,
    posicion: '20% 42%',
    video: '/videos/cura-brochero.mp4',
  },
  'san-lorenzo': {
    src: ACTIVOS.retratoConjunto,
    posicion: '82% 28%',
    video: '/videos/san-lorenzo.mp4',
  },
}

export function mediosDeEstatua(slug: string): MediosEstatua {
  return (
    RETRATOS[slug] ?? {
      src: ACTIVOS.retratoConjunto,
      posicion: '50% 40%',
      video: `/videos/${slug}.mp4`,
    }
  )
}

export function assetSrc(path: string) {
  return encodeURI(path)
}
