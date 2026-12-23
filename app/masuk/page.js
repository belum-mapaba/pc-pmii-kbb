'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Masuk() {
  const [daftar, setDaftar] = useState(false)
  const [pesan, setPesan] = useState('')

  async function kirim(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const { data, error } = daftar
      ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/dashboard' } })
      : await supabase.auth.signInWithPassword({ email, password })
    if (error) return setPesan(error.message)
    if (!data.session) return setPesan('Cek email Anda untuk konfirmasi.')
    location.href = '/dashboard'
  }

  const google = () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/dashboard' } })

  return (
    <main>
      <h1>{daftar ? 'Buat akun' : 'Masuk'}</h1>
      <form onSubmit={kirim}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Kata sandi (min. 8)" minLength={8} required />
        <button className="utama">{daftar ? 'Buat akun' : 'Masuk'}</button>
      </form>
      <button onClick={google}>Lanjutkan dengan Google</button>
      <p role="status">{pesan}</p>
      <button onClick={() => setDaftar(!daftar)}>{daftar ? 'Sudah punya akun' : 'Belum punya akun'}</button>
    </main>
  )
}
