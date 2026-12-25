'use client'
import { Kepala as Navbar, Kaki as Footer } from '@/components/Kepala'
import GallerySection from '@/components/landing/GallerySection'
import StructureSection from '@/components/landing/StructureSection'
import ContactSection from '@/components/landing/ContactSection'

export default function Page() {
  return (
    <main className="terang min-h-screen">
      <Navbar />
      <GallerySection />
      <StructureSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
