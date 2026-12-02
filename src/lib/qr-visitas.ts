export const ESTATUAS_QR = ['cura-brochero', 'san-lorenzo'] as const

const PATRON: Record<string, number[]> = {
  'cura-brochero': [4, 6, 3, 8, 5, 7, 9],
  'san-lorenzo': [2, 3, 5, 4, 6, 3, 8],
}

export type RegistroQr = Record<string, number>

export function diaIso(fecha: Date) {
  const copia = new Date(fecha)
  copia.setHours(0, 0, 0, 0)
  const mes = String(copia.getMonth() + 1).padStart(2, '0')
  const dia = String(copia.getDate()).padStart(2, '0')
  return `${copia.getFullYear()}-${mes}-${dia}`
}

export function claveQr(slug: string, fecha: Date) {
  return `${slug}|${diaIso(fecha)}`
}

export function muestraQr(hoy: Date): RegistroQr {
  const registro: RegistroQr = {}
  for (const [slug, numeros] of Object.entries(PATRON)) {
    numeros.forEach((cantidad, indice) => {
      const fecha = new Date(hoy)
      fecha.setDate(fecha.getDate() - (6 - indice))
      registro[claveQr(slug, fecha)] = cantidad
    })
  }
  return registro
}

export function sumarQr(registro: RegistroQr, slug: string, fecha: Date): RegistroQr {
  const clave = claveQr(slug, fecha)
  return { ...registro, [clave]: (registro[clave] ?? 0) + 1 }
}

export function fusionarQr(muestra: RegistroQr, local: RegistroQr): RegistroQr {
  const registro = { ...muestra }
  for (const [clave, cantidad] of Object.entries(local)) {
    registro[clave] = (registro[clave] ?? 0) + cantidad
  }
  return registro
}

export function serieQr(registro: RegistroQr, slug: string, hoy: Date) {
  return Array.from({ length: 7 }, (_, indice) => {
    const fecha = new Date(hoy)
    fecha.setDate(fecha.getDate() - (6 - indice))
    return {
      fecha: diaIso(fecha),
      etiqueta: String(fecha.getDate()),
      cantidad: registro[claveQr(slug, fecha)] ?? 0,
    }
  })
}

export function totalQr(registro: RegistroQr, slug: string) {
  return Object.entries(registro).reduce((suma, [clave, cantidad]) => (
    clave.startsWith(`${slug}|`) ? suma + cantidad : suma
  ), 0)
}
