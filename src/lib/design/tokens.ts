// Sistema visual canónico del museo vivo.
// Un solo lugar para que Bauti cambie color, tipo y ritmo.
// Los mismos valores viven como variables CSS en src/app/globals.css.

export const tokens = {
  color: {
    paper: '#F5EDD8',
    paperDeep: '#EDE0C4',
    paperCard: '#E8D9B8',
    paperRaised: '#FAF4E2',
    rojo: '#8B2020',
    rojoDark: '#6B1818',
    ink: '#1C1008',
    inkSoft: '#3D2A14',
    brown: '#6B4C2A',
    brownSoft: '#8C6B42',
    border: '#C4A882',
    frame: '#6B4C2A',
  },
  font: {
    display: 'Cormorant Garamond',
    body: 'Inter',
  },
  radius: '0',
  space: {
    page: '20px',
    section: '56px',
  },
} as const

export type Tokens = typeof tokens
