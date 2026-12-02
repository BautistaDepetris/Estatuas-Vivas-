import Link from 'next/link'
import { SiteFooter } from '@/components/gallery/SiteFooter'

export default function NotFound() {
  return (
    <main className="screen">
      <header className="wordmark">
        <p className="wordmark__title">ESTATUAS VIVAS</p>
        <p className="wordmark__place">San Lorenzo</p>
      </header>
      <h1 className="hero-title">No encontramos esta página</h1>
      <p className="hero-sub">El enlace no corresponde a una estatua ni a un lugar de San Lorenzo.</p>
      <div className="cta-row">
        <Link className="pill pill-light" href="/">Volver al inicio</Link>
      </div>
      <SiteFooter />
    </main>
  )
}
