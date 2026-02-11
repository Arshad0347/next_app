'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Star, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide comprehensive, research-based education that empowers students to excel in competitive exams and develop into future leaders.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become India\'s most trusted coaching institute, recognized for producing top rankers in NEET and JEE examinations.',
    },
    {
      icon: Star,
      title: 'Our Values',
      description: 'Excellence, Integrity, Innovation, Student-Centric Approach, and Continuous Improvement in teaching methodologies.',
    },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-light-gray to-light-blue">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-64 md:h-96 lg:h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Aspiring Aces campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 to-transparent" />
            </div>
            
            {/* Experience Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-accent-yellow to-accent-orange text-primary-dark p-6 rounded-2xl shadow-xl"
            >
              <div className="text-center">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm font-semibold">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">
              Our Mission & Vision
            </h2>
            
            <p className="text-dark-gray text-lg mb-8">
              Aspiring Aces was founded in 2010 with a simple vision: to provide high-quality, affordable coaching to help students achieve their dreams of entering top medical and engineering colleges.
            </p>

            <div className="space-y-8 mb-10">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex gap-6 items-start group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    className="w-16 h-16 bg-gradient-to-br from-light-blue to-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-gradient-to-br group-hover:from-primary-blue group-hover:to-primary-dark flex-shrink-0"
                  >
                    <value.icon className="w-7 h-7 text-primary-blue group-hover:text-white" />
                  </motion.div>
                  
                  <div>
                    <h4 className="text-xl font-bold text-primary-dark mb-2">{value.title}</h4>
                    <p className="text-dark-gray">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary px-8 py-3"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Visit Our Center
              </motion.button>
              
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-secondary px-8 py-3 flex items-center gap-2"
              >
                <span>Download Brochure</span>
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}