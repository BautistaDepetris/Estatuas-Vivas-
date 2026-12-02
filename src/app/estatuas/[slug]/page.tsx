import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FramePhoto } from '@/components/gallery/FramePhoto';
import { SiteFooter } from '@/components/gallery/SiteFooter';
import { FramedVideo } from '@/components/gallery/FramedVideo';
import { enlaceMapa, nombreVisible, posterDe, subtitulosDe, videoDe } from '@/lib/presentacion';
import { getEstatua, getSiguienteEstatuaPublica } from '@/lib/supabase/queries';
import VisitaTracker from './VisitaTracker';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const estatua = await getEstatua(slug);
  if (!estatua) return { title: 'Estatua no encontrada' };

  return {
    title: `${nombreVisible(estatua)} - San Lorenzo`,
    description: estatua.subtitulo,
    openGraph: {
      title: nombreVisible(estatua),
      description: estatua.frase,
      images: [posterDe(estatua.slug, estatua.imagenes[0]?.url)],
    },
  };
}

export default async function EstatuaPage({ params }: PageProps) {
  const { slug } = await params;
  const estatua = await getEstatua(slug);
  if (!estatua) notFound();

  const siguiente = await getSiguienteEstatuaPublica(slug);
  const poster = posterDe(estatua.slug, estatua.imagenes[0]?.url);
  const video = videoDe(estatua.slug);
  const nombre = nombreVisible(estatua);

  return (
    <main className="screen">
      <VisitaTracker slug={slug} />
      <header className="wordmark">
        <Link href="/galeria" className="wordmark__place">Volver</Link>
        <p className="wordmark__title">ESTATUAS VIVAS</p>
      </header>

      {video ? (
        <FramedVideo src={video} poster={poster} alt={nombre} captions={subtitulosDe(estatua.slug)} />
      ) : (
        <FramePhoto src={poster} alt={nombre} priority />
      )}

      <p className="eyebrow" style={{ marginTop: 22 }}>{estatua.subtitulo}</p>
      <h1 className="hero-title" style={{ marginTop: 8, textAlign: 'left' }}>{nombre}</h1>
      <p className="lede">{estatua.frase}</p>

      <section id="historia">
        <h2 className="section-label">La historia</h2>
        <div className="stack">
          {estatua.capitulos.map((capitulo, indice) => (
            <article className="glass-card" key={`${capitulo.titulo}-${indice}`}>
              <p className="meta">{String(indice + 1).padStart(2, '0')}</p>
              <h2 style={{ fontSize: 28, margin: '8px 0' }}>{capitulo.titulo}</h2>
              <p>{capitulo.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {estatua.audio_url && (
        <section>
          <h2 className="section-label">Audio</h2>
          <div className="glass-card">
            <p>{nombre} cuenta su historia.</p>
            <audio controls preload="none" src={estatua.audio_url} style={{ width: '100%', marginTop: 12 }}>
              <track kind="captions" src="/captions/audio-muestra.es.vtt" srcLang="es" label="Subtítulos" default />
              Tu navegador no reproduce este audio.
            </audio>
          </div>
        </section>
      )}

      <section>
        <h2 className="section-label">Lugares cercanos</h2>
        {estatua.lugares.length ? (
          <div className="stack">
            {estatua.lugares.map((lugar, indice) => (
              <article className="glass-card" key={`${lugar.nombre}-${indice}`}>
                <h2 style={{ fontSize: 26 }}>{lugar.nombre}</h2>
                <p className="meta">{lugar.categoria}</p>
                <p className="lede">{lugar.descripcion}</p>
              </article>
            ))}
          </div>
        ) : (
          <p>Todavía no hay lugares recomendados para esta estatua.</p>
        )}
      </section>

      {siguiente && (
        <p className="lede">
          <Link href={`/estatuas/${siguiente.slug}`}>Siguiente: {nombreVisible(siguiente)}</Link>
        </p>
      )}

      <SiteFooter />
      <div className="dock-action">
        <a className="pill pill-light" href="#historia">Ver la historia</a>
        <a className="pill pill-glass" href={enlaceMapa(nombre)}>Cómo llegar</a>
      </div>
    </main>
  );
}
