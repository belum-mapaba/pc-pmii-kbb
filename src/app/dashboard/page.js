'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const ADMIN = ['superadmin', 'pb', 'pkc', 'pc', 'pk', 'pr']

export default function Dashboard() {
  const [saya, setSaya] = useState(null)
  const [unit, setUnit] = useState([])
  const [antrean, setAntrean] = useState([])
  const [pk, setPk] = useState('')

  const muat = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return (location.href = '/login')
    const [p, u, a] = await Promise.all([
      supabase.from('profil').select('*').eq('id', session.user.id).single(),
      supabase.from('unit').select('*').order('nama'),
      supabase.from('profil').select('*').eq('status', 'menunggu').neq('id', session.user.id),
    ])
    if (p.error) return alert(p.error.message)
    setSaya(p.data); setUnit(u.data || []); setAntrean(a.data || [])
  }, [])
  useEffect(() => { muat() }, [muat])

  async function panggil(fungsi, isi) {
    const { error } = await supabase.rpc(fungsi, isi)
    if (error) alert(error.message)
    muat()
  }

  if (!saya) return <main className="polos">Memuat…</main>
  const rayon = unit.filter(u => u.induk_id === pk && u.tingkat === 'PR')
  const namaUnit = id => unit.find(u => u.id === id)?.nama

  function ajukan(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    panggil('ajukan', { p_nama: f.nama, p_hp: f.hp, p_unit: f.rayon || f.komisariat })
  }

  return (
    <main className="polos">
      {['baru', 'ditolak'].includes(saya.status) && (
        <form onSubmit={ajukan}>
          <h1>Pendaftaran kader</h1>
          {saya.status === 'ditolak' && <p>Pendaftaran sebelumnya ditolak. Periksa data lalu kirim lagi.</p>}
          <input name="nama" placeholder="Nama lengkap" required />
          <input name="hp" type="tel" placeholder="Nomor HP" required />
          <select name="komisariat" required value={pk} onChange={e => setPk(e.target.value)}>
            <option value="">Pilih komisariat</option>
            {unit.filter(u => u.tingkat === 'PK').map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}
          </select>
          {rayon.length > 0 && (
            <select name="rayon" required>
              <option value="">Pilih rayon</option>
              {rayon.map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}
            </select>
          )}
          <button className="utama">Kirim pendaftaran</button>
        </form>
      )}
      {saya.status === 'menunggu' && <><h1>Menunggu persetujuan</h1><p>Pendaftaran Anda sedang diperiksa admin.</p></>}
      {saya.status === 'disetujui' && (
        <>
          <h1>Halo, {saya.nama || saya.email}</h1>
          <p>Peran: {saya.peran}. {namaUnit(saya.unit_id)}</p>
          {ADMIN.includes(saya.peran) && (
            <>
              <h2>Pendaftar menunggu</h2>
              {antrean.length === 0 && <p>Belum ada pendaftar baru.</p>}
              <ul>
                {antrean.map(o => (
                  <li key={o.id}>
                    {o.nama} ({namaUnit(o.unit_id)}), {o.no_hp}
                    <button className="utama" onClick={() => panggil('putuskan', { p_id: o.id, p_setuju: true })}>Setujui</button>
                    <button onClick={() => panggil('putuskan', { p_id: o.id, p_setuju: false })}>Tolak</button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
      <button onClick={async () => { await supabase.auth.signOut(); location.href = '/' }}>Keluar</button>
    </main>
  )
}
