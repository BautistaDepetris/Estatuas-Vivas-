import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import LugarRow from '@/components/estatua/LugarRow';
import { getLugaresPueblo } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function LugaresPage() {
  const lugares = await getLugaresPueblo();

  return (
    <main className="landing-background page-shell">
      <SiteHeader />
      <section className="museum-section">
        <div className="museum-inner">
          <div className="museum-header">
            <span className="museum-kicker">/03</span>
            <span className="museum-header-line" />
            <span className="museum-label">Lugares para conocer</span>
          </div>
          <h1 className="museum-title">El pueblo, a pie.</h1>
          <p className="museum-lede">
            Una guía breve para caminar San Lorenzo y mirar el pueblo con otros ojos.
          </p>
          <div className="compact-list">
            {lugares.map((lugar, index) => (
              <LugarRow key={lugar.id} lugar={lugar} index={index} href="/lugares" />
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
