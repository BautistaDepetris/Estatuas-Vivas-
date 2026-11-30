import Link from 'next/link'
import { assetSrc, mediosDeEstatua } from '@/lib/catalog/activos'
import { Estatua } from '@/types'
import FramedPainting from './FramedPainting'

interface NextStatuaButtonProps {
  siguiente: Estatua
}

export default function NextStatuaButton({ siguiente }: NextStatuaButtonProps) {
  const medios = mediosDeEstatua(siguiente.slug)

  return (
    <section className="museum-section">
      <div className="museum-inner">
        <div className="museum-header">
          <span className="museum-kicker">/05</span>
          <span className="museum-header-line" />
          <span className="museum-label">Continuá el recorrido</span>
        </div>
        <Link className="next-statue-card" href={`/estatuas/${siguiente.slug}`}>
          <div className="next-statue-card__media">
            <FramedPainting
              src={assetSrc(medios.src)}
              alt={`Modelo de la estatua de ${siguiente.nombre}`}
              height={180}
              objectPosition={medios.posicion}
            />
          </div>
          <div className="next-statue-card__body">
            <span className="label">Siguiente estatua</span>
            <h2>{siguiente.nombre}</h2>
            <p>{siguiente.subtitulo}</p>
            <span className="next-statue-card__cta">Ver más</span>
          </div>
        </Link>
      </div>
    </section>
  )
}
