'use client'

import { SiteFooter } from '@/components/gallery/SiteFooter'
import { PublicHeader, useIdioma } from '@/components/gallery/Idioma'

export default function LegalPage() {
  const { t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader back="/" />
      <h1 className="hero-title" style={{ fontSize: 40 }}>{t('legalTitulo')}</h1>
      <article className="glass-card" style={{ marginTop: 18 }}>
        <p>{t('legal1')}</p>
        <p className="lede">{t('legal2')}</p>
        <p className="lede">{t('legal3')}</p>
      </article>
      <SiteFooter />
    </main>
  )
}