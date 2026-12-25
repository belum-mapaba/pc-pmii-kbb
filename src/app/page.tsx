'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CalendarDays, GraduationCap, Images, Newspaper, PenLine, Users } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Kepala, Kaki } from '@/components/Kepala'

const judul = 'font-serif text-3xl font-bold text-[#0f1f4d]'

export default function Page() {
  const [slide, setSlide] = useState<any[]>([])
  const [tulisan, setTulisan] = useState<any[]>([])
  const [i, setI] = useState(0)

  useEffect(() => {
    supabase.from('unggulan').select('*').order('urutan').then(({ data }) => setSlide(data || []))
    supabase.from('tulisan').select('*').eq('status', 'disetujui').order('dibuat', { ascending: false }).limit(6).then(({ data }) => setTulisan(data || []))
  }, [])
  useEffect(() => {
    if (slide.length < 2) return
    const t = setTimeout(() => setI((i + 1) % slide.length), 6000)
    return () => clearTimeout(t)
  }, [i, slide.length])

  const s = slide[i] || { judul: 'Bergerak Bersama PMII', teks: 'Membentuk pribadi muslim Indonesia yang bertakwa, berbudi luhur, berilmu, cakap, dan bertanggung jawab.' }
  const geser = (n: number) => setI((i + n + slide.length) % slide.length)
  // hanya tautan dalam situs atau https yang dipakai
  const tautan = /^(\/|https:\/\/)/.test(s.tautan || '') ? s.tautan : '/daftar'

  return (
    <main className="min-h-screen bg-[#f8f9fd] text-slate-800">
      <Kepala />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-6">
        <section className="relative flex min-h-[420px] items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1f4d] to-[#1e40af] bg-cover bg-center p-8 text-white md:p-14" style={s.gambar_url ? { backgroundImage: `linear-gradient(90deg, rgba(15,31,77,.9), rgba(15,31,77,.25)), url("${s.gambar_url}")` } : undefined}>
          <div className="max-w-xl">
            <span className="rounded-full border border-white/40 px-3 py-1 text-xs">PC PMII Kabupaten Bandung Barat</span>
            <h1 className="mt-4 font-serif text-4xl font-bold md:text-6xl">{s.judul}</h1>
            <p className="mt-4 text-white/85">{s.teks}</p>
            <Link href={tautan} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-6 py-3 font-semibold text-[#0f172a]">Selengkapnya <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {slide.length > 1 && (
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button aria-label="Sebelumnya" onClick={() => geser(-1)} className="rounded-full border border-white/50 p-2"><ArrowLeft className="h-4 w-4" /></button>
              <button aria-label="Berikutnya" onClick={() => geser(1)} className="rounded-full border border-white/50 p-2"><ArrowRight className="h-4 w-4" /></button>
            </div>
          )}
        </section>

        <section>
          <p className="text-sm text-[#b45309]">— Jelajahi</p><h2 className={judul}>Menu Utama</h2>
          <div className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-6">
            {([['Berita', '/kabar', Newspaper], ['Event', '/kabar', CalendarDays], ['Opini', '/opini', PenLine], ['Struktur', '/tentang', Users], ['Galeri', '/tentang', Images], ['Kaderisasi', '/daftar', GraduationCap]] as const).map(([t, h, I]) => (
              <Link key={t} href={h} className="text-center text-sm font-medium"><span className="mb-2 flex aspect-square items-center justify-center rounded-2xl bg-[#e8edfb] text-[#1e3a8a] transition hover:-translate-y-1 hover:bg-[#fef3c7]"><I className="h-9 w-9" /></span>{t}</Link>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between"><div><p className="text-sm text-[#b45309]">— Terbaru</p><h2 className={judul}>Kabar dan Opini</h2></div><Link href="/kabar" className="flex items-center gap-1 text-sm font-semibold text-[#b45309]">Lihat semua <ArrowRight className="h-4 w-4" /></Link></div>
          {tulisan.length === 0 && <p className="mt-4 text-slate-500">Belum ada tulisan.</p>}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {tulisan.map(t => (
              <Link key={t.id} href={`/baca/${t.id}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
                {t.gambar ? <img src={t.gambar} alt="" className="h-44 w-full object-cover" /> : <div className="h-44 bg-gradient-to-br from-[#e8edfb] to-[#fef3c7]" />}
                <div className="p-4"><p className="text-xs text-slate-500">{t.dibuat.slice(0, 10)} · {t.kategori || t.jenis}</p><h3 className="mt-1 font-serif text-lg font-bold">{t.judul}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-600">{t.isi}</p></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#0f1f4d] p-8 text-white md:p-12">
          <h2 className="font-serif text-3xl font-bold">Jadilah <span className="text-[#f59e0b]">Kader PMII</span></h2>
          <p className="mt-2 max-w-md text-blue-100">Daftarkan diri, pilih komisariat Anda, dan ikuti kelas kaderisasi.</p>
          <Link href="/daftar" className="mt-5 inline-block rounded-full bg-[#f59e0b] px-6 py-3 font-semibold text-[#0f172a]">Daftar sekarang</Link>
        </section>
      </div>
      <Kaki />
    </main>
  )
}
