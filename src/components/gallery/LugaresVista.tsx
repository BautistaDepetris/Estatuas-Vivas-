'use client'

import { traducirLugar } from '@/lib/i18n'
import { enlaceDeLugar } from '@/lib/coordenadas'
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
      <section>
        <h2 className="section-label">{t('paraVisitar')}</h2>
        <div className="stack">
          {lugares.map((lugar) => {
            const visible = traducirLugar(lugar, lang)
            return (
              <article className="glass-card" id={lugar.id} key={lugar.id}>
                <div className="card-head">
                  <div>
                    <h2>{visible.nombre}</h2>
                    <p>{visible.categoria}</p>
                  </div>
                </div>
                {lugar.imagen_url && <FramePhoto src={lugar.imagen_url} alt={visible.nombre} />}
                <p className="lede">{visible.descripcion}</p>
                <a className="pill pill-glass pill-block" href={enlaceDeLugar(lugar.nombre)}>{t('comoLlegar')}</a>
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
