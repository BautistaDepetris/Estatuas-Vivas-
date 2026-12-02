import Link from 'next/link'
import { FramePhoto } from './FramePhoto'

export function HomeLanding({ imagen, alt }: { imagen: string; alt: string }) {
  return (
    <>
      <header className="wordmark">
        <p className="wordmark__title">ESTATUAS VIVAS</p>
        <p className="wordmark__place">San Lorenzo</p>
      </header>
      <FramePhoto src={imagen} alt={alt} priority />
      <div className="hero-copy">
        <h1 className="hero-title">Descubrí las estatuas vivas de San Lorenzo</h1>
        <p className="hero-sub">Acercate, escaneá el QR y escuchá la historia de cada estatua.</p>
      </div>
      <div className="cta-row">
        <Link className="pill pill-glass" href="/galeria">Empezar</Link>
      </div>
    </>
  )
}
