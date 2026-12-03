'use client'

import { useEffect, useRef, useState } from 'react'
import type { PistaAudio } from '@/lib/audios'
import { nivelDeVoz } from '@/lib/voz'
import { AudioTracks } from './BotonesAudio'
import { useIdioma } from './Idioma'

interface FramedVideoProps {
  src: string
  poster: string
  alt: string
  captions?: string
  captionsLang?: string
  pistas?: PistaAudio[]
}

export function FramedVideo({ src, poster, alt, captions, captionsLang = 'es', pistas = [] }: FramedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const marcoRef = useRef<HTMLDivElement>(null)
  const contextoRef = useRef<AudioContext | null>(null)
  const animacionRef = useRef(0)
  const [cue, setCue] = useState('')
  const [activa, setActiva] = useState<number | null>(null)
  const [progreso, setProgreso] = useState(0)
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

  function asegurarVoz() {
    const audio = audioRef.current
    const marco = marcoRef.current
    if (!audio || !marco || contextoRef.current) return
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

  function tocar(indice: number) {
    const audio = audioRef.current
    const pista = pistas[indice]
    if (!audio || !pista) return
    asegurarVoz()
    contextoRef.current?.resume().catch(() => undefined)
    if (activa === indice && !audio.paused) {
      audio.pause()
      setActiva(null)
      return
    }
    if (!audio.src.endsWith(pista.src)) audio.src = pista.src
    audio.play().catch(() => undefined)
    setActiva(indice)
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const medir = () => {
      if (!audio.duration) return
      setProgreso((audio.currentTime / audio.duration) * 100)
    }
    const terminar = () => setActiva(null)
    audio.addEventListener('timeupdate', medir)
    audio.addEventListener('ended', terminar)
    return () => {
      audio.removeEventListener('timeupdate', medir)
      audio.removeEventListener('ended', terminar)
    }
  }, [pistas])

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
      {pistas.length > 0 && <audio ref={audioRef} preload="none" />}
      {cue && <p className="glass-caption" role="status">{cue}</p>}
      {pistas.length > 0 && (
        <>
          <AudioTracks tracks={pistas} active={activa} progress={progreso} onToggle={tocar} />
          <button type="button" className="pill pill-oro" onClick={() => tocar(activa ?? 0)}>{t('escuchar')}</button>
        </>
      )}
    </>
  )
}
