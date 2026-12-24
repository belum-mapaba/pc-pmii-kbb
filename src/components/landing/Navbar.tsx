'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Menu, ChevronDown } from 'lucide-react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { motion, AnimatePresence } from 'framer-motion'

const menuItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Kabar Pergerakan', href: '/kabar' },
  { label: 'Opini Kader', href: '/opini' },
  { label: 'Tentang Kami', href: '/tentang' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      
      // Update active section based on scroll position
      const sections = menuItems.map(item => item.href.replace('#', ''))
      let newActiveSection = 'beranda'
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          // Section is considered active if it's in the top half of the viewport
          if (rect.top <= 200 && rect.bottom > 0) {
            newActiveSection = section
            break
          }
        }
      }
      setActiveSection(newActiveSection)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const element = (window.location.assign(href), null)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#1e3a5f]/95 backdrop-blur-xl shadow-2xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
            <motion.div 
              className="relative w-9 h-9 sm:w-10 md:w-12 sm:h-10 md:h-12 rounded-lg flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/logo-pmii.png"
                alt="Logo PMII"
                fill
                className="object-contain"
              />
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-base md:text-lg lg:text-xl leading-tight">
                PC PMII
              </h1>
              <p className="text-[#f59e0b] text-[10px] md:text-xs leading-tight">
                Kab. Bandung Barat
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className={`relative px-3 lg:px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    activeSection === item.href.replace('#', '')
                      ? 'text-[#f59e0b]'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  {activeSection === item.href.replace('#', '') && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#f59e0b] rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Smart Search */}
            

            <Link href="/login" className="px-3 py-2 text-sm font-medium text-white border border-white/30 rounded-lg">Masuk</Link>
            <Link href="/daftar" className="hidden sm:block px-3 py-2 text-sm font-semibold bg-[#f59e0b] text-[#1e3a5f] rounded-lg">Daftar</Link>

            {/* Mobile Menu Toggle */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-white hover:bg-white/10 w-10 h-10"
                >
                  <Menu className="h-5 w-5 md:h-6 md:w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] sm:w-[300px] bg-[#1e3a5f] border-l border-white/10 p-0"
              >
                <VisuallyHidden>
                  <SheetTitle>Menu Navigasi Mobile</SheetTitle>
                </VisuallyHidden>
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center gap-3 p-4 border-b border-white/10">
                    <div className="relative w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
                      <Image
                        src="/logo-pmii.png"
                        alt="Logo PMII"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="text-white font-bold">PC PMII</h2>
                      <p className="text-[#f59e0b] text-xs">Kab. Bandung Barat</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4">
                    <Link href="/login" className="flex-1 text-center py-2 text-white border border-white/30 rounded-lg">Masuk</Link>
                    <Link href="/daftar" className="flex-1 text-center py-2 font-semibold bg-[#f59e0b] text-[#1e3a5f] rounded-lg">Daftar</Link>
                  </div>

                  {/* Mobile Menu Items */}
                  <div className="flex-1 py-4 overflow-y-auto">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault()
                            handleNavClick(item.href)
                          }}
                          className={`flex items-center px-6 py-3.5 text-base transition-colors border-b border-white/5 ${
                            activeSection === item.href.replace('#', '')
                              ? 'text-[#f59e0b] bg-white/5'
                              : 'text-white/90 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="text-[#f59e0b] mr-3 text-lg">•</span>
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mobile Footer Info */}
                  <div className="p-4 border-t border-white/10">
                    <p className="text-white/50 text-xs text-center">© 2024 PC PMII Kab. Bandung Barat</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
