'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Users, Award, Clock, TrendingUp } from 'lucide-react'
import Image from 'next/image'

const stats = [
  { value: '98%', label: 'Success Rate', icon: TrendingUp },
  { value: '5000+', label: 'Students Trained', icon: Users },
  { value: '50+', label: 'Expert Faculty', icon: Award },
  { value: '15+', label: 'Years Experience', icon: Clock },
]

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-dark via-[#152a5e] to-primary-blue text-white overflow-hidden">
      {/* Background Pattern */}
      
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary-dark/70 to-transparent" />
      
      <div className="container mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-shadow"
          >
            We Provide{' '}
            <span className="relative inline-block">
              <span className="relative z-10">High Quality Education</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-accent-yellow/20 -z-10" />
            </span>{' '}
            for NEET | JEE | Foundation
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed"
          >
            Join India's premier coaching institute for NEET, JEE, and Foundation programs (Classes 6-12). 
            We've helped over 5,000 students achieve their dreams with personalized mentoring, 
            expert faculty, and proven teaching methodologies.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <motion.button
              className="btn btn-primary btn-large"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </motion.button>
            <motion.button
              className="btn btn-secondary btn-large"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 md:p-6 text-center transition-all"
                >
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8 text-accent-yellow" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-accent-yellow mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/90 font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 15, rotateX: 5 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative perspective-1000"
        >
          <motion.div
            whileHover={{ rotateY: 0, rotateX: 0 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-y-15 rotate-x-5"
          >
            <div className="relative h-64 md:h-80 lg:h-[450px] w-full">
              <Image
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Students in classroom at Aspiring Aces"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent" />
          </motion.div>
          
          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-4 bg-gradient-to-br from-accent-yellow to-accent-orange text-primary-dark px-6 py-3 rounded-xl shadow-lg z-20 hidden md:block"
          >
            <div className="flex items-center gap-2 font-bold">
              <span>Free Demo Available</span>
              <ArrowRight size={20} />
            </div>
          </motion.div>
          
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-4 -right-4 bg-white text-primary-dark px-5 py-3 rounded-xl shadow-lg z-20 hidden lg:block"
          >
            <div className="text-center">
              <div className="text-2xl font-bold">₹0</div>
              <div className="text-sm font-semibold">Registration Fee</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/70 text-sm">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}