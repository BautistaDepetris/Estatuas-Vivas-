import Link from 'next/link'
import { ACTIVOS, assetSrc } from '@/lib/catalog/activos'
import { Lugar } from '@/types'
import FramedPainting from './FramedPainting'

interface LugarRowProps {
  lugar: Lugar & { estatuaNombre?: string }
  index: number
  href?: string
  last?: boolean
}

export default function LugarRow({ lugar, href = '/lugares' }: LugarRowProps) {
  const foto = lugar.imagen_url || assetSrc(ACTIVOS.paisajePapel)
  const content = (
    <div className="compact-place-row">
      <div className="compact-place-row__thumb">
        <FramedPainting
          src={foto}
          alt={lugar.imagen_url ? lugar.nombre : `Referencia visual de ${lugar.nombre}`}
          height={84}
          width={84}
          sizes="84px"
          ornament={false}
        />
      </div>
      <div className="compact-place-row__body">
        <span className="label">{lugar.categoria}</span>
        <h3>{lugar.nombre}</h3>
        <p>{lugar.descripcion}</p>
      </div>
    </div>
  )

  return href ? <Link href={href}>{content}</Link> : content
}
