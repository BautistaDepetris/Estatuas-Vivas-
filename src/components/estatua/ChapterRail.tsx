'use client'

import { useState } from 'react'
import { Capitulo } from '@/types'

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

interface ChapterRailProps {
  capitulos: Capitulo[]
}

export default function ChapterRail({ capitulos }: ChapterRailProps) {
  const [abierto, setAbierto] = useState<number | null>(null)

  return (
    <div className="chapter-list">
      {capitulos.map((capitulo, index) => {
        const abiertoEste = abierto === index
        return (
          <article className={`chapter-card ${abiertoEste ? 'is-open' : ''}`} key={`${capitulo.titulo}-${index}`}>
            <button
              type="button"
              aria-expanded={abiertoEste}
              onClick={() => setAbierto(abiertoEste ? null : index)}
            >
              <span className="chapter-card__num">/{ROMANOS[index] ?? index + 1}</span>
              <h3>{capitulo.titulo}</h3>
              <span className="chapter-card__state">{abiertoEste ? 'Cerrar' : 'Abrir'}</span>
            </button>
            {abiertoEste && <p>{capitulo.texto}</p>}
          </article>
        )
      })}
    </div>
  )
}
