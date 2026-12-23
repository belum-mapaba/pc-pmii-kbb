'use client'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import HeroSection from '@/components/landing/HeroSection'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar />
      <HeroSection />
      <Footer />
    </main>
  )
}
