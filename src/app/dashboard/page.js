'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Pengaturan from '@/components/Pengaturan'
import Struktur from '@/components/Struktur'
import Pesan from '@/components/Pesan'
import Tulisan from '@/components/Tulisan'
import { Kelas, Sertifikat } from '@/components/Kegiatan'

const LEVEL = ['PB', 'PKC', 'PC', 'PK', 'PR']
const PERAN = ['superadmin', 'pb', 'pkc', 'pc', 'pk', 'pr', 'kader']
const STATUS = ['baru', 'menunggu', 'disetujui', 'ditolak']
const input = 'w-full rounded-lg bg-white px-3 py-2 text-slate-900'
const utama = 'rounded-lg bg-[#f59e0b] px-4 py-2 font-semibold text-[#0f172a]'
const biasa = 'rounded-lg border border-white/30 px-3 py-2'
const kartu = 'rounded-2xl border border-white/5 bg-gradient-to-br from-[#1e293b]/60 to-[#0f172a]/60 p-4'
const item = 'relative w-auto rounded-xl px-3 py-2.5 text-left text-sm md:w-full'

export default function Dashboard() {
  const [saya, setSaya] = useState(null)
  const [unit, setUnit] = useState([])
  const [akun, setAkun] = useState([])
  const [menu, setMenu] = useState('Dashboard')
  const [pk, setPk] = useState('')

  const muat = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return (location.href = '/login')
    const [p, u, a] = await Promise.all([
      supabase.from('profil').select('*').eq('id', session.user.id).single(),
      supabase.from('unit').select('*').order('nama'),
      supabase.from('profil').select('*').order('nama'),
    ])
    if (p.error) return alert(p.error.message)
    setSaya(p.data); setUnit(u.data || []); setAkun(a.data || [])
  }, [])
  useEffect(() => { muat() }, [muat])

  async function jalankan(permintaan) {
    const { error } = await permintaan
    if (error) alert(error.message)
    muat()
  }

  if (!saya) return <main className="p-8 text-white">Memuat…</main>
  const nama = id => unit.find(u => u.id === id)?.nama || '-'
  const aktif = saya.status === 'disetujui'
  const admin = aktif && saya.peran !== 'kader'
  const di = id => saya.peran === 'superadmin' || (id && (id === saya.unit_id || di(unit.find(u => u.id === id)?.induk_id)))
  const mulai = saya.peran === 'superadmin' ? 0 : LEVEL.indexOf(saya.peran.toUpperCase()) + 1
  const KONTEN = ['Kabar Pergerakan', 'Opini Kader', 'Class', 'Sertifikat']
  const menus = ['Dashboard',
    ...(aktif ? KONTEN : []),
    ...(admin && saya.peran !== 'pr' ? LEVEL.slice(mulai) : []),
    ...(aktif && saya.peran === 'superadmin' ? ['Akun'] : []),
    ...(aktif && ['superadmin', 'pc'].includes(saya.peran) ? ['Struktur Pengurus', 'Pesan Masuk'] : []),
    ...(aktif ? ['Pengaturan'] : [])]
  const antrean = akun.filter(a => a.status === 'menunggu' && a.id !== saya.id)
  const daftarUnit = unit.filter(u => u.tingkat === menu && di(u.induk_id))
  const induk = unit.filter(u => u.tingkat === LEVEL[LEVEL.indexOf(menu) - 1] && di(u.id))
  const rayon = unit.filter(u => u.induk_id === pk && u.tingkat === 'PR')

  function ekspor() {
    const isi = [['Nama', 'Induk'], ...daftarUnit.map(u => [u.nama, nama(u.induk_id)])]
      .map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\ufeff' + isi], { type: 'text/csv' }))
    a.download = `data-${menu}.csv`
    a.click()
  }

  function tambah(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    jalankan(supabase.from('unit').insert({ tingkat: menu, nama: f.nama, induk_id: f.induk || null }))
    e.target.reset()
  }

  function ajukan(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    jalankan(supabase.rpc('ajukan', { p_nama: f.nama, p_hp: f.hp, p_unit: f.rayon || f.komisariat }))
  }

  function simpan(e, id) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    jalankan(supabase.rpc('atur_akun', { p_id: id, p_peran: f.peran, p_status: f.status, p_unit: f.unit || null }))
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white md:flex">
      <aside className="border-white/5 bg-gradient-to-b from-[#0f172a] to-[#030712] p-4 print:hidden md:sticky md:top-0 md:h-screen md:w-72 md:overflow-y-auto md:border-r">
        <div className="mb-4 flex items-center gap-3">
          <img src="/logo-pmii.png" alt="Logo PMII" className="h-10 w-10 object-contain" />
          <div><p className="font-bold">PMII Connect</p><p className="text-xs text-white/50">PC PMII Bandung Barat</p></div>
        </div>
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] font-bold">{(saya.nama || saya.email || '?')[0].toUpperCase()}</div>
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{saya.nama || saya.email}</p><p className="text-xs uppercase text-[#f59e0b]">{saya.peran}</p></div>
        </div>
        <nav className="flex flex-wrap gap-1 md:flex-col">
          {menus.map(m => (
            <button key={m} onClick={() => setMenu(m)} className={`${item} ${menu === m ? 'bg-[#f59e0b]/15 font-semibold text-[#f59e0b]' : 'text-white/70 hover:bg-white/5'}`}>
              {menu === m && <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#f59e0b]" />}
              {LEVEL.includes(m) ? `Manajemen ${m}` : m}
            </button>
          ))}
          <button className={`${item} text-red-400 hover:bg-red-500/10`} onClick={async () => { await supabase.auth.signOut(); location.href = '/' }}>Keluar</button>
        </nav>
      </aside>

      <main className="flex-1 space-y-4 p-4 md:p-8">
        <div className="rounded-3xl border border-white/5 bg-gradient-to-r from-[#1e293b]/80 via-[#0f172a]/80 to-[#1e293b]/80 p-6 md:p-8 print:hidden">
          <h1 className="text-2xl font-bold md:text-3xl">
            {menu === 'Dashboard' ? <>Selamat datang, <span className="bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] bg-clip-text text-transparent">{saya.nama || 'Sahabat'}</span></> : KONTEN.includes(menu) ? menu : ['Pengaturan', 'Struktur Pengurus', 'Pesan Masuk'].includes(menu) ? menu : menu === 'Akun' ? 'Manajemen Akun' : `Manajemen ${menu}`}
          </h1>
        </div>
        {menu === 'Dashboard' && admin && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[['Komisariat', unit.filter(u => u.tingkat === 'PK' && di(u.id)).length], ['Rayon', unit.filter(u => u.tingkat === 'PR' && di(u.id)).length], ['Akun', akun.length], ['Menunggu', antrean.length]].map(([label, n]) => (
              <div key={label} className={kartu}><p className="text-3xl font-bold text-[#f59e0b]">{n}</p><p className="text-sm text-white/60">{label}</p></div>
            ))}
          </div>
        )}

        {menu === 'Dashboard' && ['baru', 'ditolak'].includes(saya.status) && (
          <form onSubmit={ajukan} className={`${kartu} max-w-md space-y-3`}>
            <p>{saya.status === 'ditolak' ? 'Pendaftaran ditolak. Periksa data lalu kirim lagi.' : 'Lengkapi pendaftaran kader.'}</p>
            <input name="nama" placeholder="Nama lengkap" required className={input} />
            <input name="hp" type="tel" placeholder="Nomor HP" required className={input} />
            <select name="komisariat" required value={pk} onChange={e => setPk(e.target.value)} className={input}>
              <option value="">Pilih komisariat</option>
              {unit.filter(u => u.tingkat === 'PK').map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}
            </select>
            {rayon.length > 0 && (
              <select name="rayon" required className={input}>
                <option value="">Pilih rayon</option>
                {rayon.map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}
              </select>
            )}
            <button className={utama}>Kirim pendaftaran</button>
          </form>
        )}
        {menu === 'Dashboard' && saya.status === 'menunggu' && <p className={kartu}>Pendaftaran Anda sedang menunggu persetujuan.</p>}
        {menu === 'Dashboard' && aktif && <p className={kartu}>Halo, {saya.nama || saya.email}. Peran: {saya.peran}. Unit: {nama(saya.unit_id)}</p>}
        {menu === 'Dashboard' && admin && (
          <>
            <h2 className="font-semibold">Pendaftar menunggu ({antrean.length})</h2>
            {antrean.map(o => (
              <div key={o.id} className={`${kartu} flex flex-wrap items-center gap-2`}>
                <span className="flex-1">{o.nama} ({nama(o.unit_id)}), {o.no_hp}</span>
                <button className={utama} onClick={() => jalankan(supabase.rpc('putuskan', { p_id: o.id, p_setuju: true }))}>Setujui</button>
                <button className={biasa} onClick={() => jalankan(supabase.rpc('putuskan', { p_id: o.id, p_setuju: false }))}>Tolak</button>
              </div>
            ))}
          </>
        )}

        {menu === 'Class' && <Kelas saya={saya} di={di} />}
        {menu === 'Sertifikat' && <Sertifikat saya={saya} akun={akun} />}
        {['Kabar Pergerakan', 'Opini Kader'].includes(menu) && <Tulisan key={menu} opini={menu === 'Opini Kader'} saya={saya} />}

        {menu === 'Struktur Pengurus' && <Struktur />}
        {menu === 'Pesan Masuk' && <Pesan />}
        {menu === 'Pengaturan' && <Pengaturan saya={saya} muat={muat} />}

        {LEVEL.includes(menu) && (
          <>
            <form onSubmit={tambah} className={`${kartu} flex flex-wrap gap-2 print:hidden`}>
              <input name="nama" placeholder={`Nama ${menu} baru`} required className={`${input} md:w-72`} />
              {menu !== 'PB' && (
                <select name="induk" required className={`${input} md:w-72`}>
                  <option value="">Pilih induk</option>
                  {induk.map(u => <option key={u.id} value={u.id}>{u.nama}</option>)}
                </select>
              )}
              <button className={utama}>Tambah</button>
            </form>
            <div className="flex gap-2 print:hidden">
              <button className={biasa} onClick={ekspor}>Ekspor Excel (CSV)</button>
              <button className={biasa} onClick={() => print()}>Ekspor PDF</button>
            </div>
            {daftarUnit.length === 0 && <p className="text-white/60">Belum ada data.</p>}
            {daftarUnit.map(u => (
              <div key={u.id} className={`${kartu} flex flex-wrap items-center gap-2`}>
                <span className="flex-1">{u.nama}<small className="block text-white/60">{nama(u.induk_id)}</small></span>
                <button className={`${biasa} print:hidden`} onClick={() => { const n = prompt('Nama baru', u.nama); if (n) jalankan(supabase.from('unit').update({ nama: n }).eq('id', u.id)) }}>Ubah</button>
                <button className={`${biasa} print:hidden`} onClick={() => confirm(`Hapus ${u.nama}?`) && jalankan(supabase.from('unit').delete().eq('id', u.id))}>Hapus</button>
              </div>
            ))}
          </>
        )}

        {menu === 'Akun' && akun.filter(a => a.id !== saya.id).map(a => (
          <form key={a.id} onSubmit={e => simpan(e, a.id)} className={`${kartu} grid gap-2 md:grid-cols-4`}>
            <p className="md:col-span-4">{a.nama || 'Tanpa nama'} <small className="text-white/60">{a.email}</small></p>
            <select name="peran" defaultValue={a.peran} className={input}>{PERAN.map(x => <option key={x}>{x}</option>)}</select>
            <select name="status" defaultValue={a.status} className={input}>{STATUS.map(x => <option key={x}>{x}</option>)}</select>
            <select name="unit" defaultValue={a.unit_id || ''} className={input}>
              <option value="">Tanpa unit</option>
              {unit.map(u => <option key={u.id} value={u.id}>{u.tingkat}: {u.nama}</option>)}
            </select>
            <button className={utama}>Simpan</button>
          </form>
        ))}
      </main>
    </div>
  )
}
