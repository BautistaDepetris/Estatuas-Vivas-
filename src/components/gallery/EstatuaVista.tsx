'use client'

import Link from 'next/link'
import { traducirEstatua } from '@/lib/i18n'
import { enlaceMapa, posterDe, subtitulosDe, videoDe } from '@/lib/presentacion'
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
  const pista = lang === 'en' ? '/captions/audio-muestra.en.vtt' : '/captions/audio-muestra.es.vtt'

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
          playLabel={`${t('reproducir')} ${actual.nombre}`}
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
      {estatua.audio_url && (
        <section>
          <h2 className="section-label">{t('audio')}</h2>
          <div className="glass-card">
            <p>{actual.nombre} {t('audioCuenta')}</p>
            <audio controls preload="none" src={estatua.audio_url} style={{ width: '100%', marginTop: 12 }}>
              <track kind="captions" src={pista} srcLang={lang} label={t('audio')} default />
              {t('audioFallo')}
            </audio>
          </div>
        </section>
      )}
      <section>
        <h2 className="section-label">{t('cercanos')}</h2>
        {actual.lugares.length ? (
          <div className="stack">
            {actual.lugares.map((lugar, indice) => (
              <article className="glass-card" key={`${lugar.nombre}-${indice}`}>
                <h2 style={{ fontSize: 26 }}>{lugar.nombre}</h2>
                <p className="meta">{lugar.categoria}</p>
                <p className="lede">{lugar.descripcion}</p>
              </article>
            ))}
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
        <a className="pill pill-glass" href={enlaceMapa(actual.nombre)}>{t('comoLlegar')}</a>
      </div>
    </main>
  )
}
