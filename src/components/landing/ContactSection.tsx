'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: 'Alamat',
    content: 'Jl. Raya Cihampelas No. 123, Cihampelas, Kabupaten Bandung Barat, Jawa Barat 40562',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: 'Telepon',
    content: '+62 812-3456-7890',
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: 'Email',
    content: 'info@pmii-bandungbarat.or.id',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'Jam Operasional',
    content: 'Senin - Jumat: 08:00 - 17:00 WIB',
  },
]

const socialLinks = [
  { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
  { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
  { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'Youtube' },
  { icon: <MessageCircle className="w-5 h-5" />, href: '#', label: 'WhatsApp' },
]

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    subjek: '',
    pesan: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const { error } = await supabase.from('pesan').insert(formData)
    if (error) {
      setIsSubmitting(false)
      return alert('Pesan gagal dikirim. Coba lagi.')
    }

    // Reset form
    setFormData({
      nama: '',
      email: '',
      telepon: '',
      subjek: '',
      pesan: '',
    })
    
    setIsSubmitting(false)
    alert('Pesan berhasil dikirim!')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="kontak" className="py-16 md:py-24 bg-[#0f172a]">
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
            Hubungi Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Contact
          </h2>
          <p className="text-white/60 mt-2 max-w-xl mx-auto">
            Punya pertanyaan atau ingin berkomunikasi dengan kami? Jangan ragu untuk menghubungi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-[#1e293b] border-[#3b82f6]/20">
              <CardContent className="p-6 md:p-8">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Kirim Pesan
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nama" className="text-white/80">
                        Nama Lengkap
                      </Label>
                      <Input
                        id="nama"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        placeholder="Masukkan nama lengkap"
                        required
                        className="bg-[#0f172a] border-[#3b82f6]/20 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white/80">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        required
                        className="bg-[#0f172a] border-[#3b82f6]/20 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="telepon" className="text-white/80">
                        No. Telepon
                      </Label>
                      <Input
                        id="telepon"
                        name="telepon"
                        value={formData.telepon}
                        onChange={handleChange}
                        placeholder="+62 xxx-xxxx-xxxx"
                        className="bg-[#0f172a] border-[#3b82f6]/20 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subjek" className="text-white/80">
                        Subjek
                      </Label>
                      <Input
                        id="subjek"
                        name="subjek"
                        value={formData.subjek}
                        onChange={handleChange}
                        placeholder="Subjek pesan"
                        required
                        className="bg-[#0f172a] border-[#3b82f6]/20 text-white placeholder:text-white/40 focus:border-[#f59e0b]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pesan" className="text-white/80">
                      Pesan
                    </Label>
                    <Textarea
                      id="pesan"
                      name="pesan"
                      value={formData.pesan}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan Anda di sini..."
                      required
                      rows={5}
                      className="bg-[#0f172a] border-[#3b82f6]/20 text-white placeholder:text-white/40 focus:border-[#f59e0b] resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#f59e0b] hover:bg-[#f59e0b]/90 text-[#1e3a5f] font-semibold py-6"
                  >
                    {isSubmitting ? (
                      'Mengirim...'
                    ) : (
                      <>
                        Kirim Pesan
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="bg-[#1e293b] border-[#3b82f6]/20 hover:border-[#f59e0b]/30 transition-colors">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="bg-[#1e3a5f] p-3 rounded-lg text-[#f59e0b]">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">{info.title}</h4>
                      <p className="text-white/60 text-sm">{info.content}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Social Media */}
            <Card className="bg-[#1e293b] border-[#3b82f6]/20">
              <CardContent className="p-6">
                <h4 className="text-white font-semibold mb-4">Ikuti Kami</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <Link
                      key={index}
                      href={social.href}
                      className="bg-[#1e3a5f] hover:bg-[#3b82f6] p-3 rounded-lg text-white/80 hover:text-white transition-colors"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="bg-[#1e293b] border-[#3b82f6]/20 overflow-hidden">
              <div className="relative h-64 bg-[#1e3a5f] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#f59e0b] mx-auto mb-2" />
                  <p className="text-white/80 font-medium">Lokasi Kami</p>
                  <p className="text-white/50 text-sm">Kabupaten Bandung Barat</p>
                </div>
                {/* Placeholder pattern */}
                <div className="absolute inset-0 pattern-overlay opacity-10" />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
