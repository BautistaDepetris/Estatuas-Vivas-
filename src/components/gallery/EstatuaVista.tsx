'use client'

import Link from 'next/link'
import { pistasDe } from '@/lib/audios'
import { traducirEstatua } from '@/lib/i18n'
import { lugaresDeSanto, enlaceDelLugar } from '@/lib/lugares'
import { NOTAS } from '@/lib/notas'
import { posterDe, subtitulosDe, videoDe } from '@/lib/presentacion'
import type { Estatua } from '@/types'
import { SiteFooter } from './SiteFooter'
import { FramePhoto } from './FramePhoto'
import { FramedVideo } from './FramedVideo'
import { PublicHeader, useIdioma } from './Idioma'

export function EstatuaVista({ estatua, siguiente }: { estatua: Estatua; siguiente: Estatua | null }) {
  const { lang, t } = useIdioma()
  const actual = traducirEstatua(estatua, lang)
  const proxima = siguiente ? traducirEstatua(siguiente, lang) : null
  const poster = posterDe(estatua.slug, estatua.imagenes[0]?.url)
  const video = videoDe(estatua.slug)
  return (
    <main className="screen">
      <PublicHeader back="/galeria" />
      {video ? (
        <FramedVideo
          src={video}
          poster={poster}
          alt={actual.nombre}
          captions={subtitulosDe(estatua.slug, lang)}
          captionsLang={lang}
          pistas={pistasDe(estatua.slug)}
        />
      ) : (
        <FramePhoto src={poster} alt={actual.nombre} priority />
      )}
      <p className="eyebrow" style={{ marginTop: 22 }}>{actual.subtitulo}</p>
      <h1 className="hero-title" style={{ marginTop: 8, textAlign: 'left' }}>{actual.nombre}</h1>
      <p className="lede">{actual.frase}</p>
      <section id="historia">
        <h2 className="section-label">{t('laHistoria')}</h2>
        <div className="stack">
          {actual.capitulos.map((capitulo, indice) => (
            <article className="glass-card" key={`${capitulo.titulo}-${indice}`}>
              <p className="meta">{String(indice + 1).padStart(2, '0')}</p>
              <h2 style={{ fontSize: 28, margin: '8px 0' }}>{capitulo.titulo}</h2>
              <p>{capitulo.texto}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-label">{t('cercanos')}</h2>
        <p className="nota-muni">{NOTAS.estatua[lang]}</p>
        {actual.lugares.length ? (
          <div className="stack">
            {actual.lugares.map((lugar, indice) => {
              const ficha = lugaresDeSanto(estatua.slug).find((item) => item.nombre === lugar.nombre)
              const nombre = lang === 'en' ? ficha?.nombreEn ?? lugar.nombre : lugar.nombre
              const descripcion = lang === 'en' ? ficha?.descripcionEn ?? lugar.descripcion : lugar.descripcion
              return (
                <article className="glass-card" key={`${lugar.nombre}-${indice}`}>
                  {lugar.imagen_url && <FramePhoto src={lugar.imagen_url} alt={nombre} />}
                  <h2 style={{ fontSize: 26, marginTop: 12 }}>{nombre}</h2>
                  <p className="meta">{lugar.categoria}</p>
                  <p className="lede">{descripcion}</p>
                  <a className="pill pill-glass pill-block" href={enlaceDelLugar({ lat: lugar.lat ?? null, lng: lugar.lng ?? null })}>{t('comoLlegar')}</a>
                </article>
              )
            })}
          </div>
        ) : (
          <p>{t('sinLugares')}</p>
        )}
      </section>
      {proxima && (
        <p className="lede">
          <Link href={`/estatuas/${siguiente?.slug}`}>{t('siguiente')}: {proxima.nombre}</Link>
        </p>
      )}
      <SiteFooter />
      <div className="dock-action">
        <a className="pill pill-light" href="#historia">{t('verLaHistoria')}</a>
      </div>
    </main>
  )
}
