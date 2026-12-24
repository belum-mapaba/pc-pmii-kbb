'use client'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Pengaturan from '@/components/Pengaturan'
import Struktur from '@/components/Struktur'
import { Activity, ArrowRight, Bell, Building2, ChevronDown, Database, FileText, Globe, LayoutGrid, LogOut, MapPin, Menu, Search, Settings, Sparkles, UserCog, Users } from 'lucide-react'
import Unit from '@/components/Unit'
import Akun from '@/components/Akun'
import Ringkasan, { WARNA } from '@/components/Ringkasan'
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
  const [buka, setBuka] = useState(false)
  const [ciut, setCiut] = useState(true)
  const [laci, setLaci] = useState(null)
  const [profil, setProfil] = useState(false)
  const [tutup, setTutup] = useState([])
  const [cari, setCari] = useState('')
  const [berita, setBerita] = useState(0)

  const muat = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return (location.href = '/login')
    const [p, u, a] = await Promise.all([
      supabase.from('profil').select('*').eq('id', session.user.id).single(),
      supabase.from('unit').select('*').order('nama'),
      supabase.from('profil').select('*').order('nama'),
    ])
    if (p.error) return alert(p.error.message)
    const t = await supabase.from('tulisan').select('id', { count: 'exact', head: true }).eq('jenis', 'berita')
    setBerita(t.count || 0)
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

  const PC = saya.peran === 'superadmin' ? 'Superadmin' : saya.peran === 'kader' ? 'Kader' : saya.peran.toUpperCase()
  const grup = [
    ['Dashboard', LayoutGrid, 'from-orange-500 to-amber-500', ['Dashboard']],
    ['Account', UserCog, 'from-fuchsia-500 to-pink-500', ['Akun']],
    ['Database', Database, 'from-sky-500 to-cyan-500', LEVEL],
    ['Web Content', Globe, 'from-emerald-500 to-teal-500', ['Kabar Pergerakan', 'Opini Kader', 'Struktur Pengurus', 'Pesan Masuk']],
    ['Activity', Activity, 'from-violet-500 to-purple-500', ['Class', 'Sertifikat']],
  ].map(([n, I, w, isi]) => [n, I, w, isi.filter(m => menus.includes(m))]).filter(g => g[3].length)
  const label = m => LEVEL.includes(m) ? `Data ${m}` : m === 'Dashboard' ? 'Overview' : m === 'Akun' ? 'Kelola Akun' : m
  const judul = m => m === 'Dashboard' ? `Dashboard ${PC}` : label(m)
  const pilih = m => { setMenu(m); setLaci(null); setCari('') }
  const hasil = cari ? menus.filter(m => label(m).toLowerCase().includes(cari.toLowerCase())) : []
  const huruf = (saya.nama || saya.email || '?').slice(0, 2).toUpperCase()
  const statistik = [
    ['Total Kader', akun.filter(a => a.peran === 'kader' && a.status === 'disetujui').length, Users, 'from-blue-900/70 to-blue-950/40', 'bg-blue-500', saya.peran === 'superadmin' ? 'Akun' : null],
    ['Komisariat', unit.filter(u => u.tingkat === 'PK' && di(u.id)).length, Building2, 'from-emerald-900/70 to-emerald-950/40', 'bg-emerald-500', 'PK'],
    ['Rayon', unit.filter(u => u.tingkat === 'PR' && di(u.id)).length, MapPin, 'from-purple-900/70 to-purple-950/40', 'bg-purple-500', 'PR'],
    ['Berita', berita, FileText, 'from-amber-900/70 to-amber-950/40', 'bg-amber-500', 'Kabar Pergerakan'],
  ]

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
    <div className="min-h-screen dasbor bg-[#030712] text-white lg:flex">
      <aside className={`sticky top-0 z-20 hidden h-screen shrink-0 flex-col border-r border-white/10 bg-gradient-to-b from-[#0f172a] to-[#0b1026] transition-[width] duration-300 print:hidden lg:flex ${ciut ? 'w-20' : 'w-72'}`}>
        <button aria-label={ciut ? 'Buka menu' : 'Tutup menu'} onClick={() => setCiut(!ciut)} style={{ top: 'calc(50% - 16px)' }} className="absolute -right-4 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-[#f59e0b]/40 bg-[#1e293b] text-[#f59e0b] shadow-lg">{ciut ? '›' : '‹'}</button>
        <div className="flex items-center justify-center gap-3 border-b border-white/10 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-1.5"><img src="/logo-pmii.png" alt="Logo PMII" /></div>
          {!ciut && <div className="flex-1"><p className="font-bold">PC PMII</p><p className="text-xs text-white/50">Kab. Bandung Barat</p></div>}
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto p-3">
          {grup.map(([n, I, w, isi]) => (
            <div key={n}>
              <button title={n} onClick={() => ciut ? (isi.length === 1 ? pilih(isi[0]) : setCiut(false)) : setTutup(tutup.includes(n) ? tutup.filter(x => x !== n) : [...tutup, n])} className={`flex w-full items-center gap-3 rounded-2xl p-2.5 text-sm font-semibold hover:bg-white/5 ${ciut ? 'justify-center' : ''} ${isi.includes(menu) ? 'bg-white/5' : ''}`}>
                <span className={`rounded-xl bg-gradient-to-br p-2 ${w}`}><I className="h-4 w-4" /></span>
                {!ciut && <><span className="flex-1 text-left">{n}</span><ChevronDown className={`h-4 w-4 text-white/40 ${tutup.includes(n) ? '' : 'rotate-180'}`} /></>}
              </button>
              {!ciut && !tutup.includes(n) && (
                <div className="ml-6 border-l border-white/10 pl-3">
                  {isi.map(m => <button key={m} onClick={() => pilih(m)} className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm ${menu === m ? 'bg-gradient-to-r from-[#f59e0b]/25 to-transparent font-semibold text-[#f59e0b] shadow-[inset_3px_0_0_#f59e0b]' : 'text-white/60 hover:bg-white/5'}`}>{label(m)}</button>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className={`m-3 flex items-center gap-3 rounded-2xl bg-white/5 p-2 ${ciut ? 'flex-col' : ''}`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-bold">{huruf}</span>
          {!ciut && <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{saya.nama || saya.email}</p><p className="text-xs text-emerald-400">● Online</p></div>}
          {aktif && <button aria-label="Pengaturan" onClick={() => pilih('Pengaturan')}><Settings className="h-4 w-4 text-white/50" /></button>}
          <button aria-label="Keluar" onClick={async () => { await supabase.auth.signOut(); location.href = '/' }}><LogOut className="h-4 w-4 text-red-400" /></button>
        </div>
      </aside>

      <nav aria-label="Navigasi bawah" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0f172a]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur print:hidden lg:hidden">
        {laci && (
          <div className="max-h-[50vh] overflow-y-auto border-b border-white/10 p-2">
            {grup.find(g => g[0] === laci)?.[3].map(m => <button key={m} onClick={() => pilih(m)} className={`block w-full rounded-xl px-4 py-3 text-left text-sm ${menu === m ? 'bg-[#f59e0b]/15 font-semibold text-[#f59e0b]' : 'text-white/70'}`}>{label(m)}</button>)}
          </div>
        )}
        <div className="flex justify-around p-2">
          {grup.map(([n, I, w, isi]) => (
            <button key={n} onClick={() => isi.length === 1 ? pilih(isi[0]) : setLaci(laci === n ? null : n)} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <span className={`rounded-xl p-2 ${isi.includes(menu) || laci === n ? `bg-gradient-to-br ${w}` : 'text-white/50'}`}><I className="h-5 w-5" /></span>
              <span className={`truncate text-[10px] ${isi.includes(menu) ? 'font-semibold text-[#f59e0b]' : 'text-white/50'}`}>{n === 'Web Content' ? 'Konten' : n}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-white/10 bg-[#0b1020]/95 px-4 py-3 print:hidden md:px-8">
          
          <div className="flex-1"><p className="font-bold">{judul(menu)}</p><p className="text-xs text-white/50">Home › {label(menu)}</p></div>
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/40" />
            <input value={cari} onChange={e => setCari(e.target.value)} placeholder="Cari menu..." className="w-72 rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm" />
            {hasil.length > 0 && <div className="absolute w-full rounded-xl border border-white/10 bg-[#1e293b] p-1">{hasil.map(m => <button key={m} onClick={() => pilih(m)} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">{label(m)}</button>)}</div>}
          </div>
          <button aria-label="Pendaftar menunggu" className="relative" onClick={() => pilih('Dashboard')}>
            <Bell className="h-5 w-5 text-white/70" />
            {admin && antrean.length > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-[#f59e0b] px-1.5 text-xs font-bold text-black">{antrean.length}</span>}
          </button>
          <div className="relative">
          <button aria-label="Menu profil" onClick={() => setProfil(!profil)} className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-bold">{huruf}</button>
            {profil && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-white/10 bg-[#1e293b] p-2 text-sm shadow-2xl">
                <p className="border-b border-white/10 px-3 py-2 font-semibold">{saya.nama || saya.email}<small className="block text-[#f59e0b]">{PC}</small></p>
                {aktif && <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-white/10" onClick={() => { pilih('Pengaturan'); setProfil(false) }}>Profil dan Pengaturan</button>}
                <button className="block w-full rounded-lg px-3 py-2 text-left text-red-400 hover:bg-white/10" onClick={async () => { await supabase.auth.signOut(); location.href = '/' }}>Keluar</button>
              </div>
            )}
          </div>
          <div className="hidden sm:block"><p className="text-sm font-semibold">{saya.nama || 'Sahabat'}</p><p className="text-xs text-[#f59e0b]">{PC}</p></div>
        </header>

      <main key={menu} className="space-y-5 p-4 pb-28 md:p-8 md:pb-28 lg:pb-8">
        {menu === 'Dashboard' && (
          <div className="sambutan flex flex-wrap items-center gap-4 rounded-3xl border border-white/10 bg-gradient-to-r from-[#1e293b]/80 via-[#0f172a]/80 to-[#1e293b]/80 p-6 md:p-8">
            <div className="flex-1">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#f59e0b]"><Sparkles className="h-4 w-4" /> {PC} Dashboard</p>
              <h1 className="mt-1 text-2xl font-bold md:text-3xl">Selamat Datang, <span className={WARNA[saya.peran]}>{saya.nama || 'Sahabat'}</span>!</h1>
              <p className="mt-2 text-white/60">PC PMII Kabupaten Bandung Barat • {admin ? 'Kelola data organisasi' : nama(saya.unit_id)}</p>
            </div>
            {aktif && <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">● Sistem Aktif</span>}
          </div>
        )}
        {menu === 'Dashboard' && admin && (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {statistik.map(([teks, n, I, latar, ikon, tujuan]) => (
              <div key={teks} className={`statistik rounded-2xl border border-white/10 bg-gradient-to-br p-5 ${latar}`}>
                <div className="flex justify-between"><div><p className="text-sm text-white/60">{teks}</p><p className="mt-1 text-4xl font-extrabold">{n}</p></div><span className={`h-fit rounded-2xl p-3 shadow-lg shadow-black/40 ${ikon}`}><I className="h-6 w-6" /></span></div>
                {menus.includes(tujuan) && <button onClick={() => pilih(tujuan)} className="mt-3 flex items-center gap-1 text-sm text-white/60">Lihat detail <ArrowRight className="h-4 w-4" /></button>}
              </div>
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

        {menu === 'Dashboard' && aktif && <Ringkasan saya={saya} grup={grup} pilih={pilih} label={label} unitKu={[nama(saya.unit_id), nama(unit.find(u => u.id === saya.unit_id)?.induk_id)].filter(x => x !== '-').join(' • ')} />}
        {LEVEL.includes(menu) && <Unit key={menu} tingkat={menu} daftar={daftarUnit} induk={induk} nama={nama} muat={muat} />}
        {menu === 'Akun' && <Akun akun={akun.filter(a => a.id !== saya.id)} unit={unit} nama={nama} muat={muat} />}
      </main>
      </div>
    </div>
  )
}
