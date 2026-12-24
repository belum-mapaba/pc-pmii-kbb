'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, ArrowRight, Clock, Loader2, User, Eye } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface NewsItem {
  id: string
  judul: string
  slug: string
  isi: string
  cover_image: string | null
  kategori: string | null
  published_at: string | null
  view_count: number
  penulis: {
    name: string
  }
}

// Skeleton component
function NewsSkeleton() {
  return (
    <Card className="bg-[#1e293b] border-[#3b82f6]/20 overflow-hidden">
      <div className="h-48 md:h-56 bg-[#1e3a5f] animate-pulse" />
      <CardContent className="p-5">
        <div className="h-4 w-20 bg-white/10 rounded mb-3 animate-pulse" />
        <div className="h-5 w-full bg-white/10 rounded mb-2 animate-pulse" />
        <div className="h-5 w-3/4 bg-white/10 rounded mb-3 animate-pulse" />
        <div className="h-4 w-full bg-white/5 rounded mb-2 animate-pulse" />
        <div className="h-4 w-2/3 bg-white/5 rounded animate-pulse" />
      </CardContent>
    </Card>
  )
}

export default function NewsSection() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/api/berita?status=published&limit=3')
        if (response.ok) {
          const data = await response.json()
          setNews(data.data || [])
        }
      } catch (error) {
        console.error('Failed to fetch news:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  const formatDate = (date: string | null) => {
    if (!date) return '-'
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const getExcerpt = (text: string, maxLength: number = 120) => {
    if (!text) return ''
    const stripped = text.replace(/<[^>]*>/g, '')
    return stripped.length > maxLength ? stripped.substring(0, maxLength) + '...' : stripped
  }

  const getCategoryLabel = (kategori: string | null) => {
    if (!kategori) return 'Berita'
    switch (kategori) {
      case 'kegiatan': return 'Kegiatan'
      case 'pengumuman': return 'Pengumuman'
      case 'artikel': return 'Artikel'
      default: return kategori
    }
  }

  const getCategoryColor = (kategori: string | null) => {
    switch (kategori) {
      case 'kegiatan': return 'bg-blue-500'
      case 'pengumuman': return 'bg-purple-500'
      case 'artikel': return 'bg-teal-500'
      default: return 'bg-[#f59e0b]'
    }
  }

  return (
    <section id="berita" className="py-16 md:py-24 bg-[#0f172a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1e3a5f]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-12"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-medium rounded-full mb-4"
            >
              Berita Terbaru
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Kabar & Kegiatan
            </h2>
            <p className="text-white/60 mt-3 max-w-xl text-base md:text-lg">
              Ikuti perkembangan terbaru dari PC PMII Kabupaten Bandung Barat
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 md:mt-0"
          >
            <Button
              asChild
              variant="outline"
              className="border-[#3b82f6]/30 text-white hover:bg-[#3b82f6]/10 hover:border-[#3b82f6]/50 group"
            >
              <Link href="/kabar" className="flex items-center gap-2">
                Lihat Semua
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[...Array(3)].map((_, i) => (
              <NewsSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && news.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-[#1e3a5f] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-[#f59e0b]/50" />
            </div>
            <p className="text-white/60 text-lg">Belum ada berita yang dipublikasikan</p>
          </div>
        )}

        {/* News Grid */}
        {!loading && news.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Link href={`/berita/${item.slug}`}>
                  <Card className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-[#3b82f6]/20 hover:border-[#3b82f6]/40 transition-all duration-300 overflow-hidden h-full">
                  {/* Cover Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    {item.cover_image ? (
                      <img
                        src={item.cover_image}
                        alt={item.judul}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="relative w-full h-full bg-gradient-to-br from-[#1e3a5f] to-[#0f172a] flex items-center justify-center">
                        <Image
                          src="/logo-pmii.png"
                          alt="Logo PMII"
                          fill
                          className="object-contain p-12 opacity-30"
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`${getCategoryColor(item.kategori)} text-white text-xs font-semibold px-3 py-1.5 rounded-full`}>
                        {getCategoryLabel(item.kategori)}
                      </span>
                    </div>
                    
                    {/* View count */}
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/30 backdrop-blur-sm text-white/80 text-xs px-2 py-1 rounded-full">
                      <Eye className="w-3 h-3" />
                      {item.view_count}
                    </div>
                  </div>

                  <CardContent className="p-5 md:p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-white/50 text-xs md:text-sm mb-3">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.published_at)}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        {item.penulis?.name || 'Admin'}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-[#3b82f6] transition-colors">
                      {item.judul}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-white/60 text-sm line-clamp-2 mb-4">
                      {getExcerpt(item.isi)}
                    </p>

                    {/* Read More */}
                    <div className="flex items-center text-[#f59e0b] text-sm font-medium group-hover:gap-2 transition-all">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
