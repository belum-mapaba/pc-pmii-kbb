'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { unggah } from '@/lib/unggah'

const input = 'w-full rounded-lg bg-white px-3 py-2 text-slate-900'
const utama = 'rounded-lg bg-[#f59e0b] px-4 py-2 font-semibold text-[#0f172a]'
const biasa = 'rounded-lg border border-white/30 px-3 py-2'
const kartu = 'rounded-2xl border border-white/10 bg-white/5 p-4'

export default function Struktur() {
  const [data, setData] = useState([])
  const [edit, setEdit] = useState(null)
  const muat = useCallback(async () => {
    const { data } = await supabase.from('struktur').select('*').order('urutan')
    setData(data || [])
  }, [])
  useEffect(() => { muat() }, [muat])

  async function simpan(e) {
    e.preventDefault()
    const form = e.target
    const f = new FormData(form)
    const foto = await unggah(f.get('foto'))
    const isi = {
      nama: f.get('nama'), jabatan: f.get('jabatan'), urutan: Number(f.get('urutan')) || 1,
      periode_mulai: f.get('mulai') || null, periode_selesai: f.get('selesai') || null,
      ...(foto && { foto_url: foto }),
    }
    const t = supabase.from('struktur')
    const { error } = await (edit ? t.update(isi).eq('id', edit.id) : t.insert(isi))
    if (error) return alert(error.message)
    setEdit(null); form.reset(); muat()
  }

  return (
    <>
      <form key={edit?.id || 'baru'} onSubmit={simpan} className={`${kartu} space-y-2`}>
        <input name="nama" placeholder="Nama" required defaultValue={edit?.nama} className={input} />
        <input name="jabatan" placeholder="Jabatan (mis. Ketua Umum)" required defaultValue={edit?.jabatan} className={input} />
        <input name="urutan" type="number" min="1" placeholder="Urutan tampil" defaultValue={edit?.urutan} className={input} />
        <label className="block text-sm">Awal periode<input name="mulai" type="date" defaultValue={edit?.periode_mulai || ''} className={input} /></label>
        <label className="block text-sm">Akhir periode<input name="selesai" type="date" defaultValue={edit?.periode_selesai || ''} className={input} /></label>
        <label className="block text-sm">Foto<input name="foto" type="file" accept="image/*" className={input} /></label>
        <button className={utama}>{edit ? 'Simpan' : 'Tambah'}</button>
        {edit && <button type="button" className={`${biasa} ml-2`} onClick={() => setEdit(null)}>Batal</button>}
      </form>
      {data.map(s => (
        <div key={s.id} className={`${kartu} flex flex-wrap items-center gap-2`}>
          <span className="flex-1">{s.nama}<small className="block text-white/60">{s.jabatan}</small></span>
          <button className={biasa} onClick={() => setEdit(s)}>Ubah</button>
          <button className={biasa} onClick={async () => { if (!confirm(`Hapus ${s.nama}?`)) return; await supabase.from('struktur').delete().eq('id', s.id); muat() }}>Hapus</button>
        </div>
      ))}
    </>
  )
}
