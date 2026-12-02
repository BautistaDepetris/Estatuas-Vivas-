import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>San Lorenzo, Córdoba</p>
      <Link href="/legal">Términos y condiciones</Link>
    </footer>
  )
}
