'use client'

import Link from 'next/link'
import { traducirLugar } from '@/lib/i18n'
import type { LugarPueblo } from '@/lib/supabase/queries'
import { BottomNav } from './BottomNav'
import { ExploreTabs } from './ExploreTabs'
import { PublicHeader, useIdioma } from './Idioma'
import { SiteFooter } from './SiteFooter'

const ESTATUAS = [
  { slug: 'cura-brochero', es: 'Cura Brochero', en: 'Cura Brochero', href: '/estatuas/cura-brochero', x: 32, y: 34 },
  { slug: 'san-lorenzo', es: 'San Lorenzo mártir', en: 'Saint Lawrence the martyr', href: '/estatuas/san-lorenzo', x: 67, y: 46 },
]

const POSICIONES: Record<string, { x: number; y: number }> = {
  'Capilla Brochero': { x: 24, y: 28 },
  'Camino de las Sierras': { x: 48, y: 22 },
  'Escuela Histórica': { x: 78, y: 30 },
  'Acequia del Cura': { x: 18, y: 62 },
  'Iglesia San Lorenzo': { x: 58, y: 58 },
  'Plaza Central': { x: 46, y: 70 },
  'Capilla Colonial': { x: 74, y: 74 },
  'Gruta del Santo': { x: 30, y: 80 },
}

export function MapaVista({ lugares }: { lugares: LugarPueblo[] }) {
  const { lang, t } = useIdioma()
  return (
    <main className="screen">
      <PublicHeader />
      <ExploreTabs />
      <h1 className="hero-title" style={{ fontSize: 42 }}>{t('mapa')}</h1>
      <p className="lede">{lang === 'en' ? 'A simple map of San Lorenzo. No paid map key.' : 'Mapa esquemático de San Lorenzo. Sin clave de pago.'}</p>
      <div className="mapa" role="group" aria-label={t('mapa')}>
        <svg className="mapa-dibujo" viewBox="0 0 360 520" aria-hidden="true">
          <rect width="360" height="520" rx="28" fill="#3d4a32" />
          <path d="M0 180 C80 150 140 210 220 170 C280 140 320 190 360 160" stroke="#6d7a52" strokeWidth="18" fill="none" />
          <path d="M40 0 V520 M120 0 V520 M200 0 V520 M280 0 V520 M0 120 H360 M0 240 H360 M0 360 H360 M0 450 H360" stroke="rgba(244,236,214,0.18)" strokeWidth="8" />
          <circle cx="168" cy="360" r="36" fill="#5c6844" stroke="#e6c98a" strokeWidth="2" />
          <rect x="210" y="250" width="46" height="34" fill="#2a2418" stroke="#e6c98a" />
        </svg>
        {ESTATUAS.map((punto) => (
          <Link key={punto.slug} className="mapa-pin" href={punto.href} style={{ left: `${punto.x}%`, top: `${punto.y}%` }}>
            {lang === 'en' ? punto.en : punto.es}
          </Link>
        ))}
        {lugares.map((lugar, indice) => {
          const visible = traducirLugar(lugar, lang)
          const pos = POSICIONES[lugar.nombre] ?? { x: 20 + ((indice * 23) % 60), y: 24 + ((indice * 19) % 60) }
          return (
            <Link key={lugar.id} className="mapa-pin mapa-pin--lugar" href={`/lugares#${lugar.id}`} style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
              {visible.nombre}
            </Link>
          )
        })}
      </div>
      <SiteFooter />
      <BottomNav />
    </main>
  )
}
