'use client'

import { useEffect, useRef, useState } from 'react'
import { useIdioma } from './Idioma'

interface FramedVideoProps {
  src: string
  poster: string
  alt: string
  captions?: string
  captionsLang?: string
}

export function FramedVideo({ src, poster, alt, captions, captionsLang = 'es' }: FramedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cue, setCue] = useState('')
  const { t } = useIdioma()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const mostrar = () => {
      const pista = video.textTracks[0]
      if (!pista) return
      pista.mode = 'showing'
      pista.oncuechange = () => {
        const activa = pista.activeCues?.[0] as VTTCue | undefined
        setCue(activa?.text ?? '')
      }
    }
    video.addEventListener('loadedmetadata', mostrar)
    mostrar()
    video.play().catch(() => undefined)
    return () => video.removeEventListener('loadedmetadata', mostrar)
  }, [src, captions])

  function escuchar() {
    const video = videoRef.current
    if (!video) return
    video.muted = false
    video.play().catch(() => undefined)
  }

  return (
    <>
      <div className="gold-frame" data-frame="gold">
        <div className="gold-frame__well">
          <video
            ref={videoRef}
            className="frame-media"
            poster={poster}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt}
          >
            {captions && <track kind="captions" src={captions} srcLang={captionsLang} label="Español" default />}
          </video>
        </div>
      </div>
      {cue && <p className="glass-caption" role="status">{cue}</p>}
      <button type="button" className="pill pill-oro" onClick={escuchar}>{t('escuchar')}</button>
    </>
  )
}
