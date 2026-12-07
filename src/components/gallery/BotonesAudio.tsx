'use client'

export interface PistaBoton {
  titulo: string
  sub: string
  duracion: string
}

function Glyph({ playing }: { playing: boolean }) {
  return playing ? (
    <span className="baudio-pause" aria-hidden="true"><i /><i /></span>
  ) : (
    <span className="baudio-tri" aria-hidden="true" />
  )
}

export function AudioTracks({
  tracks,
  active,
  progress,
  onToggle,
}: {
  tracks: PistaBoton[]
  active: number | null
  progress: number
  onToggle: (indice: number) => void
}) {
  return (
    <div className="baudio">
      {tracks.map((pista, indice) => {
        const activa = active === indice
        return (
          <button
            type="button"
            key={pista.titulo}
            className={`baudio-track${activa ? ' active' : ''}`}
            aria-pressed={activa}
            onClick={() => onToggle(indice)}
          >
            <span className="baudio-btn"><Glyph playing={activa} /></span>
            <span className="baudio-info">
              <span className="baudio-ti">{pista.titulo}</span>
              {activa ? (
                <span className="baudio-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              ) : (
                <span className="baudio-sub">{pista.sub}</span>
              )}
            </span>
            <span className="baudio-dur">{pista.duracion}</span>
            <span className="baudio-prog" style={{ width: activa ? `${progress}%` : 0 }} />
          </button>
        )
      })}
    </div>
  )
}
