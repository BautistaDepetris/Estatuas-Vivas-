import type { CSSProperties } from 'react'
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
}: FramedPaintingProps) {
  const artStyle: CSSProperties = {
    height: height ?? (typeof width === 'number' ? width : 220),
    width: '100%',
  }

  return (
    <figure className="ornament-frame" style={{ width }}>
      <div className="ornament-frame__art" style={artStyle}>
        {src ? (
          <img
            src={src}
            alt={alt}
            style={{ objectPosition }}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
          />
        ) : (
          <span aria-label={alt} className="ornament-frame__placeholder" role="img" style={artStyle} />
        )}
        {ornament && (
          <>
            <img className="ornament-frame__sides" src={assetSrc(ACTIVOS.marcoLateral)} alt="" loading="lazy" decoding="async" />
            <img className="ornament-frame__bars" src={assetSrc(ACTIVOS.marcoHorizontal)} alt="" loading="lazy" decoding="async" />
          </>
        )}
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}
