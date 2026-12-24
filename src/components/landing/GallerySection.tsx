'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { X, ChevronLeft, ChevronRight, ZoomIn, Filter } from 'lucide-react'
import { useState } from 'react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

interface GalleryItem {
  id: number
  src: string
  alt: string
  category: string
  title: string
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    alt: 'Latihan Kader Dasar',
    category: 'Kaderisasi',
    title: 'Latihan Kader Dasar Angkatan XXV',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    alt: 'Seminar Nasional',
    category: 'Seminar',
    title: 'Seminar Nasional Pemuda',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    alt: 'Pelantikan Pengurus',
    category: 'Organisasi',
    title: 'Pelantikan Pengurus Baru',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80',
    alt: 'Bakti Sosial',
    category: 'Sosial',
    title: 'Bakti Sosial Desa',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
    alt: 'Diskusi Publik',
    category: 'Diskusi',
    title: 'Diskusi Publik Kebangsaan',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    alt: 'Workshop',
    category: 'Workshop',
    title: 'Workshop Kepemimpinan',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80',
    alt: 'Muspim',
    category: 'Musyawarah',
    title: 'Muspim PC PMII',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    alt: 'Study Banding',
    category: 'Kaderisasi',
    title: 'Study Banding antar PC',
  },
]

const categories = ['Semua', 'Kaderisasi', 'Seminar', 'Organisasi', 'Sosial', 'Diskusi', 'Workshop', 'Musyawarah']

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredGallery = selectedCategory === 'Semua'
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory)

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? filteredGallery.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    setSelectedImage(filteredGallery[newIndex])
  }

  const handleNext = () => {
    const newIndex = currentIndex === filteredGallery.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    setSelectedImage(filteredGallery[newIndex])
  }

  const handleImageClick = (item: GalleryItem, index: number) => {
    setCurrentIndex(index)
    setSelectedImage(item)
  }

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevious()
    if (e.key === 'ArrowRight') handleNext()
    if (e.key === 'Escape') setSelectedImage(null)
  }

  return (
    <section id="galeri" className="py-16 md:py-24 bg-[#0f172a] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3b82f6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-medium rounded-full mb-4"
          >
            <Filter className="w-4 h-4" />
            Dokumentasi
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Galeri Kegiatan
          </h2>
          <p className="text-white/60 mt-3 max-w-xl mx-auto text-base md:text-lg">
            Momen-momen berharga dalam perjalanan PC PMII Kabupaten Bandung Barat
          </p>
        </motion.div>

        {/* Category Filter - Scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:justify-center md:flex-wrap"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 transition-all ${
                selectedCategory === category
                  ? 'bg-[#f59e0b] hover:bg-[#f59e0b]/90 text-[#1e3a5f] font-semibold'
                  : 'border-[#3b82f6]/30 text-white/70 hover:text-white hover:bg-[#3b82f6]/10 hover:border-[#3b82f6]/50'
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`relative group cursor-pointer overflow-hidden rounded-xl md:rounded-2xl ${
                  index % 5 === 0 ? 'md:row-span-2' : ''
                }`}
                onClick={() => handleImageClick(item, index)}
              >
                <div className={`relative ${index % 5 === 0 ? 'h-48 md:h-full md:min-h-[320px]' : 'h-36 md:h-44'}`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f] via-[#1e3a5f]/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                      <span className="inline-block text-[#f59e0b] text-[10px] md:text-xs font-medium bg-black/30 px-2 py-0.5 rounded-full mb-1">
                        {item.category}
                      </span>
                      <h3 className="text-white text-xs md:text-sm font-semibold line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                    
                    {/* Zoom icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1.1 }}
                      className="absolute top-3 right-3 md:top-4 md:right-4"
                    >
                      <div className="bg-[#f59e0b] p-2 rounded-full shadow-lg">
                        <ZoomIn className="w-4 h-4 text-[#1e3a5f]" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent 
          className="max-w-5xl w-[95vw] md:w-full bg-[#0f172a] border-[#3b82f6]/20 p-0 overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          <VisuallyHidden>
            <DialogTitle>Lightbox Galeri</DialogTitle>
          </VisuallyHidden>
          {selectedImage && (
            <div className="relative" onKeyDown={handleKeyDown}>
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 md:top-4 md:right-4 z-10 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={handlePrevious}
                className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 p-2 md:p-3 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 p-2 md:p-3 rounded-full transition-colors"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full max-h-[60vh] md:max-h-[70vh] object-contain"
              />

              {/* Caption */}
              <div className="p-4 md:p-6 bg-gradient-to-t from-[#0f172a] to-transparent">
                <span className="inline-block text-[#f59e0b] text-xs font-medium bg-[#f59e0b]/10 px-3 py-1 rounded-full mb-2">
                  {selectedImage.category}
                </span>
                <h3 className="text-white text-lg md:text-xl font-semibold">
                  {selectedImage.title}
                </h3>
                <p className="text-white/40 text-xs mt-2">
                  Gunakan tombol ← → untuk navigasi
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
