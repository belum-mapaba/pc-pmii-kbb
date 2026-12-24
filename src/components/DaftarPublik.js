'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export default function DaftarPublik({ judul, jenis, id }) {
  const [data, setData] = useState(null)
  useEffect(() => {
    let q = supabase.from('tulisan').select('*').eq('status', 'disetujui').order('dibuat', { ascending: false })
    q = id ? q.eq('id', id) : q.in('jenis', jenis.split(','))
    q.then(({ data }) => setData(data || []))
  }, [id, jenis])

  return (
    <main className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />
      <section className="mx-auto max-w-3xl space-y-4 px-4 pt-32 pb-24">
        {judul && <h1 className="text-3xl font-bold">{judul}</h1>}
        {data?.length === 0 && <p className="text-white/60">Belum ada tulisan.</p>}
        {data?.map(t => (
          <article key={t.id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            {t.gambar && <img src={t.gambar} alt="" className="mb-3 w-full rounded-xl" />}
            <h2 className="text-xl font-semibold">{id ? t.judul : <Link href={`/baca/${t.id}`}>{t.judul}</Link>}</h2>
            <p className="text-sm text-[#f59e0b]">{t.penulis_nama} · {t.tanggal ? `${t.tanggal} · ${t.lokasi || ''}` : t.dibuat.slice(0, 10)}</p>
            <p className={`mt-2 whitespace-pre-line text-white/80 ${id ? '' : 'line-clamp-3'}`}>{t.isi}</p>
          </article>
        ))}
      </section>
      <Footer />
    </main>
  )
}
