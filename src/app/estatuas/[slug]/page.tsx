import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AudioTracks } from '@/components/BotonesAudio';
import Reveal from '@/components/Reveal';
import { SiteFooter } from '@/components/SiteChrome';
import AudioPlayer from '@/components/estatua/AudioPlayer';
import ChapterRail from '@/components/estatua/ChapterRail';
import HeroSection from '@/components/estatua/HeroSection';
import ImageGallery from '@/components/estatua/ImageGallery';
import NextStatuaButton from '@/components/estatua/NextStatuaButton';
import QuoteCard from '@/components/estatua/QuoteCard';
import LugarRow from '@/components/estatua/LugarRow';
import { assetSrc, mediosDeEstatua } from '@/lib/catalog/activos';
import { getEstatua, getSiguienteEstatuaPublica } from '@/lib/supabase/queries';
import VisitaTracker from './VisitaTracker';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const estatua = await getEstatua(slug);

  if (!estatua) return { title: 'Estatua no encontrada' };

  return {
    title: `${estatua.nombre} - San Lorenzo`,
    description: estatua.subtitulo,
    openGraph: {
      title: estatua.nombre,
      description: estatua.frase,
      images: [assetSrc(mediosDeEstatua(slug).src)],
    },
  };
}

export default async function EstatuaPage({ params }: PageProps) {
  const { slug } = await params;
  const estatua = await getEstatua(slug);

  if (!estatua) notFound();

  const siguiente = await getSiguienteEstatuaPublica(slug);
  const audios = estatua.audios ?? [];
  const audioPrincipal = estatua.audio_url ?? audios.find((pista) => pista.url)?.url ?? null;

  return (
    <main className="landing-background page-shell">
      <VisitaTracker slug={slug} />
      <HeroSection estatua={estatua} />

      <Reveal>
        <section className="museum-section">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/01</span>
              <span className="museum-header-line" />
              <span className="museum-label">Relatos</span>
            </div>
            <h2 className="museum-title">La historia narrada.</h2>
            <div className="audio-vitrine">
              {audios.length ? (
                <AudioTracks
                  tracks={audios.map((pista) => ({
                    titulo: pista.titulo,
                    sub: pista.subtitulo,
                    duracion: pista.duracion,
                    url: pista.url,
                  }))}
                />
              ) : (
                <p>Esta estatua todavía no tiene relatos cargados.</p>
              )}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="museum-section">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/02</span>
              <span className="museum-header-line" />
              <span className="museum-label">Capítulos</span>
            </div>
            <h2 className="museum-title">Capítulos de una vida.</h2>
            <ChapterRail capitulos={estatua.capitulos} />
          </div>
        </section>
      </Reveal>

      <QuoteCard frase={estatua.frase} autor={estatua.nombre} />
      <ImageGallery imagenes={estatua.imagenes} nombreEstatua={estatua.nombre} />

      <section className="museum-section">
        <div className="museum-inner">
          <div className="museum-header">
            <span className="museum-kicker">/04</span>
            <span className="museum-header-line" />
            <span className="museum-label">Lugares del pueblo</span>
          </div>
          <p className="museum-lede">Si querés conocer mis pasos, te dejo estos lugares.</p>
          {estatua.lugares.length ? (
            <div className="compact-list">
              {estatua.lugares.map((lugar, index) => (
                <LugarRow
                  key={`${lugar.nombre}-${index}`}
                  lugar={lugar}
                  index={index}
                  last={index === estatua.lugares.length - 1}
                />
              ))}
            </div>
          ) : (
            <p>Aún no hay lugares recomendados para esta estatua.</p>
          )}
        </div>
      </section>

      {siguiente && <NextStatuaButton siguiente={siguiente} />}
      <SiteFooter />
      <AudioPlayer audioUrl={audioPrincipal} nombreEstatua={estatua.nombre} />
    </main>
  );
}
