'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useIdioma } from './Idioma'

const TABS = [
  { href: '/galeria', id: 'estatuas' as const },
  { href: '/lugares', id: 'lugares' as const },
  { href: '/mapa', id: 'mapa' as const },
]

export function ExploreTabs() {
  const path = usePathname()
  const { t } = useIdioma()
  return (
    <nav className="tabs" aria-label={t('explorar')}>
      {TABS.map((tab) => (
        <Link key={tab.id} href={tab.href} className="tab" aria-current={path === tab.href ? 'page' : undefined}>
          {t(tab.id)}
        </Link>
      ))}
    </nav>
  )
}
