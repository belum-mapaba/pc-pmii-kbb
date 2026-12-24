'use client'
import { useEffect, useState } from 'react'
import { LoadingScreen, ScrollProgress } from '@/components/Efek'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import NewsSection from '@/components/landing/NewsSection'
import EventsSection from '@/components/landing/EventsSection'
import OpiniSection from '@/components/landing/OpiniSection'
import Footer from '@/components/landing/Footer'

export default function Page() {
  const [muat, setMuat] = useState(true)
  useEffect(() => { const t = setTimeout(() => setMuat(false), 900); return () => clearTimeout(t) }, [])
  return (
    <main className="min-h-screen bg-[#0f172a]">
      {muat && <LoadingScreen />}
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <NewsSection />
      <EventsSection />
      <OpiniSection />
      <Footer />
    </main>
  )
}
