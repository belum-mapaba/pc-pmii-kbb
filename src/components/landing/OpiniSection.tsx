'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Eye, ChevronRight, Clock, Bookmark, Share2, MessageCircle, PenTool, BookOpen, Flag, Building2, HeartHandshake, type LucideIcon } from 'lucide-react'

interface Opini {
  id: string
  judul: string
  slug: string
  isi: string
  kategori: string | null
  view_count: number
  created_at: string
  kader: {
    nama_lengkap: string
    foto_url: string | null
    pr: {
      nama_rayon: string
      pk: {
        nama_komisariat: string
      }
    }
  }
}

const kategoriColors: Record<string, string> = {
  keislaman: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  kebangsaan: 'bg-red-500/20 text-red-400 border-red-500/30',
  organisasi: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  sosial: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

const kategoriIcons: Record<string, LucideIcon> = { keislaman: BookOpen, kebangsaan: Flag, organisasi: Building2, sosial: HeartHandshake }
const Ikon = ({ k }: { k: string }) => { const I = kategoriIcons[k]; return I ? <I className="mr-1 inline h-3.5 w-3.5" /> : null }

export default function OpiniSection() {
  const [opini, setOpini] = useState<Opini[]>([])
  const [loading, setLoading] = useState(true)
  const [activeKategori, setActiveKategori] = useState<string>('semua')

  const kategoris = ['semua', 'keislaman', 'kebangsaan', 'organisasi', 'sosial']

  useEffect(() => {
    const fetchOpini = async () => {
      try {
        const response = await fetch('/api/opini?status=approved&limit=6')
        if (response.ok) {
          const data = await response.json()
          setOpini(data.data || [])
        }
      } catch (error) {
        console.error('Failed to fetch opini:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOpini()
  }, [])

  const filteredOpini = activeKategori === 'semua' 
    ? opini 
    : opini.filter(o => o.kategori === activeKategori)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    })
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  }

  const getExcerpt = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength).trim() + '...'
  }

  const getReadingTime = (text: string) => {
    const words = text.split(' ').length
    const minutes = Math.ceil(words / 200)
    return `${minutes} menit`
  }

  return (
    <section id="opini" className="py-16 md:py-24 bg-gradient-to-b from-[#1e293b] to-[#0f172a] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#3b82f6]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#f59e0b]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-full px-4 py-2 mb-4">
            <PenTool className="w-4 h-4 text-[#f59e0b]" />
            <span className="text-[#f59e0b] text-sm font-medium">Wadah Pemikiran</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Opini Kader
          </h2>
          <p className="text-white/60 mt-2 max-w-xl mx-auto">
            Gagasan dan pemikiran kritis dari kader PMII Kabupaten Bandung Barat
          </p>
        </motion.div>

        {/* Category Filter */}
        {!loading && opini.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {kategoris.map((kategori) => (
              <Button
                key={kategori}
                variant="outline"
                size="sm"
                onClick={() => setActiveKategori(kategori)}
                className={`rounded-full transition-all ${
                  activeKategori === kategori
                    ? 'bg-[#f59e0b] text-[#1e3a5f] border-[#f59e0b] hover:bg-[#f59e0b]/90'
                    : 'bg-transparent border-white/20 text-white/70 hover:text-white hover:border-white/40'
                }`}
              >
                <Ikon k={kategori} />{kategori.charAt(0).toUpperCase() + kategori.slice(1)}
              </Button>
            ))}
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="bg-[#1e293b] border-[#3b82f6]/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full animate-pulse shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-white/10 rounded animate-pulse w-3/4" />
                      <div className="h-3 bg-white/10 rounded animate-pulse w-1/2" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-white/10 rounded animate-pulse" />
                    <div className="h-3 bg-white/10 rounded animate-pulse w-5/6" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Opini Cards - Cleaner List Layout */}
        <AnimatePresence mode="wait">
          {!loading && (
            <motion.div
              key={activeKategori}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {filteredOpini.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <Link href={`/opini/${item.slug}`}>
                    <Card className="group h-full bg-[#1e293b]/80 border-[#3b82f6]/20 hover:border-[#f59e0b]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#f59e0b]/5 cursor-pointer">
                    <CardContent className="p-5">
                      {/* Header - Author & Category */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border-2 border-[#3b82f6]/30 group-hover:border-[#f59e0b] transition-colors">
                            <AvatarImage src={item.kader.foto_url || undefined} alt={item.kader.nama_lengkap} />
                            <AvatarFallback className="bg-[#1e3a5f] text-[#f59e0b] text-xs font-semibold">
                              {getInitials(item.kader.nama_lengkap)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-white font-medium text-sm group-hover:text-[#f59e0b] transition-colors">
                              {item.kader.nama_lengkap}
                            </p>
                            <p className="text-white/40 text-xs">
                              {item.kader.pr.nama_rayon}
                            </p>
                          </div>
                        </div>
                        {item.kategori && (
                          <Badge className={`${kategoriColors[item.kategori]} border text-[10px] px-2 py-0.5`}>
                            <Ikon k={item.kategori} />{item.kategori}
                          </Badge>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-white font-semibold mb-2 line-clamp-2 group-hover:text-[#f59e0b] transition-colors text-base">
                        {item.judul}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-white/50 text-sm line-clamp-2 mb-4">
                        {getExcerpt(item.isi)}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center gap-4 text-white/40 text-xs">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getReadingTime(item.isi)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {item.view_count}
                          </span>
                          <span>{formatDate(item.created_at)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Bookmark className="w-3.5 h-3.5 text-white/30 hover:text-[#f59e0b]" />
                          </motion.div>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Share2 className="w-3.5 h-3.5 text-white/30 hover:text-[#3b82f6]" />
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!loading && opini.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-white/30" />
            </div>
            <p className="text-white/60">Belum ada opini yang dipublikasikan</p>
          </div>
        )}

        {/* Load More Button */}
        {!loading && filteredOpini.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button asChild variant="outline" className="border-[#f59e0b]/30 text-[#f59e0b] hover:bg-[#f59e0b]/10 hover:border-[#f59e0b] group">
              <Link href="/opini">
                Lihat Semua Opini
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
