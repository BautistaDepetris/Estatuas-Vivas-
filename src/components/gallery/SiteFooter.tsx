'use client'

import Link from 'next/link'
import { useIdioma } from './Idioma'

export function SiteFooter() {
  const { t } = useIdioma()
  return (
    <footer className="site-footer">
      <p>{t('pueblo')}</p>
      <Link href="/legal">{t('terminos')}</Link>
    </footer>
  )
}
