import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

vi.mock('next/image', () => ({
  default: ({ alt, src, style }: { alt: string; src: string; style?: Record<string, string> }) => (
    <img alt={alt} src={src} style={style} />
  ),
}))

vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}))

import { HomeLanding } from './HomeLanding'

it('Empezar abre el catálogo y la foto queda dentro del marco', () => {
  const html = renderToStaticMarkup(
    <HomeLanding imagen="/posters/cura-brochero.jpg" alt="Cura Brochero" />,
  )

  expect(html).toContain('Empezar')
  expect(html).toContain('href="/galeria"')
  expect(html).toContain('data-frame="gold"')
  expect(html).toContain('object-fit:contain')
})
