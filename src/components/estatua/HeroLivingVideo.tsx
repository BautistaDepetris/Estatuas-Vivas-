'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ACTIVOS, assetSrc } from '@/lib/catalog/activos'
import { srcDelVideo } from '@/lib/experiencia'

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
  const pedido = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [marcos, setMarcos] = useState(false)

  const toggle = () => {
    const video = videoRef.current
    if (!video || failed) return

    if (!pedido.current) {
      pedido.current = true
      video.preload = 'none'
      const adjunto = srcDelVideo(true, src)
      if (adjunto) video.src = adjunto
      video.play().then(() => setPlaying(true)).catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'NotAllowedError') return
        setFailed(true)
      })
      return
    }

    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'NotAllowedError') return
        setFailed(true)
      })
      return
    }

    video.pause()
    setPlaying(false)
  }

  return (
    <div className={`ornament-frame living-video ${playing ? 'is-playing' : ''} ${marcos ? 'is-framed' : ''}`}>
      <div className="ornament-frame__art">
        <Image
          className="living-video__poster"
          src={poster}
          alt={`Estatua de ${nombre}`}
          fill
          sizes="(max-width: 800px) 100vw, 420px"
          priority
          style={{ objectPosition: posterPosition }}
          onLoad={() => setMarcos(true)}
        />
        {!failed && (
          <video
            ref={videoRef}
            className="living-video__media"
            playsInline
            preload="none"
            loop
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
            onError={() => setFailed(true)}
          />
        )}
        {marcos && (
          <>
            <Image className="ornament-frame__sides" src={assetSrc(ACTIVOS.marcoLateral)} alt="" fill sizes="(max-width: 800px) 100vw, 420px" />
            <Image className="ornament-frame__bars" src={assetSrc(ACTIVOS.marcoHorizontal)} alt="" fill sizes="(max-width: 800px) 100vw, 420px" />
          </>
        )}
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
