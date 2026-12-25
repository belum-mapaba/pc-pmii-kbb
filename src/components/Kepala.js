'use client'
import Link from 'next/link'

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
  return <footer className="bg-[#0f1f4d] px-4 py-10 text-center text-sm text-blue-100">© {new Date().getFullYear()} PC PMII Kabupaten Bandung Barat</footer>
}
