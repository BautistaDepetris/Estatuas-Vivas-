'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const TABS = [
  { href: '/galeria', label: 'Estatuas', id: 'estatuas' },
  { href: '/lugares', label: 'Lugares', id: 'lugares' },
  { href: '/lugares#mapa', label: 'Mapa', id: 'mapa' },
]

export function ExploreTabs() {
  const path = usePathname()
  const [hash, setHash] = useState('')

  useEffect(() => {
    const leer = () => setHash(window.location.hash)
    leer()
    window.addEventListener('hashchange', leer)
    return () => window.removeEventListener('hashchange', leer)
  }, [path])

  return (
    <nav className="tabs" aria-label="Secciones">
      {TABS.map((tab) => {
        const activo = tab.id === 'mapa'
          ? path === '/lugares' && hash === '#mapa'
          : tab.id === 'lugares'
            ? path === '/lugares' && hash !== '#mapa'
            : path === '/galeria'
        return (
          <Link key={tab.id} href={tab.href} className="tab" aria-current={activo ? 'page' : undefined}>
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
