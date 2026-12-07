import { LugaresVista } from '@/components/gallery/LugaresVista';
import { getLugaresPueblo } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function LugaresPage() {
  const lugares = await getLugaresPueblo();
  return <LugaresVista lugares={lugares} />;
}
