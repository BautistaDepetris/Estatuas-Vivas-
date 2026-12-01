'use client'

import { useEffect, useRef, useState } from 'react'

interface AudioPlayerProps {
  audioUrl: string | null
  nombreEstatua: string
}

export default function AudioPlayer({ audioUrl, nombreEstatua }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [reproduciendo, setReproduciendo] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [tiempoActual, setTiempoActual] = useState(0)
  const [duracion, setDuracion] = useState(0)

  useEffect(() => {
    if (!audioUrl) return
    const audio = new Audio(audioUrl)
    audioRef.current = audio
    const alCargar = () => setDuracion(audio.duration)
    const alTiempo = () => {
      setTiempoActual(audio.currentTime)
      setProgreso(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0)
    }
    const alFin = () => {
      setReproduciendo(false)
      setProgreso(0)
      setTiempoActual(0)
    }
    audio.addEventListener('loadedmetadata', alCargar)
    audio.addEventListener('timeupdate', alTiempo)
    audio.addEventListener('ended', alFin)
    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [audioUrl])

  const toggle = () => {
    if (!audioRef.current || !audioUrl) return
    if (reproduciendo) {
      audioRef.current.pause()
      setReproduciendo(false)
      return
    }
    audioRef.current.play().catch(() => undefined)
    setReproduciendo(true)
  }

  const mover = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duracion) return
    const rect = event.currentTarget.getBoundingClientRect()
    audioRef.current.currentTime = ((event.clientX - rect.left) / rect.width) * duracion
  }

  const formatear = (segundos: number) => {
    if (!Number.isFinite(segundos) || segundos <= 0) return '0:00'
    const minutos = Math.floor(segundos / 60)
    const resto = Math.floor(segundos % 60)
    return `${minutos}:${resto.toString().padStart(2, '0')}`
  }

  return (
    <div className={audioUrl ? 'audio-dock' : 'audio-dock audio-dock--quiet'}>
      <div>
        <span className="audio-dock__kicker">{audioUrl ? 'Relato' : 'Archivo sonoro'}</span>
        <strong>{audioUrl ? nombreEstatua : 'Audio próximamente'}</strong>
        {audioUrl && (
          <div className="audio-dock__bar" onClick={mover} role="presentation">
            <span style={{ width: `${progreso}%` }} />
          </div>
        )}
        {audioUrl && <p>{formatear(tiempoActual)} / {formatear(duracion)}</p>}
      </div>
      <button
        type="button"
        aria-label={audioUrl ? (reproduciendo ? 'Pausar audio' : 'Reproducir audio') : 'Audio próximamente'}
        disabled={!audioUrl}
        onClick={toggle}
      >
        {audioUrl ? (reproduciendo ? 'Pausar' : 'Reproducir') : 'Sin archivo'}
      </button>
    </div>
  )
}
