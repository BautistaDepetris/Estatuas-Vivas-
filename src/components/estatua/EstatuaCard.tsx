import Link from 'next/link'
import { mediosDeEstatua, assetSrc } from '@/lib/catalog/activos'
import { Estatua } from '@/types'
import FramedPainting from './FramedPainting'

interface EstatuaCardProps {
  estatua: Estatua
  tone?: 'portrait' | 'ember'
}

function resumen(texto: string) {
  const limpio = texto.replace(/\s+/g, ' ').trim()
  if (limpio.length <= 150) return limpio
  const corte = limpio.slice(0, 150)
  const espacio = corte.lastIndexOf(' ')
  return `${corte.slice(0, espacio > 80 ? espacio : 150)}…`
}

export default function EstatuaCard({ estatua }: EstatuaCardProps) {
  const medios = mediosDeEstatua(estatua.slug)
  const kicker = estatua.subtitulo.split('·')[0]?.trim() || estatua.subtitulo
  const descripcion = resumen(estatua.capitulos[0]?.texto || estatua.frase)

  return (
    <Link className="statue-card" href={`/estatuas/${estatua.slug}`}>
      <FramedPainting
        src={assetSrc(medios.src)}
        alt={`Modelo de la estatua de ${estatua.nombre}`}
        height={320}
        objectPosition={medios.posicion}
      />
      <p className="statue-card__kicker">{kicker}</p>
      <h3>{estatua.nombre}</h3>
      <p>{descripcion}</p>
      <span className="statue-card__cta">Entrar al relato</span>
    </Link>
  )
}
