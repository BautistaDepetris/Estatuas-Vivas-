import BotonVolver from '@/components/BotonVolver'
import { assetSrc, mediosDeEstatua } from '@/lib/catalog/activos'
import { Estatua } from '@/types'
import HeroLivingVideo from './HeroLivingVideo'

interface HeroSectionProps {
  estatua: Estatua
}

export default function HeroSection({ estatua }: HeroSectionProps) {
  const medios = mediosDeEstatua(estatua.slug)
  const partes = estatua.subtitulo.split('·').map((parte) => parte.trim())
  const kicker = partes[0] || estatua.subtitulo
  const detalle = partes.slice(1).join(' · ')

  return (
    <section className="statue-hero">
      <div className="statue-hero__back">
        <BotonVolver variant="ghost-dark" label="Volver al inicio" href="/" />
      </div>
      <div className="statue-hero__layout">
        <HeroLivingVideo
          src={assetSrc(medios.video)}
          poster={assetSrc(medios.src)}
          posterPosition={medios.posicion}
          nombre={estatua.nombre}
        />
        <div className="statue-hero__copy">
          <p className="statue-hero__kicker">{kicker}</p>
          <h1>{estatua.nombre}</h1>
          <p className="statue-hero__meta">{detalle || 'San Lorenzo · Córdoba'}</p>
        </div>
      </div>
    </section>
  )
}
