import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface RouteProps {
  params: Promise<{ slug: string }>
}

export async function POST(_request: Request, { params }: RouteProps) {
  const { slug } = await params
  const supabase = await createClient()

  if (!supabase) {
    return NextResponse.json({ ok: true, mock: true })
  }

  let data: { id: string; visitas: number | null } | null = null
  let selectError: { message?: string } | null = null

  try {
    const lectura = await supabase
      .from('estatuas')
      .select('id, visitas')
      .eq('slug', slug)
      .abortSignal(AbortSignal.timeout(1500))
      .single()
    data = lectura.data
    selectError = lectura.error
  } catch {
    return NextResponse.json({ ok: true, mock: true })
  }

  if (selectError || !data) {
    return NextResponse.json({ error: 'No se encontró la estatua.' }, { status: 404 })
  }

  const { error: updateError } = await supabase
    .from('estatuas')
    .update({ visitas: (data.visitas ?? 0) + 1 })
    .eq('id', data.id)
    .abortSignal(AbortSignal.timeout(1500))

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
