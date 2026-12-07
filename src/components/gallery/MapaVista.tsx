'use client'

import dynamic from 'next/dynamic'
import { BottomNav } from './BottomNav'
import { ExploreTabs } from './ExploreTabs'
import { PublicHeader, useIdioma } from './Idioma'
import { SiteFooter } from './SiteFooter'

const MapaLeaflet = dynamic(() => import('./MapaLeaflet').then((mod) => mod.MapaLeaflet), {
  ssr: false,
  loading: () => <p className="glass-card">…</p>,
})

export function MapaVista() {
  const { lang, t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader />
      <ExploreTabs />
      <h1 className="hero-title" style={{ fontSize: 42 }}>{t('mapa')}</h1>
      <p className="lede">
        {lang === 'en'
          ? 'San Lorenzo, San Alberto, Córdoba. OpenStreetMap, darkened, no API key.'
          : 'San Lorenzo, San Alberto, Córdoba. OpenStreetMap en oscuro, sin clave.'}
      </p>
      <MapaLeaflet />
      <SiteFooter />
      <BottomNav />
    </main>
  )
}
