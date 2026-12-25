'use client'
import { useCallback, useEffect, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { unggah } from '@/lib/unggah'
import Modal, { Tabel, Bar, Hapus, Aksi, input, utama } from '@/components/Modal'

export default function Unggulan() {
  const [data, setData] = useState([])
  const [edit, setEdit] = useState(null)
  const [buang, setBuang] = useState(null)
  const muat = useCallback(async () => {
    const { data } = await supabase.from('unggulan').select('*').order('urutan')
    setData(data || [])
  }, [])
  useEffect(() => { muat() }, [muat])
  const cek = ({ error }) => { if (error) alert(error.message) }

  async function simpan(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const gambar = await unggah(f.get('gambar'))
    if (!gambar && !edit.id) return alert('Pilih gambar')
    const isi = { judul: f.get('judul'), teks: f.get('teks'), tautan: f.get('tautan'), ...(gambar && { gambar_url: gambar }) }
    const t = supabase.from('unggulan')
    cek(await (edit.id ? t.update(isi).eq('id', edit.id) : t.insert({ ...isi, urutan: data.length + 1 })))
    setEdit(null); muat()
  }

  async function geser(i, arah) {
    const baru = [...data]
    ;[baru[i], baru[i + arah]] = [baru[i + arah], baru[i]]
    for (const [n, x] of baru.entries()) cek(await supabase.from('unggulan').update({ urutan: n + 1 }).eq('id', x.id))
    muat()
  }

  return (
    <>
      <Bar><button className={utama} onClick={() => setEdit({})}>+ Tambah Gambar</button></Bar>
      <Tabel kepala={['Urutan', 'Gambar', 'Judul', 'Aksi']}>
        {data.map((x, i) => (
          <tr key={x.id}>
            <td className="whitespace-nowrap">
              <button aria-label="Naikkan" disabled={i === 0} className="p-2 disabled:opacity-20" onClick={() => geser(i, -1)}><ArrowUp className="h-4 w-4" /></button>
              <button aria-label="Turunkan" disabled={i === data.length - 1} className="p-2 disabled:opacity-20" onClick={() => geser(i, 1)}><ArrowDown className="h-4 w-4" /></button>
            </td>
            <td><img src={x.gambar_url} alt="" className="h-14 w-24 rounded-lg object-cover" /></td>
            <td className="font-semibold">{x.judul}</td>
            <td><Aksi ubah={() => setEdit(x)} hapus={() => setBuang(x)} /></td>
          </tr>
        ))}
        {data.length === 0 && <tr><td colSpan={4} className="text-center">Belum ada gambar</td></tr>}
      </Tabel>
      {edit && (
        <Modal judul="Gambar unggulan" tutup={() => setEdit(null)}>
          <form onSubmit={simpan} className="space-y-3">
            <input name="judul" required placeholder="Judul" defaultValue={edit.judul} className={input} />
            <input name="teks" placeholder="Keterangan singkat" defaultValue={edit.teks || ''} className={input} />
            <input name="tautan" placeholder="Tautan tombol, mis. /kabar" defaultValue={edit.tautan || ''} className={input} />
            <input name="gambar" type="file" accept="image/*" className={input} />
            <p className="text-xs">Gambar mendatar (mis. 1600 × 700), maksimal 2 MB.</p>
            <button className={utama}>Simpan</button>
          </form>
        </Modal>
      )}
      {buang && <Hapus apa={buang.judul} tutup={() => setBuang(null)} ya={async () => { cek(await supabase.from('unggulan').delete().eq('id', buang.id)); setBuang(null); muat() }} />}
    </>
  )
}
