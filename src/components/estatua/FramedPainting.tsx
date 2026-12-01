import type { CSSProperties } from 'react'
import Image from 'next/image'
import { ACTIVOS, assetSrc } from '@/lib/catalog/activos'

interface FramedPaintingProps {
  src?: string | null
  alt: string
  width?: number | string
  height?: number | string
  tone?: 'sepia' | 'pastoral' | 'portrait' | 'sky' | 'ember'
  label?: string | null
  priority?: boolean
  fill?: boolean
  objectPosition?: string
  ornament?: boolean
  sizes?: string
}

export default function FramedPainting({
  src,
  alt,
  width = '100%',
  height,
  label = null,
  objectPosition = 'center',
  ornament = true,
  priority = false,
  sizes = '(max-width: 800px) 92vw, 480px',
}: FramedPaintingProps) {
  const artStyle: CSSProperties = {
    height: height ?? (typeof width === 'number' ? width : 220),
    width: '100%',
  }

  return (
    <figure className="ornament-frame" style={{ width }}>
      <div className="ornament-frame__art" style={artStyle}>
        {src ? (
          <Image
            className="ornament-frame__foto"
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            style={{ objectPosition }}
          />
        ) : (
          <span aria-label={alt} className="ornament-frame__placeholder" role="img" style={artStyle} />
        )}
        {ornament && (
          <>
            <Image className="ornament-frame__sides" src={assetSrc(ACTIVOS.marcoLateral)} alt="" fill sizes={sizes} />
            <Image className="ornament-frame__bars" src={assetSrc(ACTIVOS.marcoHorizontal)} alt="" fill sizes={sizes} />
          </>
        )}
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}
