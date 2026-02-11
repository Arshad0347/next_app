'use client'

import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TopHeader() {
  const contactInfo = [
    { icon: Phone, text: '+91 98765 43210' },
    { icon: Mail, text: 'info@aspiringaces.com' },
    { icon: MapPin, text: 'New Delhi, India' },
  ]

  const socialIcons = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Youtube, label: 'YouTube' },
    { icon: Linkedin, label: 'LinkedIn' },
  ]

  return (
    <header className="bg-gradient-to-br from-primary-dark to-[#0d2b5c] text-white py-2 text-sm relative overflow-hidden border-b border-white/10">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-yellow to-accent-orange" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 relative z-10">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {contactInfo.map((item, index) => (
              <motion.span
                key={item.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 transition-all hover:text-accent-yellow hover:-translate-y-0.5 cursor-pointer"
              >
                <item.icon size={14} className="flex-shrink-0" />
                <span className="text-xs md:text-sm">{item.text}</span>
              </motion.span>
            ))}
          </div>
          
          <div className="flex gap-2">
            {socialIcons.map((social, index) => (
              <motion.a
                key={social.label}
                href="#"
                aria-label={social.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ y: -3, rotate: 5 }}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white transition-all hover:bg-accent-yellow hover:text-primary-dark"
              >
                <social.icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}