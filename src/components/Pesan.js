'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Pesan() {
  const [data, setData] = useState([])
  const muat = useCallback(async () => {
    const { data } = await supabase.from('pesan').select('*').order('dibuat', { ascending: false })
    setData(data || [])
  }, [])
  useEffect(() => { muat() }, [muat])

  if (!data.length) return <p className="text-white/60">Belum ada pesan.</p>
  return data.map(p => (
    <div key={p.id} className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="font-semibold">{p.subjek || 'Tanpa subjek'}</p>
      <p className="text-sm text-white/60">{p.nama} · {p.email} · {p.telepon} · {p.dibuat.slice(0, 10)}</p>
      <p className="whitespace-pre-line">{p.pesan}</p>
      <button className="rounded-lg border border-white/30 px-3 py-2" onClick={async () => { if (!confirm('Hapus pesan ini?')) return; await supabase.from('pesan').delete().eq('id', p.id); muat() }}>Hapus</button>
    </div>
  ))
}
