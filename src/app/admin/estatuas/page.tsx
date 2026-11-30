import Link from 'next/link';
import FramedPainting from '@/components/estatua/FramedPainting';
import { assetSrc, mediosDeEstatua } from '@/lib/catalog/activos';
import { getTodasEstatuas } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function AdminEstatuasPage() {
  const estatuas = await getTodasEstatuas();
  return (
    <section className="admin-page">
      <div>
        <p className="admin-lead">Catálogo</p>
        <h1>Estatuas.</h1>
      </div>
      <div className="admin-catalog">
        {estatuas.map((estatua) => {
          const medios = mediosDeEstatua(estatua.slug);
          return (
            <article key={estatua.id}>
              <FramedPainting
                src={assetSrc(medios.src)}
                alt={`Modelo de ${estatua.nombre}`}
                width={84}
                height={84}
                objectPosition={medios.posicion}
                ornament={false}
              />
              <div>
                <p className="admin-lead">{estatua.activa ? 'Activa' : 'Borrador'}</p>
                <h2>{estatua.nombre}</h2>
                <p>{estatua.subtitulo}</p>
                <p>
                  {estatua.capitulos.length} capítulos · {estatua.imagenes.length} imágenes · {estatua.visitas} visitas
                </p>
              </div>
              <Link href={`/admin/estatuas/${estatua.slug}`}>Editar</Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
