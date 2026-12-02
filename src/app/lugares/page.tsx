import Link from 'next/link';
import { BottomNav } from '@/components/gallery/BottomNav';
import { SiteFooter } from '@/components/gallery/SiteFooter';
import { ExploreTabs } from '@/components/gallery/ExploreTabs';
import { FramePhoto } from '@/components/gallery/FramePhoto';
import { enlaceMapa } from '@/lib/presentacion';
import { getLugaresPueblo } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

const ESTATUAS = [
  { slug: 'cura-brochero', nombre: 'Cura Brochero', x: 28, y: 36 },
  { slug: 'san-lorenzo', nombre: 'San Lorenzo mártir', x: 70, y: 58 },
];

export default async function LugaresPage() {
  const lugares = await getLugaresPueblo();

  return (
    <main className="screen">
      <header className="wordmark">
        <p className="wordmark__title">ESTATUAS VIVAS</p>
        <p className="wordmark__place">San Lorenzo</p>
      </header>
      <ExploreTabs />
      <h1 className="hero-title" style={{ fontSize: 42, marginBottom: 8 }}>Lugares</h1>
      <p>Una guía para caminar San Lorenzo y encontrar las estatuas, las capillas y la plaza.</p>

      <section id="mapa">
        <h2 className="section-label">Mapa</h2>
        <div className="mapa" role="img" aria-label="Mapa de San Lorenzo con las estatuas y los lugares">
          {ESTATUAS.map((punto) => (
            <Link
              key={punto.slug}
              className="mapa-pin"
              href={`/estatuas/${punto.slug}`}
              style={{ left: `${punto.x}%`, top: `${punto.y}%` }}
            >
              {punto.nombre}
            </Link>
          ))}
          {lugares.map((lugar, indice) => (
            <a
              key={lugar.id}
              className="mapa-pin mapa-pin--lugar"
              href={enlaceMapa(lugar.nombre)}
              style={{ left: `${18 + ((indice * 29) % 64)}%`, top: `${22 + ((indice * 17) % 58)}%` }}
            >
              {lugar.nombre}
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-label">Para visitar</h2>
        <div className="stack">
          {lugares.map((lugar) => (
            <article className="glass-card" key={lugar.id}>
              <div className="card-head">
                <div>
                  <h2>{lugar.nombre}</h2>
                  <p>{lugar.categoria}</p>
                </div>
              </div>
              {lugar.imagen_url && <FramePhoto src={lugar.imagen_url} alt={lugar.nombre} />}
              <p className="lede">{lugar.descripcion}</p>
              <a className="pill pill-glass pill-block" href={enlaceMapa(lugar.nombre)}>Cómo llegar</a>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
      <BottomNav />
    </main>
  );
}
