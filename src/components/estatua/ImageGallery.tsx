import { ArchiveItem } from '@/components/editorial/ArchiveGrid'
import { EstatuaImagen } from '@/types'

interface ImageGalleryProps {
  imagenes: EstatuaImagen[]
  nombreEstatua: string
}

export default function ImageGallery({ imagenes, nombreEstatua }: ImageGalleryProps) {
  return (
    <section className="museum-section">
      <div className="museum-inner">
        <div className="museum-header">
          <span className="museum-kicker">/03</span>
          <span className="museum-header-line" />
          <span className="museum-label">Archivo</span>
        </div>
        <h2 className="museum-title">Vida en archivos.</h2>
        {imagenes.length ? (
          <div className="horizontal-rail">
            {imagenes.map((imagen, index) => (
              <ArchiveItem
                key={`${imagen.url}-${index}`}
                titulo={imagen.titulo || nombreEstatua}
                categoria={imagen.categoria}
                descripcion={imagen.descripcion}
                url={imagen.url}
              />
            ))}
          </div>
        ) : (
          <p>Aún no hay imágenes de archivo para esta estatua.</p>
        )}
      </div>
    </section>
  )
}
