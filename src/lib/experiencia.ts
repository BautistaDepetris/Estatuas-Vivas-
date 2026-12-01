import { PistaAudio } from '@/types'

export function srcDelVideo(pedido: boolean, src: string): string | undefined {
  return pedido ? src : undefined
}

export function puedeActivarPista(url: string | null | undefined): boolean {
  return Boolean(url)
}

export function armarPistas(audios: PistaAudio[] | undefined) {
  return (audios ?? []).map((pista) => ({
    titulo: pista.titulo,
    sub: pista.subtitulo,
    duracion: pista.duracion,
    url: pista.url,
  }))
}
