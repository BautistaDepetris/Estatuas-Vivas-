export interface ArchivoItem {
  id: string
  titulo: string
  tituloEn: string
  descripcion: string
  descripcionEn: string
  categoria: string
  url: string
}

export const ARCHIVO: ArchivoItem[] = [
  {
    id: 'papel',
    titulo: 'Papel de archivo',
    tituloEn: 'Archive paper',
    descripcion: 'La textura del documento, como referencia del archivo histórico.',
    descripcionEn: 'The texture of a document, a reference for the historical archive.',
    categoria: 'Archivo',
    url: '/archivo/papel.webp',
  },
  {
    id: 'colonial',
    titulo: 'Arquitectura colonial',
    tituloEn: 'Colonial architecture',
    descripcion: 'Una fachada colonial de referencia, no una foto del pueblo.',
    descripcionEn: 'A colonial facade used as a reference, not a photo of the town.',
    categoria: 'Patrimonio',
    url: '/archivo/colonial.webp',
  },
  {
    id: 'velas',
    titulo: 'Luz de velas',
    tituloEn: 'Candlelight',
    descripcion: 'Velas de devoción, imagen de referencia para el archivo.',
    descripcionEn: 'Votive candles, a reference image for the archive.',
    categoria: 'Devoción',
    url: '/archivo/velas.webp',
  },
  {
    id: 'adobe',
    titulo: 'Casa de adobe',
    tituloEn: 'Adobe house',
    descripcion: 'Arquitectura sencilla de referencia para la memoria del pueblo.',
    descripcionEn: 'A simple adobe house used as a reference for local memory.',
    categoria: 'Patrimonio',
    url: '/archivo/adobe.webp',
  },
  {
    id: 'muro',
    titulo: 'Muro de piedra',
    tituloEn: 'Stone wall',
    descripcion: 'Piedra antigua, referencia visual del archivo.',
    descripcionEn: 'Old stone, a visual reference for the archive.',
    categoria: 'Historia',
    url: '/archivo/muro.webp',
  },
]
