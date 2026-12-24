'use client'
import { useCallback, useEffect, useState } from 'react'
import { Download, FileText, Pencil, Plus, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import Modal, { Tabel, input, utama, biasa } from '@/components/Modal'

export default function Unit({ tingkat, daftar, induk, nama, muat }) {
  const [info, setInfo] = useState({})
  const [form, setForm] = useState(null)
  const [hapus, setHapus] = useState(null)
  const lembaga = tingkat === 'PK' ? 'Kampus' : tingkat === 'PR' ? 'Fakultas' : 'Wilayah'

  const muatInfo = useCallback(async () => {
    const { data } = await supabase.from('unit_info').select('*')
    setInfo(Object.fromEntries((data || []).map(i => [i.unit_id, i])))
  }, [])
  useEffect(() => { muatInfo() }, [muatInfo])

  async function simpan(e) {
    e.preventDefault()
    const { nama: n, induk: i, aktif, ...isi } = Object.fromEntries(new FormData(e.target))
    let id = form.id
    const hasil = id
      ? await supabase.from('unit').update({ nama: n }).eq('id', id)
      : await supabase.from('unit').insert({ tingkat, nama: n, induk_id: i || null }).select('id').single()
    if (hasil.error) return alert(hasil.error.message)
    id = id || hasil.data.id
    const { error } = await supabase.from('unit_info').upsert({ unit_id: id, ...isi, aktif: aktif === 'ya' })
    if (error) alert(error.message)
    setForm(null); muat(); muatInfo()
  }

  async function buang() {
    const { error } = await supabase.from('unit').delete().eq('id', hapus.id)
    if (error) alert('Tidak bisa dihapus. Pindahkan dulu anggota atau unit di bawahnya.')
    setHapus(null); muat()
  }

  function ekspor() {
    const baris = [['Nama', lembaga, 'Induk', 'Ketua', 'Telepon', 'Email'], ...daftar.map(u => { const i = info[u.id] || {}; return [u.nama, i.lembaga, nama(u.induk_id), i.ketua, i.telepon, i.email] })]
    // tanda petik di depan mencegah Excel menjalankan isian sebagai rumus
    const csv = baris.map(r => r.map(x => `"${String(x || '').replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }))
    a.download = `data-${tingkat}.csv`
    a.click()
  }

  const isian = (k, label) => <label className="block text-xs text-white/60">{label}<input name={k} defaultValue={info[form.id]?.[k] || ''} className={input} /></label>

  return (
    <>
      <div className="flex flex-wrap justify-end gap-2 print:hidden">
        <button className={`${biasa} flex items-center gap-2`} onClick={() => print()}><FileText className="h-4 w-4" />Export PDF</button>
        <button className={`${biasa} flex items-center gap-2`} onClick={ekspor}><Download className="h-4 w-4" />Export CSV</button>
        <button className={`${utama} flex items-center gap-2`} onClick={() => setForm({})}><Plus className="h-4 w-4" />Tambah {tingkat}</button>
      </div>
      <Tabel kepala={['Nama', lembaga, 'Induk', 'Ketua', 'Status', 'Aksi']}>
        {daftar.map(u => (
          <tr key={u.id}>
            <td className="font-semibold">{u.nama}</td>
            <td>{info[u.id]?.lembaga || '-'}</td>
            <td>{nama(u.induk_id)}</td>
            <td>{info[u.id]?.ketua || '-'}</td>
            <td><span className={`rounded-full px-2 py-1 text-xs ${info[u.id]?.aktif === false ? 'bg-red-500/15 text-red-400' : 'bg-emerald-500/15 text-emerald-400'}`}>{info[u.id]?.aktif === false ? 'Tidak aktif' : 'Aktif'}</span></td>
            <td className="whitespace-nowrap">
              <button aria-label="Ubah" className="p-2" onClick={() => setForm(u)}><Pencil className="h-4 w-4" /></button>
              <button aria-label="Hapus" className="p-2 text-red-400" onClick={() => setHapus(u)}><Trash2 className="h-4 w-4" /></button>
            </td>
          </tr>
        ))}
        {daftar.length === 0 && <tr><td colSpan={6} className="text-center text-white/50">Belum ada data</td></tr>}
      </Tabel>
      {form && (
        <Modal judul={`${form.id ? 'Edit' : 'Tambah'} ${tingkat}`} tutup={() => setForm(null)}>
          <form onSubmit={simpan} className="grid gap-3">
            <label className="block text-xs text-white/60">Nama<input name="nama" required defaultValue={form.nama} className={input} /></label>
            {!form.id && tingkat !== 'PB' && <select name="induk" required className={input}><option value="">Pilih induk</option>{induk.map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}</select>}
            {isian('lembaga', lembaga)}
            {isian('alamat', 'Alamat')}
            {isian('ketua', 'Ketua')}
            {isian('telepon', 'Telepon')}
            {isian('email', 'Email')}
            <select name="aktif" defaultValue={info[form.id]?.aktif === false ? 'tidak' : 'ya'} className={input}><option value="ya">Aktif</option><option value="tidak">Tidak aktif</option></select>
            <button className={utama}>Simpan</button>
          </form>
        </Modal>
      )}
      {hapus && (
        <Modal judul="Hapus data" tutup={() => setHapus(null)}>
          <p className="mb-4 text-sm">Yakin ingin menghapus <b className="text-[#f59e0b]">{hapus.nama}</b>? Tidak bisa dibatalkan.</p>
          <div className="flex justify-end gap-2"><button className={biasa} onClick={() => setHapus(null)}>Batal</button><button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold" onClick={buang}>Hapus</button></div>
        </Modal>
      )}
    </>
  )
}
