'use client'

import { useIdioma } from '@/components/gallery/Idioma'

export default function Loading() {
  const { t } = useIdioma()
  return (
    <main className="screen">
      <p className="glass-card" role="status">{t('cargando')}</p>
    </main>
  )
}
