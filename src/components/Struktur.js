'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { unggah } from '@/lib/unggah'
import Modal, { Tabel, Bar, Hapus, Aksi, input, utama, biasa } from '@/components/Modal'

export default function Struktur() {
  const [data, setData] = useState([])
  const [edit, setEdit] = useState(null)
  const [buang, setBuang] = useState(null)
  const muat = useCallback(async () => {
    const { data } = await supabase.from('struktur').select('*').order('urutan')
    setData(data || [])
  }, [])
  useEffect(() => { muat() }, [muat])

  async function simpan(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const foto = await unggah(f.get('foto'))
    const isi = {
      nama: f.get('nama'), jabatan: f.get('jabatan'), urutan: Number(f.get('urutan')) || 1,
      periode_mulai: f.get('mulai') || null, periode_selesai: f.get('selesai') || null,
      ...(foto && { foto_url: foto }),
    }
    const t = supabase.from('struktur')
    const { error } = await (edit.id ? t.update(isi).eq('id', edit.id) : t.insert(isi))
    if (error) return alert(error.message)
    setEdit(null); muat()
  }

  return (
    <>
      <Bar><button className={utama} onClick={() => setEdit({})}>+ Tambah Pengurus</button></Bar>
      {edit && (
      <Modal judul={edit.id ? 'Edit pengurus' : 'Tambah pengurus'} tutup={() => setEdit(null)}>
      <form onSubmit={simpan} className="space-y-3">
        <input name="nama" placeholder="Nama" required defaultValue={edit?.nama} className={input} />
        <input name="jabatan" placeholder="Jabatan (mis. Ketua Umum)" required defaultValue={edit?.jabatan} className={input} />
        <input name="urutan" type="number" min="1" placeholder="Urutan tampil" defaultValue={edit?.urutan} className={input} />
        <label className="block text-sm">Awal periode<input name="mulai" type="date" defaultValue={edit?.periode_mulai || ''} className={input} /></label>
        <label className="block text-sm">Akhir periode<input name="selesai" type="date" defaultValue={edit?.periode_selesai || ''} className={input} /></label>
        <label className="block text-sm">Foto<input name="foto" type="file" accept="image/*" className={input} /></label>
        <button className={utama}>Simpan</button>
      </form>
      </Modal>
      )}
      <Tabel kepala={['Urutan', 'Nama', 'Jabatan', 'Aksi']}>
        {data.map(x => (
          <tr key={x.id}><td>{x.urutan}</td><td className="font-semibold">{x.nama}</td><td>{x.jabatan}</td><td><Aksi ubah={() => setEdit(x)} hapus={() => setBuang(x)} /></td></tr>
        ))}
        {data.length === 0 && <tr><td colSpan={4} className="text-center text-white/50">Belum ada data</td></tr>}
      </Tabel>
      {buang && <Hapus apa={buang.nama} tutup={() => setBuang(null)} ya={async () => { const { error } = await supabase.from('struktur').delete().eq('id', buang.id); if (error) alert(error.message); setBuang(null); muat() }} />}
    </>
  )
}
