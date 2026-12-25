'use client'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'

export function Kepala() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link href="/" className="flex flex-1 items-center gap-2"><img src="/logo-pmii.png" alt="Logo PMII" className="h-11" /><span className="font-serif text-xl font-bold text-[#1e3a8a]">PMII Connect<small className="block font-sans text-xs font-normal text-slate-500">Kab. Bandung Barat</small></span></Link>
        <Link href="/login" className="rounded-full border border-[#1e3a8a] px-4 py-2 text-sm font-semibold text-[#1e3a8a]">Masuk</Link>
        <Link href="/daftar" className="rounded-full bg-[#f59e0b] px-4 py-2 text-sm font-semibold text-[#0f172a]">Daftar</Link>
        <nav className="order-last flex w-full justify-center gap-5 overflow-x-auto whitespace-nowrap text-sm font-medium text-slate-700">
          {[['/', 'Beranda'], ['/kabar', 'Kabar Pergerakan'], ['/opini', 'Opini Kader'], ['/tentang', 'Tentang Kami']].map(([h, t]) => <Link key={h} href={h} className="hover:text-[#f59e0b]">{t}</Link>)}
        </nav>
      </div>
    </header>
  )
}

export function Kaki() {
  return (
    <footer className="bg-[#0f1f4d] px-4 py-10 text-center text-sm text-blue-100">
      <p className="font-serif text-lg font-bold text-[#fff]">PC PMII Kabupaten Bandung Barat</p>
      <div className="mt-3 flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-6">
        <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#f59e0b]" />Jl. Raya Cihampelas, Bandung Barat</span>
        <a href="mailto:pmii.bandungbarat@gmail.com" className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#f59e0b]" />pmii.bandungbarat@gmail.com</a>
        <a href="tel:+628811335436" className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#f59e0b]" />08811335436</a>
      </div>
      <p className="mt-5 text-xs text-blue-200/70">© {new Date().getFullYear()} PMII Connect</p>
    </footer>
  )
}
