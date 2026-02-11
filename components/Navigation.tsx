'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'courses', label: 'Courses' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'results', label: 'Results' },
  { id: 'contact', label: 'Contact' },
]

export default function Navigation() {
  const [isSticky, setIsSticky] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100)
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id)
      let current = 'home'
      
      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section
          }
        }
      })
      
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const handleEnrollClick = () => {
    setIsMenuOpen(false)
    scrollToSection('contact')
  }

  return (
    <>
      <nav className={`bg-white shadow-md sticky top-0 z-50 transition-all duration-300 border-b-3 border-accent-yellow ${
        isSticky ? 'shadow-lg animate-slide-down' : ''
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <motion.a 
              href="#" 
              className="flex items-center gap-3 transition-transform hover:scale-102"
              whileHover={{ scale: 1.02 }}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('home')
              }}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 relative">
                <div className="w-full h-full bg-gradient-to-br from-primary-blue to-primary-dark rounded-xl flex items-center justify-center animate-pulse-slow">
                  <span className="text-white font-bold text-lg md:text-2xl">AA</span>
                </div>
              </div>
              <div>
                <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-br from-primary-dark to-primary-blue bg-clip-text text-transparent">
                  Aspiring Aces
                </h1>
                <p className="text-dark-gray text-xs font-semibold tracking-wider">
                  NEET | JEE | Foundation
                </p>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex gap-8">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`font-semibold relative py-2 transition-colors ${
                        activeSection === item.id
                          ? 'text-primary-blue'
                          : 'text-gray-900'
                      }`}
                    >
                      {item.label}
                      <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-yellow to-accent-orange rounded transition-all duration-300 ${
                        activeSection === item.id ? 'w-full' : 'w-0'
                      }`} />
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center gap-5">
                <motion.a
                  href="tel:+919876543210"
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-blue to-primary-dark text-white flex items-center justify-center shadow-sm"
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Phone size={20} />
                </motion.a>
                
                <motion.button
                  className="btn btn-primary px-6 py-3"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEnrollClick}
                >
                  Enroll Now
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden flex flex-col gap-1.5 w-8 h-6 relative z-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-primary-dark rounded origin-center transition-all"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-primary-dark rounded transition-all"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-primary-dark rounded origin-center transition-all"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-72 bg-gradient-to-br from-white to-light-gray shadow-2xl z-40 lg:hidden pt-24 px-8"
          >
            <button
              className="absolute top-6 right-6 text-gray-600"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            
            <ul className="flex flex-col gap-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`text-lg font-semibold w-full text-left py-2 ${
                      activeSection === item.id
                        ? 'text-primary-blue border-l-4 border-primary-blue pl-4'
                        : 'text-gray-900 pl-6'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            
            <div className="mt-12 pt-8 border-t border-medium-gray">
              <motion.button
                className="w-full btn btn-primary py-4 mb-6"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEnrollClick}
              >
                Enroll Now
              </motion.button>
              
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-3 text-primary-blue font-semibold text-lg"
              >
                <Phone size={20} />
                Call Now: +91 98765 43210
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  )
}