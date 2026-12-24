'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { unggah } from '@/lib/unggah'

const input = 'w-full rounded-lg bg-white px-3 py-2 text-slate-900'
const utama = 'rounded-lg bg-[#f59e0b] px-4 py-2 font-semibold text-[#0f172a]'
const biasa = 'rounded-lg border border-white/30 px-3 py-2'
const kartu = 'rounded-2xl border border-white/10 bg-white/5 p-4'

export default function Tulisan({ opini, saya }) {
  const [data, setData] = useState([])
  const [edit, setEdit] = useState(null)
  const [jenis, setJenis] = useState(opini ? 'opini' : 'berita')
  const bisaSetujui = ['superadmin', 'pb', 'pkc', 'pc'].includes(saya.peran)

  const muat = useCallback(async () => {
    let q = supabase.from('tulisan').select('*').in('jenis', opini ? ['opini'] : ['berita', 'event']).order('dibuat', { ascending: false })
    // selain penyetuju, hanya tulisan sendiri yang dikelola
    if (!bisaSetujui) q = q.eq('penulis_id', saya.id)
    const { data } = await q
    setData(data || [])
  }, [opini, saya.id, bisaSetujui])
  useEffect(() => { muat() }, [muat])

  async function jalankan(permintaan) {
    const { error } = await permintaan
    if (error) alert(error.message)
    muat()
    return !error
  }

  async function simpan(e) {
    e.preventDefault()
    const form = e.target
    const f = Object.fromEntries(new FormData(form))
    const isi = { jenis, judul: f.judul, isi: f.isi, tanggal: f.tanggal || null, lokasi: f.lokasi || null }
    const gambar = await unggah(form.gambar.files[0])
    if (gambar) isi.gambar = gambar
    const t = supabase.from('tulisan')
    if (await jalankan(edit ? t.update(isi).eq('id', edit.id) : t.insert(isi))) { setEdit(null); form.reset() }
  }

  return (
    <>
      <form key={edit?.id || 'baru'} onSubmit={simpan} className={`${kartu} space-y-2`}>
        {!opini && (
          <select value={jenis} onChange={e => setJenis(e.target.value)} className={input}>
            <option value="berita">Berita</option>
            <option value="event">Event</option>
          </select>
        )}
        <input name="judul" placeholder="Judul" required defaultValue={edit?.judul} className={input} />
        {jenis === 'event' && <>
          <input name="tanggal" type="date" required defaultValue={edit?.tanggal} className={input} />
          <input name="lokasi" placeholder="Lokasi" defaultValue={edit?.lokasi} className={input} />
        </>}
        <textarea name="isi" placeholder="Isi tulisan" required rows={6} defaultValue={edit?.isi} className={input} />
        <label className="block text-sm">Gambar (opsional, maks. 2 MB)<input name="gambar" type="file" accept="image/*" className={input} /></label>
        <button className={utama}>{edit ? 'Simpan perubahan' : 'Kirim'}</button>
        {edit && <button type="button" className={`${biasa} ml-2`} onClick={() => setEdit(null)}>Batal</button>}
      </form>
      {data.map(t => (
        <div key={t.id} className={`${kartu} flex flex-wrap items-center gap-2`}>
          <span className="flex-1">{t.judul}<small className="block text-white/60">{t.jenis} · {t.penulis_nama} · {t.status}</small></span>
          {bisaSetujui && t.status !== 'disetujui' && <button className={utama} onClick={() => jalankan(supabase.from('tulisan').update({ status: 'disetujui' }).eq('id', t.id))}>Setujui</button>}
          {bisaSetujui && t.status !== 'ditolak' && <button className={biasa} onClick={() => jalankan(supabase.from('tulisan').update({ status: 'ditolak' }).eq('id', t.id))}>Tolak</button>}
          <button className={biasa} onClick={() => { setJenis(t.jenis); setEdit(t) }}>Ubah</button>
          <button className={biasa} onClick={() => confirm('Hapus tulisan ini?') && jalankan(supabase.from('tulisan').delete().eq('id', t.id))}>Hapus</button>
        </div>
      ))}
    </>
  )
}
