'use client'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import GallerySection from '@/components/landing/GallerySection'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar />
      <div className="pt-20"><GallerySection /></div>
      <Footer />
    </main>
  )
}
