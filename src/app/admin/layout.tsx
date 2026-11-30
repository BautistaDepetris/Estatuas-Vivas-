'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const enlaces = [
  { href: '/admin', label: 'Panel' },
  { href: '/admin/estatuas', label: 'Estatuas' },
  { href: '/admin/pagina-principal', label: 'Página principal' },
  { href: '/admin/galeria', label: 'Galería' },
  { href: '/admin/lugares', label: 'Lugares' },
];

export default function AdminLayout({ children }: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/">San Lorenzo</Link>
        <p>Administración · Comuna</p>
        <nav className="admin-nav">
          {enlaces.map((enlace) => {
            const activo = enlace.href === '/admin'
              ? pathname === enlace.href
              : pathname === enlace.href || pathname.startsWith(`${enlace.href}/`);
            return (
              <Link className={activo ? 'is-active' : undefined} key={enlace.href} href={enlace.href}>
                {enlace.label}
              </Link>
            );
          })}
        </nav>
        <p className="admin-session">Sesión de edición<br />Marina Tula</p>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
