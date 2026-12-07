'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getSupabaseConfig } from '@/lib/supabase/url';

const enlaces = [
  { href: '/admin', label: 'Dashboard', count: '' },
  { href: '/admin/estatuas', label: 'Estatuas', count: '02' },
  { href: '/admin/pagina-principal', label: 'Página principal', count: '' },
  { href: '/admin/galeria', label: 'Galería', count: '' },
  { href: '/admin/lugares', label: 'Lugares', count: '' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const sinNube = !getSupabaseConfig();

  return (
    <div className="admin-app">
      <aside>
        <div>
          <Link href="/">Estatuas Vivas</Link>
          <p>San Lorenzo · Admin</p>
        </div>
        <nav aria-label="Administración">
          {enlaces.map((enlace) => {
            const activo = enlace.href === '/admin'
              ? pathname === enlace.href
              : pathname === enlace.href || pathname.startsWith(`${enlace.href}/`);
            return (
              <Link key={enlace.href} href={enlace.href} aria-current={activo ? 'page' : undefined}>
                <span>{enlace.label}</span>
                {enlace.count && <span>{enlace.count}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main>
        {sinNube && (
          <p className="aviso-muestra" role="status">
            Datos de muestra. Supabase no está configurado y este panel usa el catálogo local.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
