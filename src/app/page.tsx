import Reveal from '@/components/Reveal';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import EstatuaCard from '@/components/estatua/EstatuaCard';
import FramedPainting from '@/components/estatua/FramedPainting';
import LugarRow from '@/components/estatua/LugarRow';
import { ArchiveItem } from '@/components/editorial/ArchiveGrid';
import { ACTIVOS, assetSrc } from '@/lib/catalog/activos';
import { getGaleriaPublica, getLugaresPueblo, getTodasEstatuas } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [estatuas, imagenesGaleria, lugaresPueblo] = await Promise.all([
    getTodasEstatuas(),
    getGaleriaPublica(),
    getLugaresPueblo(),
  ]);

  return (
    <main className="landing-background page-shell">
      <SiteHeader />
      <section className="home-hero">
        <div className="home-hero__inner">
          <div>
            <div className="home-hero__place">
              <span>San Lorenzo</span>
              <span>Córdoba · Argentina</span>
            </div>
            <h1 className="home-hero__title">Las estatuas cobran vida.</h1>
            <p className="home-hero__lead">
              Un museo vivo. Acercate a una estatua, escaneá su QR y dejá que el santo te cuente su historia y la del pueblo.
            </p>
          </div>
          <div className="home-hero__painting">
            <FramedPainting
              src={assetSrc(ACTIVOS.hero)}
              alt="Pintura al óleo de las estatuas de Cura Brochero y San Lorenzo mártir"
              height={280}
              sizes="(max-width: 900px) 100vw, 640px"
              priority
            />
          </div>
        </div>
      </section>

      <Reveal>
        <section className="museum-section" id="museo">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/00</span>
              <span className="museum-header-line" />
              <span className="museum-label">Museo vivo</span>
            </div>
            <h2 className="museum-title">El bronce abre la voz.</h2>
            <p className="intro-copy">
              No hay salas ni vitrinas. El recorrido está en la plaza de San Lorenzo. Cada código abre capítulos, un relato y los lugares que el pueblo ya conoce de memoria.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="museum-section" id="estatuas">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/01</span>
              <span className="museum-header-line" />
              <span className="museum-label">Las estatuas</span>
            </div>
            <h2 className="museum-title">Dos santos, una misma plaza.</h2>
            <div className="statue-list">
              {estatuas.map((estatua) => (
                <EstatuaCard estatua={estatua} key={estatua.id} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="museum-section museum-section--deep" id="archivo">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/02</span>
              <span className="museum-header-line" />
              <span className="museum-label">Galería histórica</span>
            </div>
            <h2 className="museum-title">Archivo visual del pueblo.</h2>
            <div className="archive-grid">
              {imagenesGaleria.slice(0, 4).map((imagen) => (
                <ArchiveItem
                  key={imagen.id}
                  titulo={imagen.titulo}
                  categoria={imagen.categoria}
                  descripcion={imagen.descripcion}
                  url={imagen.url}
                />
              ))}
            </div>
            <p className="intro-copy">
              <a href="/galeria">Ver el archivo completo</a>
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="museum-section" id="lugares">
          <div className="museum-inner">
            <div className="museum-header">
              <span className="museum-kicker">/03</span>
              <span className="museum-header-line" />
              <span className="museum-label">El pueblo</span>
            </div>
            <h2 className="museum-title">Lugares para caminar.</h2>
            <div className="compact-list">
              {lugaresPueblo.slice(0, 4).map((lugar, index) => (
                <LugarRow
                  key={lugar.id}
                  lugar={lugar}
                  index={index}
                  href="/lugares"
                />
              ))}
            </div>
          </div>
        </section>
      </Reveal>
      <SiteFooter />
    </main>
  );
}
