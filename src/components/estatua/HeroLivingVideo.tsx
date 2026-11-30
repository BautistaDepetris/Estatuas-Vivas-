'use client'

import { useEffect, useRef, useState } from 'react'
import { ACTIVOS, assetSrc } from '@/lib/catalog/activos'

interface HeroLivingVideoProps {
  src: string
  poster: string
  posterPosition?: string
  nombre: string
}

export default function HeroLivingVideo({
  src,
  poster,
  posterPosition = 'center',
  nombre,
}: HeroLivingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) video.pause()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video || failed) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setFailed(true))
      return
    }
    video.pause()
    setPlaying(false)
  }

  return (
    <div className={`ornament-frame living-video ${playing ? 'is-playing' : ''}`}>
      <div className="ornament-frame__art">
        <img
          className="living-video__poster"
          src={poster}
          alt=""
          style={{ objectPosition: posterPosition }}
        />
        {!failed && (
          <video
            ref={videoRef}
            className="living-video__media"
            src={src}
            playsInline
            preload="metadata"
            loop
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
            onError={() => setFailed(true)}
          />
        )}
        <img className="ornament-frame__sides" src={assetSrc(ACTIVOS.marcoLateral)} alt="" />
        <img className="ornament-frame__bars" src={assetSrc(ACTIVOS.marcoHorizontal)} alt="" />
        <button
          className={`video-play ${playing ? 'is-playing' : ''}`}
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pausar el video de ${nombre}` : `Reproducir el video de ${nombre}`}
        >
          <span>{failed ? 'Video no disponible' : playing ? 'Pausar' : 'Reproducir'}</span>
        </button>
      </div>
    </div>
  )
}
