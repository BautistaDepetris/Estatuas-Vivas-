'use client'

import { useRef, useState } from 'react'
import { FramePhoto } from './FramePhoto'

interface FramedVideoProps {
  src: string
  poster: string
  alt: string
}

export function FramedVideo({ src, poster, alt }: FramedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [activo, setActivo] = useState(false)

  async function reproducir() {
    setActivo(true)
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
    const video = videoRef.current
    if (!video) return
    video.preload = 'none'
    video.src = src
    try {
      await video.play()
      if (video.requestFullscreen) await video.requestFullscreen()
    } catch {
      // El video queda en el marco, con controles, si el navegador bloquea la pantalla completa.
    }
  }

  if (!activo) {
    return (
      <button type="button" className="frame-hit" onClick={reproducir} aria-label={`Reproducir ${alt}`}>
        <FramePhoto src={poster} alt={alt} />
      </button>
    )
  }

  return (
    <div className="gold-frame" data-frame="gold">
      <div className="gold-frame__well">
        <video ref={videoRef} className="frame-media" poster={poster} preload="none" playsInline controls />
      </div>
    </div>
  )
}
