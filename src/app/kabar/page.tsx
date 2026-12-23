'use client'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar />
      <section className="px-4 pt-32 pb-24 text-center text-white"><h1 className="text-3xl font-bold">Kabar Pergerakan</h1><p className="mt-3 text-white/60">Belum ada tulisan.</p></section>
      <Footer />
    </main>
  )
}
