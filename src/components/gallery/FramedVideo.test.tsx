import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { FramedVideo } from './FramedVideo'

it('el video arranca solo y el botón Escuchar está visible', () => {
  const html = renderToStaticMarkup(
    <FramedVideo
      src="/videos/cura-brochero.mp4"
      poster="/posters/cura-brochero.jpg"
      alt="Cura Brochero"
      captions="/captions/cura-brochero.es.vtt"
      pistas={[{ titulo: 'Presentación', sub: 'Cura Brochero', duracion: '0:37', src: '/audio/brochero/presentacion.mp3' }]}
    />,
  )

  expect(html).toContain('autoPlay')
  expect(html).toContain('muted')
  expect(html).toContain('playsInline')
  expect(html).toContain('loop')
  expect(html).toContain('🔊 Escuchar')
  expect(html).toContain('default')
})
