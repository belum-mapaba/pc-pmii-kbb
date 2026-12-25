'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import Image from 'next/image'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [daftar, setDaftar] = useState(false)
  useEffect(() => { setDaftar(location.search.includes('daftar')) }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { data, error } = daftar
      ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/dashboard' } })
      : await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return setError(error.message)
    if (!data.session) return setError('Cek email Anda untuk konfirmasi.')
    router.push('/dashboard')
  }

  const google = async () => {
    setError('')
    // cek dulu apakah login Google sudah diaktifkan, agar tidak muncul halaman error mentah
    const aktif = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! } })
      .then(r => r.json()).then(j => j.external?.google).catch(() => undefined)
    if (aktif === false) return setError('Login Google belum diaktifkan oleh admin.')
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/dashboard', queryParams: { prompt: 'select_account' } } })
    if (error) setError(error.message)
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#1e3a5f] rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#3b82f6] rounded-full blur-3xl opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#1e3a5f] mb-4"
          >
            <Image
              src="/logo-pmii.png"
              alt="Logo PMII"
              width={60}
              height={60}
              className="object-contain"
            />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">PC PMII</h1>
          <p className="text-white/60">Kabupaten Bandung Barat</p>
        </div>

        {/* Login Card */}
        <Card className="bg-[#1e293b] border-[#3b82f6]/20 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-xl text-white">{daftar ? 'Buat Akun' : 'Masuk ke Akun'}</CardTitle>
            <CardDescription className="text-white/60">
              Masukkan email dan password untuk melanjutkan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="bg-red-500/10 border-red-500/30">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <Input
                    type="email"
                    placeholder="email@contoh.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 bg-[#0f172a] border-[#3b82f6]/30 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 pr-10 bg-[#0f172a] border-[#3b82f6]/30 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#f59e0b] text-[#1e3a5f] hover:bg-[#f59e0b]/90 font-semibold py-2.5"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  daftar ? 'Daftar' : 'Masuk'
                )}
              </Button>
            </form>
            <button type="button" onClick={google} className="mt-3 flex w-full items-center justify-center gap-3 rounded-md border border-[#dadce0] bg-white px-4 py-2 text-sm font-medium text-[#1f1f1f] hover:bg-[#f7f8f8]">
              <img src="/google.svg" alt="" className="h-[18px] w-[18px]" onError={e => { e.currentTarget.style.display = 'none' }} />
              Lanjutkan dengan Google
            </button>
            <button type="button" onClick={() => setDaftar(!daftar)} className="w-full mt-4 text-sm text-[#f59e0b]">
              {daftar ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
            </button>

            {/* Test Credentials */}
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-white/60 hover:text-white text-sm inline-flex items-center gap-2">
            <span>← Kembali ke Beranda</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
