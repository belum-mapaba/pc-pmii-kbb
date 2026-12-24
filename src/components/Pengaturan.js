'use client'
import { supabase } from '@/lib/supabase'

const input = 'w-full rounded-lg bg-white px-3 py-2 text-slate-900'
const utama = 'rounded-lg bg-[#f59e0b] px-4 py-2 font-semibold text-[#0f172a]'
const kartu = 'max-w-md space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4'

export default function Pengaturan({ saya, muat }) {
  async function profil(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const { error } = await supabase.rpc('ubah_profil', { p_nama: f.nama, p_hp: f.hp })
    alert(error ? error.message : 'Profil disimpan')
    muat()
  }

  async function sandi(e) {
    e.preventDefault()
    const form = e.target
    const f = Object.fromEntries(new FormData(form))
    if (f.baru !== f.ulang) return alert('Kata sandi tidak sama')
    const { error } = await supabase.auth.updateUser({ password: f.baru })
    alert(error ? error.message : 'Kata sandi diganti')
    if (!error) form.reset()
  }

  return (
    <>
      <form onSubmit={profil} className={kartu}>
        <h2 className="font-semibold">Profil</h2>
        <p className="text-sm text-white/60">{saya.email}</p>
        <input name="nama" placeholder="Nama lengkap" required defaultValue={saya.nama || ''} className={input} />
        <input name="hp" type="tel" placeholder="Nomor HP" defaultValue={saya.no_hp || ''} className={input} />
        <button className={utama}>Simpan profil</button>
      </form>
      <form onSubmit={sandi} className={kartu}>
        <h2 className="font-semibold">Ganti kata sandi</h2>
        <input name="baru" type="password" placeholder="Kata sandi baru (min. 8)" minLength={8} required className={input} />
        <input name="ulang" type="password" placeholder="Ulangi kata sandi" minLength={8} required className={input} />
        <button className={utama}>Ganti</button>
      </form>
    </>
  )
}
