import { supabase } from '@/lib/supabase'
export const dynamic = 'force-dynamic'
export async function GET() {
  const { data } = await supabase.from('struktur').select('*').order('urutan')
  return Response.json({ data: data || [] })
}
