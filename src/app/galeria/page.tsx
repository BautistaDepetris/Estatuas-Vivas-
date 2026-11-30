import ArchiveGrid from '@/components/editorial/ArchiveGrid';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { getGaleriaPublica } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function GaleriaPage() {
  const imagenes = await getGaleriaPublica();

  return (
    <main className="landing-background page-shell">
      <SiteHeader />
      <section className="museum-section">
        <div className="museum-inner">
          <div className="museum-header">
            <span className="museum-kicker">/02</span>
            <span className="museum-header-line" />
            <span className="museum-label">Archivo histórico</span>
          </div>
          <h1 className="museum-title">Galería histórica.</h1>
          <p className="museum-lede">
            Paisajes, patrimonio y memoria popular reunidos en el archivo de San Lorenzo.
          </p>
          <ArchiveGrid items={imagenes} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
