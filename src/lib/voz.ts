export function nivelDeVoz(datos: Uint8Array) {
  if (!datos.length) return 0
  let suma = 0
  for (const muestra of datos) {
    const valor = (muestra - 128) / 128
    suma += valor * valor
  }
  return Math.min(1, Math.sqrt(suma / datos.length) * 4)
}

export function escalaPorVoz(nivel: number, reducido: boolean) {
  if (reducido) return 1
  return 1 + nivel * 0.045
}
