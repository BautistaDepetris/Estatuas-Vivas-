'use client'

import { enlaceDelLugar, LUGARES_PUEBLO } from '@/lib/lugares'
import { NOTAS } from '@/lib/notas'
import type { LugarPueblo } from '@/lib/supabase/queries'
import { BottomNav } from './BottomNav'
import { ExploreTabs } from './ExploreTabs'
import { FramePhoto } from './FramePhoto'
import { PublicHeader, useIdioma } from './Idioma'
import { SiteFooter } from './SiteFooter'

export function LugaresVista({ lugares }: { lugares: LugarPueblo[] }) {
  const { lang, t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader />
      <ExploreTabs />
      <h1 className="hero-title" style={{ fontSize: 42, marginBottom: 8 }}>{t('lugares')}</h1>
      <p>{t('guia')}</p>
      <p className="nota-muni">{NOTAS.lugares[lang]}</p>
      <section>
        <h2 className="section-label">{t('paraVisitar')}</h2>
        <div className="stack">
          {lugares.map((lugar) => {
            const ficha = LUGARES_PUEBLO.find((item) => item.id === lugar.id)
            const nombre = lang === 'en' ? ficha?.nombreEn ?? lugar.nombre : lugar.nombre
            const descripcion = lang === 'en' ? ficha?.descripcionEn ?? lugar.descripcion : lugar.descripcion
            return (
              <article className="glass-card" id={lugar.id} key={lugar.id}>
                <div className="card-head">
                  <div>
                    <h2>{nombre}</h2>
                    <p>{lugar.categoria}</p>
                  </div>
                </div>
                {lugar.imagen_url && <FramePhoto src={lugar.imagen_url} alt={nombre} />}
                <p className="lede">{descripcion}</p>
                <a className="pill pill-glass pill-block" href={enlaceDelLugar({ lat: lugar.lat ?? ficha?.lat ?? null, lng: lugar.lng ?? ficha?.lng ?? null })}>{t('comoLlegar')}</a>
              </article>
            )
          })}
        </div>
      </section>
      <SiteFooter />
      <BottomNav />
    </main>
  )
}
