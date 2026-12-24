'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { unggah } from '@/lib/unggah'
import Modal, { Tabel, Bar, Hapus, Aksi, input, utama, biasa } from '@/components/Modal'

export default function Tulisan({ opini, saya }) {
  const [data, setData] = useState([])
  const [edit, setEdit] = useState(null)
  const [buang, setBuang] = useState(null)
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
    const isi = { jenis, kategori: f.kategori || null, judul: f.judul, isi: f.isi, tanggal: f.tanggal || null, lokasi: f.lokasi || null }
    const gambar = await unggah(form.gambar.files[0])
    if (gambar) isi.gambar = gambar
    const t = supabase.from('tulisan')
    if (await jalankan(edit.id ? t.update(isi).eq('id', edit.id) : t.insert(isi))) { setEdit(null) }
  }

  return (
    <>
      <Bar><button className={utama} onClick={() => { setJenis(opini ? 'opini' : 'berita'); setEdit({}) }}>+ {opini ? 'Tulis Opini' : 'Tambah Kabar'}</button></Bar>
      {edit && (
      <Modal judul={edit.id ? 'Edit tulisan' : 'Tulisan baru'} tutup={() => setEdit(null)}>
      <form onSubmit={simpan} className="space-y-3">
        {!opini && (
          <select value={jenis} onChange={e => setJenis(e.target.value)} className={input}>
            <option value="berita">Berita</option>
            <option value="event">Event</option>
          </select>
        )}
        {jenis !== 'event' && (
          <select name="kategori" defaultValue={edit?.kategori || undefined} className={input}>
            {(opini ? ['keislaman', 'kebangsaan', 'organisasi', 'sosial'] : ['kegiatan', 'pengumuman']).map(k => <option key={k}>{k}</option>)}
          </select>
        )}
        <input name="judul" placeholder="Judul" required defaultValue={edit?.judul} className={input} />
        {jenis === 'event' && <>
          <input name="tanggal" type="date" required defaultValue={edit?.tanggal} className={input} />
          <input name="lokasi" placeholder="Lokasi" defaultValue={edit?.lokasi} className={input} />
        </>}
        <textarea name="isi" placeholder="Isi tulisan" required rows={6} defaultValue={edit?.isi} className={input} />
        <label className="block text-sm">Gambar (opsional, maks. 2 MB)<input name="gambar" type="file" accept="image/*" className={input} /></label>
        <button className={utama}>Simpan</button>
      </form>
      </Modal>
      )}
      <Tabel kepala={['Judul', 'Jenis', 'Penulis', 'Status', 'Aksi']}>
        {data.map(t => (
          <tr key={t.id}>
            <td className="font-semibold">{t.judul}</td><td>{t.kategori || t.jenis}</td><td>{t.penulis_nama}</td>
            <td><span className={`rounded-full px-2 py-1 text-xs ${t.status === 'disetujui' ? 'bg-emerald-500/15 text-emerald-400' : t.status === 'ditolak' ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'}`}>{t.status}</span></td>
            <td className="space-x-2 whitespace-nowrap">
              {bisaSetujui && t.status !== 'disetujui' && <button className={utama} onClick={() => jalankan(supabase.from('tulisan').update({ status: 'disetujui' }).eq('id', t.id))}>Setujui</button>}
              {bisaSetujui && t.status !== 'ditolak' && <button className={biasa} onClick={() => jalankan(supabase.from('tulisan').update({ status: 'ditolak' }).eq('id', t.id))}>Tolak</button>}
              <button className={biasa} onClick={() => { setJenis(t.jenis); setEdit(t) }}>Ubah</button>
              <button className={biasa} onClick={() => setBuang(t)}>Hapus</button>
            </td>
          </tr>
        ))}
      </Tabel>
      {buang && <Hapus apa={buang.judul} tutup={() => setBuang(null)} ya={async () => { await jalankan(supabase.from('tulisan').delete().eq('id', buang.id)); setBuang(null) }} />}
    </>
  )
}
