import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}))

import { createClient } from '@/lib/supabase/server'
import { esLecturaDeMuestra, getAdminDashboardData, getTodasEstatuas } from '@/lib/supabase/queries'

function clienteColgado() {
  let resolver: (valor: unknown) => void = () => {}
  const pendiente = new Promise((resolve) => {
    resolver = resolve
  })
  const consulta = {
    select: () => consulta,
    eq: () => consulta,
    order: () => consulta,
    single: () => consulta,
    abortSignal(signal: AbortSignal) {
      const cerrar = () => resolver({ data: null, error: { message: 'abort' } })
      if (signal.aborted) cerrar()
      else signal.addEventListener('abort', cerrar, { once: true })
      return consulta
    },
    then: pendiente.then.bind(pendiente),
  }
  return { from: () => consulta }
}

describe('lectura de estatuas', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    delete process.env.NEXT_PUBLIC_SUPABASE_URL
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  })

  it('usa la muestra sin red cuando faltan las variables', async () => {
    const lista = await getTodasEstatuas()
    const panel = await getAdminDashboardData()

    expect(createClient).not.toHaveBeenCalled()
    expect(lista.map((estatua) => estatua.slug)).toEqual(['cura-brochero', 'san-lorenzo'])
    expect(esLecturaDeMuestra(lista)).toBe(true)
    expect(panel.esMuestra).toBe(true)
    expect(panel.estatuas).toHaveLength(2)
  })

  it('vuelve a la muestra si la lectura pasa de 1,5 s', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co'
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'clave-de-prueba'
    vi.mocked(createClient).mockResolvedValue(clienteColgado() as never)

    const inicio = Date.now()
    const lista = await getTodasEstatuas()
    const tardo = Date.now() - inicio

    expect(tardo).toBeGreaterThanOrEqual(1400)
    expect(tardo).toBeLessThan(2500)
    expect(esLecturaDeMuestra(lista)).toBe(true)
    expect(createClient).toHaveBeenCalledTimes(1)
  }, 4000)
})
