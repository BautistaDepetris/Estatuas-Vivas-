'use client'

import Link from 'next/link'
import { ARCHIVO } from '@/lib/archivo'
import { traducirEstatua } from '@/lib/i18n'
import { NOTAS } from '@/lib/notas'
import type { GaleriaItem } from '@/lib/supabase/queries'
import { posterDe } from '@/lib/presentacion'
import type { Estatua } from '@/types'
import { BottomNav } from './BottomNav'
import { ExploreTabs } from './ExploreTabs'
import { FramePhoto } from './FramePhoto'
import { PublicHeader, useIdioma } from './Idioma'
import { SiteFooter } from './SiteFooter'

function Pin() {
  return (
    <span className="pin" aria-label="San Lorenzo">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    </span>
  )
}

export function CatalogoVista({ estatuas, imagenes }: { estatuas: Estatua[]; imagenes: GaleriaItem[] }) {
  const { lang, t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader />
      <ExploreTabs />
      <div className="stack">
        {estatuas.map((estatua) => {
          const visible = traducirEstatua(estatua, lang)
          return (
            <article className="glass-card" key={estatua.id}>
              <div className="card-head">
                <div>
                  <h2>{visible.nombre}</h2>
                  <p>{visible.subtitulo}</p>
                </div>
                <Pin />
              </div>
              <FramePhoto src={posterDe(estatua.slug, estatua.imagenes[0]?.url)} alt={visible.nombre} />
              <Link className="pill pill-light pill-block" href={`/estatuas/${estatua.slug}`}>{t('verHistoria')}</Link>
            </article>
          )
        })}
      </div>
      {imagenes.length > 0 && (
        <section>
          <h2 className="section-label">{t('archivo')}</h2>
          <p className="nota-muni">{NOTAS.archivo[lang]}</p>
          <div className="stack">
            {imagenes.map((imagen) => {
              const ficha = ARCHIVO.find((item) => item.id === imagen.id)
              const titulo = lang === 'en' ? ficha?.tituloEn ?? imagen.titulo : imagen.titulo
              const descripcion = lang === 'en' ? ficha?.descripcionEn ?? imagen.descripcion : imagen.descripcion
              return (
                <article className="glass-card" key={imagen.id}>
                  <div className="card-head">
                    <div>
                      <h2>{titulo}</h2>
                      <p>{imagen.categoria}</p>
                    </div>
                  </div>
                  <FramePhoto src={imagen.url} alt={titulo} />
                  <p className="lede">{descripcion}</p>
                </article>
              )
            })}
          </div>
        </section>
      )}
      <SiteFooter />
      <BottomNav />
    </main>
  )
}
