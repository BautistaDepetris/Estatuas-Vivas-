import { CatalogoVista } from '@/components/gallery/CatalogoVista';
import { getGaleriaPublica, getTodasEstatuas } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function GaleriaPage() {
  const [estatuas, imagenes] = await Promise.all([getTodasEstatuas(), getGaleriaPublica()]);
  return <CatalogoVista estatuas={estatuas} imagenes={imagenes} />;
}
