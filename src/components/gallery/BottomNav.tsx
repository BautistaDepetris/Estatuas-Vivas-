'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useIdioma } from './Idioma'
import { ScanButton } from './ScanButton'

function Icono({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BottomNav() {
  const path = usePathname()
  const { t } = useIdioma()
  return (
    <nav className="dock-nav" aria-label={t('inicio')}>
      <Link href="/" aria-current={path === '/' ? 'page' : undefined}>
        <Icono d="M4 11.5 12 4l8 7.5M6 10.5V20h12v-9.5" />
        {t('inicio')}
      </Link>
      <Link href="/galeria" aria-current={path === '/galeria' ? 'page' : undefined}>
        <Icono d="M4 7h16M4 12h16M4 17h10" />
        {t('explorar')}
      </Link>
      <Link href="/mapa" aria-current={path === '/mapa' ? 'page' : undefined}>
        <Icono d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 10.5h.01" />
        {t('mapa')}
      </Link>
      <ScanButton>
        <Icono d="M4 8V5h3M16 5h3v3M20 16v3h-3M8 19H5v-3M7 12h10" />
        {t('escanear')}
      </ScanButton>
    </nav>
  )
}
