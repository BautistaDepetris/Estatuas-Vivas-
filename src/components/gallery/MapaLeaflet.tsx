'use client'

import { useEffect, useRef } from 'react'
import 'leaflet/dist/leaflet.css'
import { CENTRO_SAN_LORENZO, PINES_ESTATUAS, enlaceLlegar } from '@/lib/coordenadas'
import { useIdioma } from './Idioma'

export function MapaLeaflet() {
  const nodo = useRef<HTMLDivElement>(null)
  const { lang, t } = useIdioma()

  useEffect(() => {
    const contenedor = nodo.current
    if (!contenedor) return
    let mapa: { remove: () => void } | null = null
    let cancelado = false

    ;(async () => {
      const L = await import('leaflet')
      if (cancelado || !nodo.current) return
      const instancia = L.map(nodo.current, { scrollWheelZoom: false }).setView(
        [CENTRO_SAN_LORENZO.lat, CENTRO_SAN_LORENZO.lng],
        CENTRO_SAN_LORENZO.zoom,
      )
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(instancia)
      const icono = L.divIcon({ className: 'pin-oro', iconSize: [22, 22], iconAnchor: [11, 11] })
      for (const pin of PINES_ESTATUAS) {
        const nombre = lang === 'en' ? pin.en : pin.es
        L.marker([pin.lat, pin.lng], { icon: icono, title: nombre })
          .addTo(instancia)
          .bindPopup(
            `<strong>${nombre}</strong><a class="pill pill-light" href="${enlaceLlegar(pin.lat, pin.lng)}">${t('comoLlegar')}</a>`,
          )
      }
      mapa = instancia
      instancia.invalidateSize()
    })()

    return () => {
      cancelado = true
      mapa?.remove()
    }
  }, [lang])

  return <div ref={nodo} className="mapa-real" />
}
