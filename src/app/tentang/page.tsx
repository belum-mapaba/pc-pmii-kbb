'use client'
import Navbar from '@/components/landing/Navbar'
import GallerySection from '@/components/landing/GallerySection'
import StructureSection from '@/components/landing/StructureSection'
import ContactSection from '@/components/landing/ContactSection'
import Footer from '@/components/landing/Footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar />
      <GallerySection />
      <StructureSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
