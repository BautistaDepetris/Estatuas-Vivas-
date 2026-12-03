'use client'

import { useEffect, useState } from 'react'
import { fusionarQr, muestraQr, serieQr, totalQr, type RegistroQr } from '@/lib/qr-visitas'

const CLAVE = 'ev-qr-visitas'
const NOMBRES: Record<string, string> = {
  'cura-brochero': 'Cura Brochero',
  'san-lorenzo': 'San Lorenzo mártir',
}

export function GraficoQr() {
  const [local, setLocal] = useState<RegistroQr>({})

  useEffect(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}') as RegistroQr
      if (guardado && typeof guardado === 'object') setLocal(guardado)
    } catch {
      setLocal({})
    }
  }, [])

  const hoy = new Date()
  const registro = fusionarQr(muestraQr(hoy), local)

  return (
    <section className="qr-panel" aria-label="Visitas QR">
      <p className="aviso-muestra" role="status">
        Conteos de muestra. Un QR abierto en este navegador (?src=qr) se suma solo en este dispositivo.
      </p>
      {Object.keys(NOMBRES).map((slug) => {
        const serie = serieQr(registro, slug, hoy)
        const maximo = Math.max(...serie.map((dia) => dia.cantidad), 1)
        return (
          <article key={slug}>
            <h2 style={{ fontSize: 28 }}>{NOMBRES[slug]}</h2>
            <p>Total de muestra: {totalQr(registro, slug)}</p>
            <div className="qr-barras">
              {serie.map((dia) => (
                <div key={dia.fecha}>
                  <div className="qr-barra" style={{ height: `${Math.max(8, (dia.cantidad / maximo) * 96)}px` }} title={`${dia.cantidad}`} />
                  <span>{dia.etiqueta}</span>
                </div>
              ))}
            </div>
          </article>
        )
      })}
    </section>
  )
}
