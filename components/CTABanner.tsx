'use client'

import { motion } from 'framer-motion'
import { Phone, Calendar } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-primary-dark via-[#152a5e] to-primary-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg height=%22100%22 viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3%22 fill=%22%23ffffff%22 fill-opacity=%220.05%22 fill-rule=%22evenodd%22/%3E%3C/svg%3E')]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-shadow"
          >
            Start Your Journey to Success Today!
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-3xl mx-auto"
          >
            Limited seats available for 2024-25 batch. Book a free demo class now.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto"
        >
          <motion.button
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn btn-accent btn-large flex items-center justify-center gap-3"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Calendar size={20} />
            Book Free Demo
          </motion.button>
          
          <motion.a
            href="tel:+919876543210"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn bg-white text-primary-dark hover:bg-white/90 btn-large flex items-center justify-center gap-3"
          >
            <Phone size={20} />
            Call Now: +91 98765 43210
          </motion.a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 pt-8 border-t border-white/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-yellow">₹0</div>
              <div className="text-sm text-white/80">Registration Fee</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-yellow">100%</div>
              <div className="text-sm text-white/80">Free Demo Class</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-yellow">EMI</div>
              <div className="text-sm text-white/80">Options Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-yellow">24/7</div>
              <div className="text-sm text-white/80">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}