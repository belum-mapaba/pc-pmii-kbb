'use client'

import { GraduationCap as IkonGraduationCap, ClipboardList as IkonClipboardList, HeartHandshake as IkonHeartHandshake, CalendarDays as IkonCalendarDays } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Clock, ArrowRight, Loader2, Users, AlarmClock } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface EventItem {
  id: string
  judul: string
  slug: string
  deskripsi: string | null
  lokasi: string | null
  tanggal_mulai: string
  tanggal_selesai: string | null
  kategori: string | null
  max_peserta: number | null
  is_registration_open: boolean
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function CountdownTimer({ targetDate, inView }: { targetDate: string; inView: boolean }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    if (!inView) return
    
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate, inView])

  return (
    <div className="flex gap-2 md:gap-3">
      {[
        { value: timeLeft.days, label: 'Hari' },
        { value: timeLeft.hours, label: 'Jam' },
        { value: timeLeft.minutes, label: 'Menit' },
        { value: timeLeft.seconds, label: 'Detik' },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center bg-[#1e3a5f] rounded-xl p-2 md:p-3 min-w-[55px] md:min-w-[65px] border border-white/5"
        >
          <span className="text-xl md:text-2xl font-bold text-[#f59e0b] tabular-nums">
            {item.value.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] md:text-xs text-white/60">{item.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

// Event Skeleton
function EventSkeleton() {
  return (
    <Card className="bg-[#1e293b] border-[#3b82f6]/20 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-[60px] h-[70px] bg-[#1e3a5f] rounded-lg animate-pulse" />
          <div className="flex-1">
            <div className="h-5 w-3/4 bg-white/10 rounded animate-pulse" />
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <div className="h-4 w-1/2 bg-white/5 rounded animate-pulse" />
          <div className="h-4 w-2/3 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="h-4 w-full bg-white/5 rounded animate-pulse mb-4" />
        <div className="h-10 w-full bg-white/10 rounded animate-pulse" />
      </CardContent>
    </Card>
  )
}

export default function EventsSection() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/event?status=upcoming&limit=3')
        if (response.ok) {
          const data = await response.json()
          setEvents(data.data || [])
        }
      } catch (error) {
        console.error('Failed to fetch events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.2 }
    )

    const section = document.getElementById('events-section')
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  const nextEvent = events[0]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const formatEventDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatEventTime = (date: string) => {
    return new Date(date).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB'
  }

  const getCategoryIcon = (kategori: string | null) => {
    switch (kategori) {
      case 'pelatihan': return <IkonGraduationCap className="inline h-3.5 w-3.5" />
      case 'rapat': return <IkonClipboardList className="inline h-3.5 w-3.5" />
      case 'kegiatan_sosial': return <IkonHeartHandshake className="inline h-3.5 w-3.5" />
      default: return <IkonCalendarDays className="inline h-3.5 w-3.5" />
    }
  }

  return (
    <section id="kegiatan" className="py-16 md:py-24 bg-gradient-to-b from-[#0f172a] via-[#0f172a] to-[#1e293b] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#3b82f6]/30 to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#3b82f6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl" />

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
            <AlarmClock className="w-4 h-4" />
            Agenda Mendatang
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Kegiatan
          </h2>
          <p className="text-white/60 mt-3 max-w-xl mx-auto text-base md:text-lg">
            Jangan lewatkan berbagai kegiatan menarik dari PC PMII Kabupaten Bandung Barat
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <EventSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && events.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-[#1e3a5f] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-[#f59e0b]/50" />
            </div>
            <p className="text-white/60 text-lg">Tidak ada event mendatang</p>
          </div>
        )}

        {/* Countdown Section */}
        {!loading && nextEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f]/90 to-[#3b82f6]/20 rounded-2xl p-5 md:p-8 mb-8 md:mb-12 border border-[#3b82f6]/20 overflow-hidden relative"
          >
            {/* Animated background */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 bg-[#f59e0b]/10 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
            
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2.5 h-2.5 bg-[#f59e0b] rounded-full"
                  />
                  <span className="text-[#f59e0b] text-sm font-semibold uppercase tracking-wider">
                    Event Berikutnya
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3">
                  {nextEvent.judul}
                </h3>
                <div className="flex flex-wrap gap-4 text-white/70 text-sm md:text-base">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#f59e0b]" />
                    {formatEventDate(nextEvent.tanggal_mulai)}
                  </div>
                  {nextEvent.lokasi && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#f59e0b]" />
                      {nextEvent.lokasi}
                    </div>
                  )}
                </div>
              </div>
              <CountdownTimer targetDate={nextEvent.tanggal_mulai} inView={inView} />
            </div>
          </motion.div>
        )}

        {/* Events Grid */}
        {!loading && events.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={`/kegiatan/${event.slug}`}>
                  <Card className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-[#3b82f6]/20 hover:border-[#3b82f6]/40 transition-all duration-300 h-full overflow-hidden">
                  {/* Category indicator */}
                  <div className="h-1 bg-gradient-to-r from-[#f59e0b] to-[#f59e0b]/50" />
                  
                  <CardContent className="p-5 md:p-6">
                    {/* Date Badge */}
                    <div className="flex items-start gap-3 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-[#1e3a5f] to-[#0f172a] rounded-xl p-3 text-center min-w-[60px] border border-[#3b82f6]/20"
                      >
                        <span className="block text-2xl font-bold text-[#f59e0b]">
                          {new Date(event.tanggal_mulai).getDate()}
                        </span>
                        <span className="text-xs text-white/60 uppercase">
                          {new Date(event.tanggal_mulai).toLocaleDateString('id-ID', { month: 'short' })}
                        </span>
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <div className="text-lg font-semibold text-white group-hover:text-[#3b82f6] transition-colors line-clamp-2">
                          {event.judul}
                        </div>
                        {event.kategori && (
                          <span className="inline-block mt-1 text-xs text-white/50">
                            {getCategoryIcon(event.kategori)} {event.kategori}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-white/60 text-sm">
                        <Clock className="w-4 h-4 text-[#f59e0b]" />
                        <span>
                          {formatEventTime(event.tanggal_mulai)}
                          {event.tanggal_selesai && ` - ${formatEventTime(event.tanggal_selesai)}`}
                        </span>
                      </div>
                      {event.lokasi && (
                        <div className="flex items-center gap-2 text-white/60 text-sm">
                          <MapPin className="w-4 h-4 text-[#f59e0b]" />
                          <span className="line-clamp-1">{event.lokasi}</span>
                        </div>
                      )}
                      {event.max_peserta && (
                        <div className="flex items-center gap-2 text-white/60 text-sm">
                          <Users className="w-4 h-4 text-[#f59e0b]" />
                          <span>Maks. {event.max_peserta} peserta</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {event.deskripsi && (
                      <p className="text-white/60 text-sm line-clamp-2 mb-4">
                        {event.deskripsi}
                      </p>
                    )}

                    {/* CTA */}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      {event.is_registration_open ? (
                        <Button
                          className="w-full bg-[#f59e0b] hover:bg-[#f59e0b]/90 text-[#1e3a5f] font-semibold group/btn"
                        >
                          Daftar Sekarang
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          className="w-full border-[#3b82f6]/30 text-white hover:bg-[#3b82f6]/10"
                        >
                          Lihat Detail
                        </Button>
                      )}
                    </motion.div>
                  </CardContent>
                </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All Link */}
        {!loading && events.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-10"
          >
            <Button
              asChild
              variant="outline"
              className="border-[#3b82f6]/30 text-white hover:bg-[#3b82f6]/10 hover:border-[#3b82f6]/50 group"
            >
              <Link href="/kabar" className="flex items-center gap-2">
                Lihat Semua Event
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
