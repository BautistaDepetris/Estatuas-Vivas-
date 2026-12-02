'use client'

import Link from 'next/link'
import { createContext, useContext, useEffect, useState } from 'react'
import { Lang, t, type Clave } from '@/lib/i18n'

const CLAVE = 'ev-idioma'

const Contexto = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: 'es',
  setLang: () => undefined,
})

export function IdiomaProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es')

  useEffect(() => {
    const guardado = localStorage.getItem(CLAVE)
    if (guardado === 'en' || guardado === 'es') setLangState(guardado)
  }, [])

  function setLang(siguiente: Lang) {
    setLangState(siguiente)
    localStorage.setItem(CLAVE, siguiente)
    document.documentElement.lang = siguiente === 'en' ? 'en' : 'es-AR'
  }

  return <Contexto.Provider value={{ lang, setLang }}>{children}</Contexto.Provider>
}

export function useIdioma() {
  const { lang, setLang } = useContext(Contexto)
  return { lang, setLang, t: (clave: Clave) => t(lang, clave) }
}

export function PublicHeader({ back }: { back?: string }) {
  const { t } = useIdioma()
  return (
    <header className="wordmark">
      <div className="wordmark__row">
        {back ? <Link href={back} className="wordmark__place">{t('volver')}</Link> : <span />}
        <LangToggle />
      </div>
      <p className="wordmark__title">ESTATUAS VIVAS</p>
      <p className="wordmark__place">San Lorenzo</p>
    </header>
  )
}

export function LangToggle() {
  const { lang, setLang, t } = useIdioma()
  return (
    <div className="lang-toggle" role="group" aria-label={t('idioma')}>
      <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
    </div>
  )
}
