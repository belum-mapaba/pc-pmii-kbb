'use client'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import NewsSection from '@/components/landing/NewsSection'
import EventsSection from '@/components/landing/EventsSection'
import OpiniSection from '@/components/landing/OpiniSection'
import Footer from '@/components/landing/Footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar />
      <HeroSection />
      <NewsSection />
      <EventsSection />
      <OpiniSection />
      <Footer />
    </main>
  )
}
