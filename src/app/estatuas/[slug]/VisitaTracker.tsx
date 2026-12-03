'use client';

import { useEffect } from 'react';
import { incrementarVisitas } from '@/lib/supabase/client-queries';
import { sumarQr, type RegistroQr } from '@/lib/qr-visitas';

const CLAVE = 'ev-qr-visitas';

export default function VisitaTracker({ slug }: { slug: string }) {
  useEffect(() => {
    incrementarVisitas(slug);
    const params = new URLSearchParams(window.location.search);
    if (params.get('src') !== 'qr') return;
    let local: RegistroQr = {};
    try {
      local = JSON.parse(localStorage.getItem(CLAVE) || '{}') as RegistroQr;
    } catch {
      local = {};
    }
    localStorage.setItem(CLAVE, JSON.stringify(sumarQr(local, slug, new Date())));
  }, [slug]);

  return null;
}
