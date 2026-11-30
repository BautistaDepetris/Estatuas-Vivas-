import FramedPainting from '@/components/estatua/FramedPainting'

export interface ArchiveGridItem {
  categoria?: string | null
  descripcion?: string | null
  id?: string
  titulo: string
  url?: string | null
}

export function ArchiveItem({ categoria, descripcion, titulo, url }: ArchiveGridItem) {
  return (
    <article className="archive-item">
      <FramedPainting src={url} alt={titulo} height={210} />
      {categoria && <p className="archive-item__cat">{categoria}</p>}
      <h3>{titulo}</h3>
      {descripcion && <p>{descripcion}</p>}
    </article>
  )
}

interface ArchiveGridProps {
  items: ArchiveGridItem[]
}

export default function ArchiveGrid({ items }: ArchiveGridProps) {
  if (!items.length) return null
  return (
    <div className="archive-grid">
      {items.map((item, index) => (
        <ArchiveItem key={item.id ?? `${item.titulo}-${index}`} {...item} />
      ))}
    </div>
  )
}
