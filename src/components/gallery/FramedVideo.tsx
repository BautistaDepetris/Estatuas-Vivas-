'use client'

import { useEffect, useRef, useState } from 'react'
import { nivelDeVoz } from '@/lib/voz'
import { useIdioma } from './Idioma'

interface FramedVideoProps {
  src: string
  poster: string
  alt: string
  captions?: string
  captionsLang?: string
  audioUrl?: string | null
  audioCaptions?: string
}

export function FramedVideo({ src, poster, alt, captions, captionsLang = 'es', audioUrl, audioCaptions }: FramedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const marcoRef = useRef<HTMLDivElement>(null)
  const contextoRef = useRef<AudioContext | null>(null)
  const animacionRef = useRef(0)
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

  useEffect(() => () => cancelAnimationFrame(animacionRef.current), [])

  function escuchar() {
    const audio = audioRef.current
    const marco = marcoRef.current
    if (audio && audioUrl && marco) {
      if (!contextoRef.current) {
        const contexto = new AudioContext()
        const fuente = contexto.createMediaElementSource(audio)
        const analyser = contexto.createAnalyser()
        analyser.fftSize = 256
        fuente.connect(analyser)
        analyser.connect(contexto.destination)
        contextoRef.current = contexto
        const datos = new Uint8Array(analyser.fftSize)
        const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const latido = () => {
          analyser.getByteTimeDomainData(datos)
          const nivel = nivelDeVoz(datos)
          marco.style.setProperty('--voz', nivel.toFixed(3))
          marco.style.transform = reducido ? 'none' : `scale(${(1 + nivel * 0.045).toFixed(3)})`
          animacionRef.current = requestAnimationFrame(latido)
        }
        latido()
      }
      contextoRef.current.resume().catch(() => undefined)
      audio.play().catch(() => undefined)
      return
    }
    const video = videoRef.current
    if (!video) return
    video.muted = false
    video.play().catch(() => undefined)
  }

  return (
    <>
      <div className="gold-frame voz-marco" data-frame="gold" ref={marcoRef}>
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
      {audioUrl && (
        <audio ref={audioRef} src={audioUrl} preload="none" loop>
          {audioCaptions && <track kind="captions" src={audioCaptions} srcLang={captionsLang} label="Español" default />}
        </audio>
      )}
      {cue && <p className="glass-caption" role="status">{cue}</p>}
      <button type="button" className="pill pill-oro" onClick={escuchar}>{t('escuchar')}</button>
      {audioUrl && <p className="meta muestra-voz">{t('muestraVoz')}</p>}
    </>
  )
}
