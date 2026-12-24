'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

interface StructureMember {
  id: string
  nama: string
  jabatan: string
  bidang: string | null
  foto_url: string | null
  periode_mulai: string | null
  periode_selesai: string | null
  urutan: number
}

export default function StructureSection() {
  const [members, setMembers] = useState<StructureMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStructure = async () => {
      try {
        const response = await fetch('/api/struktur')
        if (response.ok) {
          const data = await response.json()
          setMembers(data.data || [])
        }
      } catch (error) {
        console.error('Failed to fetch structure:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStructure()
  }, [])

  const leader = members.find(m => m.jabatan.toLowerCase().includes('ketua umum') || m.jabatan.toLowerCase() === 'ketua')
  const otherMembers = members.filter(m => m.id !== leader?.id)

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  const getPeriod = (member: StructureMember) => {
    if (!member.periode_mulai || !member.periode_selesai) return '2023-2026'
    const start = new Date(member.periode_mulai).getFullYear()
    const end = new Date(member.periode_selesai).getFullYear()
    return `${start}-${end}`
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  }

  return (
    <section id="struktur" className="py-16 md:py-24 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#f59e0b] text-sm font-semibold uppercase tracking-wider">
            Kepengurusan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Struktur Organisasi
          </h2>
          <p className="text-white/60 mt-2 max-w-xl mx-auto">
            Pengurus PC PMII Kabupaten Bandung Barat periode 2023-2026
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-8">
            <Loader2 className="w-8 h-8 animate-spin text-[#f59e0b]" />
          </div>
        )}

        {/* Leader Card */}
        {!loading && leader && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-r from-[#1e3a5f] to-[#3b82f6]/30 border-[#f59e0b]/30 overflow-hidden max-w-md mx-auto">
              <CardContent className="p-6 md:p-8 text-center">
                {/* Photo */}
                <div className="relative inline-block mb-6">
                  <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-[#f59e0b] shadow-xl">
                    <AvatarImage src={leader.foto_url || undefined} alt={leader.nama} />
                    <AvatarFallback className="bg-[#1e3a5f] text-[#f59e0b] text-2xl">
                      {getInitials(leader.nama)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                    <Badge className="bg-[#f59e0b] text-[#1e3a5f] font-semibold px-4 py-1">
                      {leader.jabatan}
                    </Badge>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold text-white mb-1 mt-4">
                  {leader.nama}
                </h3>
                {leader.bidang && (
                  <p className="text-[#f59e0b] font-medium mb-2">
                    Bidang {leader.bidang}
                  </p>
                )}
                <Badge variant="outline" className="border-[#3b82f6]/30 text-white/70">
                  Periode {getPeriod(leader)}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Members Grid */}
        {!loading && otherMembers.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {otherMembers.map((member) => (
              <motion.div key={member.id} variants={itemVariants}>
                <Card className="group bg-[#1e293b] border-[#3b82f6]/20 hover:border-[#f59e0b]/30 transition-all duration-300 h-full">
                  <CardContent className="p-4 md:p-6 text-center">
                    {/* Photo */}
                    <div className="relative inline-block mb-4">
                      <Avatar className="w-20 h-20 md:w-24 md:h-24 border-2 border-[#3b82f6]/30 group-hover:border-[#f59e0b] transition-colors">
                        <AvatarImage src={member.foto_url || undefined} alt={member.nama} />
                        <AvatarFallback className="bg-[#1e3a5f] text-[#f59e0b]">
                          {getInitials(member.nama)}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    {/* Info */}
                    <h3 className="text-white font-semibold mb-1 line-clamp-1">
                      {member.nama}
                    </h3>
                    <p className="text-[#f59e0b] text-sm font-medium mb-2">
                      {member.jabatan}
                      {member.bidang && ` ${member.bidang}`}
                    </p>
                    <Badge variant="outline" className="border-[#3b82f6]/20 text-white/50 text-xs">
                      {getPeriod(member)}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && members.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/60">Data struktur organisasi belum tersedia</p>
          </div>
        )}
      </div>
    </section>
  )
}
