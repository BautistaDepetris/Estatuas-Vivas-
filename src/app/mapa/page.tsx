import { MapaVista } from '@/components/gallery/MapaVista';
import { getLugaresPueblo } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function MapaPage() {
  const lugares = await getLugaresPueblo();
  return <MapaVista lugares={lugares} />;
}
