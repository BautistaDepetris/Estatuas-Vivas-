'use client'

import Link from 'next/link'
import { SiteFooter } from '@/components/gallery/SiteFooter'
import { PublicHeader, useIdioma } from '@/components/gallery/Idioma'

export default function NotFound() {
  const { t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader />
      <h1 className="hero-title">{t('noTitulo')}</h1>
      <p className="hero-sub">{t('noTexto')}</p>
      <div className="cta-row">
        <Link className="pill pill-light" href="/">{t('alInicio')}</Link>
      </div>
      <SiteFooter />
    </main>
  )
}
