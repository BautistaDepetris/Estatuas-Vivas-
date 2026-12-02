import { HomeLanding } from '@/components/gallery/HomeLanding';
import { SiteFooter } from '@/components/gallery/SiteFooter';
import { posterDe } from '@/lib/presentacion';
import { getTodasEstatuas } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const estatuas = await getTodasEstatuas();
  const hero = estatuas[0];

  return (
    <main className="screen">
      <HomeLanding
        imagen={posterDe(hero?.slug ?? 'cura-brochero', hero?.imagenes[0]?.url)}
        alt={hero?.nombre ?? 'Cura Brochero'}
      />
      <SiteFooter />
    </main>
  );
}
