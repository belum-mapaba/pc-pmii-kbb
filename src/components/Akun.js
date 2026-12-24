'use client'
import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import Modal, { Tabel, input, utama } from '@/components/Modal'

export default function Akun({ akun, unit, nama, muat }) {
  const [a, setA] = useState(null)

  async function simpan(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const { error } = await supabase.rpc('atur_akun', { p_id: a.id, p_peran: f.peran, p_status: f.status, p_unit: f.unit || null })
    if (error) return alert(error.message)
    setA(null); muat()
  }

  return (
    <>
      <Tabel kepala={['Nama', 'Email', 'Peran', 'Unit', 'Status', 'Aksi']}>
        {akun.map(x => (
          <tr key={x.id}>
            <td className="font-semibold">{x.nama || '-'}</td><td>{x.email}</td><td className="uppercase text-[#f59e0b]">{x.peran}</td><td>{nama(x.unit_id)}</td><td>{x.status}</td>
            <td><button aria-label="Ubah" className="p-2" onClick={() => setA(x)}><Pencil className="h-4 w-4" /></button></td>
          </tr>
        ))}
      </Tabel>
      {a && (
        <Modal judul={`Atur akun ${a.nama || a.email}`} tutup={() => setA(null)}>
          <form onSubmit={simpan} className="grid gap-3">
            <select name="peran" defaultValue={a.peran} className={input}>{['superadmin', 'pb', 'pkc', 'pc', 'pk', 'pr', 'kader'].map(x => <option key={x}>{x}</option>)}</select>
            <select name="status" defaultValue={a.status} className={input}>{['baru', 'menunggu', 'disetujui', 'ditolak'].map(x => <option key={x}>{x}</option>)}</select>
            <select name="unit" defaultValue={a.unit_id || ''} className={input}><option value="">Tanpa unit</option>{unit.map(u => <option key={u.id} value={u.id}>{u.tingkat}: {u.nama}</option>)}</select>
            <button className={utama}>Simpan</button>
          </form>
        </Modal>
      )}
    </>
  )
}
