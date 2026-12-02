import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EstatuaVista } from '@/components/gallery/EstatuaVista';
import { nombreVisible, posterDe } from '@/lib/presentacion';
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

  return (
    <>
      <VisitaTracker slug={slug} />
      <EstatuaVista estatua={estatua} siguiente={siguiente} />
    </>
  );
}
