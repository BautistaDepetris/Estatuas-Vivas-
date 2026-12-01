import Link from 'next/link';
import { getAdminDashboardData } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const { estatuas, totalImagenes, totalVisitas, origen } = await getAdminDashboardData();
  const esMuestra = origen === 'muestra';
  const metricas = [
    {
      numero: totalVisitas.toLocaleString('es-AR'),
      label: esMuestra ? 'Visitas de muestra' : 'Visitas QR',
      delta: esMuestra ? 'No son lecturas reales' : 'Lecturas acumuladas',
    },
    { numero: String(totalImagenes).padStart(2, '0'), label: 'Fotos', delta: esMuestra ? 'Archivo de muestra' : 'Piezas del archivo' },
    {
      numero: String(estatuas.length).padStart(2, '0'),
      label: 'Estatuas',
      delta: esMuestra ? 'Fichas de muestra' : 'Fichas del catálogo',
    },
  ];

  return (
    <div>
      <header>
        <p className="admin-lead">{esMuestra ? 'Panel principal · muestra' : 'Panel principal'}</p>
        <h1>Buen día, Marina.</h1>
        {esMuestra && (
          <p className="admin-note">Estos datos son una muestra. No son el catálogo ni las visitas QR de la Comuna.</p>
        )}
        <div className="admin-actions">
          <Link href="/admin/pagina-principal">Editar inicio</Link>
          <Link className="btn-outline" href="/admin/estatuas">Ver estatuas</Link>
        </div>
      </header>

      <section className="metric-grid">
        {metricas.map((metrica) => (
          <article key={metrica.label}>
            <p>{metrica.label}</p>
            <strong>{metrica.numero}</strong>
            <p>{metrica.delta}</p>
          </article>
        ))}
      </section>

      <section>
        <div className="museum-header">
          <span className="museum-kicker">/01</span>
          <span className="museum-header-line" />
          <span className="museum-label">{esMuestra ? 'Catálogo de muestra' : 'Catálogo'}</span>
        </div>
        <h2>Fichas del pueblo</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                {['/', 'Estatua', 'Subtítulo', 'Capítulos', esMuestra ? 'Visitas de muestra' : 'Visitas QR', 'Estado', 'Acciones'].map((heading) => (
                  <th key={heading}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {estatuas.map((estatua, index) => (
                <tr key={estatua.id}>
                  <td data-label="Orden">/{index + 1 === 1 ? 'I' : 'II'}</td>
                  <td data-label="Estatua">{estatua.nombre}</td>
                  <td data-label="Subtítulo">{estatua.subtitulo}</td>
                  <td data-label="Capítulos">{estatua.capitulos.length}</td>
                  <td data-label="Visitas QR">{estatua.visitas}</td>
                  <td data-label="Estado">
                    <span className="admin-status">{estatua.activa ? 'Activa' : 'Borrador'}</span>
                  </td>
                  <td data-label="Acciones">
                    <Link href={`/admin/estatuas/${estatua.slug}`}>Editar</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!estatuas.length && <p className="admin-note">No hay estatuas cargadas en el panel.</p>}
      </section>
    </div>
  );
}
