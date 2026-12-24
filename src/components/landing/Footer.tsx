'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ExternalLink
} from 'lucide-react'

const quickLinks = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Struktur', href: '/tentang' },
  { label: 'Berita', href: '/kabar' },
  { label: 'Galeri', href: '/tentang' },
  { label: 'Contact', href: '/tentang' },
]

const resourceLinks = [
  { label: 'Opini', href: '/opini' },
  { label: 'Event', href: '/kabar' },
  { label: 'Kaderisasi', href: '/daftar' },
]

const socialLinks = [
  { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
  { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
  { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'Youtube' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1e3a5f] border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Organization Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo-pmii.png"
                  alt="Logo PMII"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">PC PMII</h3>
                <p className="text-[#f59e0b] text-sm">Kab. Bandung Barat</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Pimpinan Cabang Pergerakan Mahasiswa Islam Indonesia Kabupaten Bandung Barat. 
              Membentuk pribadi muslim Indonesia yang bertaqwa, berbudi luhur, berilmu, cakap dan bertanggung jawab.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-[#f59e0b] shrink-0" />
                <span>Jl. Raya Cihampelas No. 123, Bandung Barat</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <Phone className="w-4 h-4 text-[#f59e0b] shrink-0" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <Mail className="w-4 h-4 text-[#f59e0b] shrink-0" />
                <span>info@pmii-bandungbarat.or.id</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-6">Menu Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#f59e0b] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full group-hover:bg-[#f59e0b] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-6">Sumber Daya</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#f59e0b] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full group-hover:bg-[#f59e0b] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* External Links */}
            <div className="mt-8">
              <h5 className="text-white/50 text-xs uppercase tracking-wider mb-3">Tautan Eksternal</h5>
              <div className="space-y-2">
                <Link
                  href="#"
                  className="text-white/70 hover:text-[#f59e0b] transition-colors text-sm flex items-center gap-2"
                >
                  PP PMII
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <Link
                  href="#"
                  className="text-white/70 hover:text-[#f59e0b] transition-colors text-sm flex items-center gap-2"
                >
                  PW PMII Jawa Barat
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-6">Ikuti Kami</h4>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="bg-white/10 hover:bg-[#f59e0b] p-2.5 rounded-lg text-white/80 hover:text-[#1e3a5f] transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © {currentYear} PC PMII Kabupaten Bandung Barat. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-white/50 hover:text-white/70 text-sm transition-colors">
                Kebijakan Privasi
              </Link>
              <Link href="#" className="text-white/50 hover:text-white/70 text-sm transition-colors">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
