import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-header__brand" href="/">
        <strong>Estatuas Vivas</strong>
        <span>San Lorenzo · Córdoba</span>
      </Link>
      <nav className="site-nav" aria-label="Recorrido">
        <Link href="/#estatuas">Estatuas</Link>
        <Link href="/galeria">Archivo</Link>
        <Link href="/lugares">Lugares</Link>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Patrimonio cultural · Comuna de San Lorenzo</p>
      <strong>Estatuas Vivas</strong>
      <small>Córdoba, Argentina</small>
      <nav aria-label="Pie">
        <Link href="/#estatuas">Estatuas</Link>
        <Link href="/galeria">Archivo</Link>
        <Link href="/lugares">Lugares</Link>
        <Link href="/admin">Administración</Link>
      </nav>
    </footer>
  )
}
