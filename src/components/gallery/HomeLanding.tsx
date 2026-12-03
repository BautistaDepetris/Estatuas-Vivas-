'use client'

import Link from 'next/link'
import { FramePhoto } from './FramePhoto'
import { PublicHeader, useIdioma } from './Idioma'

export function HomeLanding({ imagen, alt }: { imagen: string; alt: string }) {
  const { t } = useIdioma()
  return (
    <>
      <PublicHeader />
      <FramePhoto src={imagen} alt={alt} priority />
      <div className="hero-copy">
        <h1 className="hero-title">{t('descubrir')}</h1>
        <p className="hero-sub">{t('bajada')}</p>
      </div>
      <div className="cta-row">
        <Link className="pill pill-glass" href="/galeria">{t('empezar')}</Link>
      </div>
    </>
  )
}
