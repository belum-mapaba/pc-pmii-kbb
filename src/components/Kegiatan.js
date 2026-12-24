'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Modal, { Tabel, Bar, Hapus, Aksi, input, utama, biasa } from '@/components/Modal'

function useData(tabel, kolom) {
  const [data, setData] = useState([])
  const muat = useCallback(async () => {
    const { data } = await supabase.from(tabel).select(kolom)
    setData(data || [])
  }, [tabel, kolom])
  useEffect(() => { muat() }, [muat])
  const jalankan = async permintaan => {
    const { error } = await permintaan
    if (error) alert(error.message)
    muat()
    return !error
  }
  return [data, jalankan]
}

export function Kelas({ saya, di }) {
  const [data, jalankan] = useData('kelas', '*, peserta(user_id, nama)')
  const [edit, setEdit] = useState(null)
  const [buang, setBuang] = useState(null)
  const admin = saya.peran !== 'kader'

  async function simpan(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    f.tanggal = f.tanggal || null
    const t = supabase.from('kelas')
    if (await jalankan(edit.id ? t.update(f).eq('id', edit.id) : t.insert(f))) { setEdit(null) }
  }

  return (
    <>
      {admin && <Bar><button className={utama} onClick={() => setEdit({})}>+ Tambah Kelas</button></Bar>}
      {edit && (
        <Modal judul={edit.id ? 'Edit kelas' : 'Tambah kelas'} tutup={() => setEdit(null)}>
        <form onSubmit={simpan} className="space-y-3">
          <input name="judul" placeholder="Nama kelas" required defaultValue={edit?.judul} className={input} />
          <input name="tanggal" type="date" defaultValue={edit?.tanggal || ''} className={input} />
          <input name="lokasi" placeholder="Lokasi" defaultValue={edit?.lokasi || ''} className={input} />
          <textarea name="deskripsi" placeholder="Keterangan" defaultValue={edit?.deskripsi || ''} className={input} />
          <button className={utama}>Simpan</button>
        </form>
        </Modal>
      )}
      <Tabel kepala={['Kelas', 'Tanggal', 'Lokasi', 'Peserta', 'Aksi']}>
        {data.map(k => {
          const ikut = k.peserta.some(p => p.user_id === saya.id)
          const kelola = admin && di(k.unit_id)
          return (
            <tr key={k.id}>
              <td className="font-semibold">{k.judul}<small className="block font-normal text-white/50">{k.deskripsi}</small></td>
              <td>{k.tanggal || '-'}</td><td>{k.lokasi || '-'}</td>
              <td>{kelola ? <>{k.peserta.length}<small className="block text-white/50">{k.peserta.map(p => p.nama).join(', ')}</small></> : ikut ? 'Terdaftar' : '-'}</td>
              <td className="whitespace-nowrap">
                <button className={ikut ? biasa : utama} onClick={() => jalankan(ikut ? supabase.from('peserta').delete().eq('kelas_id', k.id).eq('user_id', saya.id) : supabase.from('peserta').insert({ kelas_id: k.id }))}>{ikut ? 'Batal ikut' : 'Gabung'}</button>
                {kelola && <Aksi ubah={() => setEdit(k)} hapus={() => setBuang(k)} />}
              </td>
            </tr>
          )
        })}
        {data.length === 0 && <tr><td colSpan={5} className="text-center text-white/50">Belum ada kelas</td></tr>}
      </Tabel>
      {buang && <Hapus apa={buang.judul} tutup={() => setBuang(null)} ya={async () => { await jalankan(supabase.from('kelas').delete().eq('id', buang.id)); setBuang(null) }} />}
    </>
  )
}

export function Sertifikat({ saya, akun }) {
  const [data, jalankan] = useData('sertifikat', '*')
  const [edit, setEdit] = useState(null)
  const [buang, setBuang] = useState(null)
  const [lihat, setLihat] = useState(null)
  const admin = saya.peran !== 'kader'

  async function simpan(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const t = supabase.from('sertifikat')
    if (await jalankan(edit.id ? t.update(f).eq('id', edit.id) : t.insert(f))) { setEdit(null) }
  }

  if (lihat) return (
    <>
      <div className="space-y-4 border-8 border-double border-[#f59e0b] bg-white p-8 text-center text-slate-900">
        <img src="/logo-pmii.png" alt="Logo PMII" className="mx-auto h-20" />
        <h2 className="text-3xl font-bold">SERTIFIKAT</h2>
        {lihat.nomor && <p>Nomor: {lihat.nomor}</p>}
        <p>Diberikan kepada</p>
        <p className="text-2xl font-bold">{lihat.nama}</p>
        <p>atas keikutsertaan dalam <b>{lihat.judul}</b></p>
        <p>{lihat.tanggal}</p>
        <p>Pergerakan Mahasiswa Islam Indonesia</p>
      </div>
      <div className="flex gap-2 print:hidden">
        <button className={utama} onClick={() => print()}>Ekspor PDF</button>
        <button className={biasa} onClick={() => setLihat(null)}>Kembali</button>
      </div>
    </>
  )

  return (
    <>
      {admin && <Bar><button className={utama} onClick={() => setEdit({})}>+ Terbitkan Sertifikat</button></Bar>}
      {edit && (
        <Modal judul={edit.id ? 'Edit sertifikat' : 'Terbitkan sertifikat'} tutup={() => setEdit(null)}>
        <form onSubmit={simpan} className="space-y-3">
          <select name="user_id" required defaultValue={edit?.user_id || ''} className={input}>
            <option value="">Pilih kader</option>
            {akun.filter(a => a.peran === 'kader' && a.status === 'disetujui').map(a => <option key={a.id} value={a.id}>{a.nama || a.email}</option>)}
          </select>
          <input name="judul" placeholder="Nama kegiatan" required defaultValue={edit?.judul} className={input} />
          <input name="nomor" placeholder="Nomor sertifikat" defaultValue={edit?.nomor || ''} className={input} />
          <input name="tanggal" type="date" required defaultValue={edit?.tanggal} className={input} />
          <button className={utama}>Simpan</button>
        </form>
        </Modal>
      )}
      <Tabel kepala={['Kegiatan', 'Nama kader', 'Nomor', 'Tanggal', 'Aksi']}>
        {data.map(x => (
          <tr key={x.id}>
            <td className="font-semibold">{x.judul}</td><td>{x.nama}</td><td>{x.nomor || '-'}</td><td>{x.tanggal}</td>
            <td className="whitespace-nowrap">
              <button className={utama} onClick={() => setLihat(x)}>Lihat</button>
              {admin && x.user_id !== saya.id && <Aksi ubah={() => setEdit(x)} hapus={() => setBuang(x)} />}
            </td>
          </tr>
        ))}
        {data.length === 0 && <tr><td colSpan={5} className="text-center text-white/50">Belum ada sertifikat</td></tr>}
      </Tabel>
      {buang && <Hapus apa={`${buang.judul} (${buang.nama})`} tutup={() => setBuang(null)} ya={async () => { await jalankan(supabase.from('sertifikat').delete().eq('id', buang.id)); setBuang(null) }} />}
    </>
  )
}
