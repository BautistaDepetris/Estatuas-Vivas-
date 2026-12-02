import Link from 'next/link';
import { BottomNav } from '@/components/gallery/BottomNav';
import { SiteFooter } from '@/components/gallery/SiteFooter';
import { ExploreTabs } from '@/components/gallery/ExploreTabs';
import { FramePhoto } from '@/components/gallery/FramePhoto';
import { nombreVisible, posterDe } from '@/lib/presentacion';
import { getGaleriaPublica, getTodasEstatuas } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

function Pin() {
  return (
    <span className="pin" aria-label="San Lorenzo">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    </span>
  );
}

export default async function GaleriaPage() {
  const [estatuas, imagenes] = await Promise.all([getTodasEstatuas(), getGaleriaPublica()]);

  return (
    <main className="screen">
      <header className="wordmark">
        <p className="wordmark__title">ESTATUAS VIVAS</p>
        <p className="wordmark__place">San Lorenzo</p>
      </header>
      <ExploreTabs />
      <div className="stack">
        {estatuas.map((estatua) => (
          <article className="glass-card" key={estatua.id}>
            <div className="card-head">
              <div>
                <h2>{nombreVisible(estatua)}</h2>
                <p>{estatua.subtitulo}</p>
              </div>
              <Pin />
            </div>
            <FramePhoto
              src={posterDe(estatua.slug, estatua.imagenes[0]?.url)}
              alt={nombreVisible(estatua)}
            />
            <Link className="pill pill-light pill-block" href={`/estatuas/${estatua.slug}`}>
              Ver historia
            </Link>
          </article>
        ))}
      </div>
      {imagenes.length > 0 && (
        <section>
          <h2 className="section-label">Archivo</h2>
          <div className="stack">
            {imagenes.map((imagen) => (
              <article className="glass-card" key={imagen.id}>
                <div className="card-head">
                  <div>
                    <h2>{imagen.titulo}</h2>
                    <p>{imagen.categoria}</p>
                  </div>
                </div>
                <FramePhoto src={imagen.url} alt={imagen.titulo} />
                <p className="lede">{imagen.descripcion}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <SiteFooter />
      <BottomNav />
    </main>
  );
}
