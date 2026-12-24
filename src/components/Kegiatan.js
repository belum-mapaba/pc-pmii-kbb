'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const input = 'w-full rounded-lg bg-white px-3 py-2 text-slate-900'
const utama = 'rounded-lg bg-[#f59e0b] px-4 py-2 font-semibold text-[#0f172a]'
const biasa = 'rounded-lg border border-white/30 px-3 py-2'
const kartu = 'rounded-2xl border border-white/10 bg-white/5 p-4'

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
  const admin = saya.peran !== 'kader'

  async function simpan(e) {
    e.preventDefault()
    const form = e.target
    const f = Object.fromEntries(new FormData(form))
    f.tanggal = f.tanggal || null
    const t = supabase.from('kelas')
    if (await jalankan(edit ? t.update(f).eq('id', edit.id) : t.insert(f))) { setEdit(null); form.reset() }
  }

  return (
    <>
      {admin && (
        <form key={edit?.id || 'baru'} onSubmit={simpan} className={`${kartu} space-y-2`}>
          <input name="judul" placeholder="Nama kelas" required defaultValue={edit?.judul} className={input} />
          <input name="tanggal" type="date" defaultValue={edit?.tanggal || ''} className={input} />
          <input name="lokasi" placeholder="Lokasi" defaultValue={edit?.lokasi || ''} className={input} />
          <textarea name="deskripsi" placeholder="Keterangan" defaultValue={edit?.deskripsi || ''} className={input} />
          <button className={utama}>{edit ? 'Simpan' : 'Tambah kelas'}</button>
          {edit && <button type="button" className={`${biasa} ml-2`} onClick={() => setEdit(null)}>Batal</button>}
        </form>
      )}
      {data.length === 0 && <p className="text-white/60">Belum ada kelas.</p>}
      {data.map(k => {
        const ikut = k.peserta.some(p => p.user_id === saya.id)
        const kelola = admin && di(k.unit_id)
        return (
          <div key={k.id} className={`${kartu} space-y-2`}>
            <p className="font-semibold">{k.judul}</p>
            <p className="text-sm text-white/60">{k.tanggal} {k.lokasi}</p>
            <p className="text-sm">{k.deskripsi}</p>
            {kelola && <p className="text-sm text-white/60">Peserta ({k.peserta.length}): {k.peserta.map(p => p.nama).join(', ')}</p>}
            <div className="flex flex-wrap gap-2">
              <button className={ikut ? biasa : utama} onClick={() => jalankan(ikut ? supabase.from('peserta').delete().eq('kelas_id', k.id).eq('user_id', saya.id) : supabase.from('peserta').insert({ kelas_id: k.id }))}>{ikut ? 'Batal ikut' : 'Gabung'}</button>
              {kelola && <>
                <button className={biasa} onClick={() => setEdit(k)}>Ubah</button>
                <button className={biasa} onClick={() => confirm('Hapus kelas ini?') && jalankan(supabase.from('kelas').delete().eq('id', k.id))}>Hapus</button>
              </>}
            </div>
          </div>
        )
      })}
    </>
  )
}

export function Sertifikat({ saya, akun }) {
  const [data, jalankan] = useData('sertifikat', '*')
  const [edit, setEdit] = useState(null)
  const [lihat, setLihat] = useState(null)
  const admin = saya.peran !== 'kader'

  async function simpan(e) {
    e.preventDefault()
    const form = e.target
    const f = Object.fromEntries(new FormData(form))
    const t = supabase.from('sertifikat')
    if (await jalankan(edit ? t.update(f).eq('id', edit.id) : t.insert(f))) { setEdit(null); form.reset() }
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
      {admin && (
        <form key={edit?.id || 'baru'} onSubmit={simpan} className={`${kartu} space-y-2`}>
          <select name="user_id" required defaultValue={edit?.user_id || ''} className={input}>
            <option value="">Pilih kader</option>
            {akun.filter(a => a.peran === 'kader' && a.status === 'disetujui').map(a => <option key={a.id} value={a.id}>{a.nama || a.email}</option>)}
          </select>
          <input name="judul" placeholder="Nama kegiatan" required defaultValue={edit?.judul} className={input} />
          <input name="nomor" placeholder="Nomor sertifikat" defaultValue={edit?.nomor || ''} className={input} />
          <input name="tanggal" type="date" required defaultValue={edit?.tanggal} className={input} />
          <button className={utama}>{edit ? 'Simpan' : 'Terbitkan'}</button>
          {edit && <button type="button" className={`${biasa} ml-2`} onClick={() => setEdit(null)}>Batal</button>}
        </form>
      )}
      {data.length === 0 && <p className="text-white/60">Belum ada sertifikat.</p>}
      {data.map(s => (
        <div key={s.id} className={`${kartu} flex flex-wrap items-center gap-2`}>
          <span className="flex-1">{s.judul}<small className="block text-white/60">{s.nama} · {s.tanggal}</small></span>
          <button className={utama} onClick={() => setLihat(s)}>Lihat</button>
          {admin && s.user_id !== saya.id && <>
            <button className={biasa} onClick={() => setEdit(s)}>Ubah</button>
            <button className={biasa} onClick={() => confirm('Hapus sertifikat ini?') && jalankan(supabase.from('sertifikat').delete().eq('id', s.id))}>Hapus</button>
          </>}
        </div>
      ))}
    </>
  )
}
