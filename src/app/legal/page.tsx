import Link from 'next/link'
import { SiteFooter } from '@/components/gallery/SiteFooter'

export default function LegalPage() {
  return (
    <main className="screen">
      <header className="wordmark">
        <Link href="/" className="wordmark__place">Volver</Link>
        <p className="wordmark__title">ESTATUAS VIVAS</p>
        <p className="wordmark__place">San Lorenzo</p>
      </header>
      <h1 className="hero-title" style={{ fontSize: 40 }}>Términos</h1>
      <article className="glass-card" style={{ marginTop: 18 }}>
        <p>
          Estatuas Vivas es una experiencia de la Comuna de San Lorenzo, Córdoba. Al escanear un QR
          aceptás ver historias, imágenes y videos de las estatuas en este sitio.
        </p>
        <p className="lede">
          Si Supabase no está disponible, el sitio muestra datos de muestra marcados como tales. Esos
          textos, subtítulos y conteos no reemplazan el archivo oficial.
        </p>
        <p className="lede">
          Las imágenes y los videos se usan para contar la historia del pueblo. No está permitido
          copiarlos para otro fin sin autorización de la Comuna.
        </p>
      </article>
      <SiteFooter />
    </main>
  )
}
